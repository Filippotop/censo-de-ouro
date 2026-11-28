#!/usr/bin/env python3
"""Recorta a prova FGV 2017 (Recenseador, Tipo 1 branca, Censo Agropecuário) em uma imagem por questão.

Uso:  python tools/recorta_prova_2017.py

Como funciona:
1. PyMuPDF dá a posição de cada linha de texto, imagem e desenho (tabela, quadro, régua).
2. O número de uma questão é uma linha só com dígitos, em negrito, corpo 11 pt, na margem de uma coluna
   (x = 42,6 pt na esquerda, 311,7 pt na direita). Os números têm que sair em sequência 1..40.
3. Cortes de faixa: número de questão, cabeçalho de bloco (Língua Portuguesa, Matemática,
   Conhecimentos Técnicos) e "Texto N –". A questão vai do número até a última linha antes do
   próximo corte da mesma coluna. Se o "(E)" (última alternativa) não aparece nessa faixa, a
   questão continua na coluna seguinte (ou na página seguinte) e as faixas são costuradas na vertical.
4. Figuras (imagens e desenhos: tabelas, quadros, gráficos) que caem na faixa entram na imagem.
   Régua vertical, cabeçalho e rodapé ficam de fora (o corte é feito dentro da coluna).
5. A marca d'água PCI (imagem fixa no canto inferior esquerdo de cada página) é removida da página
   em memória antes de desenhar.
6. Textos-base compartilhados (Texto 1 a 4) viram sNNN.webp; cada um cobre um intervalo de questões
   (TEXTOS). Quem está no intervalo mostra a imagem acima da questão; a imagem da questão não repete o texto.
7. Gravas provas/p17/qNNN.webp, provas/p17/sNNN.webp e data/provas/p17.js com o gabarito de
   fontes/provas/gabaritos.json (nunca chutado). Determinístico: rodar de novo dá os mesmos arquivos.

Precisa de: pymupdf (PyMuPDF) e Pillow com WebP.
"""
import json
import os
import re
import sys

import pymupdf as fitz
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PDF = os.path.join(ROOT, 'fontes', 'provas', '2017-fgv-recenseador-tipo1-branca.pdf')
GAB = os.path.join(ROOT, 'fontes', 'provas', 'gabaritos.json')
GAB_ID = '2017-fgv-censo-agropecuario'
OUT = os.path.join(ROOT, 'provas', 'p17')
DATA = os.path.join(ROOT, 'data', 'provas', 'p17.js')

# ---------------------------------------------------------------------------------------------------------------
# Metadados da prova (o que não sai do PDF). O gabarito vem de fontes/provas/gabaritos.json, nunca daqui.
EXAM_ID = 'p17'
ANO = 2017
TITLE = 'Recenseador 2017 · Censo Agropecuário (FGV)'
SUB = ('FGV Projetos · 2º PSS IBGE 2017 · Tipo 1 – Cor BRANCA · 40 questões '
       '(15 de Português, 15 de Matemática, 10 de Conhecimentos Técnicos)')
DURACAO_MIN = 240  # capa: "4 horas é o período disponível para a realização da prova"
CAPA = ('Capa do caderno: “4 horas é o período disponível para a realização da prova, já incluído o tempo para a '
        'marcação da folha de respostas da prova objetiva”. A capa não informa pontuação por questão.')
FONTE_PDF = 'fontes/provas/2017-fgv-recenseador-tipo1-branca.pdf'
AREAS = {  # chave: (nome, nome curto, primeira, última)
    'P': ('Língua Portuguesa', 'Português', 1, 15),
    'M': ('Matemática', 'Matemática', 16, 30),
    'E': ('Conhecimentos Técnicos', 'Técnicos', 31, 40),
}
# Textos-base compartilhados: (número do texto no PDF, primeira questão, última questão que o usam).
# Lidos no PDF: Q1–2 citam o Texto 1; Q3–4 o Texto 2; Q5–8 o Texto 3; Q9–15 o Texto 4 (Q9 é o par de palavras do texto 4).
TEXTOS = [(1, 1, 2), (2, 3, 4), (3, 5, 8), (4, 9, 15)]

