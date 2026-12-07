"""Deixa cada protótipo abrindo sozinho, mesmo baixado fora do repositório.

Uso (na raiz do repositório):  python assets/embutir.py

1. Troca <link rel="stylesheet" href="arquivo-local.css"> e <script src="arquivo-local.js"></script>
   por uma cópia embutida, marcada com data-embutido="caminho/no/repositório".
2. Atualiza as cópias já embutidas com o conteúdo atual do arquivo original
   (rode depois de editar Design-system/proluno.css, assets/app-shell.js, order-bumps.js etc.).
3. Troca imagens locais (../../assets/imagens/x.png) pelo conteúdo da imagem (data:).

Os arquivos originais continuam sendo a fonte: edite-os e rode este script.
Links e fontes da internet (Google Fonts, sandbox) não mudam.
"""
import base64, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FOLDERS = ['01-area-do-assinante', '02-area-de-membros', '03-sip', '04-home']
MIME = {'.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.webp': 'image/webp'}


def read(p):
    with open(p, encoding='utf-8', newline='') as f:
        return f.read()


def rel(p):
    return os.path.relpath(p, ROOT).replace(os.sep, '/')


def local(base_dir, url):
    if re.match(r'([a-z]+:|//|#)', url): return None
    p = os.path.normpath(os.path.join(base_dir, url.split('?')[0].split('#')[0]))
    return p if os.path.isfile(p) else None


def css_block(path):
    css = read(path).replace('</style', '<' + '\\/style')
    return '<style data-embutido="' + rel(path) + '">\n' + css.rstrip('\n') + '\n</style>'


def js_block(path):
    js = re.sub(r'</(script)', '<\\\\/\\1', read(path), flags=re.I)
    return '<script data-embutido="' + rel(path) + '">\n' + js.rstrip('\n') + '\n</script>'


def data_uri(path):
    with open(path, 'rb') as f:
        return 'data:' + MIME[os.path.splitext(path)[1].lower()] + ';base64,' + base64.b64encode(f.read()).decode()


def process(path):
    s0 = s = read(path)
    # Páginas de navegação entre pastas e telas "em construção" não são protótipos
    if 'class="items"' in s or 'Protótipo em construção' in s or 'http-equiv="refresh"' in s: return False
    base = os.path.dirname(path)

    # 1. Arquivos locais ainda ligados por link/src
    def link(m):
        p = local(base, m.group(1))
        return css_block(p) if p and p.endswith('.css') else m.group(0)
    s = re.sub(r'<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>', link, s)

    def script(m):
        p = local(base, m.group(1))
        return js_block(p) if p and p.endswith('.js') else m.group(0)
    s = re.sub(r'<script\b[^>]*\bsrc="([^"]+)"[^>]*>\s*</script>', script, s)

    # 2. Cópias já embutidas: atualiza com o original
    def refresh_css(m):
        p = os.path.join(ROOT, m.group(1))
        return css_block(p) if os.path.isfile(p) else m.group(0)
    s = re.sub(r'<style data-embutido="([^"]+)">.*?</style>', refresh_css, s, flags=re.S)

    def refresh_js(m):
        p = os.path.join(ROOT, m.group(1))
        return js_block(p) if os.path.isfile(p) else m.group(0)
    s = re.sub(r'<script data-embutido="([^"]+)">.*?</script>', refresh_js, s, flags=re.S)

    # 3. Imagens locais em atributos, CSS e scripts
    def img(m):
        p = local(base, m.group(2))
        return m.group(1) + data_uri(p) + m.group(3) if p else m.group(0)
    s = re.sub(r'(["\'(])((?:\.\.?/)[^"\'()\s<>]+\.(?:png|jpe?g|gif|svg|webp))(["\')])', img, s)

    if s != s0:
        with open(path, 'w', encoding='utf-8', newline='') as f: f.write(s)
        return True
    return False


def main():
    changed = []
    for folder in FOLDERS:
        for dp, dn, fn in os.walk(os.path.join(ROOT, folder)):
            dn.sort()
            for f in sorted(fn):
                if f.endswith('.html') and process(os.path.join(dp, f)):
                    changed.append(rel(os.path.join(dp, f)))
    for c in changed: print('atualizado', c)
    print(len(changed), 'arquivo(s) atualizado(s)')


if __name__ == '__main__':
    sys.exit(main())
