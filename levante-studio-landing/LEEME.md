# Levante Studio Co · landing

## Verla en local
Desde la carpeta del proyecto:

    python -m http.server 8080

Abre http://localhost:8080. (También vale hacer doble clic en `index.html`, pero el formulario solo funciona ya publicado.)

## Publicar gratis en Netlify (arrastrar y soltar)
1. Crea una cuenta en netlify.com.
2. En "Sites" pulsa "Add new site" y luego "Deploy manually".
3. Arrastra la carpeta `levante-studio-landing` entera.
4. Entra en "Site configuration" > "Change site name" y escribe `levantestudio`. Quedará en https://levantestudioco.netlify.app (si está cogido, prueba `levantestudio-co`).
5. Actualiza en `index.html` las URLs de `canonical`, `og:url` y `og:image` si el nombre es otro, y vuelve a subir la carpeta.
6. En "Forms" comprueba que aparece el formulario "contacto". Envía uno de prueba. En "Forms > Notifications" activa el aviso por correo.
7. Prueba la tarjeta en LinkedIn Post Inspector (linkedin.com/post-inspector) y pega la URL en tu perfil.

Alternativa: GitHub Pages sirve para la web, pero no procesa el formulario. Por eso recomiendo Netlify.

## Lo que tienes que rellenar a mano
- [ ] `assets/logo.png`: tu logo (cuadrado, mínimo 200x200). Sin él se muestra solo el texto.
- [ ] `assets/foto.jpg`: tu foto (menos de 300 KB). Sin ella, el bloque se oculta.
- [ ] `script.js`: `CALENDAR_URL` con tu enlace de reservas (Cal.com o Calendly).
- [ ] Correo: sustituir `TU-CORREO@ejemplo.com` en `index.html`, `privacidad.html` y `gracias.html`.
- [ ] `index.html`: URL real de tu LinkedIn (busca `TU-PERFIL`).
- [ ] `privacidad.html`: dirección, NIF, fecha, plazo de conservación y revisión por un profesional (busca `TODO`).
- [ ] Dominios: si el nombre de Netlify no es `levantestudio`, cambiar las URLs en `index.html`.
- [ ] `assets/og.png`: imagen de la tarjeta al compartir. Puedes sustituirla por una con tu logo real (1200x630).
