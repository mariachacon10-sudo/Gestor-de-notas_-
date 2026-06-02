[README.md](https://github.com/user-attachments/files/28503501/README.md)
# Gestor de Notas

App web estática para crear, editar, eliminar y buscar notas. Guarda las notas en el navegador usando localStorage.

Archivos:
- `index.html` - Interfaz principal
- `css/styles.css` - Estilos
- `js/app.js` - Lógica (crear, editar, eliminar, buscar, persistir)

Cómo usar:
- Abrir `index.html` en el navegador (doble click o `python -m http.server` en la carpeta).
- Escribir título y contenido, luego presionar Guardar.
- Usar buscar y ordenar para filtrar notas.

Acceso rápido:
- Si estás trabajando localmente, inicia un servidor desde la carpeta del proyecto y abre: http://localhost:8000
- También puedes hacer click en el botón "Abrir app" en el header cuando la página esté abierta.

Iniciar servidor (ejemplo):
```bash
cd /ruta/al/proyecto/Gestor-de-notas
python3 -m http.server 8000
```

Notas:
- Los datos se almacenan en `localStorage` bajo la clave `gestor-notas-v1`.
- No requiere servidor.
