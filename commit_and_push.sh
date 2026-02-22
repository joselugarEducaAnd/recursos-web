#!/bin/bash
# Comentario: Este script añade todos los cambios, hace commit y sube al repositorio de GitHub.
# 1. Entrar en la carpeta del repositorio
cd “$(dirname “$0”)”
# 2. Añadir todos los cambios al "stage"
git add .
# 3. Hacer commit de los cambios
git commit -m “Actualización automática de la web”
# 4. Subir los cambios al repositorio remoto
git push origin main 
echo “Cambios subidos al repositorio de GitHub.”