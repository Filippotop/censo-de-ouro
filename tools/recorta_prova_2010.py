#!/usr/bin/env python3
"""Recorta a prova branca do Recenseador (Censo Demográfico 2010, Cesgranrio) em uma imagem por questão.

Uso:  python3 tools/recorta_prova_2010.py [--pdf fontes/provas/2010-cesgranrio-recenseador-prova-branca.pdf]
                                          [--out provas/p10] [--folha pasta_das_folhas]

Como funciona:
1. pypdfium2 renderiza cada página em 170 dpi (escala 2,36). O PDF é embaralhado (extração de texto dá lixo),
   então o Tesseract (idioma por, psm 4, TSV) dá a posição das palavras.
2. O número de uma questão é uma palavra de dígitos (1 a 50) com altura de 16 a 26 px, na margem esquerda de
   uma coluna (x ≈ 67 px ou ≈ 733 px). Os números de 11, 21 e 42 o OCR não leu; estão em NUMEROS_FIXOS, com
   posição achada por OCR de recorte e conferida com a visão. O script exige 1 a 50, uma vez cada, na ordem de
   leitura (página, coluna esquerda, coluna direita, de cima para baixo).
3. A questão vai do seu número até a última tinta antes do próximo número da mesma coluna, do título de bloco
   (MATEMÁTICA, CONHECIMENTOS...) ou do rodapé. Não há questão que atravesse coluna ou página neste caderno.
4. O texto-base (questões 1 a 7) vira s001.webp: a coluna esquerda da página 3 (a partir do título "Banhos de
   mar") empilhada sobre o topo da coluna direita, até a questão 1. Os números de linha da margem (5, 10, 15...)
   ficam na imagem.
5. Marca d'água cinza-clara (PCI Concursos) é branqueada (tons ≥ 238 viram branco). Texto e figuras escuras
   ficam. WebP qualidade 80, fundo branco, margem de 8 px.
6. Grava provas/p10/qNNN.webp, s001.webp e data/provas/p10.js. O gabarito vem de fontes/provas/gabaritos.json,
   nunca daqui. Determinístico: rodar de novo dá os mesmos arquivos. Nunca edite data/provas/p10.js à mão.
Precisa de pypdfium2, Pillow, numpy e Tesseract (variável TESSERACT ou o caminho padrão abaixo).
"""
import argparse, json, os, subprocess, sys, tempfile
import numpy as np
import pypdfium2 as pdfium
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TESS = os.environ.get('TESSERACT', 'C:/Program Files/Tesseract-OCR/tesseract.exe')
ESCALA = 2.36                       # pt → px (170 dpi)
INK = 150                           # mais escuro que isto é tinta de texto/figura
WHITE_FROM = 238                    # marca d'água (~245) vira branco
PAD = 8                             # margem em px ao redor do recorte
BODY_TOP = 140                      # abaixo da régua do cabeçalho (y ≈ 127–130)
BODY_BOTTOM = 1826                  # acima do rodapé (régua y ≈ 1852; a bolinha do número da página vai de y ≈ 1830)
LCOL = (60, 698)                    # coluna esquerda (número em x ≈ 67)
RCOL = (712, 1372)                  # coluna direita (número em x ≈ 733)
NUM_L = (60, 80)                    # janela de x dos números na coluna esquerda
NUM_R = (725, 745)                  # janela de x dos números na coluna direita
BODY_PAGES = range(2, 9)            # índices 2–8 = páginas 3–9 (capa e rascunho sem questões)

