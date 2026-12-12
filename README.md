# Práctica: colección de álbumes

SPA con React web + TypeScript + Vite y json-server. Basada en los ejemplos AppCine de las sesiones 5 y 6 del temario.

## Ejecutar

Desde la carpeta del proyecto, con Node y npm instalados:

```bash
npm install
```

En la misma terminal, arranca Vite y la API juntos:

```bash
npm run dev
```

Deja la terminal abierta. La API usa el único archivo `.json` de `datos/`.
Pulsa `Ctrl+C` para detener ambos procesos. Para arrancar solo la API, usa `npm run api`.

Abrir la URL que muestra Vite (habitualmente http://localhost:5175). La API está en http://localhost:3000/albumes. Para comprobar la compilación, `npm run build`.

## Campos

Título (texto), artista (texto), género (select), año (numérico), formato (radio: CD, Vinilo, Digital), favorito (checkbox booleano), comentarios (textarea). Siete campos editables y un id numérico generado por json-server. Los datos iniciales están en `albumes.json`; los cambios del CRUD se guardan en ese archivo.

## Comprobaciones recomendadas

1. Arrancar API y frontend: deben aparecer seis álbumes.
2. Buscar `rock`, `daft` o `thriller`; borrar la búsqueda para volver a ver todos.
3. Pulsar Tarjetas y Tabla: ambos muestran los mismos resultados.
4. Crear un álbum. Probar primero título vacío o un año incorrecto; después completar el formulario y guardar.
5. Editar el álbum recién creado, cambiar el formato y marcar Favorito. Comprobar que los cambios siguen tras recargar.
6. Borrar ese álbum y comprobar que desaparece también de albumes.json.
7. Recargar el navegador con una búsqueda activa: debe conservarse.
8. Detener json-server y pulsar Recargar: se debe mostrar un error; arrancar la API y pulsar Recargar otra vez.

## Atribución

Adaptación de *Apuntes DI: Desarrollo de Interfaces con React+Tauri*, José María Molina (MolinaJM), https://github.com/MolinaJM/DI-REACT-TAURI/ — licencia CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Se han cambiado el dominio, los campos, los datos iniciales, la validación, las vistas y se ha simplificado el diseño. Se conserva el aviso de licencia original en LICENSE.

## Variante

Sin CSS, Tailwind, clases de estilo ni atributos style. El componente Modal conserva la composición y el cierre con Escape, pero se muestra como un panel normal sin overlay.

## Verificación

Se revisó la sintaxis de TypeScript y los JSON. No se pudo instalar las dependencias en el entorno de creación, por lo que queda pendiente ejecutar `npm install` y `npm run build`, y probar la aplicación en el navegador.
