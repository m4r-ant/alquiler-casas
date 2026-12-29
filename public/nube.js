// Conecta la app con Firebase: ingreso con Google, base de datos Firestore, descargas y copias de seguridad.
// La configuración pública se obtiene de Firebase Hosting; no se guarda la clave en el repositorio.
{
const SDK = 'https://www.gstatic.com/firebasejs/13.5.0/';

const crea = (tag, props, ...hijos) => { const e = Object.assign(document.createElement(tag), props); e.append(...hijos); return e; };
const estilo = crea('style', { textContent: `
#puerta{position:fixed;inset:0;z-index:9;background:var(--bg);display:grid;place-items:center;padding:20px;overflow:auto}
#puerta>div{width:min(420px,100%);background:var(--pan);border:1px solid var(--lin);border-radius:22px;padding:0 26px 26px;display:grid;gap:14px;overflow:hidden}
#puerta .arte{margin:0 -26px 8px;height:150px;background:linear-gradient(100deg,#25282a 15%,#4d5a50);display:flex;align-items:end;justify-content:center}#puerta .arte svg{width:300px;height:auto;display:block}
#puerta h2{font-size:28px;line-height:1.1}#puerta p{overflow-wrap:anywhere;color:var(--sua)}#puerta button{min-height:50px}
#puerta .goo{background:#fff;color:#1f2024;border-color:#c9cad1}
#puerta form{display:grid;gap:14px;padding:0}
.ava{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;flex:none;background:var(--li);color:var(--osc);font-weight:700;font-size:16px}
.yo{display:flex;gap:10px;align-items:center;flex:1}.yo>span:last-child{line-height:1.3;overflow:hidden}.yo b,.yo small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.yo b{font-weight:600;font-size:15px}.yo small{font-size:13px;color:var(--sua)}
#pieLado{border-top:1px solid var(--lin);margin-top:8px;padding:14px 8px 0;display:grid;gap:8px}
aside #pieLado .salir,.salir{color:var(--rojo);justify-content:flex-start}
#pieLado .salir{margin-inline:-8px;width:calc(100% + 16px)}
.top .solo#modo2{display:none}#btCuenta{display:none;width:46px;padding:0;flex:none;border-radius:50%;border:0;background:none}
#btGrupo{margin-inline-start:auto;max-width:280px;border-radius:12px;height:46px}#btGrupo span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.menu{display:grid;gap:8px;margin-bottom:18px}.menu button{justify-content:flex-start;min-height:54px;border-radius:14px;gap:14px}
#grupo .sec{margin-bottom:14px}#grupo .sec h3,.menu+h3{font-size:18px;margin-bottom:6px}#grupo li:first-child{border-top:0}
#grupo form{padding:0}#grupo .fl{display:flex;gap:10px;align-items:end}#grupo .fl label{flex:1}#grupo .fl button{min-height:48px;border-radius:12px}#grupo form+form{margin-top:16px}
#grupo li{flex-wrap:nowrap}#grupo li .co{flex:1;overflow-wrap:anywhere;line-height:1.35}
@media(max-width:660px){#pieLado,aside>.nube{display:none}#btCuenta{display:grid;place-items:center}#btGrupo{padding:0;width:46px;flex:none}#btGrupo span{display:none}}
#trae{margin:0 0 16px}` });
document.head.append(estilo);

const texto = crea('p', { textContent: 'Conectando…' });
const boton = crea('button', { className: 'goo', hidden: true });
boton.innerHTML = '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.600l6.9-6.900C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.200l8 6.200C12.4 13.7 17.7 9.5 24 9.500z"/><path fill="#4285F4" d="M47 24.500c0-1.6-.2-3.1-.4-4.500H24v9h12.900c-.6 3-2.2 5.5-4.8 7.200l7.7 6C44.4 38 47 32 47 24.500z"/><path fill="#FBBC05" d="M10.5 28.600a14.5 14.5 0 0 1 0-9.200l-8-6.200a24 24 0 0 0 0 21.600z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.800l-7.7-6c-2.2 1.5-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.900l-8 6.200C6.5 42.6 14.6 48 24 48z"/></svg>Ingresar con Google';
const otra = crea('button', { textContent: 'Usar otra cuenta', hidden: true });
const nuevo = crea('form', { hidden: true, noValidate: true }, crea('label', { htmlFor: 'grupo1', textContent: 'Nombre del grupo' }, crea('input', { id: 'grupo1', maxLength: 40, autocomplete: 'off', value: 'Casas de la familia' })), crea('button', { className: 'pri', textContent: 'Crear grupo' }));
const puerta = crea('section', { id: 'puerta' }, crea('div', {}, crea('div', { className: 'arte' }), crea('h2', { textContent: 'Alquiler de casas' }), texto, boton, nuevo, otra));
document.body.append(puerta);
const muestra = (t, conBoton, conOtra) => { texto.textContent = t; boton.hidden = !conBoton; otra.hidden = !conOtra; nuevo.hidden = true; puerta.hidden = false; };

let lista;
const base = new Promise(r => { lista = r; });

function guardaArchivo(nombre, datos, tipo) {
  const url = URL.createObjectURL(datos instanceof Blob ? datos : new Blob([datos], { type: tipo }));
  const a = crea('a', { href: url, download: nombre });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

// La app pide aquí la base de datos y las descargas.
window.claude = {
  use: async n => n === 'db' ? base
    : n === 'downloads' ? (await base, { save: async ({ filename, data }) => guardaArchivo(filename, data) })
    : null
};

async function arranca() {
  puerta.querySelector('.arte').innerHTML = APP.casitas; // index.html ya cargó: esta función espera al documento
  const [{ initializeApp }, A, F] = await Promise.all(['app', 'auth', 'firestore'].map(x => import(`${SDK}firebase-${x}.js`)));
  const respuesta = await fetch('/__/firebase/init.json', { cache: 'no-store' });
  if (!respuesta.ok) throw new Error('No se pudo cargar la configuración de Firebase Hosting.');
  const firebaseConfig = await respuesta.json();
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId || !firebaseConfig.authDomain) {
    throw new Error('Configuración de Firebase incompleta.');
  }
  const app = initializeApp(firebaseConfig);
  const auth = A.getAuth(app);
  auth.languageCode = 'es';
  const fs = F.initializeFirestore(app, { ignoreUndefinedProperties: true });

  const conRed = () => { if (!navigator.onLine) throw 'No hay internet. Conéctate e intenta otra vez.'; };
  const correo = () => auth.currentUser?.email?.toLowerCase() ?? '';
  const sinPermiso = () => muestra(`La cuenta ${correo()} ya no tiene acceso a este grupo.`, false, true);
  const recuerda = id => { try { localStorage.alqGrupo = id; } catch {} };
  let gid = '';
  const en = ruta => `grupos/${gid}/${ruta}`; // Todo se guarda dentro del grupo abierto.
  const consulta = (ruta, partes) => ({
    where: (campo, op, valor) => consulta(ruta, [...partes, F.where(campo, op, valor)]),
    limit: n => consulta(ruta, [...partes, F.limit(n)]),
    onSnapshot: (bien, mal) => F.onSnapshot(F.query(F.collection(fs, en(ruta)), ...partes), { includeMetadataChanges: true }, bien,
      e => { if (e.code === 'permission-denied') sinPermiso(); mal?.(e); })
  });
  const db = {
    collection: ruta => consulta(ruta, []),
    doc: ruta => ({
      set: async d => { conRed(); await F.setDoc(F.doc(fs, en(ruta)), d); },
      delete: async () => { conRed(); await F.deleteDoc(F.doc(fs, en(ruta))); }
    })
  };

  const TABLAS = ['unidades', 'meses'];
  async function copia() {
    conRed();
    const r = { app: 'alquiler-casas', fecha: new Date().toISOString() };
    for (const t of TABLAS) r[t] = Object.fromEntries((await F.getDocsFromServer(F.collection(fs, en(t)))).docs.map(d => [d.id, d.data()]));
    guardaArchivo(`copia-alquileres-${new Date().toLocaleDateString('sv-SE')}.json`, JSON.stringify(r, null, 1), 'application/json');
  }
  // Solo se puede traer una copia cuando el grupo está vacío, para no pisar datos.
  async function trae(archivo) {
    conRed();
    let r; try { r = JSON.parse(await archivo.text()); } catch { throw 'Ese archivo no es una copia de la app.'; }
    if (r?.app !== 'alquiler-casas' || !r.unidades) throw 'Ese archivo no es una copia de la app.';
    for (const t of TABLAS) if (!(await F.getDocsFromServer(F.query(F.collection(fs, en(t)), F.limit(1)))).empty) throw 'Este grupo ya tiene datos. Solo se puede traer una copia cuando está vacío.';
    const todo = ['meses', 'unidades'].flatMap(t => Object.entries(r[t] ?? {}).map(([id, d]) => [`${t}/${id}`, d]));
    for (let i = 0; i < todo.length; i += 400) {
      const lote = F.writeBatch(fs);
      for (const [ruta, d] of todo.slice(i, i + 400)) lote.set(F.doc(fs, en(ruta)), d);
      await lote.commit();
    }
  }

  // Cuenta: en la PC va al pie del menú lateral; en el celular, en una ventana que abre el botón redondo.
  const conIcono = (icono, rotulo, props = {}) => { const b = crea('button', { type: 'button', ...props }); b.innerHTML = APP.ic(icono); b.append(rotulo); return b; };
  const avatar = t => crea('span', { className: 'ava', textContent: (t || '?')[0].toUpperCase(), ariaHidden: 'true' });
  const ficha = () => { const u = auth.currentUser, n = u?.displayName || correo().split('@')[0]; return crea('div', { className: 'yo' }, avatar(n), crea('span', {}, crea('b', { textContent: n }), crea('small', { textContent: correo(), title: correo() }))); };
  const avisa = t => { const a = document.getElementById('av'); a.replaceChildren(crea('span', { textContent: t })); a.hidden = false; clearTimeout(avisa.t); avisa.t = setTimeout(() => { a.hidden = true; }, 5000); };
  const intenta = f => async e => { const b = e.currentTarget; b.disabled = true;
    try { await f(); } catch (x) { console.error(x); avisa(typeof x === 'string' ? x : 'No se pudo. Revisa tu internet e intenta otra vez.'); }
    b.disabled = false; };
  const sale = async () => { await A.signOut(auth); location.reload(); };
  const guarda = async () => { await copia(); avisa('Copia guardada en tus descargas'); };
  document.getElementById('xl').after(conIcono('copia', 'Guardar copia', { className: 'nube', onclick: intenta(guarda) }));
  const pieLado = crea('div', { id: 'pieLado' });
  document.querySelector('aside').append(pieLado);
  const btCuenta = crea('button', { id: 'btCuenta', ariaLabel: 'Tu cuenta y herramientas' });
  document.querySelector('.top').append(btCuenta);
  const dCuenta = crea('dialog', { id: 'cuenta' });
  document.body.append(dCuenta);
  function pintaCuenta() {
    pieLado.replaceChildren(ficha(), conIcono('salir', 'Cerrar sesión', { className: 'salir', onclick: intenta(sale) }));
    btCuenta.replaceChildren(ficha().firstChild);
  }
  btCuenta.onclick = () => {
    const y = f => () => { dCuenta.close(); f(); }, u = auth.currentUser;
    dCuenta.replaceChildren(crea('div', { className: 'caja' }, crea('h2', { textContent: u?.displayName || 'Tu cuenta' }), crea('p', { className: 'sua', textContent: correo() }),
      crea('div', { className: 'menu' }, conIcono('grupo', 'Grupo y personas', { onclick: y(() => btGrupo.click()) }),
        conIcono('copia', 'Guardar copia', { onclick: e => { dCuenta.close(); intenta(guarda)(e); } }),
        conIcono('baja', 'Descargar para Power BI o Excel', { onclick: y(() => document.getElementById('xl').click()), hidden: document.getElementById('xl').hidden }),
        conIcono('luna', 'Cambiar a modo claro u oscuro', { onclick: () => document.getElementById('modo').click() }),
        conIcono('salir', 'Cerrar sesión', { className: 'salir', onclick: intenta(sale) }))));
    APP.viste(dCuenta); dCuenta.showModal();
  };

  const archivo = crea('input', { type: 'file', accept: '.json,application/json', hidden: true });
  const traer = crea('section', { id: 'trae', className: 'casa', hidden: true }, crea('p', { textContent: '¿Tienes una copia de tus alquileres? Tráela y aparecerán aquí.' }),
    crea('div', { className: 'acc', style: 'margin-top:12px' }, crea('button', { className: 'pri', textContent: 'Traer copia', onclick: () => archivo.click() })), archivo, crea('p', { className: 'err', role: 'alert' }));
  archivo.onchange = async () => { const p = traer.querySelector('.err'); p.textContent = 'Trayendo…';
    try { await trae(archivo.files[0]); p.textContent = ''; } catch (x) { console.error(x); p.textContent = typeof x === 'string' ? x : 'No se pudo traer la copia. Intenta otra vez.'; }
    archivo.value = ''; };
  document.getElementById('cab').before(traer);

  const entra = async () => {
    boton.disabled = true;
    const p = new A.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
    try { await A.signInWithPopup(auth, p); }
    catch (e) {
      console.error(e);
      const cerrado = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(e.code);
      muestra(cerrado ? 'No se completó el ingreso. Intenta otra vez.' : e.code === 'auth/popup-blocked' ? 'El navegador bloqueó la ventana de Google. Permite las ventanas emergentes e intenta otra vez.' : `No se pudo ingresar (${e.code}).`, true);
    }
    boton.disabled = false;
  };
  boton.onclick = entra;
  otra.onclick = sale;

  // Grupos: cada uno guarda sus casas, y sus miembros ven y editan lo mismo.
  let grupos = [], puedeCrear = false;
  const nombreDe = t => { const n = t.trim().replace(/\s+/g, ' '); if (!n) throw 'Escribe el nombre del grupo.'; return n; };
  async function creaGrupo(nombre, conAnteriores) {
    conRed();
    const ref = F.doc(F.collection(fs, 'grupos')), lote = F.writeBatch(fs);
    lote.set(ref, { nombre: nombreDe(nombre), dueno: correo(), miembros: [correo()] });
    // Lo registrado antes de que hubiera grupos pasa completo al primero.
    if (conAnteriores) for (const t of TABLAS) for (const d of (await F.getDocsFromServer(F.collection(fs, t))).docs) { lote.set(F.doc(fs, `${ref.path}/${t}/${d.id}`), d.data()); lote.delete(d.ref); }
    recuerda(ref.id);
    await lote.commit();
    return ref.id;
  }
  const falla = x => { console.error(x); return typeof x === 'string' ? x : x?.code === 'permission-denied' ? 'Tu cuenta no puede hacer ese cambio.' : 'No se pudo. Revisa tu internet e intenta otra vez.'; };
  nuevo.onsubmit = async e => { e.preventDefault(); const b = nuevo.lastChild; b.disabled = true;
    try { await creaGrupo(nuevo.querySelector('input').value, true); } catch (x) { texto.textContent = falla(x); }
    b.disabled = false; };

  const btGrupo = crea('button', { id: 'btGrupo', ariaLabel: 'Grupo y personas' });
  btGrupo.innerHTML = APP.ic('grupo', 20) + '<span></span>';
  document.getElementById('modo2').before(btGrupo);
  const dlg = crea('dialog', { id: 'grupo' });
  document.body.append(dlg);
  const abierto = () => grupos.find(g => g.id === gid);
  const forma = (id, rotulo, valor, accion, hace, extra = {}) => { const i = crea('input', { id, value: valor, maxLength: 40, autocomplete: 'off', ...extra }), b = crea('button', { textContent: accion });
    const f = crea('form', { noValidate: true }, crea('div', { className: 'fl' }, crea('label', { htmlFor: id, textContent: rotulo }, i), b));
    f.onsubmit = e => { e.preventDefault(); cambia(b, () => hace(i.value)); }; return f; };
  const error = crea('p', { className: 'err', role: 'alert' });
  async function cambia(b, f) { b.disabled = true; error.textContent = ''; try { conRed(); await f(); } catch (x) { error.textContent = falla(x); } b.disabled = false; }
  function pintaGrupo() {
    const g = abierto(); if (!g) return;
    btGrupo.querySelector('span').textContent = g.nombre;
    btGrupo.ariaLabel = `Grupo ${g.nombre}: ver personas`;
    if (!dlg.open) return;
    const mio = g.dueno === correo(), ref = F.doc(fs, 'grupos', g.id), caja = crea('div', { className: 'caja' }, crea('h2', { textContent: g.nombre }), crea('p', { className: 'sua', textContent: 'Todas estas personas ven y editan los mismos alquileres.' }));
    const personas = crea('section', { className: 'sec' }, crea('h3', { textContent: 'Personas' })), ajustes = crea('section', { className: 'sec' });
    caja.append(personas);
    personas.append(crea('ul', {}, ...g.miembros.map(m => { const li = crea('li', {}, avatar(m), crea('span', { className: 'co', textContent: m + (m === correo() ? ' (tú)' : '') }));
      if (m === g.dueno) li.append(crea('span', { className: 'sua', textContent: 'Creó el grupo' }));
      else if (mio) { const b = crea('button', { className: 'txt peli', textContent: 'Quitar' }); b.setAttribute('aria-label', 'Quitar a ' + m); b.onclick = () => cambia(b, () => F.updateDoc(ref, { miembros: F.arrayRemove(m) })); li.append(b); }
      return li; })));
    if (mio) { personas.append(forma('gCorreo', 'Agregar persona por su correo de Google', '', 'Agregar', async v => { const c = v.trim().toLowerCase();
      if (!/^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/.test(c)) throw 'Escribe un correo completo, por ejemplo nombre@gmail.com.';
      if (g.miembros.includes(c)) throw 'Esa persona ya está en el grupo.';
      if (g.miembros.length >= 20) throw 'El grupo ya tiene 20 personas.';
      await F.updateDoc(ref, { miembros: F.arrayUnion(c) }); }, { type: 'email', maxLength: 100, placeholder: 'nombre@gmail.com' }));
      ajustes.append(forma('gNombre', 'Nombre del grupo', g.nombre, 'Cambiar', async v => F.updateDoc(ref, { nombre: nombreDe(v) }))); }
    if (grupos.length > 1) { const s = crea('select', { id: 'gCual' }, ...grupos.map(x => crea('option', { value: x.id, textContent: x.nombre, selected: x.id === gid })));
      s.onchange = () => { recuerda(s.value); location.reload(); }; ajustes.prepend(crea('label', { htmlFor: 'gCual', textContent: 'Grupo abierto', style: 'margin-bottom:16px' }, s)); }
    if (puedeCrear) ajustes.append(forma('gNuevo', 'Crear otro grupo, con casas aparte', '', 'Crear', async v => { await creaGrupo(v); location.reload(); }));
    if (ajustes.children.length) caja.append(ajustes);
    caja.append(error, crea('div', { className: 'pie' }, crea('button', { textContent: 'Cerrar', onclick: () => dlg.close() })));
    dlg.replaceChildren(caja); APP.viste(dlg);
  }
  btGrupo.onclick = () => { error.textContent = ''; dlg.showModal(); pintaGrupo(); };

  let sesion = false;
  A.onAuthStateChanged(auth, async u => {
    if (!u) { if (sesion) location.reload(); else muestra('Ingresa con tu cuenta de Google para ver tus alquileres.', true); return; }
    if (sesion) return;
    sesion = true;
    muestra('Abriendo tus alquileres…');
    const lento = setTimeout(() => muestra('Todavía no se pudo abrir. Revisa tu internet; seguiremos intentando.', false, true), 10000);
    try { puedeCrear = (await F.getDoc(F.doc(fs, 'permitidos', correo()))).exists(); } catch (e) { console.error(e); }
    F.onSnapshot(F.query(F.collection(fs, 'grupos'), F.where('miembros', 'array-contains', correo())), { includeMetadataChanges: true }, s => {
      if (s.metadata.fromCache || s.metadata.hasPendingWrites) return;
      clearTimeout(lento);
      grupos = s.docs.map(d => ({ ...d.data(), id: d.id })).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
      if (gid) { if (abierto()) pintaGrupo(); else location.reload(); return; }
      if (!grupos.length) {
        if (puedeCrear) { muestra('Crea tu grupo. Después podrás agregar a otras personas para que vean lo mismo.', false, true); nuevo.hidden = false; }
        else muestra(`La cuenta ${correo()} no está en ningún grupo. Pide que te agreguen con este correo.`, false, true);
        return;
      }
      let ult; try { ult = localStorage.alqGrupo; } catch {}
      gid = (grupos.find(g => g.id === ult) ?? grupos[0]).id;
      puerta.hidden = true;
      pintaGrupo(); pintaCuenta();
      F.onSnapshot(F.query(F.collection(fs, en('unidades')), F.limit(1)), { includeMetadataChanges: true }, x => { traer.hidden = !x.empty || x.metadata.fromCache; }, () => {});
      lista(db);
    }, e => { console.error(e); muestra('No se pudieron abrir tus grupos. Vuelve a cargar la página.', false, true); });
  });
}
new Promise(r => document.readyState === 'loading' ? addEventListener('DOMContentLoaded', r) : r()).then(arranca).catch(e => { console.error(e); muestra('No se pudo conectar. Revisa tu internet y vuelve a abrir la página.'); });
}