# ---------------------------------------------------------------------------------------------------------------
SCALE = 170 / 72.0          # ~170 dpi
PAD = 8                     # margem em px (no escala de render)
WEBP_Q = 80
GAP = 0                     # px entre faixas costuradas
BODY_TOP = 52.0             # abaixo do cabeçalho (régua em y = 46)
BODY_BOT = 784.0            # acima do rodapé (régua em y = 794)
COL_X = {'L': (36.0, 294.0), 'R': (302.0, 562.0)}
NUM_X = {'L': 42.6, 'R': 311.7}
WM_BOX = (0.0, 579.0, 262.0, 842.0)   # marca d'água PCI, mesma posição em todas as páginas
N_QUESTOES = 40


def wm_match(b):
    return all(abs(a - c) < 3 for a, c in zip(b, WM_BOX))


def col_of(x0):
    return 'L' if x0 < 300 else 'R'


def load_pdf():
    doc = fitz.open(PDF)
    pages = []
    for pi in range(len(doc)):
        pg = doc[pi]
        # Remove a marca d'água da página em memória (não altera o PDF).
        for info in pg.get_image_info(xrefs=True):
            if wm_match(info['bbox']) and info['xref']:
                pg.delete_image(info['xref'])
        items = []
        for b in pg.get_text('dict')['blocks']:
            if b.get('type') != 0:
                continue
            for ln in b['lines']:
                spans = [s for s in ln['spans'] if s['text'].strip()]
                if not spans:
                    continue
                text = ''.join(s['text'] for s in ln['spans']).strip()
                x0, y0, x1, y1 = ln['bbox']
                if y0 < BODY_TOP or y1 > BODY_BOT:
                    continue
                size = max(s['size'] for s in spans)
                bold = all(('Bold' in s['font']) or ('Black' in s['font']) for s in spans)
                kind = 'line'
                n = None
                if re.fullmatch(r'\d{1,2}', text) and bold and abs(size - 11) < 0.6 \
                        and any(abs(x0 - v) < 1.5 for v in NUM_X.values()):
                    kind = 'q'
                    n = int(text)
                elif size >= 13 and bold and text in [a[0] for a in AREAS.values()]:
                    kind = 'sec'
                elif re.match(r'Texto (\d+) –', text):
                    kind = 'txt'
                    n = int(re.match(r'Texto (\d+) –', text).group(1))
                items.append(dict(kind=kind, n=n, t=text, col=col_of(x0), x0=x0, y0=y0, x1=x1, y1=y1))
        visuals = []
        for info in pg.get_image_info():
            b = info['bbox']
            if wm_match(b):
                continue
            visuals.append(fitz.Rect(b))
        for d in pg.get_drawings():
            r = d['rect']
            if r.y0 < BODY_TOP or r.y1 > BODY_BOT:
                continue
            if abs(r.x0 - 297) < 3 and r.width < 3 and r.height > 100:   # régua vertical entre colunas
                continue
            visuals.append(r)
        pages.append(dict(n=pi + 1, items=items, visuals=visuals))
    return pages


def build_columns(pages):
    cols = []
    for pg in pages:
        for c in ('L', 'R'):
            cols.append((pg['n'], c))
    return cols


def col_items(pages, p, c):
    return [it for it in pages[p - 1]['items'] if it['col'] == c]


def col_visuals(pages, p, c):
    x0, x1 = COL_X[c]
    return [r for r in pages[p - 1]['visuals'] if r.x0 >= x0 - 1 and r.x1 <= x1 + 1]


def boundaries(pages, p, c):
    return sorted(it['y0'] for it in col_items(pages, p, c) if it['kind'] in ('q', 'sec', 'txt'))


def next_boundary(bounds, y):
    ys = [b for b in bounds if b > y + 1]
    return min(ys + [BODY_BOT])


