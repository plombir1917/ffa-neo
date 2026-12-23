"""Единая цветокоррекция фото академии: приглушённая зелень и небо, живая кожа, фирменный фиолетовый не трогаем.
Запуск из корня проекта: python scripts/grade.py (нужны Pillow и numpy). Пишет public/images/photo-*-{V}.jpg"""
from PIL import Image, ImageOps, ImageFilter
import numpy as np

# E — снимки, улучшенные владельцем в ChatGPT 22.12.2026; 2x — они же, увеличенные вдвое
# (Real-ESRGAN пополам с обычным увеличением, чтобы лица не становились пластиковыми) для мониторов 2560+;
# исходники съёмки лежат в docs/photos-original
E, P = 'docs/photos-enhanced/2x/', 'public/images/'
V = 'v3'  # поднять при замене фото: иначе браузеры и CDN покажут старое из кеша
# имя: (исходник, экспозиция, насыщенность зелени, насыщенность неба)
SRC = {
    'day': (E + 'day.jpg', 1.0, .80, .95),
    'talk': (E + 'talk.jpg', 1.05, .72, .9),
    'board': (E + 'board.jpg', 1.0, .74, .95),
    'cup': (E + 'cup.jpg', 1.06, .80, .95),
    'smile': (E + 'smile.jpg', 1.0, .78, .85),
    'team': (E + 'team.jpg', 1.05, .74, .95),
    'head': (P + 'main-coach.jpg', 1.0, .75, .9),
}

def band(h, a, b, soft=14):
    return np.clip(np.minimum((h - a) / soft + 1, (b - h) / soft + 1), 0, 1)

for name, (src, ev, green, sky) in SRC.items():
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    im.thumbnail((3072, 3072), Image.LANCZOS)
    h, s, v = [c.astype(float) for c in np.moveaxis(np.asarray(im.convert('HSV')), 2, 0)]
    deg = h * 360 / 255
    g, b = band(deg, 72, 165), band(deg, 185, 226, 8)
    w = np.clip((s - 18) / 45, 0, 1)                      # почти белое и серое не трогаем, иначе крапинки
    g, b = g * w, b * w
    s *= 1 - g * (1 - green)
    s *= 1 - b * (1 - sky)
    v *= 1 - g * .10
    a = np.asarray(Image.fromarray(np.stack([h, np.clip(s, 0, 255), np.clip(v, 0, 255)], 2).astype('uint8'), 'HSV').convert('RGB')).astype(float) / 255
    a = np.clip(a * ev, 0, 1)
    a = a + .06 * (a * a * (3 - 2 * a) - a) * 2          # мягкий контраст
    lum = a.mean(2, keepdims=True)
    a = a + (1 - lum) ** 3 * np.array([.012, .0, .030])  # тени чуть в фиолетовый
    out = Image.fromarray((np.clip(a, 0, 1) * 255).astype('uint8'))
    out.save(f'{P}photo-{name}-{V}.jpg', quality=88, optimize=True, progressive=True)
    print(name, out.size)
