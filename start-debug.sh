#!/bin/bash
echo "Contenido del directorio:"
ls -l
echo "Contenido de dist:"
ls -l dist
echo "Corriendo main.js..."
node dist/main.js
