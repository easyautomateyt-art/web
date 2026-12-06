// Arranque en local: puerto 4321 y formularios en modo prueba (no envían correo).
process.env.PORT ||= '4321';
process.env.CONTACT_DRY_RUN ||= 'true';
await import('./server.mjs');
