/* Распознавание речи прямо в браузере: tinyasr (Telegram, github.com/dkaraush/tinyasr, Apache-2.0). Звук отсюда никуда не уходит. */
let x = null, M = 0, S = 0;
const mem = () => new Uint8Array(x.memory.buffer);
const str = p => { if (!p) return ''; const m = mem(); let e = p; while (m[e]) e++; return new TextDecoder().decode(m.slice(p, e)) };
const put = b => { const p = x.tinyasr_alloc(b.length); mem().set(b, p); return p };
const get = async n => { const r = await fetch(n); if (!r.ok) throw new Error(n + ': ' + r.status); return r };
const gz = async n => new Uint8Array(await new Response((await get(n)).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
const wasm = async () => { const a = await (await get('tinyasr-relaxed.wasm')).arrayBuffer(); return WebAssembly.validate(a) ? a : (await get('tinyasr.wasm')).arrayBuffer() };
const events = p => { const ev = JSON.parse(str(p) || '[]'); if (ev.length) postMessage({ ev }) };
const open = () => {
  const l = put(new TextEncoder().encode('ru\0')), er = x.tinyasr_alloc(512); mem()[er] = 0;
  S = x.tinyasr_session_new(M, l, x.tinyasr_clock(), 1, 0, er, 512); const e = str(er);
  x.tinyasr_dealloc(l, 3); x.tinyasr_dealloc(er, 512); if (!S) throw new Error(e || 'session') };
const boot = async () => {
  const [w, model, vad] = await Promise.all([wasm(), gz('en-ru-uk.tzf.gz'), gz('silero_vad.onnx.gz')]);
  x = (await WebAssembly.instantiate(w, { env: { now: () => performance.now() / 1000 } })).instance.exports;
  const a = put(model), v = put(vad), er = x.tinyasr_alloc(256); mem()[er] = 0;
  M = x.tinyasr_load(a, model.length, v, vad.length, er, 256); const e = str(er);
  x.tinyasr_dealloc(a, model.length); x.tinyasr_dealloc(v, vad.length); x.tinyasr_dealloc(er, 256);
  if (!M) throw new Error(e || 'model');
  open(); postMessage({ ready: true }) };
const ready = boot().catch(e => { postMessage({ error: String(e && e.message || e) }); throw e }); ready.catch(() => {});
let q = ready;
onmessage = e => { q = q.then(() => {
  const m = e.data;
  if (m.pcm && S) { const p = x.tinyasr_alloc(m.pcm.length * 4); new Float32Array(x.memory.buffer, p, m.pcm.length).set(m.pcm); events(x.tinyasr_session_push(S, p, m.pcm.length)); x.tinyasr_dealloc(p, m.pcm.length * 4) }
  if (m.stop) { if (S) { events(x.tinyasr_session_finish(S)); x.tinyasr_session_free(S); S = 0 } postMessage({ done: true }) }
}); q.catch(() => {}) };
