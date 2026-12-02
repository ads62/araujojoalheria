# Araujo Joias — site V4 (ADS)
HTML + CSS + JavaScript puro. Sem build, sem npm, sem bibliotecas de animação.
1. Instalar: nada.
2. Executar: `python3 -m http.server 8080` na pasta e abrir http://localhost:8080
3. Produção: publicar a pasta em hospedagem estática (Vercel, Netlify, cPanel).
4. Catálogo: cada peça é um `<article class="pc" data-id data-name data-code data-imgs>` em `index.html`. Para adicionar peça, duplique um card e troque os dados e a foto.
5. Carrinho: sem preços (a loja não os informou). Guarda no navegador (localStorage) e "Finalizar" abre o WhatsApp com a lista. Número em `NUM`, em `js/app.js`.
6. Dependências externas: fontes Google (Instrument Serif, Manrope) e o mapa embutido do Google Maps (iframe, sem chave de API). O Instagram é link para o perfil; o feed ao vivo exigiria a API oficial da Meta.
7. SEO: falta `sitemap.xml` e `canonical` (dependem do domínio).
Dados reais: Galeria Otto, Av. Otto Niemeyer 2658, Tristeza, Porto Alegre-RS; WhatsApp (51) 98652-7770; Google 5,0 (233). Horário não confirmado, omitido.
