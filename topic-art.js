'use strict';

// The illustrations use no SVG IDs, so the same scene can appear twice on a page.
const topicScenes = {
  // Min vardag
  b01: `
    <path fill="#ffe9ca" d="M0 0h92v72H0z"/>
    <circle fill="#ffcd60" cx="20" cy="21" r="15"/>
    <path fill="#ffd999" d="M0 45Q15 34 43 43T92 35v37H0z"/>
    <path fill="#edaf74" d="M0 52h92v20H0z"/>
    <path d="M74 53Q72 30 81 11M75 38Q79 30 88 28M75 32Q74 23 67 18" stroke="#245655" stroke-width="1.6" fill="none"/>
    <path fill="#205f55" d="M78 21Q74 8 87 5Q88 16 78 21M75 30Q64 29 63 15Q76 18 75 30M75 38Q78 24 91 25Q87 38 75 38"/>
    <path fill="#589473" d="M74 45Q62 42 61 31Q73 32 74 45M74 50Q76 40 89 39Q85 50 74 50"/>
    <ellipse cx="46" cy="60" rx="33" ry="5" fill="#d98d65"/>
    <ellipse cx="42" cy="57" rx="31" ry="5.5" fill="#234453"/>
    <ellipse cx="42" cy="55" rx="31" ry="5" fill="#fff5dd"/>
    <path d="M56 35C78 28 74 51 55 49" stroke="#cf4935" stroke-width="5" fill="none"/>
    <path fill="#f06548" d="M21 31h39q0 25-15 25h-9Q21 56 21 31"/>
    <path fill="#cf4935" d="M59 32Q58 58 40 56Q52 51 51 32"/>
    <path stroke="#ffac76" stroke-width="3" stroke-linecap="round" fill="none" d="M26 38q.5 6 4 9"/>
    <ellipse cx="40.5" cy="31" rx="19.5" ry="5.5" fill="#fff8e6"/>
    <ellipse cx="40.5" cy="32" rx="16.5" ry="3.5" fill="#63372c"/>
    <path stroke="#fff" stroke-width="2.7" stroke-linecap="round" fill="none" d="M37 23c4-6-6-9 0-16M46 22c3-4-4-6 0-12"/>
  `,

  // Jag i trafiken
  b02: `
    <path fill="#afdcf3" d="M0 0h92v72H0z"/>
    <circle cx="77" cy="14" r="9" fill="#ffdf87"/>
    <path fill="#fffae9" d="M-5 14h9q8-13 18 0h7v3H-5zm71 6h9q8-8 14 0h6v2H66z"/>
    <path fill="#7db2bf" d="M0 35h12V23h11v31H0zm72-4h11v22H72z"/>
    <path fill="#f49c78" d="M0 25h13v29H0z"/>
    <path fill="#fff3cb" d="M81 25h11v29H81z"/>
    <path stroke="#447381" stroke-width="3" stroke-dasharray="4 3" d="M4 29v18m5-18v18m76-18v18m5-18v18"/>
    <path fill="#397767" d="M0 51q0-12 10-9q6-14 17 0v13H0zm65 3q5-25 17-13q9-4 10 7v6z"/>
    <path fill="#6c92a1" d="M0 52h92v20H0z"/>
    <path fill="#fff3d0" d="M10 60h4L4 72h-7zm69 0h4l12 12h-7z"/>
    <ellipse cx="46" cy="61" rx="33" ry="4" fill="#477487"/>
    <g fill="#14384c">
      <rect x="26" y="52" width="9" height="10" rx="2"/>
      <rect x="57" y="52" width="9" height="10" rx="2"/>
      <path d="M17 22h58v3H17z"/>
      <rect x="15" y="23" width="5" height="10" rx="2"/>
      <rect x="72" y="23" width="5" height="10" rx="2"/>
    </g>
    <rect x="23" y="9" width="46" height="48" rx="7" fill="#237cc1"/>
    <rect x="26" y="12" width="40" height="29" rx="4" fill="#133e58"/>
    <path fill="#ffdc79" d="M35 15h14v3H35zm17 0h5v3h-5z"/>
    <path fill="#82cde8" d="M28 21h36v17H28z"/>
    <path fill="#c6eff4" d="M29 38l10-17h6L35 38zm10 0l10-17h2L41 38z"/>
    <path fill="#245570" d="M45 21h2v17h-2zM31 38q3-9 9 0zm21 0q4-9 9 0z"/>
    <path fill="#12528e" d="M23 45h46v6H23z"/>
    <path fill="#ffedb2" d="M26 46h7v4h-7zm33 0h7v4h-7z"/>
    <path fill="#173c52" d="M37 46h18v4H37z"/>
    <path fill="#fff5d6" d="M41 53h10v3H41z"/>
  `,

  // Platsen där jag bor och naturen
  b03: `
    <path fill="#ffd9b5" d="M0 0h92v72H0z"/>
    <circle cx="57" cy="21" r="14" fill="#fff2b2"/>
    <path fill="#edaa7d" d="M0 24Q18 14 38 25T71 25Q85 15 92 18v25H0z"/>
    <path fill="#659790" d="M0 34Q16 23 38 29T69 31Q84 25 92 29v12H0z"/>
    <path fill="#398485" d="M0 35h92v37H0z"/>
    <path fill="#80c7be" d="M0 36h92v5H57v3h18l-8 5H27l22-6H0z"/>
    <path stroke="#fff2b2" stroke-width="1.6" stroke-linecap="round" d="M43 38h18m-12 4h16m-12 4h5m-10 7h9m-14 3h6"/>
    <path fill="#356759" d="M56 39l14-6h22v7z"/>
    <path fill="#b94434" d="M67 31l7-6 8 6v7H67z"/>
    <path fill="#fff5cc" d="M69 32h3v3h-3zm6 0h3v6h-3z"/>
    <path fill="#184b48" d="M64 31l9-8h6l6 8h-8l-4-5-6 5zm15 2 5-10h-3l6-12 6 12h-3l6 10z"/>
    <path fill="#337867" d="M17 45l9-14h-4l8-17 8 17h-4l9 14h-11v7h-4v-7z"/>
    <path fill="#164e49" d="M0 48l9-17H4l9-17h-3l6-11 8 17h-4l10 16h-5l8 13H19v11h-5V48z"/>
    <path fill="#123f42" d="M0 49q21 0 42 11L28 62l24 10H0zm92 3L71 63h9L59 72h33z"/>
    <path stroke="#234956" stroke-width="1.5" stroke-linecap="round" fill="none" d="M32 9q3-1 5 2 2-3 5-3m2 7q2 0 4 2 1-3 4-3"/>
  `,

  // Mitt välbefinnande
  b04: `
    <path fill="#c9e7db" d="M0 0h92v72H0z"/>
    <circle cx="46" cy="37" r="30" fill="#e5f1da"/>
    <path fill="#4a9680" d="M38 72Q9 68 5 48q24 4 33 24M52 72q22-4 27-24Q58 51 52 72"/>
    <path fill="#21685d" d="M43 72Q21 57 10 63q4 6 11 9zm13 0q12-12 36-13Q85 72 71 72z"/>
    <path fill="#ffd16a" d="M9 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2zm72 25 2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/>
    <path stroke="#fff9e1" stroke-width="2.6" stroke-linecap="round" d="M38 11l-2-6m10 6V4m8 7 2-6m21 14 5-4m-3 11 6-1"/>
    <path fill="#ec5648" d="M46 59C37 52 18 40 18 28C18 13 35 7 46 20C57 7 74 13 74 28C74 40 55 52 46 59"/>
    <path fill="#ce4237" d="M46 59C56 48 75 31 68 16C84 30 65 45 46 59"/>
    <path d="M25 26q1-5 6-6" fill="none" stroke="#ffad88" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M21 35h14l4-6 6 15 5-20 5 11h15" stroke="#fff9e2" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  `,

  // Hälsosam mat
  b05: `
    <path fill="#fae1a3" d="M0 0h92v72H0z"/>
    <circle cx="48" cy="31" r="26" fill="#fff0c2"/>
    <path fill="#e9ae78" d="M0 49h92v23H0z"/>
    <ellipse cx="48" cy="61" rx="30" ry="4.5" fill="#ce8758"/>
    <path fill="#367356" d="M39 40C17 42 7 26 11 21q6-5 11 0Q20 9 28 10q9 2 6 11q11-8 12 1T39 40"/>
    <path stroke="#b7cd7d" stroke-width="2" stroke-linecap="round" fill="none" d="M31 35l-4-17m3 13-11-5m11 4 7-6"/>
    <path fill="#75a955" d="M51 40q-5-17 5-16-1-12 10-11 6 1 5 8 11-3 10 7-5 12-30 12z"/>
    <circle cx="30" cy="36" r="11" fill="#d94632"/>
    <path fill="#24584b" d="M22 23l7 4 5-6v6l7 2-8 2-3 5-2-5-8-1 7-2z"/>
    <g transform="rotate(29 48 28)">
      <path fill="#224f40" d="M35 34C35 24 38 6 48 6S61 24 61 34C61 51 35 51 35 34"/>
      <path fill="#c2d86b" d="M38 34C38 24 41 9 48 9S58 24 58 34C58 47 38 47 38 34"/>
      <circle cx="48" cy="32" r="7" fill="#985334"/>
      <circle cx="46" cy="30" r="2" fill="#db8656"/>
    </g>
    <circle cx="65" cy="36" r="11" fill="#ed5844"/>
    <path fill="#ffaf66" d="M58 35q0-5 6-6v6zm8-6q6 2 6 6h-6z"/>
    <path fill="#1d6269" d="M12 37h68Q76 61 53 61H39Q16 61 12 37"/>
    <path fill="#348789" d="M12 37h57Q64 61 39 61Q16 61 12 37"/>
    <path stroke="#fff1c4" stroke-width="3" stroke-linecap="round" d="M12 38h68"/>
    <path stroke="#fff1c4" stroke-width="4" stroke-linecap="round" stroke-dasharray=".1 8" d="M26 47h42"/>
  `,

  // Min normala arbetsdag
  b06: `
    <path fill="#c8cbef" d="M0 0h92v72H0z"/>
    <path fill="#efedff" d="M50 0h37v42H50z"/>
    <path fill="#a1cde8" d="M53 0h31v39H53z"/>
    <circle cx="73" cy="13" r="8" fill="#ffdb7c"/>
    <path fill="#709ec3" d="M53 33l9-11 8 8 14-9v18H53z"/>
    <path fill="#efedff" d="M65 0h3v39h-3z"/>
    <path fill="#e6ae85" d="M0 47h92v25H0z"/>
    <path fill="#c68c70" d="M0 61h80l-8 3H0z"/>
    <path stroke="#185c55" stroke-width="1.6" fill="none" d="M14 40l-2-23"/>
    <path fill="#2a7965" d="M13 26Q4 16 14 9q6 8-1 17m0 9Q2 33 1 23q10 0 12 12m0-4q1-13 12-12-1 11-12 12"/>
    <path fill="#d56345" d="M5 36h18l-3 15H8z"/>
    <rect x="21" y="16" width="47" height="38" rx="3" fill="#193854"/>
    <path fill="#73b8d9" d="M24 20h41v29H24z"/>
    <path fill="#fffaeb" d="M29 23h30v23H29z"/>
    <path fill="#f9a357" d="M32 26h9v8h-9z"/>
    <path stroke="#7192ad" stroke-width="2" d="M44 27h12m-12 5h8m-20 6h24m-24 4h17"/>
    <path fill="#85a7bd" d="M21 53h47l6 6H15z"/>
    <path fill="#193854" d="M15 59h59q0 3-4 3H19q-4 0-4-3"/>
    <path fill="#c5dcdf" d="M39 56h11l2 3H37z"/>
    <circle cx="84" cy="47" r="5" fill="none" stroke="#ce752c" stroke-width="3"/>
    <path fill="#ffd35c" d="M71 40h14v11q0 5-5 5h-4q-5 0-5-5z"/>
    <ellipse cx="78" cy="40" rx="7" ry="2" fill="#7d4331"/>
  `,

  // Mitt första jobb
  b07: `
    <path fill="#c1dfd6" d="M0 0h92v72H0z"/>
    <circle cx="26" cy="17" r="11" fill="#fff0c1"/>
    <path fill="#739f99" d="M0 31h15V19h12v21h29V17h18v15h18v26H0z"/>
    <path fill="#528288" d="M0 23h11v10h5v23H0zm76-11h13v16h3v28H76z"/>
    <path stroke="#cde4c5" stroke-width="3" stroke-dasharray="4 4" d="M5 27v23m76-33v30m4-30v30"/>
    <path fill="#f7d99c" d="M0 53h92v19H0z"/>
    <ellipse cx="49" cy="60" rx="34" ry="4" fill="#d8a675"/>
    <path d="M36 27v-8q0-4 4-4h12q4 0 4 4v8" fill="none" stroke="#4d352b" stroke-width="5"/>
    <rect x="16" y="24" width="60" height="36" rx="5" fill="#723c31"/>
    <rect x="16" y="24" width="57" height="34" rx="5" fill="#b85f36"/>
    <path fill="#84462f" d="M16 29h57v14L46 49l-30-6z"/>
    <path fill="#e38a4a" d="M16 29q0-5 5-5h50q5 0 5 5v10l-30 7-30-7z"/>
    <path stroke="#f7b76f" stroke-width="2" stroke-linecap="round" d="M21 28h48"/>
    <path fill="#6d3c2c" d="M23 24h6v34h-6zm40 0h6v34h-6z"/>
    <path fill="#ffcd64" d="M22 38h8v6h-8zm40 0h8v6h-8z"/>
    <rect x="40" y="40" width="12" height="10" rx="2" fill="#ffda83"/>
    <circle cx="46" cy="45" r="2" fill="#704633"/>
  `,

  // En bra semester
  b08: `
    <path fill="#a9dded" d="M0 0h92v72H0z"/>
    <circle cx="69" cy="16" r="11" fill="#ffda69"/>
    <path fill="#eff5df" d="M-5 15q5-7 12-3 6-7 13 1h4v3H-5zm70 13q5-6 10-3 8-6 19 0v3z"/>
    <path fill="#4e9795" d="M50 39q9-7 19-5 9-6 23-4v10H50z"/>
    <path fill="#3b9fb5" d="M0 38h92v34H0z"/>
    <path stroke="#9de1db" stroke-width="2" stroke-linecap="round" d="M5 43h20m22 3h14m19 1h6m-6 5h12M5 49h8"/>
    <path fill="#fffbe4" d="M68 42l8-14v14zm10-8 5 8h-5z"/>
    <path fill="#234859" d="M67 43h18l-4 3h-9z"/>
    <path fill="#f8d597" d="M0 47q28 0 60 9l32 7v9H0z"/>
    <path fill="#e7b575" d="M0 58q10-6 37-4l14 4-51 9z"/>
    <path fill="#fff6da" d="M49 57l25 5-11 8-26-6z"/>
    <path fill="#eb6647" d="M49 57l5 1-12 7-5-1zm10 2 5 1-12 7-5-1zm10 2 5 1-11 8-6-1z"/>
    <g transform="rotate(-14 36 25)">
      <path d="M36 10v48" stroke="#674432" stroke-width="3" stroke-linecap="round"/>
      <path fill="#e4513b" d="M6 31Q11 13 36 13t30 18q-7 9-15 0-7 10-15 0-7 10-15 0-7 9-15 0"/>
      <path fill="#fff5d4" d="M21 31q3-15 15-18v18q-7 10-15 0m15-18q24 0 30 18-7 9-15 0-4-16-15-18"/>
    </g>
  `,

  // Min hobby
  b09: `
    <path fill="#d9d8f4" d="M0 0h92v72H0z"/>
    <circle cx="39" cy="31" r="25" fill="#f5edfa"/>
    <path fill="#aaaad6" d="M0 53h92v19H0z"/>
    <path fill="#9292c5" d="M0 61h92v2H0zm5 11 15-19h3L9 72zm78 0L69 53h3l15 19z"/>
    <path stroke="#ec8150" stroke-width="2.8" stroke-linecap="round" d="M13 24l-6-2m11-4-5-6m12 3-1-7"/>
    <ellipse cx="37" cy="61" rx="27" ry="3" fill="#7179a5"/>
    <ellipse cx="75" cy="58" rx="13" ry="2" fill="#7179a5"/>
    <path fill="#ee7351" d="M70 33l3-5v-6h8v6l3 5v21q0 4-4 4h-6q-4 0-4-4z"/>
    <path fill="#24516b" d="M71 21h12v6H71zm5-4h5v4h-5z"/>
    <path fill="#ffcb75" d="M70 38h14v12H70z"/>
    <path fill="#f49a47" d="M76 39l-3 6h4l-1 4 5-6h-4l2-4z"/>
    <g transform="rotate(-29 37 36)">
      <rect x="3" y="32" width="68" height="8" rx="2" fill="#49677d"/>
      <path fill="#91a8af" d="M4 33h66v3H4z"/>
      <g fill="#173b55">
        <rect x="7" y="23" width="8" height="26" rx="3"/>
        <rect x="16" y="19" width="10" height="34" rx="3"/>
        <rect x="48" y="19" width="10" height="34" rx="3"/>
        <rect x="59" y="23" width="8" height="26" rx="3"/>
      </g>
      <path stroke="#47738d" stroke-width="3" stroke-linecap="round" d="M10 27v17m10-21v24m32-24v24m10-20v17"/>
    </g>
  `,

  // Restauranger
  b10: `
    <path fill="#275568" d="M0 0h92v72H0z"/>
    <path fill="#366b76" d="M13 15h20l34 38H-8z"/>
    <path fill="#194453" d="M60 0h32v48H60z"/>
    <path fill="#316071" d="M64 5h24v39H64z"/>
    <path fill="#184553" d="M64 30h6V19h7v9h5v-4h6v20H64z"/>
    <circle cx="81" cy="12" r="4" fill="#fff0c1"/>
    <path d="M23 0v12" stroke="#173847" stroke-width="2.5"/>
    <circle cx="23" cy="17" r="5.5" fill="#ffefb0"/>
    <path fill="#ed9941" d="M10 17q2-10 13-10t13 10z"/>
    <path fill="#f6a08a" d="M0 49h92v23H0z"/>
    <path stroke="#cf5846" stroke-width="6" d="M0 57h92M0 69h92M6 49v23m14-23v23m14-23v23m14-23v23m14-23v23m14-23v23m14-23v23"/>
    <path fill="#c3e4e2" d="M69 29h16q2 15-7 16v7l6 2v1H70v-1l6-2v-7q-9-1-7-16"/>
    <path fill="#a83939" d="M71 35h12q0 8-6 8t-6-8"/>
    <ellipse cx="39" cy="58" rx="33" ry="4" fill="#993e37"/>
    <path fill="#ebf4e9" d="M15 52q0-24 24-24t24 24z"/>
    <path fill="#94c0ca" d="M38 28q25 0 25 24H47q0-21-9-24"/>
    <path fill="#6695a7" d="M41 28q22 1 22 24h-5q0-19-17-24"/>
    <path stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" d="M22 46q1-8 9-11"/>
    <circle cx="39" cy="26" r="4" fill="#f9ba53"/>
    <path fill="#c8e1e5" d="M8 51h62q-2 7-12 7H20q-10 0-12-7"/>
    <path fill="#fff8e8" d="M8 51h62v3H8z"/>
  `
};

