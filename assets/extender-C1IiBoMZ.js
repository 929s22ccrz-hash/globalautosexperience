import{n as e,t}from"./proteccion-DLRc0HR9.js";/* empty css                   */import{c as n,d as r,k as i,t as a}from"./iconos-B8t3e3h_.js";import{N as o,_t as s,b as c,d as l,m as u,s as d,u as f}from"./extension-BBzg3YQf.js";/* empty css               */var p=document.getElementById(`app`);if(window.top!==window.self){try{window.top.location.replace(window.location.href)}catch{}throw Error(`Global Autos no se abre dentro de otra página`)}document.getElementById(`anti-iframe`)?.remove();var m=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname),h=e=>e&&/\/img\/.+\.webp$/.test(e)?e.replace(/\.webp$/,`-1024.webp`):e||``,g=t=>i(e.whatsapp.number,t),_=(e,t)=>{try{if(t===void 0)return JSON.parse(localStorage.getItem(e)||`null`);localStorage.setItem(e,JSON.stringify(t))}catch{return null}};function v(){if(m){let e=_(`ga-publico-prueba`);if(e)return e}return e.prive?.publico||null}var y=0;async function b(){try{let e=await fetch(location.pathname,{method:`HEAD`,cache:`no-store`}),t=Date.parse(e.headers.get(`date`)||``);t&&(y=t-Date.now())}catch{}}var x=t=>`
  <div class="app-glow" aria-hidden="true"></div>
  <div class="fx">
    <header class="fx-brand">
      <span class="fx-brand__mark" role="img" aria-label="Global Autos"></span>
      <span class="kicker">Global Autos</span>
    </header>
    ${t}
    <footer class="fx-foot">
      <p>${n(e.legal.company)} · ${n(e.legal.nit)} · ${n(e.city)}</p>
      <p><a href="${n(e.site)}" rel="noopener">globalautosexperience.com</a> · <a href="${n(e.site)}/legal/privacidad.html" rel="noopener">Tratamiento de datos</a></p>
    </footer>
  </div>`;function S({title:e,text:t,retry:r=null,waText:i=`Hola Global Autos, necesito ayuda para pedir más días con el carro.`}){p.innerHTML=x(`
    <section class="fx-msg">
      <span class="fx-msg__icon">${a.alerta}</span>
      <h1 class="display">${e}</h1>
      <p class="muted">${t}</p>
      <div class="actions">
        ${r?`<button class="btn btn--primary btn--block" type="button" data-retry>${a.sincronizar}<span>Intentar de nuevo</span></button>`:``}
        <a class="btn ${r?`btn--ghost`:`btn--primary`} btn--block btn--wa" href="${n(g(i))}" target="_blank" rel="noopener">${a.whatsapp}<span>Escribir a Global Autos</span></a>
      </div>
    </section>`),p.querySelector(`[data-retry]`)?.addEventListener(`click`,r)}var C=new URLSearchParams(location.search),w=C.get(`c`)||``,T=C.get(`k`)||``,E=o().find(e=>e.id===w);function D({doc:e=``,error:r=``}={}){if(t({aviso:!1}),!E||!d(T))return S({title:`Código <em>no válido</em>`,text:`Este QR no corresponde a un carro de Global Autos o no se leyó completo. Vuelve a escanearlo, o escríbenos y te ayudamos.`});let i=v();if(!i)return S({title:`Escríbenos por <em>WhatsApp</em>`,text:`Para pedir más días con este carro escríbenos y te ayudamos enseguida.`,waText:`Hola Global Autos, necesito más días con la ${E.nombre}.`});p.innerHTML=x(`
    <section class="fx-hero">
      <p class="kicker">Más días · ${n(E.marca)}</p>
      <h1 class="display">¿Necesitas el carro <em>más días?</em></h1>
      <p class="fx-lead">Pídelos aquí, antes de tu hora de devolución. Pagas por transferencia y Global Autos te confirma por WhatsApp.</p>
    </section>
    ${E.foto?`<figure class="fx-car"><img src="${n(h(E.foto))}" alt="${n(E.nombre)}" /><figcaption><span class="kicker">Tu vehículo</span><span class="display">${n(E.nombre)}</span></figcaption></figure>`:``}
    <form class="card card--pad ext-form" data-form novalidate>
      <label class="field"><span class="field__label">Tu cédula o pasaporte</span><input class="field__input" name="doc" value="${n(e)}" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" required /><span class="field__hint">El mismo documento que está en tu contrato.</span></label>
      <p class="field__error" role="alert" data-err>${n(r)}</p>
      <button class="btn btn--primary btn--block" type="submit">${a.derecha}<span>Continuar</span></button>
    </form>
    <p class="ext-ayuda"><a href="${n(g(`Hola Global Autos, necesito más días con la ${E.nombre}.`))}" target="_blank" rel="noopener">${a.whatsapp} ¿Dudas? Escríbenos por WhatsApp</a></p>`);let o=p.querySelector(`[data-form]`);o.addEventListener(`submit`,async e=>{e.preventDefault();let t=o.doc.value,n=o.querySelector(`[data-err]`);if(u(t).length<5)return n.textContent=`Escribe tu número de documento completo.`,o.doc.focus();let r=o.querySelector(`button`);r.disabled=!0,r.querySelector(`span`).textContent=`Buscando tu alquiler…`;try{let e=await O(i,t);if(!e){let e=(_(`ga-ext-fallos`)||0)+1;return _(`ga-ext-fallos`,e),e>=5&&await new Promise(t=>setTimeout(t,Math.min(30,e*3)*1e3)),D({doc:t,error:`No encontramos un alquiler en curso de este carro con ese documento. Revísalo o escríbenos por WhatsApp.`})}_(`ga-ext-fallos`,0),A(e)}catch{S({title:`Sin <em>conexión</em>`,text:`No pudimos revisar tu alquiler. Revisa tu internet e inténtalo de nuevo.`,retry:()=>D({doc:t})})}})}async function O(e,t){let n=c(w,await l(w,T,t)),r=e.endpoint.replace(/\/+$/,``),i=await s({method:`GET`,url:`${r}/${e.bucket}/${n}`,accessKeyId:e.accessKeyId,secretAccessKey:e.secretAccessKey,region:e.region,expires:900,date:new Date(Date.now()+y)}),a=await fetch(i,{cache:`no-store`,credentials:`omit`});if(a.status===404||a.status===403)return null;if(!a.ok)throw Error(`HTTP ${a.status}`);let o=await a.json(),u=`${r}/${e.bucket}/solicitudes/${w}/${o?.contrato?.id}/`;if(!(o?.v===1&&o.carro?.id===w&&/^[\w-]+$/.test(o?.contrato?.id||``)&&(o.subir||[]).every(e=>String(e.json).startsWith(u)&&String(e.archivo).startsWith(u))))throw Error(`sobre`);return{...o,doc:t}}function k(e,t){let r=`Tu solicitud de +${n(e.dias)} ${n(t(e.dias))}`;if(e.estado===`aprobada`)return`${r} fue <b>aprobada</b>.${e.hasta?` Nueva devolución: <b>${n(f(e.hasta))}</b>`:``}`;if(e.estado===`rechazada`){let t=String(e.motivo||``).trim();return`${r} <b>no fue aprobada</b>${t?`: ${n(t.charAt(0).toLowerCase()+t.slice(1))}`:``}. Si necesitas ayuda, escríbenos.`}return`${r} está <b>en revisión</b>. Te confirmamos por WhatsApp.`}function A(e,t=1){let i=Math.min(15,Math.max(0,Math.floor(Number(e.maxDias??15))||0));i<1&&(t=0);let o=t=>e.unidad===`jornada`?t===1?`jornada`:`jornadas`:t===1?`día`:`días`,s=e.unidad===`jornada`?432e5:864e5,c=Date.parse(e.fin),l=Date.now()+y-c,u=_(`ga-ext-${e.contrato.id}`),d=e.ultima||(u?.enviada&&Date.now()-Date.parse(u.enviada)<2592e5?{estado:`nueva`,dias:u.dias,fecha:u.enviada}:null),m=(e.subir||[]).length&&Date.parse(e.vence)>Date.now()+y,h=i>=1&&e.banco&&m,v=i>=1&&m&&e.wompi?.publica&&e.wompi?.opciones,b=()=>{let u=new Date(c+t*s),m=t*e.tarifa;p.innerHTML=x(`
      <section class="fx-hero">
        <p class="kicker">${n(e.carro.nombre||E.nombre)}${e.contrato.numero?` · ${n(e.contrato.numero)}`:``}</p>
        <h1 class="display">Hola, <em>${n(e.cliente||`bienvenido`)}</em></h1>
        <p class="fx-lead">Tu devolución: <b>${n(f(e.fin))}</b></p>
      </section>
      ${d?`<div class="notice ${d.estado===`aprobada`?`notice--ok`:d.estado===`rechazada`?`notice--bad`:``}">${d.estado===`aprobada`?a.ok:a.reloj}<span>${k(d,o)}</span></div>`:``}
      ${l>0?`<div class="notice notice--bad">${a.alerta}<span><b>Tu hora de devolución ya pasó.</b> Desde ahí se cobra el retraso${e.retraso?.hora?` (${n(r(e.retraso.hora))} por hora; desde la 3.ª hora, un día completo)`:``}. Pide los días ahora y paga, o devuelve el carro.</span></div>`:``}
      ${i<1?`<div class="notice notice--bad">${a.calendario}<span>La ${n(e.carro.nombre||E.nombre)} tiene <b>otra reserva justo después</b> de tu devolución, así que no se puede extender desde aquí. Escríbenos por WhatsApp y buscamos una opción.</span></div>`:``}
      <section class="card card--pad ext-dias" ${i<1?`hidden`:``}>
        <p class="field__label">${e.unidad===`jornada`?`¿Cuántas jornadas más?`:`¿Cuántos días más?`}</p>
        <div class="ext-stepper">
          <button type="button" class="ext-stepper__btn" data-menos aria-label="Menos" ${t<=1?`disabled`:``}>−</button>
          <span class="ext-stepper__n num" aria-live="polite"><b>${t}</b> ${n(o(t))}</span>
          <button type="button" class="ext-stepper__btn" data-mas aria-label="Más" ${t>=i?`disabled`:``}>+</button>
        </div>
        <dl class="rows">
          <div><dt>Nueva devolución</dt><dd><b>${n(f(u))}</b></dd></div>
          <div><dt>${n(r(e.tarifa))} × ${t}</dt><dd class="num">${n(r(m))}</dd></div>
        </dl>
        ${t>=i?`<p class="field__hint">¿Más de ${i} ${n(o(i))}? Escríbenos por WhatsApp.</p>`:``}
      </section>
      <div class="actions">
        ${v?`<button class="btn btn--primary btn--block" type="button" data-enlinea>${a.recibo}<span>Pagar ${n(r(m))} en línea</span></button>
               <p class="ext-metodos">Tarjeta, PSE, Nequi o Botón Bancolombia · se aprueba solo</p>
               ${h?`<button class="btn btn--ghost btn--block" type="button" data-pagar>Prefiero pagar por transferencia</button>`:``}`:h?`<button class="btn btn--primary btn--block" type="button" data-pagar>${a.recibo}<span>Pagar ${n(r(m))} por transferencia</span></button>`:i<1?`<a class="btn btn--primary btn--block btn--wa" href="${n(g(`Hola Global Autos, soy ${e.cliente}. Necesito más días con la ${e.carro.nombre||E.nombre}${e.contrato.numero?` (${e.contrato.numero})`:``}. ¿Hay alguna opción?`))}" target="_blank" rel="noopener">${a.whatsapp}<span>Escribir a Global Autos</span></a>`:`<a class="btn btn--primary btn--block btn--wa" href="${n(g(`Hola Global Autos, soy ${e.cliente}. Necesito ${t} ${o(t)} más con la ${e.carro.nombre||E.nombre}${e.contrato.numero?` (${e.contrato.numero})`:``}, hasta el ${f(u)}. ¿Me envían los datos para transferir ${r(m)}?`))}" target="_blank" rel="noopener">${a.whatsapp}<span>Pedir los datos de pago por WhatsApp</span></a>`}
        <button class="btn btn--ghost btn--block" type="button" data-volver>Volver</button>
      </div>`),p.querySelector(`[data-menos]`).addEventListener(`click`,()=>(t=Math.max(1,t-1),b())),p.querySelector(`[data-mas]`).addEventListener(`click`,()=>(t=Math.min(i,t+1),b())),p.querySelector(`[data-volver]`).addEventListener(`click`,()=>D({doc:e.doc})),p.querySelector(`[data-pagar]`)?.addEventListener(`click`,()=>j(e,t)),p.querySelector(`[data-enlinea]`)?.addEventListener(`click`,()=>R(e,t))};b()}function j(e,t){let i=e.banco,o=t*e.tarifa,s=e.unidad===`jornada`?t===1?`jornada`:`jornadas`:t===1?`día`:`días`,c=(e,t,r=``)=>t?`<div><dt>${n(e)}</dt><dd>${n(t)}${r?` <button class="ext-copiar" type="button" data-copiar="${n(r)}" aria-label="Copiar ${n(e)}">${a.copiar}</button>`:``}</dd></div>`:``;p.innerHTML=x(`
    <section class="fx-hero">
      <p class="kicker">Paso final · solo transferencia</p>
      <h1 class="display">Transfiere <em>${n(r(o)).replace(` `,`&nbsp;`)}</em></h1>
      <p class="fx-lead">Por ${t} ${n(s)} más con la ${n(e.carro.nombre||E.nombre)}. Después sube aquí el comprobante.</p>
    </section>
    <dl class="rows card card--pad ext-banco">
      ${c(`Banco`,i.banco)}
      ${c(`Tipo de cuenta`,i.tipo)}
      ${c(`Número`,i.numero,String(i.numero).replace(/\D/g,``))}
      ${c(`Titular`,i.titular)}
      ${c(`Cédula / NIT`,i.documento,i.documento)}
      ${c(`Llave Bre-B`,i.llave,i.llave)}
      ${c(`Valor`,r(o),String(o))}
    </dl>
    ${i.nota?`<p class="muted" style="font-size:13.5px;margin:10px 4px 0">${n(i.nota)}</p>`:``}
    <form class="card card--pad ext-form" data-form novalidate style="margin-top:14px">
      <p class="field__label">Comprobante de la transferencia</p>
      <label class="ext-subir" data-subir>
        <input type="file" accept="image/*,application/pdf" name="archivo" hidden />
        <span class="ext-subir__vacio">${a.camara}<span>Subir foto o captura del comprobante</span></span>
      </label>
      <label class="field"><span class="field__label">Tu celular (WhatsApp)</span><input class="field__input" name="telefono" type="tel" inputmode="tel" autocomplete="tel" placeholder="300 123 4567" /></label>
      <label class="field"><span class="field__label">Nota (opcional)</span><textarea class="field__input" name="nota" rows="2" maxlength="300"></textarea></label>
      <p class="field__error" role="alert" data-err></p>
      <button class="btn btn--primary btn--block" type="submit" data-enviar disabled>${a.enviar}<span>Enviar solicitud</span></button>
      <p class="field__hint" style="margin-top:10px">Global Autos revisa que la transferencia haya llegado y te confirma. Hasta entonces, tu devolución sigue siendo: ${n(f(e.fin))}</p>
    </form>
    <div class="actions"><button class="btn btn--ghost btn--block" type="button" data-volver>Volver</button></div>`),p.querySelectorAll(`[data-copiar]`).forEach(e=>e.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(e.dataset.copiar),e.classList.add(`is-ok`),setTimeout(()=>e.classList.remove(`is-ok`),1400)}catch{}})),p.querySelector(`[data-volver]`).addEventListener(`click`,()=>A(e,t));let l=p.querySelector(`[data-form]`),u=p.querySelector(`[data-subir]`),d=l.querySelector(`[data-enviar]`),m=l.querySelector(`[data-err]`),h=null;l.archivo.addEventListener(`change`,async()=>{let e=l.archivo.files?.[0];if(e){if(m.textContent=``,e.size>12582912)return m.textContent=`El archivo es muy grande. Sube una captura de pantalla.`;try{h=/pdf$/i.test(e.type)||/\.pdf$/i.test(e.name)?{blob:e,tipo:`application/pdf`}:{blob:await M(e),tipo:`image/jpeg`}}catch{return h=null,m.textContent=`No se pudo leer ese archivo. Sube una foto o captura del comprobante.`}u.classList.add(`is-listo`),u.querySelector(`.ext-subir__vacio`).innerHTML=h.tipo===`application/pdf`?`${a.documento}<span>${n(e.name||`Comprobante.pdf`)} · cambiar</span>`:`<img src="${URL.createObjectURL(h.blob)}" alt="Comprobante" /><span>Cambiar</span>`,d.disabled=!1}}),l.addEventListener(`submit`,async i=>{if(i.preventDefault(),!h)return m.textContent=`Sube el comprobante de la transferencia.`;d.disabled=!0,d.querySelector(`span`).textContent=`Enviando…`;try{await N(e,t,h,{telefono:l.telefono.value,nota:l.nota.value}),B(e,t)}catch{d.disabled=!1,d.querySelector(`span`).textContent=`Enviar solicitud`,m.innerHTML=`No se pudo enviar. Revisa tu internet e intenta otra vez, o <a href="${n(g(`Hola Global Autos, quiero ${t} ${s} más con la ${e.carro.nombre||E.nombre} y ya transferí ${r(o)}. Les envío el comprobante.`))}" target="_blank" rel="noopener">mándanos el comprobante por WhatsApp</a>.`}})}async function M(e){let t=await createImageBitmap(e),n=Math.min(1,1600/Math.max(t.width,t.height)),r=document.createElement(`canvas`);r.width=Math.round(t.width*n),r.height=Math.round(t.height*n);let i=r.getContext(`2d`);return i.fillStyle=`#ffffff`,i.fillRect(0,0,r.width,r.height),i.drawImage(t,0,0,r.width,r.height),new Promise((e,t)=>r.toBlob(n=>n?e(n):t(Error(`foto`)),`image/jpeg`,.82))}async function N(e,t,n,{telefono:r=``,nota:i=``}){let a=`ga-ext-${e.contrato.id}`,o=(((_(a)||{}).cupo??-1)+1)%e.subir.length,s=e.subir[o],c=async(e,t,n)=>{let r=await fetch(e,{method:`PUT`,body:t,headers:{"Content-Type":n},credentials:`omit`});if(!r.ok)throw Error(`HTTP ${r.status}`)};await c(s.archivo,n.blob,n.tipo);let u=await l(w,T,e.doc);await c(s.json,JSON.stringify({v:1,huella:u,dias:t,monto:t*e.tarifa,quien:e.cliente||``,telefono:String(r).replace(/[^\d+]/g,``).slice(0,16),nota:String(i).trim().slice(0,300),comprobanteTipo:n.tipo,creado:new Date(Date.now()+y).toISOString()}),`application/json`),_(a,{cupo:o,dias:t,enviada:new Date().toISOString()})}var P=`ga-ext-pago`,F=`https://checkout.wompi.co/p/`;function I(e){let t=`ga-ext-${e.contrato.id}`,n=(((_(t)||{}).cupo??-1)+1)%e.subir.length;return{i:n,cupo:e.subir[n],clave:t}}var L=async(e,t,n)=>{let r=await fetch(e,{method:`PUT`,body:t,headers:{"Content-Type":n},credentials:`omit`});if(!r.ok)throw Error(`HTTP ${r.status}`)};function R(e,t){let i=t*e.tarifa,o=e.unidad===`jornada`?t===1?`jornada`:`jornadas`:t===1?`día`:`días`,s=new Date(Date.parse(e.fin)+t*(e.unidad===`jornada`?432e5:864e5));p.innerHTML=x(`
    <section class="fx-hero">
      <p class="kicker">Pago en línea · seguro con Wompi</p>
      <h1 class="display">Paga <em>${n(r(i)).replace(` `,`&nbsp;`)}</em></h1>
      <p class="fx-lead">Por ${t} ${n(o)} más con la ${n(e.carro.nombre||E.nombre)}. Tu nueva devolución: <b>${n(f(s))}</b></p>
    </section>
    <ul class="card card--pad ext-pasos">
      <li>${a.ok}<span>Pagas en la página oficial de <b>Wompi</b> (de Bancolombia): tarjeta, PSE, Nequi o Botón Bancolombia.</span></li>
      <li>${a.ok}<span>Cuando Wompi apruebe el pago, <b>tu extensión se aprueba sola</b>: no tienes que mandar comprobante.</span></li>
      <li>${a.ok}<span>Al terminar, toca <b>«Volver al comercio»</b> para regresar aquí.</span></li>
    </ul>
    <form class="card card--pad ext-form" data-form novalidate style="margin-top:14px">
      <label class="field"><span class="field__label">Tu celular (WhatsApp) · opcional</span><input class="field__input" name="telefono" type="tel" inputmode="tel" autocomplete="tel" placeholder="300 123 4567" /></label>
      <p class="field__error" role="alert" data-err></p>
      <button class="btn btn--primary btn--block" type="submit" data-ir>${a.recibo}<span>Ir a pagar ${n(r(i))}</span></button>
    </form>
    <div class="actions"><button class="btn btn--ghost btn--block" type="button" data-volver>Volver</button></div>`),p.querySelector(`[data-volver]`).addEventListener(`click`,()=>A(e,t));let c=p.querySelector(`[data-form]`);c.addEventListener(`submit`,async a=>{a.preventDefault();let u=c.querySelector(`[data-ir]`),d=c.querySelector(`[data-err]`),f=_(`ga-ext-refs`)||[],p=(e.wompi.opciones[t]||[]).find(e=>!f.includes(e.ref));if(!p)d.innerHTML=`No quedan intentos de pago en este celular. <a href="${n(g(`Hola Global Autos, quiero pagar ${t} ${o} más con la ${e.carro.nombre||E.nombre} en línea y no me deja.`))}" target="_blank" rel="noopener">Escríbenos por WhatsApp</a>.`;else{u.disabled=!0,u.querySelector(`span`).textContent=`Preparando el pago…`;try{let{i:n,cupo:r,clave:a}=I(e),o=await l(w,T,e.doc);await L(r.json,JSON.stringify({v:1,huella:o,dias:t,monto:i,quien:e.cliente||``,telefono:String(c.telefono.value).replace(/[^\d+]/g,``).slice(0,16),nota:``,pago:{metodo:`wompi`,referencia:p.ref},creado:new Date(Date.now()+y).toISOString()}),`application/json`),_(a,{cupo:n,dias:t,enviada:new Date().toISOString()}),_(`ga-ext-refs`,[...f,p.ref].slice(-60)),_(P,{ref:p.ref,pagoUrl:r.pago,dias:t,cliente:e.cliente||``,carro:e.carro.nombre||E.nombre,numero:e.contrato.numero||``,hasta:s.toISOString(),total:i,creado:new Date().toISOString()});let u=`${location.origin}${location.pathname}?c=${encodeURIComponent(w)}&k=${encodeURIComponent(T)}`,d=m&&e.wompi.checkout?e.wompi.checkout:F,h=new URLSearchParams({"public-key":e.wompi.publica,currency:`COP`,"amount-in-cents":String(Math.round(i*100)),reference:p.ref,"signature:integrity":p.firma,"redirect-url":u});location.href=`${d}?${h}`}catch{u.disabled=!1,u.querySelector(`span`).textContent=`Ir a pagar ${r(i)}`,d.textContent=`No se pudo preparar el pago. Revisa tu internet e intenta otra vez.`}}})}async function z(e){let t=_(P);if(history.replaceState(null,``,`${location.pathname}?c=${encodeURIComponent(w)}&k=${encodeURIComponent(T)}`),!t?.pagoUrl||!/^[\w-]{3,80}$/.test(e))return S({title:`Recibimos tu <em>pago</em>`,text:`Para dejarlo listo escríbenos por WhatsApp con este número de pago: <b>${n(e)}</b>.`,waText:`Hola Global Autos, pagué en línea los días de más. Número de pago: ${e}`});p.innerHTML=`<div class="lock"><div><div class="lock__mark" role="img" aria-label="Global Autos"></div><p class="kicker">Registrando tu pago…</p></div></div>`;try{await L(t.pagoUrl,JSON.stringify({v:1,transaccion:e,referencia:t.ref}),`application/json`)}catch{return S({title:`Casi <em>listo</em>`,text:`No pudimos registrar tu pago por la conexión. Intenta de nuevo; si no, escríbenos con el número de pago <b>${n(e)}</b>.`,retry:()=>z(e),waText:`Hola Global Autos, pagué en línea los días de más (${t.carro}${t.numero?`, ${t.numero}`:``}). Número de pago: ${e}`})}_(P,null);let i=t.dias===1?`día`:`días`;p.innerHTML=x(`
    <section class="fx-done">
      <span class="fx-done__icon">${a.ok}</span>
      <p class="kicker">Pago en línea</p>
      <h1 class="display">¡Gracias, <em>${n(t.cliente||`listo`)}</em>!</h1>
      <p class="fx-lead">Registramos tu pago de <b>${n(r(t.total))}</b> por ${t.dias} ${i} más. Apenas Wompi lo confirme como aprobado, <b>tu extensión se aprueba sola</b> y tu nueva devolución queda: <b>${n(f(t.hasta))}</b></p>
      <p class="muted">Si Wompi no aprobó el pago, no se cobra nada y puedes intentarlo otra vez. Para ver el estado, vuelve a escanear el QR del carro. Número de pago: ${n(e)}</p>
      <div class="actions">
        <a class="btn btn--ghost btn--block btn--wa" href="${n(g(`Hola Global Autos, soy ${t.cliente}. Pagué en línea ${t.dias} ${i} más con la ${t.carro}${t.numero?` (${t.numero})`:``}. Número de pago: ${e}`))}" target="_blank" rel="noopener">${a.whatsapp}<span>Avisar por WhatsApp</span></a>
      </div>
    </section>`)}function B(e,t){let i=e.unidad===`jornada`?t===1?`jornada`:`jornadas`:t===1?`día`:`días`,o=e.carro.nombre||E.nombre;p.innerHTML=x(`
    <section class="fx-done">
      <span class="fx-done__icon">${a.ok}</span>
      <p class="kicker">Solicitud enviada</p>
      <h1 class="display">¡Listo, <em>${n(e.cliente||`gracias`)}</em>!</h1>
      <p class="fx-lead">Recibimos tu solicitud de <b>${t} ${n(i)} más</b> y el comprobante. Global Autos revisa la transferencia y te confirma por WhatsApp.</p>
      <p class="muted">Hasta que te confirmemos, tu devolución sigue siendo: ${n(f(e.fin))}</p>
      <div class="actions">
        <a class="btn btn--primary btn--block btn--wa" href="${n(g(`Hola Global Autos, soy ${e.cliente}. Acabo de pedir ${t} ${i} más con la ${o}${e.contrato.numero?` (${e.contrato.numero})`:``} y subí el comprobante de ${r(t*e.tarifa)}.`))}" target="_blank" rel="noopener">${a.whatsapp}<span>Avisar por WhatsApp</span></a>
      </div>
    </section>`)}var V=C.get(`id`);b().finally(()=>V&&E&&d(T)?z(V):D());