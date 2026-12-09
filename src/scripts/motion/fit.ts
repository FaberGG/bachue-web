/** Ajusta el tamaño de fuente de [data-fit] para ocupar el ancho útil de su contenedor. */
export function fitText() {
  document.querySelectorAll<HTMLElement>('[data-fit]').forEach((el) => {
    const parent = el.parentElement;
    if (!parent) return;
    const cs = getComputedStyle(parent);
    const available = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const max = Number(el.dataset.fitMax ?? 1);
    el.style.fontSize = '100px';
    el.style.width = 'max-content'; // medir el texto, no la caja de bloque
    const natural = el.getBoundingClientRect().width;
    el.style.width = '';
    if (!natural) return;
    el.style.fontSize = `${Math.floor(((100 * available) / natural) * max * 100) / 100}px`;
  });
}