def parse_questions(pages):
    """Acha cada número de questão e monta as faixas (segmentos) de cada uma."""
    cols = build_columns(pages)
    anchors = []
    for p, c in cols:
        for it in col_items(pages, p, c):
            if it['kind'] == 'q':
                anchors.append((p, c, it['y0'], it['n']))
    # Reading order: as colunas já estão nessa ordem, mas ordena por segurança.
    order = {pc: i for i, pc in enumerate(cols)}
    anchors.sort(key=lambda a: (order[(a[0], a[1])], a[2]))
    expected = 1
    seq = []
    for p, c, y, n in anchors:
        if n == expected:
            seq.append((p, c, y, n))
            expected += 1
        else:
            raise SystemExit(f'Número fora de sequência na página {p} coluna {c}: achei {n}, esperava {expected}')
    if len(seq) != N_QUESTOES:
        raise SystemExit(f'Achei {len(seq)} questões, esperava {N_QUESTOES}')

    questions = {}
    for p, c, y, n in seq:
        ci = cols.index((p, c))
        segs = []
        start_y = y
        seg_top = y - 4
        while True:
            pp, cc = cols[ci]
            bounds = boundaries(pages, pp, cc)
            seg_bot = next_boundary(bounds, start_y)
            lines = [it for it in col_items(pages, pp, cc)
                     if it['kind'] in ('line', 'q') and seg_top - 0.5 <= it['y0'] < seg_bot]
            if not lines:
                lines = []
            if ci == cols.index((p, c)) and n is not None:
                # faixa de partida: só o próprio número e o que vem depois (não o cabeçalho da coluna)
                lines = [it for it in lines if not (it['kind'] == 'q' and it['n'] != n)]
            vis = [r for r in col_visuals(pages, pp, cc) if seg_top - 0.5 <= r.y0 < seg_bot]
            if not lines and not vis:
                raise SystemExit(f'Questão {n}: faixa vazia em {pp}{cc}')
            xs0 = [it['x0'] for it in lines] + [r.x0 for r in vis]
            xs1 = [it['x1'] for it in lines] + [r.x1 for r in vis]
            ys1 = [it['y1'] for it in lines] + [r.y1 for r in vis]
            x0c, x1c = COL_X[cc]
            seg = dict(page=pp, col=cc, top=seg_top, bottom=max(ys1) + 3,
                       x0=max(x0c, min(xs0) - 4), x1=min(x1c, max(xs1) + 4), lines=lines)
            segs.append(seg)
            has_e = any(it['t'].startswith('(E)') for it in lines)
            if has_e:
                break
            ci += 1
            if ci >= len(cols):
                raise SystemExit(f'Questão {n}: não achei a última alternativa (E) até o fim da prova')
            seg_top = BODY_TOP
            start_y = BODY_TOP - 1
        questions[n] = segs
    return questions


def check_alternatives(questions):
    for n, segs in questions.items():
        found = set()
        for s in segs:
            for it in s['lines']:
                m = re.match(r'\(([A-E])\)', it['t'])
                if m:
                    found.add(m.group(1))
        if found != set('ABCDE'):
            raise SystemExit(f'Questão {n}: alternativas achadas {sorted(found)}')


def find_texts(pages):
    """Para cada texto-base, o intervalo vertical (da própria coluna) até o próximo corte."""
    res = {}
    for pg in pages:
        for it in pg['items']:
            if it['kind'] != 'txt':
                continue
            p, c = pg['n'], it['col']
            bounds = boundaries(pages, p, c)
            seg_bot = next_boundary(bounds, it['y0'])
            if seg_bot >= BODY_BOT:
                raise SystemExit(f'Texto {it["n"]}: sem corte abaixo (não consigo fechar o bloco)')
            lines = [x for x in col_items(pages, p, c)
                     if x['kind'] in ('line', 'txt') and it['y0'] - 0.5 <= x['y0'] < seg_bot]
            x0c, x1c = COL_X[c]
            res[it['n']] = dict(page=p, col=c, top=it['y0'] - 3, bottom=max(x['y1'] for x in lines) + 3,
                                x0=max(x0c, min(x['x0'] for x in lines) - 4),
                                x1=min(x1c, max(x['x1'] for x in lines) + 4))
    return res


def render(doc, seg):
    pg = doc[seg['page'] - 1]
    rect = fitz.Rect(seg['x0'], seg['top'], seg['x1'], seg['bottom'])
    pix = pg.get_pixmap(matrix=fitz.Matrix(SCALE, SCALE), clip=rect, alpha=False)
    return Image.frombytes('RGB', (pix.width, pix.height), pix.samples)


