/* Velocímetro de servicio — Desarrollo GF
   gauge({frac, faltaTxt, unidad, desde, hasta, tema}) -> <svg> 300x190
   frac: 0 = recién hecho, 1 = toca (puede pasar de 1 si está vencido) */
(function () {
  const A0 = 210, A1 = -30;           // ángulos (grados, 0 = derecha, sentido antihorario)
  const CX = 150, CY = 130, R = 112;
  const pt = (a, r) => [CX + r * Math.cos(a * Math.PI / 180), CY - r * Math.sin(a * Math.PI / 180)];
  const ang = f => A0 + (A1 - A0) * Math.max(0, Math.min(1.08, f));
  const arc = (f0, f1, r) => { const a = pt(ang(f0), r), b = pt(ang(f1), r); const big = Math.abs(ang(f1) - ang(f0)) > 180 ? 1 : 0; return `M${a[0].toFixed(1)} ${a[1].toFixed(1)} A${r} ${r} 0 ${big} 1 ${b[0].toFixed(1)} ${b[1].toFixed(1)}`; };
  window.gauge = function (o) {
    const dark = o.tema !== 'claro';
    const track = dark ? '#262a31' : '#e3e6ea', tick = dark ? '#5b626c' : '#9aa1aa', txt = dark ? '#eef0f2' : '#16181b', mut = dark ? '#8f959e' : '#646a73';
    const f = o.frac, col = o.color || (f >= 1 ? '#e5484d' : f >= .8 ? '#e0a33a' : '#3fbf73');
    let s = `<svg viewBox="0 0 300 206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avance hacia el próximo servicio">
      <defs><filter id="glw" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter></defs>
      <path d="${arc(0, 1, R)}" fill="none" stroke="${track}" stroke-width="14" stroke-linecap="round"/>
      <path d="${arc(0, .8, R)}" fill="none" stroke="#3fbf73" stroke-opacity=".22" stroke-width="14"/>
      <path d="${arc(.8, .95, R)}" fill="none" stroke="#e0a33a" stroke-opacity=".28" stroke-width="14"/>
      <path d="${arc(.95, 1, R)}" fill="none" stroke="#e5484d" stroke-opacity=".35" stroke-width="14" stroke-linecap="round"/>`;
    if (f > 0.005) s += `<path d="${arc(0, Math.min(f, 1.08), R)}" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" filter="url(#glw)" opacity=".55"/><path d="${arc(0, Math.min(f, 1.08), R)}" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round"/>`;
    for (let i = 0; i <= 20; i++) { const a = ang(i / 20), big = i % 5 === 0; const p1 = pt(a, R - 14), p2 = pt(a, R - (big ? 26 : 20)); s += `<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="${tick}" stroke-width="${big ? 2 : 1}" stroke-linecap="round"/>`; }
    const an = ang(f), tip = pt(an, R - 30), b1 = pt(an + 90, 5), b2 = pt(an - 90, 5);
    s += `<path d="M${b1[0].toFixed(1)} ${b1[1].toFixed(1)} L${tip[0].toFixed(1)} ${tip[1].toFixed(1)} L${b2[0].toFixed(1)} ${b2[1].toFixed(1)} Z" fill="#d9480f"/>
      <circle cx="${CX}" cy="${CY}" r="9" fill="${dark ? '#181b20' : '#fff'}" stroke="#d9480f" stroke-width="3"/>
      <text x="${CX}" y="${CY + 36}" text-anchor="middle" font-size="22" font-weight="700" fill="${txt}" font-family="Orbitron,Chakra Petch,sans-serif">${o.faltaTxt}</text>
      <text x="${CX}" y="${CY + 54}" text-anchor="middle" font-size="11.5" fill="${mut}" font-family="Chakra Petch,system-ui,sans-serif">${o.sub || ''}</text>`;
    const pa = pt(A0, R + 2), pb = pt(A1, R + 2);
    s += `<text x="${pa[0] + 6}" y="${pa[1] + 15}" text-anchor="middle" font-size="10.5" fill="${mut}" font-family="Chakra Petch,system-ui,sans-serif">${o.desde}</text>
      <text x="${pb[0] - 6}" y="${pb[1] + 15}" text-anchor="middle" font-size="10.5" fill="${mut}" font-family="Chakra Petch,system-ui,sans-serif">${o.hasta}</text>`;
    return s + '</svg>';
  };
})();
