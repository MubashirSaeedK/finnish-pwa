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

function topicArt(id) {
  const scene = topicScenes[id];
  return scene ? `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"
    viewBox="0 0 92 72" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">${scene}</svg>` : '';
}
