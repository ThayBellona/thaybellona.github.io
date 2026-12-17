/* Ícones em pixel art usados pelo site (SVG 16x16, desenhados à mão). */

const svg = (body) =>
  `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${body}</svg>`;

const ICONS = {
  notepad: svg(`
    <rect x="3" y="1" width="10" height="14" fill="#000"/>
    <rect x="4" y="2" width="8" height="12" fill="#fff"/>
    <rect x="3" y="1" width="10" height="2" fill="#000080"/>
    <rect x="5" y="5" width="6" height="1" fill="#000080"/>
    <rect x="5" y="7" width="6" height="1" fill="#000080"/>
    <rect x="5" y="9" width="4" height="1" fill="#000080"/>
    <rect x="5" y="11" width="5" height="1" fill="#000080"/>`),
  folder: svg(`
    <rect x="1" y="3" width="6" height="2" fill="#000"/>
    <rect x="2" y="4" width="4" height="1" fill="#ffe680"/>
    <rect x="1" y="5" width="14" height="9" fill="#000"/>
    <rect x="2" y="6" width="12" height="7" fill="#ffcc00"/>
    <rect x="2" y="6" width="12" height="1" fill="#fff2a8"/>
    <rect x="2" y="12" width="12" height="1" fill="#c89600"/>`),
  book: svg(`
    <rect x="2" y="2" width="12" height="12" fill="#000"/>
    <rect x="3" y="3" width="10" height="10" fill="#800000"/>
    <rect x="4" y="3" width="1" height="10" fill="#c04040"/>
    <rect x="6" y="5" width="6" height="3" fill="#fff"/>
    <rect x="12" y="12" width="1" height="1" fill="#fff"/>`),
  mail: svg(`
    <rect x="1" y="3" width="14" height="10" fill="#000"/>
    <rect x="2" y="4" width="12" height="8" fill="#fff"/>
    <rect x="3" y="5" width="2" height="1" fill="#000"/>
    <rect x="5" y="6" width="2" height="1" fill="#000"/>
    <rect x="7" y="7" width="2" height="1" fill="#000"/>
    <rect x="9" y="6" width="2" height="1" fill="#000"/>
    <rect x="11" y="5" width="2" height="1" fill="#000"/>
    <rect x="11" y="9" width="2" height="2" fill="#c00000"/>`),
  computer: svg(`
    <rect x="2" y="1" width="12" height="10" fill="#000"/>
    <rect x="3" y="2" width="10" height="8" fill="#c0c0c0"/>
    <rect x="4" y="3" width="8" height="6" fill="#008080"/>
    <rect x="5" y="4" width="3" height="1" fill="#7fffff"/>
    <rect x="6" y="11" width="4" height="1" fill="#000"/>
    <rect x="1" y="12" width="14" height="3" fill="#000"/>
    <rect x="2" y="13" width="12" height="1" fill="#c0c0c0"/>
    <rect x="11" y="13" width="2" height="1" fill="#00c000"/>`),
  trash: svg(`
    <rect x="3" y="3" width="10" height="2" fill="#000"/>
    <rect x="6" y="2" width="4" height="1" fill="#000"/>
    <rect x="4" y="5" width="8" height="10" fill="#000"/>
    <rect x="5" y="5" width="6" height="9" fill="#dfdfdf"/>
    <rect x="6" y="6" width="1" height="7" fill="#808080"/>
    <rect x="9" y="6" width="1" height="7" fill="#808080"/>
    <rect x="7" y="8" width="2" height="2" fill="#008000"/>`),
  github: svg(`
    <rect x="1" y="1" width="14" height="14" fill="#000"/>
    <rect x="2" y="2" width="12" height="12" fill="#24292f"/>
    <rect x="5" y="4" width="6" height="6" fill="#fff"/>
    <rect x="4" y="5" width="8" height="4" fill="#fff"/>
    <rect x="4" y="3" width="1" height="2" fill="#fff"/>
    <rect x="11" y="3" width="1" height="2" fill="#fff"/>
    <rect x="6" y="10" width="4" height="3" fill="#fff"/>
    <rect x="6" y="6" width="1" height="1" fill="#24292f"/>
    <rect x="9" y="6" width="1" height="1" fill="#24292f"/>`),
  logo: svg(`
    <rect x="1" y="2" width="6" height="5" fill="#ff3020"/>
    <rect x="8" y="1" width="6" height="5" fill="#20c020"/>
    <rect x="1" y="8" width="6" height="5" fill="#2050ff"/>
    <rect x="8" y="7" width="6" height="5" fill="#ffcc00"/>`),
  power: svg(`
    <rect x="2" y="2" width="12" height="12" fill="#000"/>
    <rect x="3" y="3" width="10" height="10" fill="#c00000"/>
    <rect x="7" y="4" width="2" height="5" fill="#fff"/>
    <rect x="5" y="6" width="1" height="5" fill="#fff"/>
    <rect x="10" y="6" width="1" height="5" fill="#fff"/>
    <rect x="6" y="11" width="4" height="1" fill="#fff"/>`),
  briefcase: svg(`
    <rect x="5" y="2" width="6" height="3" fill="#000"/>
    <rect x="6" y="3" width="4" height="1" fill="#c0c0c0"/>
    <rect x="1" y="5" width="14" height="10" fill="#000"/>
    <rect x="2" y="6" width="12" height="8" fill="#a0522d"/>
    <rect x="2" y="6" width="12" height="1" fill="#d2884d"/>
    <rect x="2" y="9" width="12" height="1" fill="#5c2e10"/>
    <rect x="7" y="8" width="2" height="3" fill="#ffcc00"/>`),
  doc: svg(`
    <rect x="3" y="1" width="9" height="14" fill="#000"/>
    <rect x="4" y="2" width="7" height="12" fill="#fff"/>
    <rect x="11" y="1" width="2" height="2" fill="#000"/>
    <rect x="5" y="4" width="5" height="1" fill="#2050ff"/>
    <rect x="5" y="6" width="5" height="1" fill="#808080"/>
    <rect x="5" y="8" width="5" height="1" fill="#808080"/>
    <rect x="5" y="10" width="3" height="1" fill="#808080"/>`),
};

