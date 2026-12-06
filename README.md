# Web pública de OneReserve

Web de marketing de OneReserve: castellano e inglés en `onereserve.es` (`/` y `/en/`) y catalán en `onereserve.cat`
(mientras ese dominio no apunte al servidor, el catalán se sirve en `onereserve.es/ca/`).

- `src/content/{es,ca,en}.mjs`: los textos de cada lengua, con la misma estructura. `destacados.mjs`: la app propia y los avisos multiidioma. `legal.mjs`: aviso legal y privacidad.
- `build.mjs`: genera las páginas estáticas en `dist/`. Con `--cat` el catalán pasa a la raíz de `onereserve.cat`.
- `server.mjs`: sirve `dist/`, redirige las direcciones de la web anterior y recibe los formularios en `/api/contact` (correo por SMTP: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `FROM_EMAIL`, `TO_EMAIL`).

```
npm install
npm run build      # genera dist/
npm start          # servidor de producción (PORT, por defecto 80)
node build.mjs --preview && node dev.mjs   # en local: http://localhost:4321, formularios en modo prueba
```

La web anterior (Vite + React) queda en la etiqueta `web-anterior-2026-12-06`.
