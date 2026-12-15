# ESTADO — Sistema TECEDE (landing)

## Qué es
Página de venta del Sistema TECEDE de Martín: recuperar **T**iempo y **E**nergía →
**C**laridad y **E**nfoque → capacidades que resuelven problemas de alto impacto →
**D**inero → mejor **E**ntorno (físico, social, digital, mental). Enemigo: el trabajo
de 8–12 h por menos de S/2,000. Meta: 100 personas.

## Stack
Sin empaquetador: `index.html` + `site.css` + `site.js`. Paleta WHAPE (fondo oscuro,
morado de marca, verde para acción). Vista previa local: `.claude/launch.json`
(`python -m http.server 5173`).

## Secciones
Hero · El trato (lo que entregas vs. lo que recibes) + círculo del estancamiento ·
Calculadora del valor real de la hora · Los 6 pasos TECEDE · 4 entornos ·
Para quién es / no es · Postular (abre WhatsApp con mensaje listo) · Preguntas.

## Hecho (2026-12-14)
- Primera versión completa. Auditada por script: contraste ≥4,5:1, nada <13 px,
  tocables ≥48 px, sin desborde a 375 px. Calculadora verificada (1800/12h/6d → S/5.77).
- WhatsApp de postulaciones: 51925965782 (constante `WHATSAPP` en `site.js`).

## Pendiente
- Testimonios reales cuando existan (no inventar).
- **Captura de correos EN VIVO:** sección `#guia` + `guia.html` (lead magnet, noindex).
  MailerLite cuenta 2869440, formulario 206885060143482862 → grupo "Guía 6 fugas", double
  opt-in ON, reCAPTCHA OFF (si se activa, el formulario propio deja de funcionar).
  Prueba real con martin@tecede.com → `{"success":true}`. El formulario de MailerLite no
  tiene campo Nombre: comprobar si `fields[name]` se guarda.
- Falta en MailerLite: traducir el correo de double opt-in (viene en inglés) y crear la
  automatización con los 9 correos (remitente "Martin Cordova" <martin@tecede.com>).
- Secuencia de 9 correos lista en `privado/secuencia-correos.md` (gitignored) para pegar en
  la automatización de MailerLite.
- Reenvío martin@tecede.com → piensaensistemas@gmail.com ACTIVO (verificado por SMTP).
- DNS de MailerLite puestos: CNAME litesrv._domainkey, TXT de verificación y SPF unido
  `v=spf1 include:_spf.mlsend.com include:spf.efwd.registrar-servers.com ~all`.
  **Trampa:** en Namecheap el reenvío SOLO funciona con Mail Settings = "Email Forwarding";
  con "Custom MX" las reglas se desactivan aunque los MX sean los mismos. Con "Email
  Forwarding" + un SPF propio en Host Records, Namecheap retira su SPF con candado (queda uno).

## Publicación
- En vivo: https://tecede.com (GitHub Pages, rama `main`; dominio en Namecheap con 4 A a 185.199.108-111.153 + CNAME www → fennix21.github.io; archivo `CNAME` en el repo; HTTPS forzado). El enlace viejo fennix21.github.io/sistema-tecede redirige solo.
- Repo público: github.com/Fennix21/sistema-tecede. Para actualizar: commit + push a `main`
  y Pages se reconstruye solo (~1 min).
