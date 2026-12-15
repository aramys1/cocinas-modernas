import { finishes } from '@/data/finishes';
import { siteConfig } from '@/lib/site-config';

import { decodeDesign, encodeDesign, defaults, layouts, models, paints } from '@/lib/project-designs';
import { lastDesignKey } from '@/lib/designs';

export function startSimulator(root, onDesign) {
  const catalog = {};
  for (const option of finishes) {
    if (
      option.group === 'Colores de tableros' ||
      (option.group === 'Sobres' && option.id !== 'cuarzo')
    ) {
      catalog[option.id] = {
        name: option.name,
        kind: option.group === 'Sobres' ? 'stone' : 'board',
        fill: option.image || option.color,
      };
    }
  }
  catalog.black = { name: 'Negro', kind: 'board', fill: '#232325' };
  catalog.blue = { name: 'Azul profundo', kind: 'board', fill: '#33485b' };
  catalog.ebony = { name: 'Negro', kind: 'metal', fill: '#222224' };
  catalog.silver = { name: 'Gris', kind: 'metal', fill: '#989795' };
  catalog.gold = { name: 'Dorado', kind: 'metal', fill: '#be9652' };
  const el = (s) => root.querySelector(s),
    canvas = el('canvas'),
    ctx = canvas.getContext('2d');
  const templates = [...root.querySelectorAll('nav button')];
  let model = 0,
    part = 0;
  const settings = models.map((_, index) => defaults(index));
  let previousCode = '';
  function openDesign() {
    let source = decodeDesign(location.hash.slice(3));
    if (!location.hash.startsWith('#d=') || !source) {
      try { source = decodeDesign(localStorage.getItem(lastDesignKey)); }
      catch { source = undefined; }
    }
    if (source) {
      model = source.model;
      settings[model] = source.settings;
      part = 0;
    }
    previousCode = '';
    update();
  }

  function publishDesign() {
    const code = encodeDesign(model, settings[model]);
    if (previousCode === code) return;
    if (previousCode && location.hash.startsWith('#d=')) {
      history.replaceState(history.state, '', location.pathname + location.search + '#d=' + code);
    }
    previousCode = code;
    try { localStorage.setItem(lastDesignKey, code); }
    catch { /* Editing and downloading still work when storage is disabled. */ }
    onDesign({ code, name: models[model], lines: summary() });
  }

  function parts() {
    return model >= 2
      ? ['Puertas', 'Tiradores']
      : [
          'Superiores',
          'Inferiores',
          'Sobre',
          'Tiradores',
          'Iluminación',
          'Pared',
          'Equipos',
        ];
  }
  function summary() {
    const s = settings[model];
    const rows = s.materials.map(
      (id, i) => parts()[i] + ' · ' + catalog[id].name,
    );
    rows.push(
      'Tiradores · ' +
        (s.style === 'Sin tiradores'
          ? 'Ninguno'
          : [s.style, s.size, catalog[s.metal].name].join(', ')),
    );
    if (model < 2 && s.style !== 'Sin tiradores') rows.push(s.layout);
    if (model < 2)
      rows.push(
        'Luz · ' + s.light,
        'Pared · ' + s.paint + (s.cover ? ' + revestimiento del sobre' : ''),
        'Fregador · ' + catalog[s.sink].name,
        'Estufa · ' + catalog[s.stove].name,
        'Extractor · ' + catalog[s.hood].name,
      );
    return rows;
  }
  function gradient(x, y, w, h, ...colors) {
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    colors.forEach((color, i) =>
      g.addColorStop(i / (colors.length - 1), color),
    );
    return g;
  }
  function rect(x, y, w, h, c) {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  }
  function poly(points, color) {
    ctx.beginPath();
    points.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  function material(id, x, y, w, h, seed = 0) {
    const item = catalog[id];
    const pat = item.pic?.complete && item.pic.naturalWidth
      ? ctx.createPattern(item.pic, 'repeat')
      : null;
    if (pat) {
      const scale = (item.kind === 'stone' ? 208 : 435) / item.pic.naturalWidth;
      pat.setTransform(
        new DOMMatrix().translate(x - seed * 81, y - seed * 11).scale(scale),
      );
      rect(x, y, w, h, pat);
    } else rect(x, y, w, h, item.fill.startsWith('#') ? item.fill : '#b9a88d');
  }
  function front(id, x, y, w, h, i) {
    rect(x, y, w, h, '#281f19');
    material(id, x + 1.4, y + 1.4, w - 2.8, h - 2.8, i);
    rect(x + 1, y + 1, w - 2, 2, '#ffffff55');
    rect(x + 1, y + 2, 2, h - 4, '#ffffff30');
    rect(x + w - 3, y + 2, 2, h - 3, '#0002');
    rect(
      x + 1,
      y + 2,
      w - 2,
      h - 4,
      gradient(x, y, w, h, '#fff1', '#fff0', '#28170526'),
    );
  }
  function steel(id, x, y, w, h) {
    const tones =
      id === 'ebony'
        ? ['#0c0d10', '#44464a', '#17181a', '#08080a']
        : id === 'gold'
          ? ['#7b511d', '#ffe4a0', '#c89a49', '#835625']
          : ['#525557', '#f8fafb', '#aaacae', '#646769'];
    return gradient(x, y, w, h, ...tones);
  }
  const handleScales = { Pequeño: 0.65, Mediano: 1, Grande: 1.36 };
  function handle(x, y, length, horizontal = false) {
    const { style, size, metal } = settings[model];
    if (style === 'Sin tiradores') return;
    const scale = handleScales[size];
    const span = length * scale;
    ctx.save();
    ctx.translate(x, y);
    if (horizontal) ctx.rotate(Math.PI / 2);
    ctx.shadowColor = '#21180e99';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 3;
    if (style === 'Pomo') {
      const radius = 7 * scale;
      ctx.fillStyle = steel(metal, -radius, -radius, radius * 1.6, radius);
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, 2 * Math.PI);
      ctx.fill();
    } else {
      const width = style === 'Perfil' ? 10 : 6;
      if (style === 'Barra') {
        for (const end of [-1, 1])
          rect(-4, end * span * 0.38 - 3, 8, 6, '#27231f');
      }
      rect(
        -width / 2,
        -span / 2,
        width,
        span,
        steel(metal, -width / 2, 0, width, 0),
      );
    }
    ctx.restore();
  }
  function faucet(x) {
    const id = settings[model].sink;
    rect(x - 65, 322, 130, 15, steel(id, x - 65, 0, 130, 0));
    rect(x - 60, 325, 120, 10, id === 'silver' ? '#73797b' : '#121314');
    rect(x - 6, 266, 12, 57, steel(id, x - 6, 0, 12, 0));
    ctx.beginPath();
    ctx.arc(x + 20, 267, 20, Math.PI, 2 * Math.PI);
    ctx.lineTo(x + 40, 282);
    ctx.lineWidth = 10;
    ctx.strokeStyle = id === 'silver' ? '#787b80' : '#111';
    ctx.stroke();
    ctx.strokeStyle = id === 'silver' ? '#eeece6' : '#555';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  function extractor(x, w) {
    const s = settings[model];
    ctx.save();
    ctx.shadowBlur = 9;
    ctx.shadowColor = '#27170466';
    ctx.shadowOffsetY = 5;
    rect(x, 182, w, 28, steel(s.hood, x, 0, w * 1.3, 0));
    ctx.restore();
    rect(x, 208, w, 5, '#272527');
    for (let i = 0; i < 4; i++) rect(x + w - 39 + i * 7, 198, 4, 3, '#777');
    if (s.light !== 'Apagada')
      rect(
        x + 10,
        210,
        w - 20,
        2,
        s.light === 'Cálida' ? '#ffe9a5' : '#edfbff',
      );
  }
  function wall(w, side) {
    const s = settings[model];
    const [up, down, stone] = s.materials;
    const count = side ? 3 : 6,
      unit = w / count;
    rect(0, 0, w, 532, gradient(0, 0, 0, 530, '#c3bbae', '#f7f4ed', '#d8d1c7'));
    if (s.paint !== 'Original') rect(0, 0, w, 335, paints[s.paint]);
    if (s.cover) material(stone, 0, 190, w, 145);
    else rect(0, 190, w, 145, paints[s.paint]);
    const light =
      s.light === 'Cálida'
        ? ['#ffcd6b99', '#fff4dc66']
        : s.light === 'Fría'
          ? ['#c0e5ff99', '#ecf7ff66']
          : ['#35241833', '#0000'];
    rect(
      0,
      202,
      w,
      114,
      gradient(0, 202, 0, 114, '#311a0a66', ...light, '#fff0', '#291c121c'),
    );
    rect(0, 335, w, 196, '#342c26');
    for (let i = 0; i < count; i++) {
      const x = i * unit;
      const hood = !side && i === 4;
      const bottom = hood ? 182 : 201;
      front(up, x, 22, unit, bottom - 22, i);
      const vertical = s.layout === layouts[1];
      const inset = s.style === 'Pomo' ? 17 : 16 + 32 * handleScales[s.size];
      if (vertical) handle(x + (i % 2 ? 16 : unit - 16), bottom - inset, 64);
      else handle(x + unit / 2, bottom - 16, 64, true);
      if (!side && i === 4) {
        rect(x, 355, unit, 150, steel(s.stove, x, 0, unit * 1.4, 0));
        rect(
          x + 6,
          360,
          unit - 12,
          25,
          s.stove === 'silver' ? '#bdbfc1' : '#252527',
        );
        for (let j of [20, unit - 20]) {
          ctx.beginPath();
          ctx.arc(x + j, 372, 7, 0, 7);
          ctx.fillStyle = '#151515';
          ctx.fill();
        }
        rect(x + 10, 391, unit - 20, 6, '#bbb');
        rect(x + 12, 408, unit - 24, 76, '#131417');
        rect(
          x + 16,
          411,
          unit - 32,
          70,
          gradient(x, 408, unit, 70, '#ffffff24', '#0000'),
        );
        continue;
      }
      const drawers = i === count - 1 || i === 0;
      const n = drawers ? 3 : 1;
      for (let j = 0; j < n; j++) {
        const y = 350 + (j * 156) / n;
        front(down, x, y, unit, 156 / n, i);
        if (s.style === 'Sin tiradores')
          rect(x + 2, y + 2, unit - 4, 6, '#18141070');
        else if (vertical && !drawers)
          handle(x + (i % 2 ? unit - 16 : 16), y + inset, 64);
        else handle(x + unit / 2, y + 16, 64, true);
      }
    }
    rect(0, 201, w, 6, '#564539');
    if (s.light !== 'Apagada')
      rect(0, 207, w, 3, s.light === 'Cálida' ? '#fff8cb' : '#e6faff');
    if (!side) extractor(unit * 4, unit);
    rect(
      0,
      22,
      w,
      179,
      gradient(0, 22, 0, 179, '#2b190f30', '#fff0', '#150d040d'),
    );
    rect(0, 311, w, 3, '#39291440');
    material(stone, 0, 314, w, 35);
    rect(0, 314, w, 23, '#ffffff22');
    rect(0, 337, w, 1, '#fff9');
    rect(0, 339, w, 10, '#0002');
    if (!side) {
      faucet(unit * 1.67);
      rect(
        unit * 4 + 5,
        319,
        unit - 10,
        15,
        steel(s.stove, unit * 4, 0, unit, 0),
      );
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.ellipse(
          unit * 4 + unit * (0.18 + i * 0.21),
          326,
          10,
          4,
          0,
          0,
          Math.PI * 2,
        );
        ctx.strokeStyle = s.stove === 'silver' ? '#252525' : '#fff8';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      for (let j = 0; j < 2; j++) {
        rect(unit * 3.2 + j * 22, 272, 20, 14, '#a9a39a');
        rect(unit * 3.2 + j * 22 + 1, 273, 18, 12, '#faf7ef');
      }
    }
    rect(
      0,
      0,
      w,
      532,
      gradient(
        0,
        0,
        w,
        0,
        side ? '#28170540' : '#23170524',
        '#fff0',
        '#29180516',
      ),
    );
  }
  function watermark(context, opacity) {
    context.save();
    context.setTransform(1.44, 0, 0, 1.44, 0, 0);
    context.globalAlpha = opacity;
    context.fillStyle = '#241b15';
    context.textAlign = 'center';
    context.font = 'bold 17px Georgia, serif';
    context.fillText('COCINAS MODERNAS', 870, 585, 220);
    context.font = 'italic 15px Georgia, serif';
    context.fillText('Panamá', 870, 604);
    context.restore();
  }
  function draw() {
    ctx.setTransform(1.44, 0, 0, 1.44, 0, 0);
    rect(
      0,
      0,
      1000,
      625,
      gradient(0, 0, 860, 610, '#bbb2a5', '#fcf9f4', '#d5ccc0'),
    );
    if (model < 2 && settings[model].paint !== 'Original')
      rect(0, 0, 1000, 625, paints[settings[model].paint]);
    const floor = model === 1 ? 478 : 510;
    rect(
      0,
      floor,
      1000,
      625 - floor,
      gradient(0, floor, 0, 625 - floor, '#938478', '#c5b29e', '#e2d2bd'),
    );
    for (let x = -700; x < 1700; x += 142)
      poly(
        [
          [x, floor],
          [x + 1, floor],
          [x + (x - 500) * 0.65, 625],
        ],
        '#52382044',
      );
    if (model === 0) {
      rect(55, 22, 890, 514, '#493b3066');
      ctx.save();
      ctx.translate(60, 0);
      wall(880, false);
      ctx.restore();
    } else if (model === 1) {
      ctx.save();
      ctx.transform(1, 0, 0, 0.9, 295, 1);
      wall(683, false);
      ctx.restore();
      ctx.save();
      ctx.transform(0.65, -0.17857, 0, 0.9, 22, 76);
      wall(420, true);
      ctx.restore();
    } else {
      const doors = settings[model].materials[0];
      const simple = model === 3;
      const count = simple ? 4 : 6,
        unit = simple ? 136 : 130;
      const width = count * unit,
        left = (1000 - width) / 2;
      rect(left - 6, 35, width + 12, 510, '#32271d');
      rect(left + 1, 530, width - 2, 18, '#43372b');
      for (let i = 0; i < count; i++) {
        const x = left + i * unit;
        const pull = x + (i % 2 ? 17 : unit - 17);
        if (simple) {
          front(doors, x, 40, unit, 490, i);
          if (i === 2) rect(x - 2, 40, 4, 490, '#1e1c1a');
        } else {
          front(doors, x, 40, unit, 106, i);
          front(doors, x, 146, unit, 383, i);
          handle(pull, 112, 34);
        }
        handle(pull, simple ? 290 : 337, 108);
      }
      rect(
        left,
        40,
        width,
        490,
        gradient(left, 40, 0, 490, '#24170c36', '#fff0', '#fff0', '#20130723'),
      );
    }
    rect(
      0,
      0,
      1000,
      625,
      gradient(0, 0, 950, 430, '#fff4', '#fff0', '#1e120916'),
    );
    watermark(ctx, 0.19);
    const label =
      templates[model].textContent +
      ' · ' +
      summary()
        .slice(0, model >= 2 ? 2 : 3)
        .join(' / ');
    el('figcaption').textContent = label;
    canvas.setAttribute('aria-label', label);
    publishDesign();
  }
  function update() {
    const s = settings[model];
    const active = parts()[part];
    templates.forEach((b, i) => b.setAttribute('aria-pressed', i === model));
    el('#parts').replaceChildren(
      ...parts().map((name, i) => {
        const b = document.createElement('button');
        b.textContent = name;
        b.setAttribute('aria-pressed', part === i);
        b.onclick = () => {
          part = i;
          update();
          el('#parts').children[i].focus({ preventScroll: true });
        };
        return b;
      }),
    );
    const box = el('#choices');
    box.replaceChildren();
    box.className = part < s.materials.length ? '' : 'controls';
    el('#line').textContent = '';
    function group(label, key, options) {
      const field = document.createElement('fieldset'),
        legend = document.createElement('legend'),
        row = document.createElement('div');
      legend.textContent = label;
      row.className = 'row';
      field.append(legend, row);
      box.append(field);
      for (const [i, value] of options.entries()) {
        const b = document.createElement('button');
        const isMetal = ['metal', 'sink', 'stove', 'hood'].includes(key);
        const name = isMetal
          ? catalog[value].name
          : key === 'cover'
            ? value
              ? 'Usar el mismo sobre'
              : 'Solo pintura'
            : value;
        const fill = isMetal
          ? catalog[value].fill
          : key === 'paint'
            ? paints[value]
            : null;
        if (fill) {
          const icon = document.createElement('i');
          icon.setAttribute('aria-hidden', 'true');
          icon.style.backgroundColor = fill;
          b.append(icon);
        }
        b.append(name);
        b.setAttribute('aria-pressed', s[key] === value);
        b.onclick = () => {
          s[key] = value;
          update();
          box
            .querySelector('[data-option="' + key + i + '"]')
            ?.focus({ preventScroll: true });
        };
        b.dataset.option = key + i;
        row.append(b);
      }
    }
    if (active === 'Tiradores') {
      group('Tipo', 'style', ['Sin tiradores', 'Barra', 'Perfil', 'Pomo']);
      if (s.style !== 'Sin tiradores') {
        if (model < 2) group('Posición', 'layout', layouts);
        group('Acabado', 'metal', ['silver', 'gold', 'ebony']);
        group('Tamaño', 'size', ['Pequeño', 'Mediano', 'Grande']);
      }
    } else if (active === 'Iluminación') {
      group('Luz bajo los muebles aéreos', 'light', [
        'Apagada',
        'Cálida',
        'Fría',
      ]);
    } else if (active === 'Pared') {
      group('Pintura', 'paint', Object.keys(paints));
      group('Entre los gabinetes y el sobre', 'cover', [false, true]);
      if (s.cover)
        el('#line').textContent =
          'Revestimiento · ' + catalog[s.materials[2]].name;
    } else if (active === 'Equipos') {
      group('Fregador y grifo', 'sink', ['silver', 'ebony']);
      group('Estufa y horno', 'stove', ['silver', 'ebony']);
      group('Extractor', 'hood', ['silver', 'ebony']);
    } else {
      const current = s.materials[part];
      el('#line').textContent = active + ' · ' + catalog[current].name;
      for (const [id, item] of Object.entries(catalog)) {
        if (item.kind !== catalog[current].kind) continue;
        const b = document.createElement('button'),
          i = document.createElement('i');
        if (item.fill.startsWith('#')) i.style.backgroundColor = item.fill;
        else i.style.backgroundImage = 'url(' + item.fill + ')';
        i.setAttribute('aria-hidden', 'true');
        b.append(i, item.name);
        b.setAttribute('aria-pressed', current === id);
        b.onclick = () => {
          s.materials[part] = id;
          for (const other of box.children)
            other.setAttribute('aria-pressed', other === b);
          el('#line').textContent = active + ' · ' + item.name;
          draw();
        };
        box.append(b);
      }
    }
    draw();
  }
  templates.forEach(
    (b, i) =>
      (b.onclick = () => {
        model = i;
        part = 0;
        update();
      }),
  );
  el('#reset').onclick = () => {
    settings[model] = defaults(model);
    update();
  };
  el('#villa').onclick = () => {
    model = 1;
    part = 0;
    settings[1] = defaults(1);
    update();
    root.scrollIntoView();
  };
  el('#save').onclick = () => {
    const output = document.createElement('canvas');
    const rows = summary();
    output.width = 1440;
    output.height = 1050 + Math.ceil(rows.length / 2) * 45;
    const c = output.getContext('2d');
    c.fillStyle = '#faf8f4';
    c.fillRect(0, 0, 1440, output.height);
    c.drawImage(canvas, 0, 0);
    watermark(c, 0.54);
    c.fillStyle = '#302820';
    c.font = 'bold 38px Georgia';
    c.fillText(
      'Cocinas Modernas Panamá   /   ' + templates[model].textContent,
      40,
      958,
      960,
    );
    c.textAlign = 'right';
    c.font = 'bold 25px Arial';
    c.fillText('WhatsApp  ' + siteConfig.phone, 1400, 958);
    c.textAlign = 'left';
    c.font = '27px Arial';
    rows.forEach((row, i) =>
      c.fillText(row, 40 + 690 * (i % 2), 1010 + 45 * Math.floor(i / 2), 660),
    );
    c.font = '22px Arial';
    c.fillText(
      'Diseño ilustrativo. Los colores y acabados pueden variar respecto a las muestras físicas.',
      40,
      output.height - 28,
    );
    const link = document.createElement('a');
    link.download = 'mi-combinacion.jpg';
    link.href = output.toDataURL('image/jpeg', 0.92);
    link.click();
  };
  for (const item of Object.values(catalog)) {
    if (!item.fill.startsWith('#')) {
      item.pic = new Image();
      item.pic.onload = draw;
      item.pic.src = item.fill;
    }
  }
  openDesign();
  window.addEventListener('hashchange', openDesign);
  return () => {
    window.removeEventListener('hashchange', openDesign);
    for (const item of Object.values(catalog))
      if (item.pic) item.pic.onload = null;
    for (const button of root.querySelectorAll('button')) button.onclick = null;
  };
}
