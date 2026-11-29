# Landing Page — Aula de Apresentação | Nova Acrópole Pampulha

Landing page estática para divulgação e inscrição gratuita na **Aula de Apresentação do curso Filosofia para Viver**, promovida pela **Nova Acrópole Pampulha** (Belo Horizonte/MG).

## Informações do evento

- **Curso:** Filosofia para Viver (Filosofia Prática)
- **Data e horário:** 27 de janeiro de 2027, às 19h30
- **Formato:** Presencial
- **Local:** Nova Acrópole Pampulha — Rua Castelo da Beira, 299, bairro Castelo, Belo Horizonte (JL Mall, Sala 23)
- **Investimento:** Entrada gratuita mediante inscrição

## Estrutura do projeto

- `index.html` — Estrutura da página (cabeçalho, hero, proposta do curso, temas do programa em abas interativas, detalhes do evento, formulário de inscrição e rodapé).
- `styles.css` — Identidade visual inspirada nos sites oficiais da Nova Acrópole (`#086357`, `#d8d9db`, `#3e4095`, `#f39300`, `#ed3238`, fontes `Noto Sans` e `Montserrat`).
- `script.js` — Comportamento do cabeçalho fixo, menu mobile, abas do programa, validação/confirmação do formulário e geometria sutil no canvas do hero.
- `logo-nova-acropole.svg` — Logo oficial da Nova Acrópole exibida no cabeçalho e no rodapé.

## Como visualizar localmente

Por ser uma página estática em HTML, CSS e JavaScript puro, basta servir a pasta com um servidor HTTP local:

```bash
python3 -m http.server 8090
```

Em seguida, acesse `http://localhost:8090/` no navegador.

## Publicação no Firebase Hosting

1. Autentique-se no Firebase CLI:
   ```bash
   npx -y firebase-tools@latest login
   ```
2. Inicialize o Hosting na raiz do projeto (definindo `.` como diretório público e optando por **não** sobrescrever o `index.html`):
   ```bash
   npx -y firebase-tools@latest init hosting
   ```
3. Publique o site:
   ```bash
   npx -y firebase-tools@latest deploy --only hosting
   ```
