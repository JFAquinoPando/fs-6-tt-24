/**
 * Valida el formato de una dirección de correo electrónico.
 * Dominios permitidos: .py, .com.py y los proveedores autorizados.
 * No comprueba la existencia del dominio ni del buzón.
 */
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@(?:[a-zA-Z0-9-]+\.(?:com\.)?py|gmail\.com|outlook\.(?:es|com)|hotmail\.(?:es|com)|yahoo\.(?:es|com))$/i;
const HISTORY_STORAGE_KEY = "email-validator-history";
const MAX_HISTORY = 50;

function validarEmail(correo) {
    return typeof correo === "string" && EMAIL_REGEX.test(correo);
}

function mensajeError(correo) {
    if (!correo) return "Ingresá una dirección de correo.";
    if (!validarEmail(correo)) return "Formato inválido. Usá dominio .py, .com.py o proveedores autorizados.";
    return "";
}

function cargarHistorial() {
    try {
        const historialGuardado = localStorage.getItem(HISTORY_STORAGE_KEY);
        const historial = historialGuardado ? JSON.parse(historialGuardado) : [];

        return Array.isArray(historial)
            ? historial.filter((registro) => (
                registro
                && typeof registro.correo === "string"
                && typeof registro.valido === "boolean"
                && typeof registro.fecha === "string"
            ))
            : [];
    } catch {
        return [];
    }
}

let historial = cargarHistorial();

const form = document.querySelector("#validator-form");
const input = document.querySelector("#email-input");
const errorEl = document.querySelector("#email-error");
const output = document.querySelector("#result-output");
const count = document.querySelector("#history-count");
const filter = document.querySelector("#history-filter");
const search = document.querySelector("#history-search");
const clearButton = document.querySelector("#clear-history");
const exportJsonButton = document.querySelector("#export-json");
const exportCsvButton = document.querySelector("#export-csv");

function crearElemento(tag, className, text) {
    const elemento = document.createElement(tag);
    elemento.className = className;
    elemento.textContent = text;
    return elemento;
}

function recortarHistorial() {
    if (historial.length > MAX_HISTORY) {
        historial = historial.slice(0, MAX_HISTORY);
        guardarHistorial();
    }
}

function guardarHistorial() {
    try {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(historial));
    } catch {
        // Keep this session usable if storage is unavailable or full.
    }
}

function renderizarHistorial() {
    if (!output || !count || !clearButton) return;

    count.textContent = `${historial.length} ${historial.length === 1 ? "validación" : "validaciones"}`;
    clearButton.disabled = historial.length === 0;
    if (exportJsonButton) exportJsonButton.disabled = historial.length === 0;
    if (exportCsvButton) exportCsvButton.disabled = historial.length === 0;

    const filtroActual = filter ? filter.value : "all";
    const textoBusqueda = search ? search.value.trim().toLowerCase() : "";

    const registrosVisibles = historial.filter((registro) => {
        const cumpleFiltro = filtroActual === "all"
            || (filtroActual === "valid" && registro.valido)
            || (filtroActual === "invalid" && !registro.valido);
        const cumpleBusqueda = textoBusqueda === ""
            || registro.correo.toLowerCase().includes(textoBusqueda);
        return cumpleFiltro && cumpleBusqueda;
    });

    output.replaceChildren();

    if (registrosVisibles.length === 0) {
        const mensaje = historial.length === 0
            ? "Todavía no hay validaciones. Ingresá un correo para empezar."
            : "No hay resultados para este filtro o búsqueda.";
        output.append(crearElemento("p", "empty-state", mensaje));
        return;
    }

    const lista = crearElemento("ul", "result-list", "");
    registrosVisibles.forEach((registro, index) => {
        const fila = crearElemento("li", "result-row", "");
        fila.style.animationDelay = `${Math.min(index, 10) * 35}ms`;
        const fecha = new Date(registro.fecha);

        const correoYFecha = crearElemento("span", "result-email", "");
        correoYFecha.append(crearElemento("span", "", registro.correo));
        correoYFecha.append(crearElemento("time", "result-time", Number.isNaN(fecha.getTime()) ? "" : fecha.toLocaleString("es-PY")));

        const estado = crearElemento("span", `result-state ${registro.valido ? "valid" : "invalid"}`, registro.valido ? "Válido" : "Inválido");

        const borrar = crearElemento("button", "delete-row", "×");
        borrar.type = "button";
        borrar.title = "Eliminar registro";
        borrar.setAttribute("aria-label", `Eliminar ${registro.correo}`);
        borrar.addEventListener("click", (event) => {
            event.stopPropagation();
            historial = historial.filter((r) => r.fecha !== registro.fecha || r.correo !== registro.correo);
            // Remove only the first matching occurrence to avoid deleting duplicates unintentionally.
            const idx = historial.findIndex((r) => r.fecha === registro.fecha && r.correo === registro.correo);
            if (idx !== -1) {
                historial.splice(idx, 1);
            }
            guardarHistorial();
            renderizarHistorial();
        });

        fila.append(
            crearElemento("span", "result-index", String(index + 1).padStart(2, "0")),
            correoYFecha,
            estado,
            borrar
        );
        lista.append(fila);
    });
    output.append(lista);
}

function anunciar(mensaje) {
    if (output) {
        output.setAttribute("aria-live", "polite");
        output.setAttribute("aria-relevant", "additions text");
    }
}

function agregarRegistro(correo, valido) {
    historial.unshift({ correo, valido, fecha: new Date().toISOString() });
    recortarHistorial();
    guardarHistorial();
    renderizarHistorial();
}

if (form && input) {
    input.addEventListener("input", () => {
        const correo = input.value.trim();
        const error = mensajeError(correo);
        input.classList.toggle("input-error", Boolean(error) && correo.length > 0);
        if (errorEl) {
            errorEl.textContent = error;
            errorEl.hidden = !error;
        }
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const correo = input.value.trim();

        if (!correo) {
            input.focus();
            return;
        }

        const error = mensajeError(correo);
        if (error) {
            input.classList.add("input-error");
            if (errorEl) {
                errorEl.textContent = error;
                errorEl.hidden = false;
            }
            input.focus();
            return;
        }

        input.classList.remove("input-error");
        if (errorEl) {
            errorEl.textContent = "";
            errorEl.hidden = true;
        }

        agregarRegistro(correo, true);
        input.value = "";
        input.focus();
    });
}

if (filter) filter.addEventListener("change", renderizarHistorial);
if (search) search.addEventListener("input", renderizarHistorial);

if (clearButton) {
    clearButton.addEventListener("click", () => {
        historial = [];
        guardarHistorial();
        renderizarHistorial();
    });
}

function exportar(formato) {
    if (historial.length === 0) return;

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const nombreBase = `historial-validador-${timestamp}`;

    if (formato === "json") {
        const datos = JSON.stringify(historial, null, 2);
        const blob = new Blob([datos], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${nombreBase}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    } else if (formato === "csv") {
        const lineas = ["correo,valido,fecha"];
        for (const registro of historial) {
            const correo = `"${registro.correo.replace(/"/g, '""')}"`;
            lineas.push(`${correo},${registro.valido},${registro.fecha}`);
        }
        const blob = new Blob([lineas.join("\n")], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${nombreBase}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

if (exportJsonButton) {
    exportJsonButton.addEventListener("click", () => exportar("json"));
}
if (exportCsvButton) {
    exportCsvButton.addEventListener("click", () => exportar("csv"));
}

renderizarHistorial();
