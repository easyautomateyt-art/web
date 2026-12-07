// Identificadores de las herramientas de medición y publicidad de la web pública.
// Son identificadores públicos (van en el HTML), no claves secretas. Con uno vacío, esa herramienta no se carga.
// Nada se carga hasta que la visita acepta la categoría correspondiente en el aviso de cookies.
// También se pueden dar como variables de entorno al construir (GA4_ID, GOOGLE_ADS_ID, GOOGLE_ADS_LEAD, GOOGLE_ADS_CONTACT, META_PIXEL_ID, GTM_ID).
const e = process.env;
export default {
  ga4: e.GA4_ID || 'G-RJ12PGR3Q8', // Google Analytics 4 · «G-XXXXXXXXXX» (Administrar › Flujos de datos)
  googleAds: e.GOOGLE_ADS_ID || 'AW-18619641011', // Google Ads · «AW-XXXXXXXXXX» (Objetivos › Conversiones › etiqueta de Google)
  googleAdsLead: e.GOOGLE_ADS_LEAD || 'MC-PCM7S-cYdELPZxK5F', // Etiqueta de la conversión «Solicitud de demo» · lo que va después de la barra en «AW-XXXXXXXXXX/AbCdEf»
  googleAdsContact: e.GOOGLE_ADS_CONTACT || '', // Etiqueta de la conversión «Contacto» (opcional)
  metaPixel: e.META_PIXEL_ID || '1665204582009479', // Píxel de Meta (Facebook e Instagram) · número de 15-16 cifras
  gtm: e.GTM_ID || '', // Google Tag Manager · «GTM-XXXXXXX» (opcional: si se usa, las etiquetas se montan allí con los eventos del dataLayer)
};
