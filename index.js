
/**
 * Valida el formato de una dirección de correo electrónico.
 *
 * DOMINIOS PERMITIDOS:
 * 1. Dominios terminados en .py
 *    Ejemplo: usuario@empresa.py
 *
 * 2. Dominios terminados en .com.py
 *    Ejemplo: usuario@empresa.com.py
 *
 * 3. Proveedores de correo autorizados:
 *    - gmail.com
 *    - outlook.com
 *    - outlook.es
 *    - hotmail.com
 *    - hotmail.es
 *    - yahoo.com
 *    - yahoo.es
 *
 * REGLAS DE VALIDACIÓN:
 * - No permite subdominios adicionales.
 * - No permite caracteres especiales no autorizados.
 * - No permite espacios.
 * - No permite caracteres como ñ, #, $, ! o &.
 * - Permite letras mayúsculas y minúsculas.
 * - Permite números.
 *
 * CARACTERES PERMITIDOS EN EL USUARIO:
 * Letras (a-z, A-Z), números (0-9), punto (.), guion (-),
 * guion bajo (_), porcentaje (%) y signo más (+).
 *
 * IMPORTANTE:
 * Esta función valida únicamente el formato del correo.
 * No comprueba la existencia del dominio ni del buzón.
 *
 * @param {string} correo - Dirección de correo electrónico a validar.
 * @returns {boolean} true si cumple los formatos permitidos;
 *                    false en caso contrario.
 *
 * @example
 * validarEmail("fabricio@idt.com.py");      // true
 * validarEmail("fabricio@gmail.com");       // true
 * validarEmail("fabricio@outlook.es");      // true
 * validarEmail("fabricio@test.outlook.es"); // false
 * validarEmail("fabricio@mail.gmail.com");  // false
 * validarEmail("fabricio@gma#il.com.py");   // false
 */
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@(?:[a-zA-Z0-9-]+\.(?:com\.)?py|gmail\.com|outlook\.(?:es|com)|hotmail\.(?:es|com)|yahoo\.(?:es|com))$/i;

function validarEmail(correo) {
    return typeof correo === "string" && EMAIL_REGEX.test(correo);
}

// ==========================================
// PRUEBAS DE VALIDACIÓN
// ==========================================

const correos = [
    "fabricio@idt.com.py",
    "fabricio@empresa.py",
    "fabricio@gmail.com",
    "fabricio@outlook.es",
    "fabricio@outlook.com",
    "fabricio@hotmail.com",
    "fabricio@yahoo.com",
    "fabricio@test.outlook.es",
    "fabricio@mail.gmail.com",
    "fabricio@mail.empresa.com.py",
    "fabricio@gma#il.com.py",
    "fabricio@emprésa.com.py"
];

// Ejecutar la validación y mostrar los resultados.
for (const correo of correos) {
    console.log(correo, validarEmail(correo));
}
