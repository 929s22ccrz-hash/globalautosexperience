// Parche para la app publicada (GA Privé): puntos de miles MIENTRAS se escribe en los
// campos de pesos (data-money): tarifa por día, valores, gastos… Así se nota un cero de más.
// Es la misma lógica que ya está en el código fuente (src/app/lib/util.js → puntosDeMiles y
// los escuchas de src/app/main.js); este archivo solo existe mientras la app publicada sea
// la versión anterior. La próxima publicación completa de la app lo reemplaza.
;(() => {
  function puntosDeMiles(input, previo) {
    const v = input.value
    const pos = input.selectionStart ?? v.length
    let dig = v.replace(/\D/g, '')
    let antes = v.slice(0, pos).replace(/\D/g, '').length
    if (previo && previo.v.length === v.length + 1 && previo.v.replace(/\D/g, '') === dig) {
      const d = previo.v.slice(0, previo.pos).replace(/\D/g, '').length
      if (previo.tipo === 'deleteContentBackward' && d > 0) {
        dig = dig.slice(0, d - 1) + dig.slice(d)
        antes = d - 1
      } else if (previo.tipo === 'deleteContentForward') {
        dig = dig.slice(0, d) + dig.slice(d + 1)
        antes = d
      }
    }
    const neg = /^[\s$]*-/.test(v) ? '-' : ''
    const limpio = dig.replace(/^0+(?=\d)/, '').slice(0, 12)
    antes -= dig.length - dig.replace(/^0+(?=\d)/, '').length
    const pref = limpio && v.includes('$') ? '$ ' : ''
    const nuevo = limpio ? pref + neg + limpio.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : neg
    if (nuevo !== v) input.value = nuevo
    let p = pref.length + neg.length
    for (let n = 0; p < nuevo.length && n < Math.max(0, antes); p++) if (/\d/.test(nuevo[p])) n++
    try {
      if (nuevo !== v || previo) input.setSelectionRange(p, p)
    } catch {
      /* sin cursor */
    }
  }
  const antesDeEscribir = new WeakMap()
  const esPesos = (i) => i instanceof HTMLInputElement && i.matches('[data-money]')
  document.addEventListener('beforeinput', (e) => {
    const i = e.target
    if (esPesos(i)) antesDeEscribir.set(i, { v: i.value, pos: i.selectionStart ?? i.value.length, tipo: e.inputType })
  })
  document.addEventListener('input', (e) => {
    const i = e.target
    if (!esPesos(i)) return
    puntosDeMiles(i, antesDeEscribir.get(i))
    antesDeEscribir.delete(i)
  })
})()