Object.assign(ICONS, {
  trophy: svg(`
    <rect x="3" y="1" width="10" height="7" fill="#000"/>
    <rect x="4" y="2" width="8" height="5" fill="#ffcc00"/>
    <rect x="5" y="2" width="2" height="4" fill="#fff2a8"/>
    <rect x="1" y="2" width="2" height="4" fill="#000"/>
    <rect x="13" y="2" width="2" height="4" fill="#000"/>
    <rect x="6" y="8" width="4" height="3" fill="#000"/>
    <rect x="7" y="8" width="2" height="2" fill="#c89600"/>
    <rect x="4" y="11" width="8" height="4" fill="#000"/>
    <rect x="5" y="12" width="6" height="2" fill="#a0522d"/>`),
  chart: svg(`
    <rect x="1" y="1" width="14" height="14" fill="#000"/>
    <rect x="2" y="2" width="12" height="12" fill="#fff"/>
    <rect x="3" y="9" width="2" height="4" fill="#ffcc00"/>
    <rect x="6" y="6" width="2" height="7" fill="#ff2975"/>
    <rect x="9" y="4" width="2" height="9" fill="#05d9e8"/>
    <rect x="12" y="7" width="1" height="6" fill="#8c1eff"/>`),
  cat: svg(`
    <rect x="2" y="2" width="2" height="3" fill="#000"/>
    <rect x="12" y="2" width="2" height="3" fill="#000"/>
    <rect x="1" y="4" width="14" height="10" fill="#000"/>
    <rect x="2" y="5" width="12" height="8" fill="#f4a340"/>
    <rect x="3" y="3" width="1" height="2" fill="#f4a340"/>
    <rect x="12" y="3" width="1" height="2" fill="#f4a340"/>
    <rect x="4" y="5" width="2" height="1" fill="#c96f10"/>
    <rect x="7" y="5" width="2" height="1" fill="#c96f10"/>
    <rect x="10" y="5" width="2" height="1" fill="#c96f10"/>
    <rect x="4" y="8" width="2" height="2" fill="#000"/>
    <rect x="10" y="8" width="2" height="2" fill="#000"/>
    <rect x="7" y="10" width="2" height="1" fill="#ff7aa8"/>
    <rect x="6" y="11" width="4" height="1" fill="#000"/>`),
  gear: svg(`
    <rect x="6" y="1" width="4" height="14" fill="#000"/>
    <rect x="1" y="6" width="14" height="4" fill="#000"/>
    <rect x="3" y="3" width="10" height="10" fill="#000"/>
    <rect x="4" y="4" width="8" height="8" fill="#c0c0c0"/>
    <rect x="7" y="2" width="2" height="12" fill="#c0c0c0"/>
    <rect x="2" y="7" width="12" height="2" fill="#c0c0c0"/>
    <rect x="6" y="6" width="4" height="4" fill="#000"/>
    <rect x="7" y="7" width="2" height="2" fill="#fff"/>`),
  globe: svg(`
    <rect x="4" y="1" width="8" height="14" fill="#000"/>
    <rect x="1" y="4" width="14" height="8" fill="#000"/>
    <rect x="2" y="3" width="12" height="10" fill="#000"/>
    <rect x="3" y="2" width="10" height="12" fill="#2050ff"/>
    <rect x="2" y="4" width="12" height="8" fill="#2050ff"/>
    <rect x="4" y="4" width="4" height="3" fill="#20c020"/>
    <rect x="9" y="8" width="3" height="4" fill="#20c020"/>
    <rect x="5" y="10" width="2" height="2" fill="#20c020"/>`),
});
