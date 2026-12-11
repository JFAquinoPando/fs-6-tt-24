# Validador de correo electrónico

Pequeña página web que comprueba en el navegador si una dirección de correo cumple los formatos permitidos por `index.js`. No requiere instalación ni dependencias.

## Uso

1. Abre `index.html` en un navegador.
2. Abre la consola del navegador para ver los resultados de los ejemplos incluidos.
3. Para validar otra dirección, llama a `validarEmail("correo@dominio.com")` desde la consola.

## Formatos aceptados

- Dominios terminados en `.py`, por ejemplo `usuario@empresa.py`.
- Dominios terminados en `.com.py`, por ejemplo `usuario@empresa.com.py`.
- Proveedores permitidos: `gmail.com`, `outlook.com`, `outlook.es`, `hotmail.com`, `hotmail.es`, `yahoo.com` y `yahoo.es`.
- En la parte anterior a `@` se permiten letras, números, puntos, guiones, guiones bajos, `%` y `+`.
- No se permiten espacios, subdominios adicionales ni caracteres fuera de los admitidos.

```js
validarEmail("patricio@idt.com.py");       // true
validarEmail("patricio@gmail.com");        // true
validarEmail("patricio@test.outlook.es");  // false
```

La función solo valida el formato; no verifica que el dominio exista ni que el buzón esté activo.
