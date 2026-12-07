# Protótipos Proluno

Protótipos navegáveis dos projetos da Proluno, publicados via GitHub Pages.

| Projeto | Pasta |
|---|---|
| Área do Assinante | `01-area-do-assinante/` |
| Área de Membros | `02-area-de-membros/` |
| SIP — Sistema Integrado da Proluno | `03-sip/` |
| Home (site público da escola) | `04-home/` |
| Design System | `Design-system/` |

Cada item de menu tem a própria pasta (numerada na ordem do menu) com um `index.html`. Para colocar um protótipo
no ar, substitua o `index.html` da pasta correspondente pelo HTML do protótipo.

Endereço de cada página: `https://<usuario>.github.io/<repositorio>/<caminho-da-pasta>/`
— por exemplo `.../01-area-do-assinante/05-financeiro/04-extrato/`.

Estilo compartilhado das páginas-índice: `assets/style.css`.

## Baixar uma tela

Cada protótipo abre sozinho, mesmo baixado fora do repositório: o CSS do Design System, o menu (`app-shell.js`),
os dados (`order-bumps.js`, `categorias.js`) e as imagens locais vão embutidos no próprio HTML, em blocos marcados
com `data-embutido="caminho/do/original"`. No GitHub, abra o arquivo e use **Download raw file**; para baixar
tudo, **Code → Download ZIP**.

Os arquivos originais continuam sendo a fonte. Depois de editar `Design-system/proluno.css`,
`01-area-do-assinante/assets/app-shell.js` ou outro arquivo compartilhado (ou ao criar uma tela que use um deles),
rode na raiz do repositório:

```
python assets/embutir.py
```

Visual das telas (tokens e componentes do Design System): `Design-system/proluno.css`. Telas novas carregam esse arquivo
em vez de copiar estilos; componente novo entra nele e ganha uma seção em `Design-system/index.html`.