EXAM_ID = 'p10'
TITLE = 'Censo 2010 · Recenseador · Prova branca'
SUB = 'Cesgranrio · Censo Demográfico 2010 · 50 questões objetivas (4 alternativas, A a D)'
ANO = 2010
DURACAO_MIN = 240                   # capa, item 11: "4 (QUATRO) HORAS"
AREAS = {
    'P': {'name': 'Língua Portuguesa', 'short': 'Português', 'a': 1, 'b': 10},
    'M': {'name': 'Matemática', 'short': 'Matemática', 'a': 11, 'b': 20},
    'A': {'name': 'Conhecimentos gerais', 'short': 'Conh. gerais', 'a': 21, 'b': 30},
    'E': {'name': 'Conhecimentos técnicos', 'short': 'Conh. técnicos', 'a': 31, 'b': 50},
}
# Capa (instruções 01 e 11), palavras da capa.
CAPA = ('Quadro da capa: Língua Portuguesa, questões 1 a 5 (1,0 ponto) e 6 a 10 (2,0 pontos); Matemática, '
        'questões 11 a 15 (1,5) e 16 a 20 (2,5); Conhecimentos Gerais, questões 21 a 25 (1,0) e 26 a 30 (2,0); '
        'Conhecimentos Técnicos, questões 31 a 35 (1,0), 36 a 40 (2,0), 41 a 45 (3,0) e 46 a 50 (4,0). '
        'Item 11: "O TEMPO DISPONÍVEL PARA ESTAS PROVAS DE QUESTÕES OBJETIVAS É DE 4 (QUATRO) HORAS, findo o qual '
        'o candidato deverá, obrigatoriamente, entregar o CARTÃO-RESPOSTA."')
# Números que o OCR não leu: (índice da página, coluna, y do topo do número em px). Conferidos com a visão.
NUMEROS_FIXOS = {11: (3, 'R', 286), 21: (5, 'L', 287), 42: (8, 'L', 782)}
SHARED = {'1-7': 's001.webp'}      # questões 1 a 7 citam o texto "Banhos de mar" (ℓ. e "parágrafos")
PDF_PADRAO = os.path.join(ROOT, 'fontes', 'provas', '2010-cesgranrio-recenseador-prova-branca.pdf')
GAB_PADRAO = os.path.join(ROOT, 'fontes', 'provas', 'gabaritos.json')
GAB_CHAVE = '2010-cesgranrio-censo-demografico'


def ocr_tsv(path):
    out = subprocess.run([TESS, path, 'stdout', '-l', 'por', '--psm', '4', 'tsv'],
                         capture_output=True, text=True, check=True).stdout
    words = []
    for line in out.splitlines()[1:]:
        f = line.split('\t')
        if len(f) == 12 and f[11].strip():
            x, y, w, h = int(f[6]), int(f[7]), int(f[8]), int(f[9])
            words.append({'t': f[11].strip(), 'x': x, 'y': y, 'w': w, 'h': h})
    return words


def find_numbers(words_by_page):
    """Lista de (n, pagina, coluna, y) na ordem de leitura."""
    cand = {}
    for pi, ws in words_by_page.items():
        for w in ws:
            if not (w['t'].isdigit() and 1 <= int(w['t']) <= 50): continue
            if not (16 <= w['h'] <= 26): continue
            if NUM_L[0] <= w['x'] <= NUM_L[1]: col = 'L'
            elif NUM_R[0] <= w['x'] <= NUM_R[1]: col = 'R'
            else: continue
            n = int(w['t'])
            cand.setdefault(n, []).append((pi, col, w['y']))
    found = {}
    for n, lst in cand.items():
        if len(lst) > 1:
            sys.exit(f'número {n} achado mais de uma vez pelo OCR: {lst}')
        found[n] = lst[0]
    for n, pos in NUMEROS_FIXOS.items():
        if n in found and found[n][0:2] != pos[0:2]:
            sys.exit(f'número {n}: OCR diz {found[n]}, posição fixa diz {pos}')
        found[n] = pos
    if sorted(found) != list(range(1, 51)):
        sys.exit(f'números de questão achados: {sorted(found)} (esperado 1 a 50)')
    order = sorted(found, key=lambda n: (found[n][0], 0 if found[n][1] == 'L' else 1, found[n][2]))
    if order != list(range(1, 51)):
        sys.exit(f'ordem de leitura errada: {order}')
    return found


