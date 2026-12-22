#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""
Bộ dựng 4 Tập Video Minh Họa Thực Chiến HD 1280x720 (.webm VP8 + Opus) KÈM GIỌNG GIẢNG TIẾNG VIỆT
ĐẶC BIỆT: Kết xuất 100% CÔNG THỨC TOÁN THẬT BẰNG KATEX + HEADLESS CHROME (phân số 2 tầng, dấu căn,
ma trận, tích phân, chữ L hoa Laplace và 5 mã màu đồng bộ y hệt sách giáo khoa & giao diện web,
TUYỆT ĐỐI KHÔNG dùng chữ thô hay lỗi ký hiệu kiểu \le ft)!
"""

import asyncio
import json
import math
import os
import re
import subprocess
import sys
import urllib.parse
import urllib.request
import wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import edge_tts

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT_DIR, 'scripts'))
from validate_curriculum import JSDataParser

VIDEOS_DIR = os.path.join(ROOT_DIR, 'videos')
TMP_DIR = os.path.join(ROOT_DIR, 'audio_cache', '_mp4_build')
CARDS_DIR = os.path.join(TMP_DIR, 'katex_cards')
os.makedirs(VIDEOS_DIR, exist_ok=True)
os.makedirs(CARDS_DIR, exist_ok=True)

CHROME_Candidates = [
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
]
CHROME_EXE = next((p for p in CHROME_Candidates if os.path.exists(p)), None)
if not CHROME_EXE:
    raise RuntimeError('Không tìm thấy Chrome/Edge để kết xuất KaTeX thật!')

W, H = 1280, 720
FPS = 24
SR = 24000
VOICE = 'vi-VN-NamMinhNeural'

FONT_DIR = r'C:\Windows\Fonts'
F_BRAND = ImageFont.truetype(os.path.join(FONT_DIR, 'segoeuib.ttf'), 16)
F_TITLE = ImageFont.truetype(os.path.join(FONT_DIR, 'segoeuib.ttf'), 22)
F_KICKER = ImageFont.truetype(os.path.join(FONT_DIR, 'segoeuib.ttf'), 14)
F_SEMI = ImageFont.truetype(os.path.join(FONT_DIR, 'seguisb.ttf'), 14)
F_SUB = ImageFont.truetype(os.path.join(FONT_DIR, 'seguisb.ttf'), 19)
F_MATH_SM = ImageFont.truetype(os.path.join(FONT_DIR, 'cambriab.ttf'), 15)

EPISODES = [
    {
        'id': 'prereq',
        'mp4': 'videos/vid_01_nen_tang.webm',
        'badge': 'Tập 1 • Nền Tảng Gốc',
        'title': 'Nhân Lượng Liên Hợp Khử Căn Thức Từng Bước',
        'file': 'src/data/prerequisites/ch03-powers-logs.js',
        'formulaId': 'pre-rad-conjugate',
        'exampleIdx': 0,
        'visMode': 'identity',
    },
    {
        'id': 'tcc1',
        'mp4': 'videos/vid_02_toan_cao_cap_1.webm',
        'badge': 'Tập 2 • Toán Cao Cấp 1',
        'title': 'Chéo Hóa Ma Trận & Tính Lũy Thừa Bậc Cao Aⁿ',
        'file': 'src/data/tcc1/ch07-eigen-diagonalization.js',
        'formulaId': 'tcc1-ch7-matrix-power-via-diag',
        'exampleIdx': 0,
        'visMode': 'eigen',
    },
    {
        'id': 'tcc2',
        'mp4': 'videos/vid_03_toan_cao_cap_2.webm',
        'badge': 'Tập 3 • Toán Cao Cấp 2',
        'title': 'Giải Bài Toán Cauchy PTVP Cấp 2 Bằng Biến Đổi Laplace',
        'file': 'src/data/tcc2/ch07-ode-laplace.js',
        'formulaId': 'tcc2-ch7-laplace-transform-ode',
        'exampleIdx': 1,
        'visMode': 'ode',
    },
    {
        'id': 'calc1',
        'mp4': 'videos/vid_04_giai_tich_1.webm',
        'badge': 'Tập 4 • Giải Tích 1',
        'title': 'Tích Phân Từng Phần LIATE & Bảng Múa Cột DI',
        'file': 'src/data/calc1/ch05-indefinite-integrals.js',
        'formulaId': 'calc1-ch5-ibp-liate-di',
        'exampleIdx': 0,
        'visMode': 'riemann',
    },
]


def make_backdrop():
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    dist = np.sqrt((xx - 290.0) ** 2 + (yy - 320.0) ** 2)
    glow = np.clip(1.0 - dist / 460.0, 0.0, 1.0) ** 1.7
    bg = np.zeros((H, W, 3), dtype=np.uint8)
    bg[:, :, 0] = np.clip(11 + glow * 16, 0, 255).astype(np.uint8)
    bg[:, :, 1] = np.clip(16 + glow * 30, 0, 255).astype(np.uint8)
    bg[:, :, 2] = np.clip(27 + glow * 54, 0, 255).astype(np.uint8)
    return bg


BACKDROP_RGB = make_backdrop()


def render_katex_cards_via_chrome(loaded_eps):
    """
    Dùng chính bộ KaTeX local + Headless Chrome kết xuất TOÀN BỘ thẻ Đề bài (692x46)
    và thẻ Bước giải (692x204) ra ảnh PNG sắc nét 100% (phân số, căn, ma trận, 5 mã màu thật!).
    """
    katex_css = 'file:///' + os.path.join(ROOT_DIR, 'vendor', 'katex', 'katex.min.css').replace(os.sep, '/')
    katex_js = 'file:///' + os.path.join(ROOT_DIR, 'vendor', 'katex', 'katex.min.js').replace(os.sep, '/')
    renderer_js = 'file:///' + os.path.join(ROOT_DIR, 'src', 'engine', 'math-renderer.js').replace(os.sep, '/')

    prob_cards = {}
    step_cards = {}

    for ep, formula, example, steps, _ in loaded_eps:
        # 1. Problem Header Banner (692 x 48)
        prob_png = os.path.join(CARDS_DIR, f"{ep['id']}_prob.png")
        prob_html = os.path.join(CARDS_DIR, f"{ep['id']}_prob.html")
        prob_payload = json.dumps({'problemLatex': example['problemLatex']}, ensure_ascii=False)
        html_p = f"""<!DOCTYPE html>
