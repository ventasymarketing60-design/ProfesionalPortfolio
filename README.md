# Evian Fernández — Virtual Assistant Portfolio

Portfolio profesional estático de **Evian Fernández**, posicionado como:

> **Virtual Assistant · Customer Support · Administrative Support**

Sitio en producción: https://profesionalportfolio-eta.vercel.app/

## Características

- HTML, CSS y JavaScript estáticos, sin build ni dependencias.
- Bilingüe **EN / ES** (inglés por defecto) con persistencia en `localStorage`.
- Diseño responsive con tema claro cálido (ivory, verde bosque y secciones oscuras), tipografía Manrope + Instrument Serif.
- Secciones: Hero, About, Services, Experience + testimonio, Work (portfolio con filtros), caso real con simulador de conversación de WhatsApp, Why Work With Me, Pricing + add-on opcional de vídeo (packs y calculadora), FAQ y Contact.
- Lightbox de vídeo y de captura real de chat, botón de copiar email, botón flotante de WhatsApp y mensajes de WhatsApp precargados según idioma.
- SEO: title/description, Open Graph/Twitter (`Resources/og-image.jpg`), JSON-LD (Person, ProfessionalService, FAQPage), `robots.txt` y `sitemap.xml`.
- Accesibilidad: skip link, foco visible, `aria-*`, contraste AA, soporte de `prefers-reduced-motion`.

## Estructura

```
index.html            Página única (secciones, modales y JSON-LD)
styles.css            Todos los estilos (sin dependencias)
script.js             i18n EN/ES, conversaciones, calculadora y lógica de UI
robots.txt            Rastreo para buscadores
sitemap.xml           Sitemap
Resources/            Foto profesional, logos, pósters, vídeos, captura real, favicon y og-image
vercel.json           Configuración de despliegue y cabeceras de seguridad
```

## Vista previa local

```bash
python -m http.server 5500
```

Abrir http://localhost:5500.

## Editar textos

Todos los textos visibles con `data-i18n` se traducen desde el objeto `translations` en `script.js` (claves `en` y `es`). Los mensajes de WhatsApp precargados están en `waMessages`.

## Desplegar en Vercel

1. Subir el repositorio a GitHub.
2. Importar el repositorio desde Vercel.
3. Mantener como ajustes:
   - Framework Preset: Other
   - Build Command: vacío
   - Output Directory: `.`
   - Install Command: vacío
4. Pulsar Deploy.

También puede desplegarse desde una terminal con Vercel CLI:

```bash
npx vercel
```