def ink_bbox(arr, x0, x1, y0, y1):
    reg = arr[y0:y1, x0:x1] < INK
    rows = np.where(reg.any(axis=1))[0]
    cols = np.where(reg.any(axis=0))[0]
    if rows.size == 0: return None
    return (x0 + int(cols[0]), y0 + int(rows[0]), x0 + int(cols[-1]) + 1, y0 + int(rows[-1]) + 1)


def whiten(img):
    a = np.array(img.convert('L'))
    a[a >= WHITE_FROM] = 255
    return Image.fromarray(a, 'L')


def save_webp(img, path):
    img.convert('RGB').save(path, 'WEBP', quality=80, method=6)
    return img.size


def contact_sheets(dest, items):
    """Folhas de conferência, 4 recortes por folha (2 × 2), com o nome de cada um."""
    os.makedirs(dest, exist_ok=True)
    per = 4
    for k, i in enumerate(range(0, len(items), per), start=1):
        group = items[i:i + per]
        cell_w = 1000
        scaled = []
        for lbl, im in group:
            s = min(1.0, cell_w / im.width, 900 / im.height)
            scaled.append((lbl, im.resize((int(im.width * s), int(im.height * s)))))
        rows = [scaled[j:j + 2] for j in range(0, len(scaled), 2)]
        H = sum(max(im.height for _, im in r) + 40 for r in rows) + 10
        sheet = Image.new('RGB', (2 * cell_w + 30, H), (120, 120, 120))
        d = ImageDraw.Draw(sheet)
        y = 10
        for r in rows:
            x = 10
            for lbl, im in r:
                d.text((x + 4, y + 6), lbl, fill=(255, 255, 0))
                sheet.paste(im, (x, y + 30))
                x += cell_w + 10
            y += max(im.height for _, im in r) + 40
        sheet.save(os.path.join(dest, f'contato_p10_{k}.png'))