// Samtal, Reagera and Åsikt share props and a small set of background palettes.
{
  const ink = '#193f54', teal = '#216c69', red = '#e96247', sun = '#ffcb61', cream = '#fff7df';
  const path = (fill, d) => `<path fill="${fill}" d="${d}"/>`;
  const dot = (fill, cx, cy, r) => `<circle fill="${fill}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const box = (fill, x, y, width, height, rx = 0) =>
    `<rect fill="${fill}" x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}"/>`;
  const tilt = (angle, svg) => `<g transform="rotate(${angle} 46 36)">${svg}</g>`;
  const bg = (wall, halo, floor) => box(wall, 0, 0, 92, 72) + dot(halo, 46, 33, 27)
    + path(floor, 'M0 56Q33 49 92 55V72H0Z');
  const mint = bg('#b8dfd2', '#e2efd6', '#82b9a9');
  const sky = bg('#add8f0', '#d5edf0', '#7aadbe');
  const lilac = bg('#cdcfee', '#efecf9', '#a4a8d0');
  const apricot = bg('#ffe1bd', '#fff0ca', '#ecad7e');
  const stars = path(sun, 'M13 12l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM77 5l2 7 7 2-7 2-2 7-2-7-7-2 7-2z');
  const clock = dot(ink, 69, 24, 15) + dot(cream, 69, 24, 12)
    + path(red, 'M67 15h3v8l7 4-2 3-8-5z');
  const heart = path(red, 'M46 51C10 28 37 14 46 27C55 14 82 28 46 51');
  const leaves = path(teal, 'M38 63Q14 62 8 40Q28 43 38 63M54 63Q58 40 83 37Q74 59 54 63')
    + path('#509784', 'M12 33Q11 17 26 13Q27 29 12 33M68 13Q81 15 81 31Q68 28 68 13');
  const chat = (color, x, y) => box(color, x, y, 39, 26, 10)
    + path(color, `M${x + 9} ${y + 23}v11l12-11z`)
    + [12, 20, 28].map(dx => dot(cream, x + dx, y + 13, 2.3)).join('');
  const car = path(red, 'M15 53V39L25 22Q27 18 32 18H60Q65 18 67 22L77 39V53Z')
    + path(ink, 'M25 35l7-12h28l7 12z') + path('#88bed0', 'M30 33l5-8h9v8zm18 0v-8h10l5 8z')
    + box('#c54a36', 15, 45, 62, 10, 3) + box(ink, 21, 51, 11, 10, 3) + box(ink, 60, 51, 11, 10, 3)
    + dot(cream, 25, 44, 4) + dot(cream, 67, 44, 4) + box(ink, 36, 43, 20, 6, 3);
  const house = path('#ae4738', 'M14 37L46 12L78 37V60H14Z')
    + path(cream, 'M20 36L46 16L72 36V59H20Z') + path(ink, 'M8 36L46 6L84 36H73L46 15L19 36Z')
    + box(teal, 39, 37, 14, 22, 2) + dot(sun, 49, 48, 1.5) + dot(sun, 46, 28, 5)
    + path('#609fb0', 'M24 38h11v12H24zm33 0h11v12H57z');
  const phone = box(ink, 28, 7, 36, 58, 7) + box('#8bd1de', 31, 13, 30, 42, 3) + dot(cream, 46, 60, 2);

  Object.assign(topicScenes, {
    // Two visits, a film, a lift home, a phone call and declining an invitation.
    s01: topicScenes.b01.replaceAll('#ffe9ca', '#bee1f1').replaceAll('#f06548', teal)
      .replaceAll('#cf4935', ink).replace('#ffac76', '#7ec4b4'),
    s10: bg('#3f527d', '#596d98', '#2d405d') + stars + tilt(-6,
      box(ink, 19, 26, 54, 33, 4) + box(cream, 19, 26, 54, 8)
      + path(ink, 'M20 34l7-8h8l-7 8zm17 0 7-8h8l-7 8zm17 0 7-8h8l-7 8z')
      + '<g transform="rotate(-14 19 26)">' + box(cream, 19, 17, 54, 9)
      + path(ink, 'M19 17h8l7 9h-8zm17 0h8l7 9h-8zm17 0h8l7 9h-8z') + '</g>'
      + path(sun, 'M41 39l13 8-13 7z')),
    s16: sky + dot(sun, 16, 13, 8) + house + leaves,
    s17: bg('#24405d', '#405f7b', '#142f47') + dot(cream, 73, 15, 10)
      + dot('#24405d', 77, 12, 9) + path('#fae5a0', 'M25 44L0 62H92L67 44Z') + car,
    s18: mint + tilt(-10, box(ink, 21, 8, 33, 56, 6) + box('#70b5af', 24, 13, 27, 43, 3)
      + dot(cream, 37, 60, 2) + dot(cream, 37, 30, 6) + path(cream, 'M27 47q10-19 21 0z'))
      + chat(red, 44, 12),
    s21: lilac + chat(teal, 10, 13) + box(ink, 41, 31, 40, 25, 9)
      + path(ink, 'M73 53v11L61 53z') + box(cream, 52, 42, 18, 4, 2),

    a01: mint + dot(sun, 21, 13, 9) + car,
    a02: topicScenes.b02.replaceAll('#237cc1', teal).replaceAll('#12528e', ink)
      .replace('#afdcf3', '#ffdfca'),
    a03: apricot + tilt(-8, box(ink, 25, 10, 27, 27, 12) + box(cream, 29, 14, 19, 20, 9)
      + path(teal, 'M18 23h41l4 36H14z')) + tilt(7, box(ink, 49, 20, 20, 20, 9)
      + box(cream, 52, 23, 14, 14, 7) + path(red, 'M42 31h34l3 28H39z') + dot(sun, 59, 45, 6)),
    a04: sky + tilt(-10, phone) + dot(red, 66, 44, 14) + box(cream, 57, 42, 18, 4, 2),
    a05: topicScenes.b03.replace('#ffd9b5', '#bce3f4') + box(ink, 12, 8, 2, 43)
      + box('#fff', 14, 8, 32, 20) + path('#195182', 'M14 15h32v6H14zM23 8h6v20h-6z'),
    a06: apricot + dot(sun, 70, 16, 9) + house.replaceAll(cream, red).replace('#609fb0', cream),
    a07: lilac + tilt(8, phone + heart) + chat(teal, 6, 11),
    a08: topicScenes.b07.replace('#c1dfd6', '#b4def2') + stars
      + '<g transform="translate(42 -3) scale(.58)">' + heart + '</g>',
    a09: topicScenes.b09.replace('#d9d8f4', '#bce1da').replace('#f5edfa', '#edf6cf')
      .replaceAll('#aaaad6', '#88bcb3'),
    a10: sky + box(ink, 44, 10, 4, 15) + dot(red, 46, 10, 5)
      + box(teal, 11, 30, 70, 18, 6) + box(cream, 17, 20, 58, 39, 10)
      + box(ink, 23, 27, 46, 19, 8) + dot(sun, 36, 36, 4) + dot(sun, 56, 36, 4)
      + box(teal, 39, 50, 14, 3, 2),

    // A candle, meeting an old friend, an invitation and a new job.
    r01: bg('#49566e', '#657287', '#334153') + leaves
      + dot('#8b887f', 46, 24, 16) + path(sun, 'M47 8C47 15 29 25 46 31Q60 26 47 8')
      + path(cream, 'M46 19Q39 29 46 30Q53 29 46 19') + box(cream, 35, 32, 22, 26, 3)
      + box('#e1d4bf', 50, 32, 7, 26, 2) + box('#cda46b', 30, 56, 32, 5, 2),
    r02: apricot + path('#c88565', 'M0 55V31H11V18H20V55M72 55V30H86V21H92V55')
      + chat(teal, 13, 12) + '<g transform="translate(92 0) scale(-1 1)">' + chat(red, 13, 30) + '</g>',
    r03: lilac + tilt(-9, box('#cc773c', 16, 19, 60, 39, 4) + box(cream, 20, 11, 52, 39, 3)
      + path('#7494aa', 'M27 19h38v3H27zm0 7h25v3H27z')
      + path('#fcb450', 'M16 20l30 19 30-19v38H16z') + path('#ffcf78', 'M16 58l30-23 30 23z')
      + dot(red, 46, 40, 6)),
    r04: topicScenes.b07.replace('#c1dfd6', '#ffdfae') + stars,

    // Service problems, a broken laptop and a bus route.
    r05: topicScenes.b01.replace('#ffe9ca', '#e0d9f1').replace('#f06548', '#a773b1')
      + path('#94533e', 'M52 64q3-4 15-3t11-5q14 0 13 6t-39 2') + dot('#94533e', 78, 69, 2),
    r06: topicScenes.b10 + clock,
    r07: topicScenes.b06.replace('#c8cbef', '#aeddd4') + box('#22394c', 24, 20, 41, 29)
      + path('#fae6bf', 'M45 20l-8 10 8 4-6 15 12-16-8-5 6-8z'),
    r08: topicScenes.b02.replace('#237cc1', '#f4a435').replace('#12528e', '#ac592f'),

    // Illness, daycare, a road accident and a meeting.
    r09: sky + tilt(33, box(ink, 37, 8, 18, 46, 9) + dot(ink, 46, 53, 12)
      + box(cream, 40, 11, 12, 44, 6) + dot(cream, 46, 53, 9)
      + box(red, 43, 23, 5, 30, 2) + dot(red, 46, 53, 6))
      + path(teal, 'M17 12h5v6h6v5h-6v6h-5v-6h-6v-5h6z'),
    r10: apricot + house + box(teal, 9, 46, 17, 17, 2) + dot(sun, 17, 54, 5)
      + box('#f4b546', 26, 46, 17, 17, 2) + path(red, 'M17 46l9-16 9 16z') + dot('#65a5cd', 71, 54, 10),
    r11: sky + path('#607585', 'M29 39h34l29 33H0z') + path(cream, 'M45 42h2l2 30h-6z')
      + path(red, 'M43 10q3-5 6 0L79 57H13Z') + path(cream, 'M46 20l19 31H27z')
      + box(ink, 43, 29, 6, 12, 2) + dot(ink, 46, 46, 3),
    r12: mint + box(ink, 13, 17, 55, 44, 5) + box(cream, 13, 15, 55, 40, 4)
      + box(red, 13, 15, 55, 13, 3) + box(ink, 22, 10, 5, 11, 2) + box(ink, 44, 10, 5, 11, 2)
      + [21,32,43,54].map(x => box(teal, x, 32, 6, 6, 1) + box(x === 32 ? red : teal, x, 43, 6, 6, 1)).join('') + clock,

    // A gym pass, a train ticket and loud music.
    r13: apricot + tilt(-13, box(ink, 16, 17, 60, 40, 5) + box(teal, 16, 14, 60, 40, 5)
      + box(cream, 22, 39, 47, 3) + box('#7ac0ae', 22, 45, 30, 3)
      + path(sun, 'M30 25h32v5H30zm4-4h5v13h-5zm19 0h5v13h-5z')),
    r14: lilac + tilt(-13, box(red, 13, 17, 66, 38, 4) + box(cream, 13, 17, 47, 38, 4)
      + dot('#efeefa', 60, 17, 4) + dot('#eceaf3', 60, 55, 4)
      + box(ink, 26, 21, 22, 24, 4) + box('#7dbfdf', 29, 25, 16, 10, 2)
      + dot(sun, 31, 40, 2) + dot(sun, 43, 40, 2) + path(ink, 'M25 51l7-9h4l-6 9zm24 0-7-9h-4l6 9z')
      + path(cream, 'M65 25h4v22h-4zm6 0h2v22h-2z')),
    r15: lilac + path(ink, 'M21 45V34a25 25 0 0 1 50 0v11h-6V34a19 19 0 0 0-38 0v11z')
      + box(red, 16, 34, 17, 24, 8) + box(red, 59, 34, 17, 24, 8)
      + box(ink, 27, 32, 8, 28, 4) + box(ink, 57, 32, 8, 28, 4)
      + path(teal, 'M45 30l11-3v6l-7 2v13h-4z') + dot(teal, 44, 47, 5),

    // Support, a new baby, a broken car, a parcel and a bouquet.
    r16: mint + leaves + heart + dot(cream, 17, 15, 5) + dot(sun, 17, 15, 2)
      + dot(cream, 75, 18, 5) + dot(sun, 75, 18, 2),
    r17: apricot + path(ink, 'M12 23h12l9 25h-5l-8-21h-8z')
      + path(teal, 'M21 33h55Q72 53 48 53T21 33')
      + path(red, 'M49 30Q50 12 62 8Q74 13 76 30Z')
      + dot(ink, 34, 54, 9) + dot(ink, 63, 54, 9) + dot(cream, 34, 54, 4) + dot(cream, 63, 54, 4),
    r18: sky + car + dot(cream, 72, 28, 6) + dot(cream, 78, 20, 8) + dot(cream, 70, 12, 7),
    r19: lilac + path('#98522b', 'M15 28l13-13h36l13 13-31 25z')
      + path('#dc9051', 'M15 28l31 7v29l-31-9z') + path('#b9693c', 'M46 35l31-7v27l-31 9z')
      + path('#f8be73', 'M15 28l31 7-11 11-32-7zM46 35l31-7 12 11-31 7z')
      + path(cream, 'M22 45l12 3v8l-12-3z') + box(sun, 42, 5, 8, 15, 3) + dot(sun, 46, 26, 4),
    r20: mint + leaves + path(teal, 'M44 62L23 20l25 25 22-23-22 40z')
      + path('#e7a063', 'M18 30l21 34h15l20-34z') + path('#ffd589', 'M18 30l35 17-14 17z')
      + [[27,27,red],[64,27,red],[46,16,cream],[45,33,'#ed9453']].map(([x,y,c]) =>
        dot(c,x-5,y,6) + dot(c,x+5,y,6) + dot(c,x,y-5,6) + dot(c,x,y+5,6) + dot(sun,x,y,4)).join('')
      + box(teal, 34, 52, 24, 5, 2)
  });

  // Related topics share a motif. Use source IDs so Samtal page order can change.
  function illustrate(ids, scene) {
    for (const id of ids.split(' ')) topicScenes[id] = scene;
  }
  illustrate('b13 b18 b19 s40 s47 r28 r77 r80 a26', sky + tilt(-7,
    box(teal, 15, 14, 62, 45, 4) + path(cream, 'M18 10Q36 8 46 16Q56 8 74 10V51Q57 49 46 56Q34 49 18 51Z')
    + box('#d0c6a7',45,16,2,39) + [22,29,36].map(y=>box('#8ba99c',23,y,17,2,1)
    + box('#8ba99c',52,y,16,2,1)).join('') + path(red,'M57 10V29L62 25L67 29V9Z')));
  illustrate('b14 r50 r58', apricot + leaves + path('#955434','M27 14Q8 17 12 44Q13 51 26 42M65 14Q84 17 80 44Q79 51 66 42')
    + box('#d88b4c',23,12,46,50,20) + dot(ink,35,32,3) + dot(ink,57,32,3)
    + dot(cream,39,49,11) + dot(cream,53,49,11) + box(ink,40,39,12,8,4));
  illustrate('b17 b35 s06 s14 s19 s28 s41 r38 a15 a16 a17 a28', lilac + stars
    + path(teal,'M34 12Q46 25 58 12L79 27L69 40L62 35V62H30V35L23 40L13 27Z')
    + path(cream,'M31 13Q46 34 61 13L57 10Q46 22 35 10Z') + box(sun,49,33,10,9,2));
  illustrate('b20 a27', apricot + stars + dot(ink,46,37,26) + dot(cream,46,37,22)
    + box(teal,44,20,4,19,2) + tilt(122,box(red,44,23,4,15,2)) + dot(ink,46,37,3));
  illustrate('b21 s32 s33 r51 r52 r53 r54 r91', sky + dot(sun,25,16,11) + path('#649883','M0 52Q30 29 92 47V72H0Z')
    + [27,47,65].map((x,i)=>box(ink,x-2,36,4,25)+path(i===1?'#408566':teal,
      `M${x} ${i===1?6:16}l-15 32h30z`)).join(''));
  illustrate('b25 s02 s13 s35 r23 r61 r64 a24', mint + leaves + tilt(-9,
    box(ink,31,10,30,18,5) + box(cream,36,15,20,10,2) + box(red,16,21,60,39,7)
    + box(cream,43,29,6,23,1) + box(cream,35,37,22,6,1)));
  illustrate('b30 b31 s09 r33 r40 r73 r79 a21 a35 a37', sky + chat(teal,10,10) + chat(red,43,28));
  illustrate('s23 s48 r35 r41 r70 r85 a12', lilac + stars + box(teal,21,30,50,33,4)
    + path(red,'M46 25C-4 18 36 -10 46 22C56 -10 96 18 46 25Z')
    + box('#34897b',17,22,58,13,3) + box(sun,41,22,10,41));
  illustrate('s31 r21 r45 r46 r47 r55 r89',topicScenes.r19.replace('#cdcfee','#ffe1bd'));
  illustrate('s24 s03 s49 r44 r56', mint + house + stars);
  illustrate('s45 r67 r96', apricot + tilt(-10,phone) + chat(teal,44,16));
  illustrate('s34 r59 r63 r99', sky + tilt(10,phone) + dot(red,61,26,15)
    + box(cream,59,16,4,12,2) + dot(cream,61,32,2));
  illustrate('r48 r69 r76 r97 a38', mint + tilt(-11, box(teal,13,14,63,40,4) + box('#88c5a0',18,19,53,30,2)
    + dot(teal,44,34,11)) + dot('#da8439',64,46,17) + dot(sun,64,45,14) + dot('#ea9c49',64,45,8));
  illustrate('r82 r92 r93 r94 r98', lilac + tilt(-12,box(teal,25,9,42,55,4)
    + box(cream,33,17,26,3,1) + dot(sun,46,38,12) + dot(teal,46,38,10)
    + box(sun,35,37,22,2) + box(sun,45,27,2,22) + box(sun,39,55,14,2,1)));
  illustrate('s15 s30', mint + tilt(9, path(cream,'M13 19L35 11L57 19L79 11V54L57 62L35 54L13 62Z')
    + path('#94b8cc','M35 11L57 19V62L35 54Z') + path(red,'M46 51Q17 16 46 13Q75 16 46 51Z') + dot(cream,46,26,6)));
  illustrate('s04', sky + dot(sun,68,14,10) + [24,68].map(x=>dot(ink,x,47,15)+dot(cream,x,47,12)).join('')
    + '<path d="M24 47L36 28H61L46 47H24M46 47L32 19M26 19H37M68 47L58 15H68" stroke="#e96247" stroke-width="3" stroke-linejoin="round" fill="none"/>');
  illustrate('b11 b22 s22 r39 a13 a18 a36', topicScenes.r16);
  illustrate('b12 s20 r36 a19', topicScenes.s21);
  illustrate('b15 r29 a32', topicScenes.a07);
  illustrate('b16 s05 r32', topicScenes.s16);
  illustrate('b23 s26', topicScenes.a06);
  illustrate('b24 a20', topicScenes.a03);
  illustrate('b26 s29 r81', topicScenes.b01);
  illustrate('b27 s39 s43 r42 a31', topicScenes.b08);
  illustrate('b28 r57', topicScenes.b03);
  illustrate('b29 r31 r90 a30', topicScenes.a05);
  illustrate('b32 b33 b34 s42 r65 r66 a14 a22', topicScenes.b04);
  illustrate('s07 r49', topicScenes.b10);
  illustrate('s25', topicScenes.r19);
  illustrate('s46 s44 r86', topicScenes.r14);
  illustrate('s11 s36 r62 a25', topicScenes.r09);
  illustrate('s08 s38 r68', topicScenes.r12);
  illustrate('s12 r27 r71 r75', topicScenes.b07);
  illustrate('s37 r74', topicScenes.b06);
  illustrate('s27 r84', topicScenes.r13);
  illustrate('r22', topicScenes.r08);
  illustrate('r24 r83 a23 a34', topicScenes.a09);
  illustrate('r25 r72', topicScenes.a08);
  illustrate('r26', topicScenes.r17);
  illustrate('r30 r87', topicScenes.a01);
  illustrate('r34', topicScenes.b05);
  illustrate('r37 r78 a29', topicScenes.r10);
  illustrate('r43', topicScenes.r18);
  illustrate('r60', topicScenes.r11);
  illustrate('r88', topicScenes.a04);
  illustrate('r95 a11', topicScenes.s10);
  illustrate('a33', topicScenes.r20);
}

function topicArt(id) {
  const scene = topicScenes[id];
  return scene ? `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"
    viewBox="0 0 92 72" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">${scene}</svg>` : '';
}
