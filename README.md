# SAFEEXIT — Cierra tu sesión

Sitio web educativo e interactivo que recuerda la importancia de cerrar sesión al utilizar computadoras públicas o compartidas.

## Vista general

SAFEEXIT presenta un diseño oscuro de estilo tecnológico, una lista de verificación interactiva y consejos básicos para proteger la privacidad digital.

## Tecnologías

- HTML5
- CSS3
- JavaScript (vanilla)
- Google Fonts (Space Grotesk y DM Sans)

## Estructura del proyecto

```text
cierra-tu-sesion/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Cómo ejecutarlo localmente

1. Descarga o clona este repositorio.
2. Abre la carpeta `cierra-tu-sesion`.
3. Abre el archivo `index.html` en tu navegador.

No requiere instalación de dependencias ni compilación.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub, por ejemplo: `cierra-tu-sesion`.
2. Sube los cuatro archivos de esta carpeta a la raíz del repositorio.
3. En el repositorio, entra a **Settings**.
4. Abre **Pages** en el menú lateral.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. Selecciona la rama `main` y la carpeta `/ (root)`.
7. Presiona **Save**.
8. Espera a que GitHub Pages publique el sitio. La dirección aparecerá en la misma sección de Pages.

## Subir los archivos usando Git

Si ya tienes Git instalado, abre una terminal dentro de esta carpeta y ejecuta:

```bash
git init
git add .
git commit -m "Crear sitio SAFEEXIT"
git branch -M main
git remote add origin https://github.com/USUARIO/cierra-tu-sesion.git
git push -u origin main
```

Reemplaza `USUARIO` por tu nombre de usuario de GitHub. Si el repositorio ya tiene un remoto configurado, no repitas el comando `git remote add origin`.

## Personalización

- Edita el texto de `index.html`.
- Cambia colores, tamaños y distribución en `styles.css`.
- Modifica las interacciones en `script.js`.

## Objetivo educativo

Promover hábitos responsables al usar equipos compartidos: cerrar las cuentas utilizadas, no guardar contraseñas y proteger la información personal.

## Licencia

Puedes reutilizar y modificar este proyecto para fines educativos.