def write_data(img_meta, shared_meta, numeros_areas):
    gab = json.load(open(GAB_PADRAO, encoding='utf-8'))[GAB_CHAVE]
    key = {str(n): gab['key'][str(n)] for n in range(1, 51)}
    assert len(key) == 50 and all(v in 'ABCD' for v in key.values()), 'gabarito inválido'
    exam = {
        'id': EXAM_ID, 'ano': ANO, 'title': TITLE, 'sub': SUB, 'first': 1, 'last': 50,
        'dur': DURACAO_MIN, 'alts': 'ABCD', 'key': key, 'areas': AREAS,
        'img': img_meta, 'shared': shared_meta,
        'fonte': gab['fonte'], 'capa': CAPA,
    }
    head = ('/* Censo de Ouro: prova branca do Recenseador (Censo Demográfico 2010, Cesgranrio) recortada por questão.\n'
            '   GERADO por tools/recorta_prova_2010.py: não edite à mão. Gabarito: fontes/provas/gabaritos.json. */\n')
    body = ('window.DATA = window.DATA || {}; window.DATA.exams = window.DATA.exams || {};\n'
            'window.DATA.exams[' + json.dumps(EXAM_ID) + '] = ' + json.dumps(exam, ensure_ascii=False) + ';\n')
    dest = os.path.join(ROOT, 'data', 'provas', 'p10.js')
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with open(dest, 'w', encoding='utf-8', newline='\n') as f:
        f.write(head + body.replace('</', '<\\/'))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--pdf', default=PDF_PADRAO)
    ap.add_argument('--out', default=os.path.join(ROOT, 'provas', EXAM_ID))
    ap.add_argument('--folha', help='pasta para as folhas de conferência (contato_p10_N.png)')
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmp:
        pdf = pdfium.PdfDocument(a.pdf)
        pages = [pdf[i].render(scale=ESCALA).to_pil().convert('L') for i in range(len(pdf))]
        words = {}
        for i, im in enumerate(pages):
            p = os.path.join(tmp, f'p{i}.png'); im.save(p)
            words[i] = ocr_tsv(p)
    H, W = pages[0].height, pages[0].width
    print(f'páginas: {len(pages)}  tamanho: {W}×{H} px')
    arr = [np.array(im) for im in pages]

    nums = find_numbers({i: words[i] for i in BODY_PAGES})

    # Títulos de bloco (barreiras): palavras maiúsculas grandes, na mesma coluna.
    barrier = {}
    for i in BODY_PAGES:
        for w in words[i]:
            if w['t'].isupper() and w['t'].isalpha() and len(w['t']) >= 7 and w['h'] >= 22:
                col = 'L' if w['x'] < LCOL[1] else 'R'
                barrier.setdefault((i, col), []).append(w['y'])

    img_meta, boxes = {}, {}
    for n in range(1, 51):
        pi, col, y = nums[n]
        xr = LCOL if col == 'L' else RCOL
        same = [nums[m][2] for m in nums if nums[m][0] == pi and nums[m][1] == col and nums[m][2] > y]
        bar = [b for b in barrier.get((pi, col), []) if b > y + 5]
        limit = min([s - 6 for s in same] + [b - 6 for b in bar] + [BODY_BOTTOM])
        bb = ink_bbox(arr[pi], xr[0], xr[1], y, limit)
        if bb is None:
            sys.exit(f'questão {n}: região sem tinta')
        box = (max(0, bb[0] - PAD), y - PAD, min(W, bb[2] + PAD), min(H, bb[3] + PAD))
        boxes[n] = (pi, col, box)
        img = pages[pi].crop(box)
        name = f'q{n:03d}.webp'
        w, h = save_webp(whiten(img), os.path.join(a.out, name))
        img_meta[str(n)] = {'f': name, 'w': w, 'h': h}

    # Texto-base 1–7 (página 3): coluna esquerda a partir do título "Banhos de mar", e o topo da direita até a Q1.
    p3 = 2
    title = [w for w in words[p3] if w['t'] == 'Banhos']
    if not title: sys.exit('título "Banhos de mar" não achado')
    t_top = title[0]['y'] - PAD
    lb = ink_bbox(arr[p3], LCOL[0], LCOL[1], t_top + PAD, BODY_BOTTOM)
    left = pages[p3].crop((lb[0] - PAD, t_top, lb[2] + PAD, lb[3] + PAD))
    rt = ink_bbox(arr[p3], RCOL[0], RCOL[1], 165, nums[1][2] - 6)
    rb = nums[1][2] - PAD
    right = pages[p3].crop((rt[0] - PAD, rt[1] - PAD, rt[2] + PAD, rb))
    sw = max(left.width, right.width)
    sh = Image.new('L', (sw, left.height + right.height), 255)
    sh.paste(left, (0, 0)); sh.paste(right, (0, left.height))
    shared_meta = {}
    w, h = save_webp(whiten(sh), os.path.join(a.out, SHARED['1-7']))
    shared_meta['1-7'] = {'f': SHARED['1-7'], 'w': w, 'h': h}

    write_data(img_meta, shared_meta, None)

    if a.folha:
        items = [('s001 (texto-base 1-7)', whiten(sh))]
        for n in range(1, 51):
            items.append((f'q{n:02d}', Image.open(os.path.join(a.out, f'q{n:03d}.webp')).convert('RGB')))
        contact_sheets(a.folha, items)
    for n in range(1, 51):
        pi, col, (x0, y0, x1, y1) = boxes[n]
        m = img_meta[str(n)]
        print(f'q{n:02d} pág.{pi + 1} {col} y {y0}–{y1} px  {m["w"]}×{m["h"]}')
    print(f's001 texto-base 1-7  {shared_meta["1-7"]["w"]}×{shared_meta["1-7"]["h"]}')


if __name__ == '__main__':
    main()
