/* Siluetas de perfil por tipo de vehículo — Desarrollo GF
   silueta(tipo, {tema:'oscuro'|'claro', id}) devuelve un <svg> de 240x100 */
(function () {
  const W = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#ll-ID)"/><circle cx="${cx}" cy="${cy}" r="${r * .45}" fill="url(#rin-ID)"/><circle cx="${cx}" cy="${cy}" r="${r * .14}" fill="#0b0c0e"/>`;
  const F = {
    carro: { // sedán de tres volúmenes
      body: 'M10 70 L8 58 Q10 46 22 44 L54 41 Q66 28 82 23 L136 21 Q150 22 168 40 L214 46 Q228 49 231 58 L232 68 Q232 72 226 72 L206 72 A20 20 0 0 0 166 72 L82 72 A20 20 0 0 0 42 72 L16 72 Q10 72 10 70 Z',
      win: 'M60 41 Q70 30 84 27 L108 26 L108 41 Z M113 26 L134 25 Q146 27 160 40 L113 41 Z',
      line: 'M24 52 L222 54', wheels: [[62, 72, 15], [186, 72, 15]] },
    camioneta: { // SUV
      body: 'M8 70 L8 40 Q10 24 24 21 L150 18 Q162 19 178 38 L222 44 Q231 46 232 56 L232 68 Q232 72 226 72 L206 72 A20 20 0 0 0 166 72 L82 72 A20 20 0 0 0 42 72 L12 72 Q8 72 8 70 Z',
      win: 'M18 26 Q19 24 24 24 L60 23 L60 38 L18 38 Z M66 23 L108 22 L108 38 L66 38 Z M114 22 L146 22 Q156 23 168 38 L114 38 Z',
      line: 'M12 50 L224 52', wheels: [[62, 72, 16], [186, 72, 16]] },
    pickup: {
      body: 'M8 70 L8 46 L98 44 L102 24 Q103 20 108 20 L148 19 Q156 20 172 40 L220 44 Q230 46 232 56 L232 68 Q232 72 226 72 L206 72 A20 20 0 0 0 166 72 L84 72 A20 20 0 0 0 44 72 L12 72 Q8 72 8 70 Z',
      win: 'M108 24 L146 23 Q152 24 164 40 L108 40 Z',
      line: 'M12 54 L224 54 M98 46 L98 70', wheels: [[64, 72, 16], [186, 72, 16]] },
    camion: {
      body: 'M8 64 L8 16 Q8 12 12 12 L136 12 Q140 12 140 16 L140 64 Z M144 66 L144 26 Q145 22 150 22 L196 22 Q204 22 210 34 L226 46 Q232 48 232 56 L232 68 Q232 72 228 72 L208 72 A18 18 0 0 0 172 72 L144 72 Z M8 64 L144 64 L144 72 L78 72 A18 18 0 0 0 42 72 L8 72 Z',
      win: 'M154 28 L194 28 Q200 28 204 36 L212 44 L154 44 Z',
      line: 'M14 20 L134 20', wheels: [[60, 74, 15], [190, 74, 15]] },
    moto: {
      body: 'M70 44 Q84 34 104 36 L126 34 Q140 26 160 30 L168 36 L150 46 L118 52 L96 50 Q82 50 70 44 Z M100 53 L150 51 L146 70 L108 72 Z',
      win: '', str: [['M188 70 L166 26', 5], ['M158 24 L178 21', 4], ['M54 70 L110 62', 5], ['M96 68 L34 60', 4]], lamp: [172, 38],
      line: 'M108 41 L156 37', wheels: [[54, 70, 22], [188, 70, 22]] },
    cuatri: {
      body: 'M150 50 Q166 34 196 38 Q214 42 220 54 L206 56 Q196 44 176 46 L160 52 Z M20 54 Q28 40 52 40 Q76 40 90 50 L80 54 Q68 46 52 46 Q34 46 28 56 Z M84 48 L100 36 L150 36 L160 48 L150 56 L96 56 Z M104 56 L146 56 L142 70 L108 70 Z',
      win: '', str: [['M152 36 L156 26', 4], ['M146 26 L166 24', 4], ['M26 34 L74 34', 3], ['M166 30 L204 32', 3]],
      line: 'M100 46 L152 44', wheels: [[56, 68, 22], [186, 68, 22]] },
    tractor: {
      body: 'M96 54 L96 38 L204 40 Q214 41 214 50 L214 64 L96 66 Z M68 34 L68 8 Q68 6 70 6 L118 6 Q120 6 120 8 L124 34 L124 40 L68 40 Z M150 18 L156 18 L156 40 L150 40 Z',
      win: 'M74 11 L114 11 L117 31 L74 31 Z',
      line: 'M100 46 L208 47', wheels: [[64, 62, 30], [196, 76, 16]] }
  };
  window.silueta = function (tipo, o) {
    o = o || {}; const f = F[tipo] || F.carro; const id = (o.id || 's') + Math.random().toString(36).slice(2, 6);
    const dark = o.tema !== 'claro';
    const b1 = dark ? (o.chica ? '#6a727d' : '#3a4049') : '#cfd4da', b2 = dark ? (o.chica ? '#30353c' : '#181b20') : '#9aa2ac', edge = dark ? '#7b8490' : '#ffffff';
    const gl1 = dark ? '#2b3a4a' : '#5d6c7c', gl2 = dark ? '#0b0d10' : '#2a333d';
    let s = `<svg viewBox="0 0 240 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
      <linearGradient id="bd-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
      <linearGradient id="gl-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${gl1}"/><stop offset=".55" stop-color="${gl2}"/><stop offset="1" stop-color="${gl1}"/></linearGradient>
      <radialGradient id="ll-${id}"><stop offset=".55" stop-color="#1a1c1f"/><stop offset="1" stop-color="#050506"/></radialGradient>
      <radialGradient id="rin-${id}"><stop offset="0" stop-color="#d9dde2"/><stop offset="1" stop-color="#6b737d"/></radialGradient>
      <radialGradient id="sh-${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity="${dark ? .55 : .25}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="120" cy="90" rx="118" ry="7" fill="url(#sh-${id})"/>`;
    s += `<path d="${f.body}" fill="url(#bd-${id})" stroke="${edge}" stroke-opacity=".55" stroke-width=".8"/>`;
    if (f.win) s += `<path d="${f.win}" fill="url(#gl-${id})"/>`;
    (f.str || []).forEach(x => { s += `<path d="${x[0]}" fill="none" stroke="${dark ? '#4a515b' : '#a9b0b9'}" stroke-width="${x[1]}" stroke-linecap="round"/>`; });
    if (f.line) s += `<path d="${f.line}" fill="none" stroke="#d9480f" stroke-width="1.2" stroke-linecap="round" stroke-opacity=".85"/>`;
    if (f.lamp) s += `<circle cx="${f.lamp[0]}" cy="${f.lamp[1]}" r="4" fill="#f3e9c6"/>`;
    s += f.wheels.map(w => W(w[0], w[1], w[2])).join('').replace(/ID/g, id);
    return s + '</svg>';
  };
})();
