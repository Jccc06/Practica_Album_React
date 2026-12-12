import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import concurrently from "concurrently";

const datosDir = new URL("../datos/", import.meta.url);
const archivos = readdirSync(datosDir, { withFileTypes: true })
  .filter(archivo => archivo.isFile() && archivo.name.toLowerCase().endsWith(".json"));

if (archivos.length !== 1) {
  console.error(`Debe haber un único archivo .json en datos/. Encontrados: ${archivos.length}.`);
  process.exit(1);
}

const nombre = archivos[0].name;
console.log(`Usando: datos/${nombre}`);

const api = {
  name: "api",
  prefixColor: "green",
  env: { ARCHIVO_DATOS: nombre },
  cwd: fileURLToPath(datosDir),
  command: process.platform === "win32"
    ? 'json-server --watch "%ARCHIVO_DATOS%" --port 3000'
    : 'json-server --watch "$ARCHIVO_DATOS" --port 3000',
};
const vite = { name: "vite", command: "vite", prefixColor: "cyan" };
const procesos = process.argv.includes("--api") ? [api] : [vite, api];

const { result } = concurrently(procesos, { killOthersOn: ["failure", "success"] });
result.catch(() => { process.exitCode = 1; });
