#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Bộ dựng 4 Tập Video Minh Họa Thực Chiến HD 1280x720 (.mp4) KÈM GIỌNG GIẢNG TIẾNG VIỆT (vi-VN-NamMinhNeural)
Mỗi video giải chi tiết từng bước trong đáp án (có đồ họa toán học động bên trái, công thức tô 5 mã màu
bên phải, danh sách tiến trình [XONG]/[ĐANG GIẢI], phụ đề dưới đáy và giọng thầy Nam Minh giải thích từng bước).
Xuất ra `videos/*.mp4` + `src/data/mp4-lectures.js` (kèm mốc thời gian từng bước để tua 1-click trên web & GitHub Pages!).
"""

import asyncio
import json
import math
import os
import re
import subprocess
import sys
import wave
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import edge_tts

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT_DIR, 'scripts'))
from validate_curriculum import JSDataParser

VIDEOS_DIR = os.path.join(ROOT_DIR, 'videos')
TMP_DIR = os.path.join(ROOT_DIR, 'audio_cache', '_mp4_build')
os.makedirs(VIDEOS_DIR, exist_ok=True)
os.makedirs(TMP_DIR, exist_ok=True)

W, H = 1280, 720
FPS = 24
SR = 24000
VOICE = 'vi-VN-NamMinhNeural'

FONT_DIR = r'C:\Windows\Fonts'
F_BRAND = ImageFont.truetype(os.path.join(FONT_DIR, 'segoeuib.ttf'), 16)
F_TITLE = ImageFont.truetype(os.path.join(FONT_DIR, 'segoeuib.ttf'), 23)
F_KICKER = ImageFont.truetype(os.path.join(FONT_DIR, 'segoeuib.ttf'), 14)
F_REG = ImageFont.truetype(os.path.join(FONT_DIR, 'segoeui.ttf'), 15)
F_SEMI = ImageFont.truetype(os.path.join(FONT_DIR, 'seguisb.ttf'), 14)
F_SUB = ImageFont.truetype(os.path.join(FONT_DIR, 'seguisb.ttf'), 19)
F_MATH = ImageFont.truetype(os.path.join(FONT_DIR, 'cambriab.ttf'), 21)
F_MATH_SM = ImageFont.truetype(os.path.join(FONT_DIR, 'cambriab.ttf'), 15)

# 4 Tập Video Minh Họa tiêu biểu cho 4 Học phần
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

HL_PALETTE = {
    'normal': None,
    'transform': ((251, 191, 36), (62, 43, 14), False),
    'result':    ((52, 211, 153), (14, 56, 43), False),
    'applied':   ((56, 189, 248), (15, 48, 74), False),
    'cancel':    ((248, 113, 113), (66, 22, 26), True),
    'move':      ((192, 132, 252), (52, 26, 74), False),
}


def make_backdrop():
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    dist = np.sqrt((xx - 290.0) ** 2 + (yy - 320.0) ** 2)
    glow = np.clip(1.0 - dist / 460.0, 0.0, 1.0) ** 1.7
    bg = np.zeros((H, W, 3), dtype=np.uint8)
    # RGB studio dark
    bg[:, :, 0] = np.clip(11 + glow * 16, 0, 255).astype(np.uint8)
    bg[:, :, 1] = np.clip(16 + glow * 30, 0, 255).astype(np.uint8)
    bg[:, :, 2] = np.clip(27 + glow * 54, 0, 255).astype(np.uint8)
    return bg


BACKDROP_RGB = make_backdrop()


def prettify_latex(tex: str) -> str:
    if not tex:
        return ''
    s = str(tex)
    prev = ''
    while s != prev:
        prev = s
        s = re.sub(r'\\hl[TRACM]\{([^{}]*)\}', r'\1', s)

    s = re.sub(
        r'\\begin\{[pbvV]?matrix\}([\s\S]*?)\\end\{[pbvV]?matrix\}',
        lambda m: '[ ' + ' ; '.join('  '.join(c.strip() for c in r.split('&')) for r in m.group(1).split('\\\\')) + ' ]',
        s,
    )
    s = re.sub(
        r'\\begin\{cases\}([\s\S]*?)\\end\{cases\}',
        lambda m: '{ ' + ' | '.join(r.replace('&', ' ').strip() for r in m.group(1).split('\\\\')) + ' }',
        s,
    )
    for _ in range(3):
        s = re.sub(r'\\(?:d|t)?frac\{([^{}]*)\}\{([^{}]*)\}', r'(\1)/(\2)', s)
        s = re.sub(r'\\sqrt\[([^{}\]]*)\]\{([^{}]*)\}', r'√[\1](\2)', s)
        s = re.sub(r'\\sqrt\{([^{}]*)\}', r'√(\1)', s)
        for cmd in ('text', 'operatorname', 'mathbb', 'mathcal', 'big', 'Big', 'left', 'right'):
            s = re.sub(rf'\\{cmd}\{{([^{{}}]*)\}}', r'\1', s)

    repls = [
        ('\\infty', '∞'), ('\\pm', '±'), ('\\mp', '∓'), ('\\cdot', '·'), ('\\times', '×'),
        ('\\neq', '≠'), ('\\ne', '≠'), ('\\leq', '≤'), ('\\le', '≤'), ('\\geq', '≥'), ('\\ge', '≥'),
        ('\\iff', '⇔'), ('\\Leftrightarrow', '⇔'), ('\\Rightarrow', '⇒'), ('\\implies', '⇒'),
        ('\\to', '→'), ('\\rightarrow', '→'), ('\\mapsto', '↦'), ('\\in', '∈'),
        ('\\int', '∫'), ('\\sum', '∑'), ('\\partial', '∂'), ('\\nabla', '∇'),
        ('\\alpha', 'α'), ('\\beta', 'β'), ('\\gamma', 'γ'), ('\\Delta', 'Δ'),
        ('\\lambda', 'λ'), ('\\mu', 'μ'), ('\\pi', 'π'), ('\\varphi', 'φ'), ('\\omega', 'ω'),
        ('\\ln', 'ln'), ('\\log', 'log'), ('\\sin', 'sin'), ('\\cos', 'cos'), ('\\tan', 'tan'),
        ('\\lim', 'lim'), ('\\det', 'det'), ('\\left', ''), ('\\right', ''),
        ('\\big', ''), ('\\Big', ''), ('\\,', ' '), ('\\;', ' '), ('\\quad', '  '), ('\\qquad', '  '),
    ]
    for k, v in repls:
        s = s.replace(k, v)

    sup_map = {'0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', 'n': 'ⁿ', '-': '⁻', '+': '⁺'}
    s = re.sub(r'\^\{([0-9n+-]+)\}', lambda m: ''.join(sup_map.get(c, c) for c in m.group(1)), s)
    s = re.sub(r'\^([0-9n])', lambda m: sup_map.get(m.group(1), '^' + m.group(1)), s)
    s = re.sub(r'\{([^{}]*)\}', r'\1', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return s


def tokenize_colored_latex(latex: str):
    macros = {
        '\\hlT{': 'transform',
        '\\hlR{': 'result',
        '\\hlA{': 'applied',
        '\\hlC{': 'cancel',
        '\\hlM{': 'move',
    }
    tokens = []
    i = 0
    n = len(latex)
    buf = []

    def flush():
        if buf:
            p = prettify_latex(''.join(buf))
            if p:
                tokens.append((p, 'normal'))
            buf.clear()

    while i < n:
        matched = None
        for pref in macros:
            if latex.startswith(pref, i):
                matched = pref
                break
        if matched:
            flush()
            ctype = macros[matched]
            i += len(matched)
            depth = 1
            inner = []
            while i < n and depth > 0:
                if latex[i] == '\\' and i + 1 < n:
                    inner.append(latex[i:i + 2])
                    i += 2
                    continue
                if latex[i] == '{':
                    depth += 1
                elif latex[i] == '}':
                    depth -= 1
                    if depth == 0:
                        i += 1
                        break
                inner.append(latex[i])
                i += 1
            p_in = prettify_latex(''.join(inner))
            if p_in:
                tokens.append((p_in, ctype))
        else:
            buf.append(latex[i])
            i += 1
    flush()
    return tokens


def wrap_text(draw, text, font, max_w):
    clean = re.sub(r'[\$*`]', '', str(text))
    clean = prettify_latex(clean)
    words = clean.split()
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


import urllib.parse
import urllib.request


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

        for attempt in range(2):
            try:
                data = await asyncio.wait_for(_once(), timeout=6.0)
                if len(data) > 500:
                    with open(out_mp3, 'wb') as f:
                        f.write(data)
                    return
            except Exception:
                await asyncio.sleep(0.15)

        # Instant high-clarity Vietnamese fallback if Edge WebSocket throttles
        data = await asyncio.to_thread(google_tts_mp3_bytes, text)
        if len(data) > 500:
            with open(out_mp3, 'wb') as f:
                f.write(data)
            return
    raise RuntimeError(f"Failed TTS for: {text[:40]}")


def mp3_to_pcm16(mp3_path: str) -> np.ndarray:
    pcm_path = mp3_path + '.pcm'
    subprocess.run([
        'ffmpeg', '-y', '-loglevel', 'error',
        '-i', mp3_path,
        '-f', 's16le', '-acodec', 'pcm_s16le', '-ar', str(SR), '-ac', '1',
        pcm_path
    ], check=True)
    arr = np.fromfile(pcm_path, dtype=np.int16)
    return arr


def draw_visual_diagram(draw: ImageDraw.ImageDraw, mode: str, bx: int, by: int, bw: int, bh: int, t: float, step_ratio: float, wprog: float):
    # Inner dark studio box
    draw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=12, fill=(10, 17, 30), outline=(34, 52, 78), width=2)
    cx = bx + bw // 2
    cy = by + int(bh * 0.56)

    if mode == 'identity':
        draw.text((bx + 18, by + 14), 'MÔ HÌNH KHỬ CĂN & HIỆU HAI BÌNH PHƯƠNG (A - B)(A + B)', font=F_KICKER, fill=(56, 189, 248))
        a = 128
        b = 64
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
            ex = rx_e * math.cos(rad)
            ey = ry_e * math.sin(rad)
            px = cx + int(ex * math.cos(rot) - ey * math.sin(rot))
            py = cy - int(ex * math.sin(rot) + ey * math.cos(rot))
            pts.append((px, py))
        draw.polygon(pts, outline=(56, 189, 248), width=3)
        v1x = cx + int((rx_e + 18) * math.cos(rot))
        v1y = cy - int((rx_e + 18) * math.sin(rot))
        v2x = cx + int(-(ry_e + 18) * math.sin(rot))
        v2y = cy - int((ry_e + 18) * math.cos(rot))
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
                px = ox + gx
                py = cy - int(yv * 115)
                dx = int(9 * math.cos(ang))
                dy = int(9 * math.sin(ang))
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

    else:  # riemann
        n_rects = int(6 + step_ratio * 14)
        draw.text((bx + 18, by + 14), f'DIỆN TÍCH TÍCH PHÂN & PHÂN RÃ TỪNG PHẦN (n = {n_rects})', font=F_KICKER, fill=(56, 189, 248))
        ox = bx + 42
        oy = by + bh - 44
        span = bw - 82
        sy = bh - 118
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


def render_cinema_frame(ep, formula, example, step_idx: int, wprog: float, sim_t: float, total_prog: float) -> np.ndarray:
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

    # Top Progress Bar
    draw.rectangle([0, 54, W, 58], fill=(30, 41, 59))
    draw.rectangle([0, 54, int(W * total_prog), 58], fill=(59, 130, 246))

    # Left Animated Visual Diagram + Bottom Telemetry
    draw_visual_diagram(draw, ep['visMode'], 24, 74, 516, 420, sim_t, step_ratio, wprog)

    draw.rounded_rectangle([24, 506, 274, 558], radius=10, fill=(17, 26, 44), outline=(38, 56, 84), width=1)
    draw.text((40, 523), f"TIẾN ĐỘ: Bước {step_idx + 1} / {total_steps}", font=F_SEMI, fill=(226, 232, 240))
    draw.rounded_rectangle([288, 506, 540, 558], radius=10, fill=(17, 26, 44), outline=(38, 56, 84), width=1)
    draw.text((304, 523), "GIỌNG GIẢNG: Thầy Nam Minh", font=F_SEMI, fill=(52, 211, 153))

    # Right Spotlight Column
    rx, ry, rw = 564, 72, 692
    prob_str = "Đề bài: " + prettify_latex(example['problemLatex'])
    draw.text((rx, ry), prob_str[:66], font=F_TITLE, fill=(248, 250, 252))

    # Active Step Card
    cy0 = ry + 38
    ch0 = 192
    draw.rounded_rectangle([rx, cy0, rx + rw, cy0 + ch0], radius=12, fill=(18, 28, 48), outline=(59, 130, 246), width=2)
    kicker = f"BƯỚC {cur_step['stepIndex']}/{total_steps}: {str(cur_step.get('actionTag') or cur_step['title']).upper()}"
    draw.text((rx + 18, cy0 + 14), kicker[:68], font=F_KICKER, fill=(56, 189, 248))

    if step_idx > 0 and cur_step.get('transitionLabel'):
        tr = "↳ " + prettify_latex(cur_step['transitionLabel'])
        draw.text((rx + 18, cy0 + 38), tr[:74], font=F_SEMI, fill=(251, 191, 36))

    # Color-coded Equation tokens revealed left-to-right onto cropped layer
    eq_layer = Image.new('RGBA', (rw - 32, 54), (18, 28, 48, 0))
    eq_draw = ImageDraw.Draw(eq_layer)
    tokens = tokenize_colored_latex(cur_step['latex'])
    tx = 4
    for tk_text, tk_type in tokens:
        tb = eq_draw.textbbox((0, 0), tk_text, font=F_MATH)
        tw = tb[2] - tb[0]
        pal = HL_PALETTE.get(tk_type)
        if pal:
            fg, bg, strike = pal
            eq_draw.rounded_rectangle([tx - 3, 6, tx + tw + 5, 42], radius=6, fill=bg + (235,), outline=fg + (180,), width=1)
            eq_draw.text((tx + 1, 11), tk_text, font=F_MATH, fill=fg + (255,))
            if strike:
                eq_draw.line([(tx - 2, 36), (tx + tw + 4, 12)], fill=(239, 68, 68, 255), width=3)
            tx += tw + 10
        else:
            eq_draw.text((tx, 11), tk_text, font=F_MATH, fill=(248, 250, 252, 255))
            tx += tw + 6

    vis_w = max(2, int((rw - 32) * wprog))
    cropped_eq = eq_layer.crop((0, 0, vis_w, 54))
    img.paste(cropped_eq, (rx + 16, cy0 + 62), cropped_eq)

    # Concise written explanation inside step card
    exp_lines = wrap_text(draw, cur_step['explanation'], F_REG, rw - 38)
    for li, ln in enumerate(exp_lines[:2]):
        draw.text((rx + 18, cy0 + 126 + li * 23), ln, font=F_REG, fill=(203, 213, 225))

    # Rhythm Strip Card
    ry_rhy = cy0 + ch0 + 12
    draw.rounded_rectangle([rx, ry_rhy, rx + rw, ry_rhy + 82], radius=12, fill=(15, 23, 42), outline=(37, 99, 235), width=1)
    draw.text((rx + 18, ry_rhy + 12), "CÁC NHỊP BIẾN ĐỔI TRONG ĐÁP ÁN", font=F_KICKER, fill=(56, 189, 248))
    draw.text((rx + rw - 110, ry_rhy + 12), f"NHỊP {step_idx + 1} / {total_steps}", font=F_KICKER, fill=(148, 163, 184))

    for i, st in enumerate(steps):
        bx_c = rx + 18 + i * 56
        by_c = ry_rhy + 38
        if bx_c + 48 > rx + rw - 12:
            break
        if i < step_idx:
            fill_c, out_c, txt_c = (16, 62, 48), (16, 185, 129), (52, 211, 153)
        elif i == step_idx:
            fill_c, out_c, txt_c = (37, 99, 235), (147, 197, 253), (255, 255, 255)
        else:
            fill_c, out_c, txt_c = (30, 41, 59), (51, 65, 85), (148, 163, 184)
        draw.rounded_rectangle([bx_c, by_c, bx_c + 46, by_c + 32], radius=7, fill=fill_c, outline=out_c, width=2)
        draw.text((bx_c + 13, by_c + 6), f"B{st['stepIndex']}", font=F_KICKER, fill=txt_c)

    # Checklist Card ([XONG] / [ĐANG GIẢI])
    ry_chk = ry_rhy + 94
    draw.rounded_rectangle([rx, ry_chk, rx + rw, 558], radius=12, fill=(15, 23, 42), outline=(30, 41, 59), width=1)
    win_start = max(0, min(step_idx - 1, max(0, total_steps - 4)))
    for row_i, st in enumerate(steps[win_start:win_start + 4]):
        real_i = win_start + row_i
        ly = ry_chk + 12 + row_i * 30
        if real_i < step_idx:
            col = (52, 211, 153)
            txt = f"[XONG] Bước {st['stepIndex']}: {st['title']}"
        elif real_i == step_idx:
            col = (96, 165, 250)
            txt = f"[ĐANG GIẢI] Bước {st['stepIndex']}: {st['title']}"
        else:
            col = (148, 163, 184)
            txt = f"• Bước {st['stepIndex']}: {st['title']}"
        draw.text((rx + 18, ly), txt[:62], font=F_SEMI, fill=col)

    # Bottom Movie Subtitle Box
    draw.rounded_rectangle([24, 574, W - 24, 698], radius=14, fill=(13, 19, 33), outline=(38, 54, 82), width=2)
    sub_lines = wrap_text(draw, cur_step['narrationText'], F_SUB, W - 120)
    for si, sln in enumerate(sub_lines[:3]):
        tb = draw.textbbox((0, 0), sln, font=F_SUB)
        sw = tb[2] - tb[0]
        y_off = 594 + si * 29 if len(sub_lines) >= 3 else 606 + si * 30
        draw.text(((W - sw) // 2, y_off), sln, font=F_SUB, fill=(248, 250, 252))

    return np.asarray(img)


async def build_all():
    manifest = []
    sem = asyncio.Semaphore(10)

    # Pre-load all 4 episodes & synthesize all voice clips CONCURRENTLY!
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

    print(f"Đang tổng hợp song song {len(tts_tasks)} đoạn giọng giảng Tiếng Việt...")
    await asyncio.gather(*tts_tasks)
    print("Xong 100% âm thanh giọng giảng! Bắt đầu ghép hình HD 1280x720...")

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
            mm = int(start_sec) // 60
            ss = int(start_sec) % 60
            chapters_meta.append([
                round(start_sec, 2),
                f"{mm}:{ss:02d} — Bước {st['stepIndex']}: {st['title']}"
            ])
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

        # 2. Pipe khung hình RGB 1280x720 trực tiếp vào FFmpeg cùng master WAV!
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

        # Cache keyframe states (chỉ render mới 6x/giây cho chuyển động siêu mượt & build cực nhanh!)
        last_key = None
        cached_frame = None
        for f_idx in range(total_frames):
            t_sec = f_idx / FPS
            # Xác định đang ở bước nào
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

            # Quantize animation state to 12fps visual updates (doubled to 24fps stream) for fast encoding
            anim_tick = f_idx // 2
            key = (s_idx, round(wprog, 2), anim_tick)
            if key != last_key:
                cached_frame = render_cinema_frame(
                    ep, formula, example, s_idx, wprog, t_sec, f_idx / max(1, total_frames)
                ).tobytes()
                last_key = key

            proc.stdin.write(cached_frame)

        proc.stdin.close()
        proc.wait()
        if proc.returncode != 0:
            raise RuntimeError(f"FFmpeg failed on {ep['id']}")

        # Lưu thêm poster PNG sắc nét từ bước 1 để khung video không bao giờ đen trước khi bấm Play!
        poster_rel = ep['mp4'].replace('.webm', '_poster.png')
        poster_abs = os.path.join(ROOT_DIR, poster_rel)
        poster_arr = render_cinema_frame(ep, formula, example, 0, 1.0, 0.5, 0.15)
        Image.fromarray(poster_arr).save(poster_abs)

        sz_mb = os.path.getsize(out_mp4_abs) / (1024 * 1024)
        mm_tot = int(total_sec) // 60
        ss_tot = int(total_sec) % 60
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

    # Ghi manifest JS để giao diện React hiển thị Trình xem Video MP4 Thực Chiến có Mốc Tua Từng Bước!
    js_out = (
        "// Tự động sinh bởi scripts/render_mp4_lectures.py\n"
        "window.MP4_SHOWCASE_LECTURES = "
        + json.dumps(manifest, ensure_ascii=False, indent=2)
        + ";\n"
    )
    with open(os.path.join(ROOT_DIR, 'src', 'data', 'mp4-lectures.js'), 'w', encoding='utf-8') as f:
        f.write(js_out)
    print("HOÀN TẤT DỰNG 4 TẬP VIDEO MP4 MINH HỌA KÈM GIỌNG GIẢNG TIẾNG VIỆT!")


if __name__ == '__main__':
    asyncio.run(build_all())
