// A small archipelago, drawn at the size of the card. Seeded details stay still on redraw.
function archipelago() {
  let seed = 97;
  const random = () => ((seed = seed * 16807 % 2147483647) / 2147483647);
  const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');
  const pine = (x, y, h, fill) => `<g transform="translate(${x} ${y}) scale(${h/100})" fill="${fill}">
    <path d="M-1.4 0v-74h2.8V0zM0-100l-9 29 5-2-11 22 7-2-11 22 8-3-12 23 23-5 23 5-13-23 8 3-10-22 6 2-10-22 5 2z"/>
  </g>`;
  const ridge = (start, end, y, slope, color) => {
    const at = x => y + 6*Math.sin(x/34) + (x-start)*slope;
    return `<path d="M${start} 226 ${repeat(end-start+1,i => `L${start+i} ${(at(start+i)-random()*7).toFixed(1)} `)} V226Z" fill="${color}"/>`;
  };
  const windowPane = (x,y,w=14,h=21) => `<g transform="translate(${x} ${y})">
    <rect width="${w}" height="${h}" fill="#244951" stroke="#fff6da" stroke-width="3"/>
    <path d="M0 ${h*.45}h${w} M${w/2} 0v${h}" stroke="#ffefce" stroke-width="1.4"/>
  </g>`;
  return `<svg viewBox="0 0 800 320" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" class="landscape">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#b9e1ef"/><stop offset=".64" stop-color="#fff0c9"/></linearGradient>
      <linearGradient id="water" x2="0" y2="1"><stop stop-color="#96d7dc"/><stop offset="1" stop-color="#51abc3"/></linearGradient>
      <linearGradient id="sun" x2="0" y2="1"><stop stop-color="#ffcd59"/><stop offset="1" stop-color="#ffac49"/></linearGradient>
      <pattern id="boards" width="5" height="8" patternUnits="userSpaceOnUse"><path d="M1 0v8" stroke="#982e26" opacity=".33"/></pattern>
    </defs>
    <path fill="url(#sky)" d="M0 0h800v320H0z"/>
    <circle cx="449" cy="116" r="68" fill="url(#sun)"/>
    <g fill="#fffdf1" opacity=".83">
      <path d="M114 100q24-12 51-10 4-20 36-19c12-30 61-32 81 6q30-3 37 14 31 0 48 9z"/>
      <path d="M523 59q11-9 39-9c14-28 43-22 52-11q14-7 26 10 20 0 32 10z"/>
      <path d="M328 154q16-10 45-9 14-17 33-4 21-1 28 8l45 5z"/>
    </g>
    <g stroke="#264d50" fill="none" stroke-width="2.4" stroke-linecap="round">
      <path d="M333 59q9 0 14 8 1-8 10-12m-56 26q7-1 11 5 2-6 9-9m51-40q6 1 9 5 2-6 8-7"/>
    </g>
    <path d="M0 159q82-50 204-10t176 23q47-9 89 2c99-6 118-70 245-48l86 60v76H0z" fill="#93c3c5"/>
    ${ridge(0, 800, 170,.014,'#669fa8')}
    ${ridge(0, 375, 165,.11,'#3e8186')}
    ${ridge(395, 800, 211,-.16,'#397a7f')}
    <path d="M0 211h800v109H0z" fill="url(#water)"/>
    <path fill="#ffebaf" d="M397 212h97l-37 4h-44zM410 221h85l-10 3h-89zM437 232h35l-6 3h-59zM406 242h60l4 3h-67zM435 254h56l-24 3h-39zM413 263h42l-2 3h-53zM431 278h42l-13 3h-25z"/>
    ${repeat(75,()=>`<rect x="${Math.floor(100+random()*700)}" y="${Math.floor(215+random()*104)}" width="${Math.floor(4+random()*47)}" height="${1+Math.floor(random()*2)}" rx="2" opacity="${(.14+random()*.46).toFixed(2)}" fill="${random()<.6?'#edf9ec':'#3688a1'}"/>`)}
    <path d="M445 232h355v88h-18l8-7-119-6 62-8-96-9 44-7-91-8 31-7-117-16 50-7z" fill="#245e71" opacity=".48"/>
    <path d="M538 234h171l-28 12 15 6-103 2 37-6-74-6z" fill="#a46348" opacity=".5"/>
    <path fill="#235b55" d="M443 223q28-22 59-20 43-25 138-21l160-16v67H442z"/>
    ${repeat(20,i=>pine(462+i*19,213, 40+random()*64+i*1.4, i%3?'#24645c':'#397972'))}
    ${pine(526,202,112,'#154d47')}${pine(547,201,87,'#1b5d53')}
    ${pine(676,193,126,'#20594b')}${pine(714,201,158,'#14504e')}
    ${pine(759,195,211,'#1e5f57')}${pine(796,194,164,'#0a4445')}
    <path fill="#759c53" d="M428 225q30-27 106-21l36-14h230v44z"/>
    <g>
      <path d="M599 142v-41h14v41" fill="#773930"/><path d="M597 102h18" stroke="#243b3e" stroke-width="5"/>
      <path d="M598 105l-46 49v57h92v-57z" fill="#ec5a3f"/>
      <path d="M644 154h66v57h-66z" fill="#ac382f"/>
      <path fill="url(#boards)" d="M553 154l44-45 47 45h66v57H553z"/>
      <path fill="#243d47" d="M598 105h67l54 51h-74z"/>
      <path d="M632 112l40 40m-23-40 41 40m-30-40 43 40" stroke="#456064" stroke-width="2" opacity=".7"/>
      <path d="M554 152v57m90-57v57m65-55v54" stroke="#fff6da" stroke-width="5"/>
      <path d="M545 159l53-55 53 55" fill="none" stroke="#fff7dc" stroke-width="6"/>
      ${windowPane(567,169)}${windowPane(616,169)}${windowPane(594,134,9,12)}
      ${windowPane(660,168,12)}${windowPane(686,168,12)}
      <path d="M590 209v-38h17v38" fill="#244e4b" stroke="#fff6d8" stroke-width="3"/>
      <circle cx="603" cy="191" r="1.5" fill="#ffcf59"/>
      <path d="M586 210h26v5h-26z" fill="#d5b382"/>
    </g>
    <path d="M602 213l-51 12-39 4 61-2 40-14z" fill="#f0ce8d"/>
    ${pine(739,214,118,'#0b4442')}${pine(779,223,161,'#103f3f')}
    ${pine(502,217,68,'#0f4944')}${pine(479,221,48,'#154742')}
    <path fill="#315e45" d="M676 222q2-15 16-12 10-22 34-5 32-24 74-6v47l-145-13zM512 218q12-18 27-11 7-10 19-3l8 11z"/>
    <path fill="#2d555c" d="M416 229l19-10 24-2 42 8 53 4 80-1 27-11 48 2 30 11 61-3v27l-91-6-24-10-182-3z"/>
    <path fill="#89938a" d="M416 229l19-10 24-2-19 10zm221-1 24-11 29 1-23 10zm92 9 50-12 21 4v8z"/>
    <path fill="#bc6941" d="M504 223h46l55 20h-82z"/>
    <path fill="#efb374" d="M504 223h46l55 17h-82z"/>
    <path d="M525 242v11m75-11v11m-38-11v9" stroke="#543e35" stroke-width="5"/>
    <path d="M517 233h65m-70-4h56m-48 8h72" stroke="#b77245" stroke-width="1.8"/>
    <g transform="translate(361 246)">
      <path d="M0 0v-75" stroke="#163e4c" stroke-width="2.6"/>
      <path fill="#fffdf0" d="M-5-70l-37 64h37zm10 12v52h25z"/>
      <path fill="#f5a352" d="M-5-53v9l-16 5 5-8z"/>
      <path d="M-44-2h81l-12 12h-58z" fill="#1a4850"/>
      <path d="M-41 1h72" stroke="#d7643c" stroke-width="4"/>
      <path d="M-38 16h58l-8 3h-44zm4 10h28l8 3h-39z" fill="#327c91"/>
    </g>
    <path d="M800 278q-36-8-59 11-49-4-64 15l-61 16h184z" fill="#133e40"/>
    ${repeat(19, i=>`<path d="M${696+i*6} 314q-5 -33 -${Math.floor(8+random()*19)} -${Math.floor(15+random()*46)}q20 9 26 58" fill="${i%3?'#174b44':'#2b6950'}"/>`)}
  </svg>`;
}