<html><head><meta charset="utf-8">
<link rel="stylesheet" href="{katex_css}">
<style>
  * {{ box-sizing: border-box; }}
  html, body {{ margin:0; padding:0; width:692px; height:52px; overflow:hidden; background:#0d1424; color:#f8fafc; font-family:"Segoe UI",system-ui,sans-serif; }}
  .bar {{ width:692px; height:52px; border-radius:10px; border:1px solid #263654; background:#10192d; display:flex; align-items:center; gap:10px; padding:0 14px; overflow:hidden; }}
  .tag {{ background:#10b981; color:#041e15; font-weight:800; font-size:11px; padding:3px 8px; border-radius:5px; white-space:nowrap; flex-shrink:0; }}
  .m-wrap {{ flex:1; min-width:0; overflow:hidden; display:flex; align-items:center; }}
  #m {{ display:inline-block; width:max-content; flex-shrink:0; font-size:15.5px; white-space:nowrap; }}
  .katex-display {{ margin:0 !important; }}
</style></head>
<body>
  <div class="bar"><span class="tag">ĐỀ BÀI</span><div class="m-wrap"><div id="m"></div></div></div>
  <script src="{katex_js}"></script>
  <script src="{renderer_js}"></script>
  <script>
    const d = {prob_payload};
    function fitProb() {{
      const el = document.getElementById('m');
      el.innerHTML = window.MathRenderer.renderLatexToHtml(d.problemLatex, false);
      let fs = 15.5;
      while (fs > 8) {{
        el.style.fontSize = fs + 'px';
        const r = el.getBoundingClientRect();
        if (r.width <= 586 && r.height <= 44) break;
        fs -= 0.5;
      }}
    }}
    if (document.fonts && document.fonts.ready) {{
      document.fonts.ready.then(fitProb);
    }} else {{
      window.addEventListener('load', fitProb);
    }}
  </script>
</body></html>"""
        with open(prob_html, 'w', encoding='utf-8') as f:
            f.write(html_p)
        subprocess.run([
            CHROME_EXE, '--headless=new', '--disable-gpu', '--hide-scrollbars',
            '--force-device-scale-factor=1', '--window-size=692,52', '--virtual-time-budget=1200',
            f'--screenshot={prob_png}', 'file:///' + prob_html.replace(os.sep, '/')
        ], check=True)
        prob_cards[ep['id']] = Image.open(prob_png).convert('RGB').crop((0, 0, 692, 52))

        # 2. Each Step Card: render BOTH base card (without equation) & full card (with KaTeX equation)
        # so left-to-right chalk writing wipe reveals the exact real KaTeX equation smoothly!
        for s_idx, st in enumerate(steps):
            step_data = json.dumps({
                'kicker': f"BƯỚC {st['stepIndex']}/{len(steps)}: {str(st.get('actionTag') or st['title']).upper()}",
                'transition': st.get('transitionLabel', '') if s_idx > 0 else '',
                'latex': st['latex'],
                'explanation': st['explanation'],
            }, ensure_ascii=False)

            for variant in ('empty', 'full'):
                hide_eq_css = 'visibility:hidden;' if variant == 'empty' else ''
                out_png = os.path.join(CARDS_DIR, f"{ep['id']}_s{s_idx}_{variant}.png")
                out_html = os.path.join(CARDS_DIR, f"{ep['id']}_s{s_idx}_{variant}.html")
                html_s = f"""<!DOCTYPE html>
<html><head><meta charset="utf-8">
<link rel="stylesheet" href="{katex_css}">
<style>
  * {{ box-sizing: border-box; }}
  html, body {{ margin:0; padding:0; width:692px; height:210px; overflow:hidden; background:#0d1424; color:#f8fafc; font-family:"Segoe UI",system-ui,sans-serif; }}
  .card {{ width:692px; height:210px; border-radius:12px; background:#121c30; border:2px solid #3b82f6; padding:10px 16px; display:flex; flex-direction:column; justify-content:space-between; overflow:hidden; }}
  .kicker {{ font-size:11.5px; font-weight:800; color:#38bdf8; letter-spacing:0.3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }}
  .trans {{ font-size:11.5px; font-weight:700; color:#fbbf24; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }}
  .eq-wrap {{ flex:1; display:flex; align-items:center; justify-content:flex-start; overflow:hidden; padding:2px 0; {hide_eq_css} }}
  #eq {{ display:inline-block; width:max-content; flex-shrink:0; font-size:17.5px; white-space:nowrap; }}
  .katex-display {{ display:inline-block !important; width:max-content !important; margin:0 !important; overflow:visible !important; text-align:left !important; }}
  .katex-display > .katex {{ display:inline-block !important; width:max-content !important; text-align:left !important; white-space:nowrap !important; }}
  .exp {{ font-size:12.5px; color:#cbd5e1; line-height:19px; max-height:39px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }}
  .exp strong {{ color:#ffffff; }}
  .hl-transform {{ color:#fbbf24 !important; background:rgba(245,158,11,0.18); border-bottom:2px dashed #f59e0b; border-radius:5px; padding:1px 4px; }}
  .hl-result {{ color:#34d399 !important; background:rgba(16,185,129,0.18); border-bottom:2px solid #10b981; border-radius:5px; padding:1px 4px; }}
  .hl-applied {{ color:#38bdf8 !important; background:rgba(56,189,248,0.18); border-radius:5px; padding:1px 4px; }}
  .hl-cancel {{ position:relative; display:inline-block; color:#f87171 !important; background:rgba(239,68,68,0.15); border-radius:5px; padding:0 4px; text-decoration:line-through; text-decoration-color:#ef4444; text-decoration-thickness:2.4px; }}
  .hl-move {{ color:#c084fc !important; background:rgba(192,132,252,0.18); border-bottom:2px dotted #c084fc; border-radius:5px; padding:1px 4px; }}
</style></head>
<body>
  <div class="card">
    <div>
      <div class="kicker" id="kk"></div>
      <div class="trans" id="tr"></div>
    </div>
    <div class="eq-wrap"><div id="eq"></div></div>
    <div class="exp" id="ex"></div>
  </div>
  <script src="{katex_js}"></script>
  <script src="{renderer_js}"></script>
  <script>
    const d = {step_data};
    document.getElementById('kk').textContent = d.kicker;
    const trEl = document.getElementById('tr');
    if (d.transition) {{
      trEl.innerHTML = '-&gt; ' + window.MathRenderer.renderMixedTextToHtml(d.transition);
    }} else {{
      trEl.style.display = 'none';
    }}
    const eqEl = document.getElementById('eq');
    eqEl.innerHTML = window.MathRenderer.renderLatexToHtml(d.latex, true);
    document.getElementById('ex').innerHTML = window.MathRenderer.renderMixedTextToHtml(d.explanation);

    function fitStepEq() {{
      const maxW = 644;
      const maxH = 98;
      let fs = 17.5;
      while (fs >= 7.5) {{
        eqEl.style.fontSize = fs + 'px';
        const kSpan = eqEl.querySelector('.katex-html') || eqEl.querySelector('.katex') || eqEl;
        const r = kSpan.getBoundingClientRect();
        const w = Math.max(r.width, eqEl.scrollWidth, kSpan.scrollWidth);
        const h = Math.max(r.height, eqEl.scrollHeight, kSpan.scrollHeight);
        if (w <= maxW && h <= maxH) break;
        fs -= 0.5;
      }}
    }}
    if (document.fonts && document.fonts.ready) {{
      document.fonts.ready.then(fitStepEq);
    }} else {{
      window.addEventListener('load', fitStepEq);
    }}
  </script>
</body></html>"""
                with open(out_html, 'w', encoding='utf-8') as f:
                    f.write(html_s)
                subprocess.run([
                    CHROME_EXE, '--headless=new', '--disable-gpu', '--hide-scrollbars',
                    '--force-device-scale-factor=1', '--window-size=692,210', '--virtual-time-budget=1200',
                    f'--screenshot={out_png}', 'file:///' + out_html.replace(os.sep, '/')
                ], check=True)

            empty_im = Image.open(os.path.join(CARDS_DIR, f"{ep['id']}_s{s_idx}_empty.png")).convert('RGB').crop((0, 0, 692, 210))
            full_im = Image.open(os.path.join(CARDS_DIR, f"{ep['id']}_s{s_idx}_full.png")).convert('RGB').crop((0, 0, 692, 210))
            step_cards[(ep['id'], s_idx)] = (empty_im, full_im)

    return prob_cards, step_cards


def wrap_plain_vi(draw, text, font, max_w):
    words = str(text).split()
    lines, cur = [], ''
    for w in words:
        test = (cur + ' ' + w).strip()
        bbox = draw.textbbox((0, 0), test, font=font)
        if bbox[2] - bbox[0] <= max_w or not cur:
            cur = test
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def google_tts_mp3_bytes(text: str) -> bytes:
    words = text.split()
    chunks, cur = [], ''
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
        url = 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=vi&q=' + urllib.parse.quote(ch)
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        out.extend(urllib.request.urlopen(req, timeout=10).read())
    return bytes(out)


async def synth_mp3(text: str, out_mp3: str, sem: asyncio.Semaphore):
    if os.path.exists(out_mp3) and os.path.getsize(out_mp3) > 500:
        return
    async with sem:
        async def _once():
            comm = edge_tts.Communicate(text, VOICE)
            buf = bytearray()
            async for msg in comm.stream():
                if msg['type'] == 'audio':
                    buf.extend(msg['data'])
            return bytes(buf)

        for _ in range(2):
            try:
                data = await asyncio.wait_for(_once(), timeout=6.0)
                if len(data) > 500:
                    with open(out_mp3, 'wb') as f:
                        f.write(data)
                    return
            except Exception:
                await asyncio.sleep(0.15)

        data = await asyncio.to_thread(google_tts_mp3_bytes, text)
        if len(data) > 500:
            with open(out_mp3, 'wb') as f:
                f.write(data)
            return
    raise RuntimeError(f"Failed TTS for: {text[:40]}")


def mp3_to_pcm16(mp3_path: str) -> np.ndarray:
    pcm_path = mp3_path + '.pcm'
    if not os.path.exists(pcm_path) or os.path.getsize(pcm_path) < 100:
        subprocess.run([
            'ffmpeg', '-y', '-loglevel', 'error',
            '-i', mp3_path,
            '-f', 's16le', '-acodec', 'pcm_s16le', '-ar', str(SR), '-ac', '1',
            pcm_path
        ], check=True)
    return np.fromfile(pcm_path, dtype=np.int16)


def draw_visual_diagram(draw: ImageDraw.ImageDraw, mode: str, bx: int, by: int, bw: int, bh: int, t: float, step_ratio: float, wprog: float):
    draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=12, fill=(10, 17, 30), outline=(34, 52, 78), width=2)
    cx = bx + bw // 2
    cy = by + int(bh * 0.56)

    if mode == 'identity':
        draw.text((bx + 18, by + 14), 'MÔ HÌNH KHỬ CĂN & HIỆU HAI BÌNH PHƯƠNG (A - B)(A + B)', font=F_KICKER, fill=(56, 189, 248))
        a, b = 128, 64
        gap = int(8 + 18 * step_ratio + 4 * math.sin(t * 2.0))
        ox = cx - (a + b + gap) // 2
        oy = by + 68
        blocks = [
            (ox, oy, a, a, (20, 62, 96), (56, 189, 248), 'A²'),
            (ox + a + gap, oy, b, a, (72, 52, 16), (251, 191, 36), '+AB'),
            (ox, oy + a + gap, a, b, (72, 24, 28), (248, 113, 113), '−AB'),
            (ox + a + gap, oy + a + gap, b, b, (16, 68, 52), (52, 211, 153), '−B²'),
        ]
        for x, y, rw, rh, fill, outl, lbl in blocks:
            draw.rounded_rectangle([x, y, x + rw, y + rh], radius=8, fill=fill, outline=outl, width=2)
            tb = draw.textbbox((0, 0), lbl, font=F_TITLE)
            draw.text((x + (rw - (tb[2] - tb[0])) // 2, y + (rh - (tb[3] - tb[1])) // 2 - 2), lbl, font=F_TITLE, fill=(248, 250, 252))
        draw.text((bx + 36, by + bh - 36), '(√A − √B)(√A + √B)  =  (√A)² − (√B)²  =  A − B  (Mất sạch dấu căn!)', font=F_MATH_SM, fill=(52, 211, 153))

    elif mode == 'eigen':
        draw.text((bx + 18, by + 14), 'TRỤC BẤT BIẾN VECTOR RIÊNG & CHÉO HÓA Aⁿ = P·Dⁿ·P⁻¹', font=F_KICKER, fill=(56, 189, 248))
        draw.line([(bx + 30, cy), (bx + bw - 30, cy)], fill=(71, 85, 105), width=2)
        draw.line([(cx, by + 48), (cx, by + bh - 26)], fill=(71, 85, 105), width=2)
        rot = (1.0 - 0.82 * step_ratio) * 0.55 + 0.1 * math.sin(t * 1.4)
        rx_e, ry_e = 148, 76
        pts = []
        for deg in range(0, 360, 6):
            rad = math.radians(deg)
            ex, ey = rx_e * math.cos(rad), ry_e * math.sin(rad)
            px = cx + int(ex * math.cos(rot) - ey * math.sin(rot))
            py = cy - int(ex * math.sin(rot) + ey * math.cos(rot))
            pts.append((px, py))
        draw.polygon(pts, outline=(56, 189, 248), width=3)
        v1x, v1y = cx + int((rx_e + 18) * math.cos(rot)), cy - int((rx_e + 18) * math.sin(rot))
        v2x, v2y = cx + int(-(ry_e + 18) * math.sin(rot)), cy - int((ry_e + 18) * math.cos(rot))
        draw.line([(cx, cy), (v1x, v1y)], fill=(52, 211, 153), width=4)
        draw.line([(cx, cy), (v2x, v2y)], fill=(251, 191, 36), width=4)
        draw.ellipse([v1x - 6, v1y - 6, v1x + 6, v1y + 6], fill=(52, 211, 153))
        draw.ellipse([v2x - 6, v2y - 6, v2x + 6, v2y + 6], fill=(251, 191, 36))
        draw.text((v1x - 42, v1y - 24), 'v₁ (λ₁ⁿ)', font=F_MATH_SM, fill=(52, 211, 153))
        draw.text((v2x + 10, v2y - 10), 'v₂ (λ₂ⁿ)', font=F_MATH_SM, fill=(251, 191, 36))

    elif mode == 'ode':
        draw.text((bx + 18, by + 14), 'TRƯỜNG HƯỚNG VI PHÂN & QUỸ ĐẠO NGHIỆM LAPLACE y(t)', font=F_KICKER, fill=(56, 189, 248))
        ox = bx + 42
        draw.line([(bx + 24, cy), (bx + bw - 24, cy)], fill=(71, 85, 105), width=2)
        draw.line([(ox, by + 48), (ox, by + bh - 26)], fill=(71, 85, 105), width=2)
        span = bw - 76
        for gx in range(18, span, 36):
            for gy in range(-2, 3):
                tv = (gx / span) * 5.0
                yv = gy * 0.45
                sl = -0.45 * yv + 0.8 * math.cos(1.8 * tv)
                ang = math.atan(sl * 0.5)
                px, py = ox + gx, cy - int(yv * 115)
                dx, dy = int(9 * math.cos(ang)), int(9 * math.sin(ang))
                draw.line([(px - dx, py + dy), (px + dx, py - dy)], fill=(71, 95, 125), width=2)
        reveal = max(0.18, min(1.0, 0.2 + 0.8 * (step_ratio * 0.8 + 0.2 * wprog)))
        curve_pts = []
        for i in range(0, int(span * reveal), 3):
            tv = (i / span) * 5.0
            yv = 0.85 * math.exp(-0.28 * tv) * math.cos(2.3 * tv - t * 0.9)
            curve_pts.append((ox + i, cy - int(yv * 118)))
        if len(curve_pts) >= 2:
            draw.line(curve_pts, fill=(52, 211, 153), width=4)
            tx, ty = curve_pts[-1]
            draw.ellipse([tx - 6, ty - 6, tx + 6, ty + 6], fill=(251, 191, 36))

    else:
        n_rects = int(6 + step_ratio * 14)
        draw.text((bx + 18, by + 14), f'DIỆN TÍCH TÍCH PHÂN & PHÂN RÃ TỪNG PHẦN (n = {n_rects})', font=F_KICKER, fill=(56, 189, 248))
        ox, oy = bx + 42, by + bh - 44
        span, sy = bw - 82, bh - 118
        draw.line([(bx + 24, oy), (bx + bw - 24, oy)], fill=(71, 85, 105), width=2)
        draw.line([(ox, by + 48), (ox, by + bh - 24)], fill=(71, 85, 105), width=2)

        def fn(u):
            return 0.28 + 0.52 * math.sin(u * math.pi * 0.92) + 0.14 * u

        a, b = 0.06, 0.94
        du = (b - a) / n_rects
        for k in range(n_rects):
            um = a + (k + 0.5) * du
            rx0 = ox + int((a + k * du) * span)
            rx1 = ox + int((a + (k + 1) * du) * span) - 2
            ry0 = oy - int(fn(um) * sy)
            draw.rectangle([rx0, ry0, max(rx0 + 2, rx1), oy], fill=(16, 78, 60), outline=(52, 211, 153), width=1)
        cpts = [(ox + int((i / 100) * span), oy - int(fn(i / 100) * sy)) for i in range(101)]
        draw.line(cpts, fill=(251, 191, 36), width=3)


def render_cinema_frame(ep, example, prob_im, step_cards_map, step_idx: int, wprog: float, sim_t: float, total_prog: float) -> np.ndarray:
    img = Image.fromarray(BACKDROP_RGB.copy())
    draw = ImageDraw.Draw(img)

    steps = example['steps']
    total_steps = len(steps)
    cur_step = steps[step_idx]
    step_ratio = step_idx / max(1, total_steps - 1)

    # Top Studio Bar
    draw.rectangle([0, 0, W, 54], fill=(15, 23, 42))
    draw.rounded_rectangle([22, 12, 214, 42], radius=7, fill=(23, 45, 84), outline=(59, 130, 246), width=1)
    draw.text((34, 18), ep['badge'], font=F_KICKER, fill=(96, 165, 250))
    draw.text((230, 16), ep['title'], font=F_BRAND, fill=(248, 250, 252))

    draw.rectangle([0, 54, W, 58], fill=(30, 41, 59))
    draw.rectangle([0, 54, int(W * total_prog), 58], fill=(59, 130, 246))

    # Left Animated Visual Diagram + Telemetry
    draw_visual_diagram(draw, ep['visMode'], 24, 72, 516, 422, sim_t, step_ratio, wprog)
    draw.rounded_rectangle([24, 506, 274, 558], radius=10, fill=(17, 26, 44), outline=(38, 56, 84), width=1)
    draw.text((40, 523), f"TIẾN ĐỘ: Bước {step_idx + 1} / {total_steps}", font=F_SEMI, fill=(226, 232, 240))
    draw.rounded_rectangle([288, 506, 540, 558], radius=10, fill=(17, 26, 44), outline=(38, 56, 84), width=1)
    draw.text((304, 523), "GIỌNG GIẢNG: Thầy Nam Minh", font=F_SEMI, fill=(52, 211, 153))

    # Right Column: REAL KaTeX Problem Banner + REAL KaTeX Step Spotlight Card!
    rx, ry, rw = 564, 72, 692
    img.paste(prob_im, (rx, ry))

    cy0 = ry + 60
    empty_card, full_card = step_cards_map[(ep['id'], step_idx)]
    img.paste(empty_card, (rx, cy0))
    reveal_w = max(2, int(692 * wprog))
    img.paste(full_card.crop((0, 0, reveal_w, 210)), (rx, cy0))

    # Rhythm Strip Card
    ry_rhy = cy0 + 218
    draw.rounded_rectangle([rx, ry_rhy, rx + rw, ry_rhy + 76], radius=12, fill=(15, 23, 42), outline=(37, 99, 235), width=1)
    draw.text((rx + 18, ry_rhy + 10), "CÁC NHỊP BIẾN ĐỔI TRONG ĐÁP ÁN", font=F_KICKER, fill=(56, 189, 248))
    draw.text((rx + rw - 110, ry_rhy + 10), f"NHỊP {step_idx + 1} / {total_steps}", font=F_KICKER, fill=(148, 163, 184))

    for i, st in enumerate(steps):
        bx_c = rx + 18 + i * 56
        by_c = ry_rhy + 34
        if bx_c + 48 > rx + rw - 12:
            break
        if i < step_idx:
            fill_c, out_c, txt_c = (16, 62, 48), (16, 185, 129), (52, 211, 153)
        elif i == step_idx:
            fill_c, out_c, txt_c = (37, 99, 235), (147, 197, 253), (255, 255, 255)
        else:
            fill_c, out_c, txt_c = (30, 41, 59), (51, 65, 85), (148, 163, 184)
        draw.rounded_rectangle([bx_c, by_c, bx_c + 46, by_c + 30], radius=7, fill=fill_c, outline=out_c, width=2)
        draw.text((bx_c + 13, by_c + 5), f"B{st['stepIndex']}", font=F_KICKER, fill=txt_c)

    # Checklist Card
    ry_chk = ry_rhy + 86
    draw.rounded_rectangle([rx, ry_chk, rx + rw, 558], radius=12, fill=(15, 23, 42), outline=(30, 41, 59), width=1)
    win_start = max(0, min(step_idx - 1, max(0, total_steps - 3)))
    for row_i, st in enumerate(steps[win_start:win_start + 3]):
        real_i = win_start + row_i
        ly = ry_chk + 11 + row_i * 27
        clean_title = st['title'].replace('$', '').replace('^2', '²').replace('^3', '³')
        if real_i < step_idx:
            col, txt = (52, 211, 153), f"[XONG] Bước {st['stepIndex']}: {clean_title}"
        elif real_i == step_idx:
            col, txt = (96, 165, 250), f"[ĐANG GIẢI] Bước {st['stepIndex']}: {clean_title}"
        else:
            col, txt = (148, 163, 184), f"• Bước {st['stepIndex']}: {clean_title}"
        tb_c = draw.textbbox((0, 0), txt, font=F_SEMI)
        if tb_c[2] - tb_c[0] > rw - 36:
            while len(txt) > 10 and (draw.textbbox((0, 0), txt + '...', font=F_SEMI)[2] > rw - 36):
                txt = txt[:-1]
            txt = txt.rstrip() + '...'
        draw.text((rx + 18, ly), txt, font=F_SEMI, fill=col)

    # Bottom Movie Subtitle Box
    draw.rounded_rectangle([24, 574, W - 24, 698], radius=14, fill=(13, 19, 33), outline=(38, 54, 82), width=2)
    sub_lines = wrap_plain_vi(draw, cur_step['narrationText'], F_SUB, W - 120)
    for si, sln in enumerate(sub_lines[:3]):
        tb = draw.textbbox((0, 0), sln, font=F_SUB)
        sw = tb[2] - tb[0]
        y_off = 594 + si * 29 if len(sub_lines) >= 3 else 606 + si * 30
        draw.text(((W - sw) // 2, y_off), sln, font=F_SUB, fill=(248, 250, 252))

    return np.asarray(img)


async def build_all():
    manifest = []
    sem = asyncio.Semaphore(10)

    loaded_eps = []
    tts_tasks = []
    for ep in EPISODES:
        fpath = os.path.join(ROOT_DIR, ep['file'])
        formulas = JSDataParser(open(fpath, encoding='utf-8').read(), ep['file']).parse_formulas_array()
        formula = next(f for f in formulas if f['id'] == ep['formulaId'])
        example = formula['workedExamples'][ep['exampleIdx']]
        steps = example['steps']

        intro_text = f"{ep['title']}. {re.sub(r'[$*`]', '', example['problemStatement'])}"
        intro_mp3 = os.path.join(TMP_DIR, f"{ep['id']}_intro.mp3")
        tts_tasks.append(synth_mp3(intro_text, intro_mp3, sem))

        for s_idx, st in enumerate(steps):
            mp3_p = os.path.join(TMP_DIR, f"{ep['id']}_s{s_idx + 1}.mp3")
            tts_tasks.append(synth_mp3(st['narrationText'], mp3_p, sem))

        loaded_eps.append((ep, formula, example, steps, intro_mp3))

    await asyncio.gather(*tts_tasks)
    print("Đang kết xuất các khung công thức Toán KaTeX thật 100% qua Headless Chrome...")
    prob_cards, step_cards = render_katex_cards_via_chrome(loaded_eps)
    print("Xong 100% khung KaTeX sắc nét! Bắt đầu ghép video HD 1280x720...")

    for ep, formula, example, steps, intro_mp3 in loaded_eps:
        print(f"=== Đang dựng {ep['badge']}: {ep['title']} ({len(steps)} bước) ===")

        master_pcm = []
        step_timings = []
        cur_sample = 0
        pause_samples = int(0.35 * SR)

        intro_pcm = mp3_to_pcm16(intro_mp3)
        intro_dur = (len(intro_pcm) + pause_samples) / SR
        master_pcm.append(intro_pcm)
        master_pcm.append(np.zeros(pause_samples, dtype=np.int16))
        cur_sample += len(intro_pcm) + pause_samples

        chapters_meta = [[0.0, f"0:00 — Đề bài: {example['title']}"]]

        for s_idx, st in enumerate(steps):
            mp3_p = os.path.join(TMP_DIR, f"{ep['id']}_s{s_idx + 1}.mp3")
            pcm = mp3_to_pcm16(mp3_p)
            start_sec = cur_sample / SR
            mm, ss = int(start_sec) // 60, int(start_sec) % 60
            chapters_meta.append([round(start_sec, 2), f"{mm}:{ss:02d} — Bước {st['stepIndex']}: {st['title']}"])
            dur_sec = (len(pcm) + pause_samples) / SR
            step_timings.append((s_idx, start_sec, dur_sec))
            master_pcm.append(pcm)
            master_pcm.append(np.zeros(pause_samples, dtype=np.int16))
            cur_sample += len(pcm) + pause_samples

        full_pcm = np.concatenate(master_pcm)
        total_sec = len(full_pcm) / SR
        wav_path = os.path.join(TMP_DIR, f"{ep['id']}_master.wav")
        with wave.open(wav_path, 'wb') as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(SR)
            wf.writeframes(full_pcm.tobytes())

        out_mp4_abs = os.path.join(ROOT_DIR, ep['mp4'])
        total_frames = int(math.ceil(total_sec * FPS))

        ff_cmd = [
            'ffmpeg', '-y', '-loglevel', 'error',
            '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
            '-i', wav_path,
            '-c:v', 'libvpx', '-b:v', '1800k', '-crf', '22', '-deadline', 'realtime', '-cpu-used', '5', '-pix_fmt', 'yuv420p',
            '-c:a', 'libopus', '-b:a', '128k',
            '-shortest',
            out_mp4_abs
        ]
        proc = subprocess.Popen(ff_cmd, stdin=subprocess.PIPE)

        last_key = None
        cached_frame = None
        for f_idx in range(total_frames):
            t_sec = f_idx / FPS
            if t_sec < intro_dur:
                s_idx = 0
                wprog = min(1.0, (t_sec / max(0.5, intro_dur)) * 0.6)
            else:
                s_idx = len(steps) - 1
                wprog = 1.0
                for idx_s, st_start, st_dur in step_timings:
                    if st_start <= t_sec < st_start + st_dur:
                        s_idx = idx_s
                        write_window = min(st_dur * 0.62, 3.0)
                        wprog = min(1.0, (t_sec - st_start) / max(0.4, write_window))
                        break

            anim_tick = f_idx // 2
            key = (s_idx, round(wprog, 2), anim_tick)
            if key != last_key:
                cached_frame = render_cinema_frame(
                    ep, example, prob_cards[ep['id']], step_cards, s_idx, wprog, t_sec, f_idx / max(1, total_frames)
                ).tobytes()
                last_key = key
            proc.stdin.write(cached_frame)

        proc.stdin.close()
        proc.wait()
        if proc.returncode != 0:
            raise RuntimeError(f"FFmpeg failed on {ep['id']}")

        poster_rel = ep['mp4'].replace('.webm', '_poster.png')
        poster_abs = os.path.join(ROOT_DIR, poster_rel)
        poster_arr = render_cinema_frame(ep, example, prob_cards[ep['id']], step_cards, len(steps) - 1, 1.0, 1.2, 0.9)
        Image.fromarray(poster_arr).save(poster_abs)

        sz_mb = os.path.getsize(out_mp4_abs) / (1024 * 1024)
        mm_tot, ss_tot = int(total_sec) // 60, int(total_sec) % 60
        print(f"  -> XONG {ep['mp4']} ({mm_tot}:{ss_tot:02d}, {sz_mb:.2f} MB)")

        manifest.append({
            'courseId': ep['id'],
            'src': './' + ep['mp4'],
            'poster': './' + poster_rel,
            'badge': ep['badge'],
            'title': ep['title'],
            'durationLabel': f"{mm_tot}:{ss_tot:02d}",
            'formulaId': ep['formulaId'],
            'chapters': chapters_meta,
        })

    js_out = (
        "// Tự động sinh bởi scripts/render_mp4_lectures.py\n"
        "window.MP4_SHOWCASE_LECTURES = "
        + json.dumps(manifest, ensure_ascii=False, indent=2)
        + ";\n"
    )
    with open(os.path.join(ROOT_DIR, 'src', 'data', 'mp4-lectures.js'), 'w', encoding='utf-8') as f:
        f.write(js_out)
    print("HOÀN TẤT DỰNG 4 TẬP VIDEO KÈM CÔNG THỨC KATEX THẬT 100%!")


if __name__ == '__main__':
    asyncio.run(build_all())
