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
- Captura de correos con MailerLite + lead magnet (falta cuenta MailerLite y verificar dominio). Reenvío de correo gratis de Namecheap para martin@tecede.com, aún sin configurar.

## Publicación
- En vivo: https://tecede.com (GitHub Pages, rama `main`; dominio en Namecheap con 4 A a 185.199.108-111.153 + CNAME www → fennix21.github.io; archivo `CNAME` en el repo; HTTPS forzado). El enlace viejo fennix21.github.io/sistema-tecede redirige solo.
- Repo público: github.com/Fennix21/sistema-tecede. Para actualizar: commit + push a `main`
  y Pages se reconstruye solo (~1 min).
