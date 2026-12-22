#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Máy chủ Full-stack cho Toán Đại Học Tương Tác (http://localhost:8765):
- Phục vụ toàn bộ giao diện tĩnh (không bị kẹt cache 304 khi phát triển)
- Cung cấp API giọng giảng AI Tiếng Việt tự nhiên:
    GET /api/tts?voice=vi-VN-NamMinhNeural&text=...
  Sử dụng Microsoft Edge Neural TTS (vi-VN-NamMinhNeural / vi-VN-HoaiMyNeural)
  có lưu đệm vĩnh viễn vào `audio_cache/` và tự động dự phòng Google Vietnamese TTS.
"""

import asyncio
import hashlib
import http.server
import os
import socketserver
import threading
import urllib.parse
import urllib.request

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
CACHE_DIR = os.path.join(ROOT_DIR, 'audio_cache')
os.makedirs(CACHE_DIR, exist_ok=True)

ALLOWED_VOICES = {
    'vi-VN-NamMinhNeural',
    'vi-VN-HoaiMyNeural',
}

_locks = {}
_locks_guard = threading.Lock()


def get_key_lock(key: str) -> threading.Lock:
    with _locks_guard:
        if key not in _locks:
            _locks[key] = threading.Lock()
        return _locks[key]


async def _edge_synth_bytes(text: str, voice: str) -> bytes:
    import edge_tts

    async def _once():
        comm = edge_tts.Communicate(text, voice)
        buf = bytearray()
        async for msg in comm.stream():
            if msg['type'] == 'audio':
                buf.extend(msg['data'])
        return bytes(buf)

    last_err = None
    for attempt in range(2):
        try:
            data = await asyncio.wait_for(_once(), timeout=4.5)
            if len(data) > 400:
                return data
        except Exception as e:
            last_err = e
            await asyncio.sleep(0.15)
    raise RuntimeError(f"edge_tts timeout/failed: {last_err}")


def _google_fallback_bytes(text: str) -> bytes:
    # Chia câu dài thành các đoạn <= 185 ký tự và nối frame MP3 sạch
    words = text.split()
    chunks = []
    cur = ''
    for w in words:
        test = (cur + ' ' + w).strip()
        if len(test) > 180 and cur:
            chunks.append(cur)
            cur = w
        else:
            cur = test
    if cur:
        chunks.append(cur)

    out = bytearray()
    for ch in chunks:
        url = (
            'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=vi&q='
            + urllib.parse.quote(ch)
        )
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        out.extend(urllib.request.urlopen(req, timeout=12).read())
    return bytes(out)


def synthesize_cached_mp3(text: str, voice: str) -> bytes:
    clean = ' '.join(text.strip().split())
    if not clean:
        return b''
    if voice not in ALLOWED_VOICES:
        voice = 'vi-VN-NamMinhNeural'

    digest = hashlib.sha1(f"{voice}::{clean}".encode('utf-8')).hexdigest()[:20]
    cache_path = os.path.join(CACHE_DIR, f"{digest}.mp3")
    if os.path.exists(cache_path) and os.path.getsize(cache_path) > 400:
        with open(cache_path, 'rb') as f:
            return f.read()

    lock = get_key_lock(digest)
    with lock:
        if os.path.exists(cache_path) and os.path.getsize(cache_path) > 400:
            with open(cache_path, 'rb') as f:
                return f.read()
        try:
            mp3_bytes = asyncio.run(_edge_synth_bytes(clean, voice))
        except Exception:
            mp3_bytes = _google_fallback_bytes(clean)

        if mp3_bytes:
            with open(cache_path, 'wb') as f:
                f.write(mp3_bytes)
        return mp3_bytes


class MathStudioHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        if self.path.endswith('.js') or self.path.endswith('.css') or self.path.endswith('.html') or self.path == '/':
            self.send_header('Cache-Control', 'no-cache, must-revalidate')
        super().end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == '/api/tts':
            qs = urllib.parse.parse_qs(parsed.query)
            text = (qs.get('text') or [''])[0]
            voice = (qs.get('voice') or ['vi-VN-NamMinhNeural'])[0]
            try:
                data = synthesize_cached_mp3(text, voice)
                self.send_response(200)
                self.send_header('Content-Type', 'audio/mpeg')
                self.send_header('Content-Length', str(len(data)))
                self.send_header('Cache-Control', 'public, max-age=86400')
                self.end_headers()
                self.wfile.write(data)
            except Exception as err:
                msg = str(err).encode('utf-8')
                self.send_response(502)
                self.send_header('Content-Type', 'text/plain; charset=utf-8')
                self.send_header('Content-Length', str(len(msg)))
                self.end_headers()
                self.wfile.write(msg)
            return

        if parsed.path == '/api/health':
            body = b'{"ok":true,"tts":"edge-neural-vi"}'
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        return super().do_GET()

    def log_message(self, fmt, *args):
        # Giữ log gọn gàng
        pass


class ThreadedTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


def main():
    port = int(os.environ.get('PORT', '8765'))
    with ThreadedTCPServer(('0.0.0.0', port), MathStudioHandler) as httpd:
        print(f"Math Studio Server (Neural Vietnamese TTS enabled) running at http://localhost:{port}")
        httpd.serve_forever()


if __name__ == '__main__':
    main()