def compose(parts):
    w = max(p.width for p in parts)
    h = sum(p.height for p in parts) + GAP * (len(parts) - 1)
    canvas = Image.new('RGB', (w + 2 * PAD, h + 2 * PAD), (255, 255, 255))
    y = PAD
    for p in parts:
        canvas.paste(p, (PAD, y))
        y += p.height + GAP
    return canvas


def save_webp(img, path):
    img.save(path, 'WEBP', quality=WEBP_Q)
    return img.width, img.height


def main():
    pages = load_pdf()
    doc = fitz.open(PDF)
    # Remove a marca d'água também do documento de renderização (mesmas páginas).
    for pg in doc:
        for info in pg.get_image_info(xrefs=True):
            if wm_match(info['bbox']) and info['xref']:
                pg.delete_image(info['xref'])

    questions = parse_questions(pages)
    check_alternatives(questions)
    texts = find_texts(pages)

    with open(GAB, encoding='utf-8') as f:
        gab = json.load(f)[GAB_ID]
    key = gab['key']
    if sorted(map(int, key)) != list(range(1, N_QUESTOES + 1)) or any(v not in 'ABCDE' for v in key.values()):
        raise SystemExit('Gabarito inválido')

    os.makedirs(OUT, exist_ok=True)
    os.makedirs(os.path.dirname(DATA), exist_ok=True)
    for name in os.listdir(OUT):
        if re.fullmatch(r'[qs]\d{3}\.webp', name):
            os.remove(os.path.join(OUT, name))

    img_meta = {}
    for n in range(1, N_QUESTOES + 1):
        parts = [render(doc, s) for s in questions[n]]
        img = compose(parts)
        w, h = save_webp(img, os.path.join(OUT, f'q{n:03d}.webp'))
        img_meta[str(n)] = {'f': f'q{n:03d}.webp', 'w': w, 'h': h}

    shared = {}
    for i, (t, a, b) in enumerate(TEXTOS, start=1):
        seg = texts[t]
        img = render(doc, seg)
        img = compose([img])
        w, h = save_webp(img, os.path.join(OUT, f's{i:03d}.webp'))
        shared[f'{a}-{b}'] = {'f': f's{i:03d}.webp', 'w': w, 'h': h}

    areas = {k: {'name': v[0], 'short': v[1], 'a': v[2], 'b': v[3]} for k, v in AREAS.items()}
    obj = {
        'id': EXAM_ID,
        'ano': ANO,
        'title': TITLE,
        'sub': SUB,
        'first': 1,
        'last': N_QUESTOES,
        'dur': DURACAO_MIN,
        'key': {str(k): key[str(k)] for k in range(1, N_QUESTOES + 1)},
        'areas': areas,
        'img': img_meta,
        'shared': shared,
        'fonte': gab['fonte'] + f' Prova: {FONTE_PDF}.',
        'capa': CAPA,
    }
    text = ('/* FGV 2017 · Recenseador (Tipo 1 branca) recortada por questão.\n'
            '   GERADO por tools/recorta_prova_2017.py: não edite à mão. Gabarito: fontes/provas/gabaritos.json. */\n'
            'window.DATA = window.DATA || {}; window.DATA.exams = window.DATA.exams || {};\n'
            f'window.DATA.exams["{EXAM_ID}"] = {json.dumps(obj, ensure_ascii=False)};\n')
    with open(DATA, 'w', encoding='utf-8', newline='\n') as f:
        f.write(text)

    print(f'questões: {len(img_meta)} imagens; textos compartilhados: {len(shared)}')
    for n in range(1, N_QUESTOES + 1):
        segs = questions[n]
        extra = '' if len(segs) == 1 else f'  COSTURADA ({len(segs)} faixas)'
        print(f'  Q{n:02d} p{segs[0]["page"]}{segs[0]["col"]} -> {img_meta[str(n)]["w"]}x{img_meta[str(n)]["h"]}{extra}')
    for k, v in shared.items():
        print(f'  texto {k}: {v["f"]} {v["w"]}x{v["h"]}')


if __name__ == '__main__':
    main()
