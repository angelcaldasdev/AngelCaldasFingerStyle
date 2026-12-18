# 🎸 Angel Caldas FingerStyle

Página web personal con mis videos de **guitarra fingerstyle**: covers y arreglos acústicos tocados con una sola guitarra.

🔗 **Ver la página:** [angelcaldasdev.github.io/AngelCaldasFingerStyle](https://angelcaldasdev.github.io/AngelCaldasFingerStyle/)

## ✨ Características

- Portada con 3 diapositivas automáticas y navegación por puntos.
- Galería de videos con reproductor propio (al reproducir uno, los demás se pausan).
- Logos originales de YouTube e Instagram junto al nombre.
- Diseño oscuro y elegante, responsive y con respeto por `prefers-reduced-motion`.

## 🛠️ Tecnologías

HTML5 · CSS3 · JavaScript · Playfair Display, Raleway y Open Sans · GitHub Pages

## 📁 Estructura

```
AngelCaldasFingerStyle/
├── img/            # fotos de la portada
├── videos/         # archivos .mp4
├── index.html      # estructura
├── styles.css      # estilos y animaciones
├── funciones.js    # videos, enlaces y comportamiento
└── README.md
```

## ▶️ Ejecutar en local

```bash
git clone https://github.com/angelcaldasdev/AngelCaldasFingerStyle.git
```

Abre la carpeta en VS Code y usa **Live Server** (o abre `index.html` en el navegador).

## ➕ Agregar un video

1. Copia el `.mp4` a `videos/`.
2. Añade una línea en `listaVideos` de `funciones.js` con el nombre **exacto** del archivo:
   ```javascript
   { titulo: "Nombre de la canción", archivo: "Angel Caldas FingerStyle - Nombre de la canción.mp4" },
   ```
3. Sube los cambios con `git add .`, `git commit` y `git push`.

> ⚠️ GitHub rechaza archivos de más de **100 MB**: comprime el video si pesa más (por ejemplo, con HandBrake).

## 🌐 Publicación

Se publica con **GitHub Pages** desde la rama `main`. Los cambios tardan 1 o 2 minutos en verse (recarga con `Ctrl + F5`).

## 👤 Autor

**Angel Rafael Caldas Ocmín** · Lima, Perú
[YouTube](https://youtube.com/@angelcaldas.musica) · [Instagram](https://www.instagram.com/angel_rafael_01) · [GitHub](https://github.com/angelcaldasdev)

Hecho por **ArcoDev**.