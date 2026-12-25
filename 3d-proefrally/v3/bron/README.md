# Bron van de rally met Mik

`../rally.js` is gemaakt van deze bestanden plus three.js 0.187.0, als één bestand. Safari meldt niets als een van meerdere losse modules niet binnenkomt; de pagina bleef daardoor hangen.

Opnieuw maken, in deze map:

    npm install --no-save three@0.187.0 esbuild
    npx esbuild scene.js --bundle --minify --format=iife --target=safari15 --charset=utf8 --outfile=../rally.js

Zet een nieuwe versie in een nieuwe map (`v4/`), want de test-app bewaart oude bestanden.
