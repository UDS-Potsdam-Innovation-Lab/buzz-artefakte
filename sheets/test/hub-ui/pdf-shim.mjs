// Wie shim.mjs, dazu der PDF-Dienst aus dem CollabHub-Checkout: COLLABHUB_SRC=… ARTEFAKTE_DIR=… node pdf-shim.mjs
import { spawn } from 'node:child_process'
const SRC = process.env.COLLABHUB_SRC, PORT = 7499
const { startePdfdienst, PDF_SECRET } = await import(SRC + '/e2e/pdfdienst.mjs')
const shim = spawn(process.execPath, [new URL('./shim.mjs', import.meta.url).pathname], { env: { ...process.env, PDF_URL: `http://127.0.0.1:${PORT}`, PDF_SECRET }, stdio: ['ignore', 'pipe', 'inherit'] })
let dienst = null
shim.stdout.on('data', async d => { const m = /collabhub (http\S+)/.exec(d); if (m && !dienst) { dienst = await startePdfdienst({ port: PORT, hub: m[1] }); console.log('bereit') } })
process.on('SIGTERM', async () => { shim.kill(); await dienst?.stop(); process.exit(0) })
