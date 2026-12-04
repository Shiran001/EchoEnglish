/* "מצלמים את המילה" – travel photo game for Echo English.
   Loaded on demand by index.html; talks to the app through window.EchoAPI.
   Content: one record per word (level, postcard, en, he, picture), progress kept per learner in p.trav. */
(function(){
'use strict';
const A=window.EchoAPI;
const PTS=2; /* the app's value for a correct answer */

/* ---------- pictures (soft flat illustrations, viewBox 0 0 100 100) ---------- */
const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b)=>`<radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const sh=(cx=50,cy=92,rx=30)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="4" fill="#0F172A" opacity=".14"/>`;
const hl=d=>`<path d="${d}" fill="#fff" opacity=".28"/>`;
const I={
 passport:`<defs>${lg('pp1','#BE123C','#7F1D1D')}${lg('pp2','#FDE68A','#F59E0B')}</defs>${sh(50,93,26)}<rect x="27" y="13" width="50" height="76" rx="7" fill="#FEF3C7"/><rect x="23" y="11" width="50" height="76" rx="7" fill="url(#pp1)"/>${hl('M28 15h40a3 3 0 0 1 3 3v6H25v-6a3 3 0 0 1 3-3z')}<circle cx="48" cy="44" r="13" fill="none" stroke="url(#pp2)" stroke-width="2.6"/><ellipse cx="48" cy="44" rx="6" ry="13" fill="none" stroke="url(#pp2)" stroke-width="1.8"/><path d="M35 44h26M37 37h22M37 51h22" stroke="url(#pp2)" stroke-width="1.6"/><text x="48" y="72" text-anchor="middle" font-family="Arial" font-weight="800" font-size="7.5" letter-spacing=".6" fill="#FDE68A">PASSPORT</text>`,
 suitcase:`<defs>${lg('sc1','#5EEAD4','#0F766E')}</defs>${sh(50,94,28)}<path d="M40 19v-7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v7" stroke="#334155" stroke-width="4" fill="none"/><rect x="21" y="18" width="58" height="66" rx="11" fill="url(#sc1)"/>${hl('M28 21h44a6 6 0 0 1 6 6v4H22v-4a6 6 0 0 1 6-6z')}<path d="M35 20v62M65 20v62" stroke="#115E59" stroke-width="5" opacity=".55"/><circle cx="50" cy="56" r="9" fill="#FDE047"/><path d="M45 56l3 3 7-7" stroke="#B45309" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="31" cy="88" r="5.5" fill="#1E293B"/><circle cx="69" cy="88" r="5.5" fill="#1E293B"/><circle cx="31" cy="88" r="2" fill="#94A3B8"/><circle cx="69" cy="88" r="2" fill="#94A3B8"/>`,
 ticket:`<defs>${lg('tk1','#FFFFFF','#E2E8F0')}${lg('tk2','#60A5FA','#2563EB',1,0)}</defs>${sh(50,84,34)}<g transform="rotate(-8 50 50)"><path d="M10 28h80v15a7 7 0 0 0 0 14v15H10V57a7 7 0 0 0 0-14z" fill="url(#tk1)" stroke="#CBD5E1" stroke-width="1"/><path d="M10 28h80v13H10z" fill="url(#tk2)"/><path d="M20 35.5l8-2.8 6.5 1.3 5-4.8 2.2.6-2.8 5.7 5.5 1.2-.7 2-6-1.3-6.6 2.8z" fill="#fff"/><circle cx="58" cy="34.5" r="2" fill="#fff" opacity=".8"/><circle cx="65" cy="34.5" r="2" fill="#fff" opacity=".8"/><path d="M70 44v26" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="3 3"/><rect x="17" y="47" width="14" height="7" rx="2" fill="#1E3A8A"/><path d="M35 50.5h10M42 47.5l3 3-3 3" stroke="#3B82F6" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="49" y="47" width="14" height="7" rx="2" fill="#1E3A8A"/><rect x="17" y="59" width="30" height="3" rx="1.5" fill="#CBD5E1"/><rect x="17" y="65" width="20" height="3" rx="1.5" fill="#CBD5E1"/><rect x="52" y="59" width="11" height="9" rx="2" fill="#FDE047"/><path d="M75 46v20M78 46v20M81.5 46v20M83.5 46v20M86 46v20" stroke="#1E293B" stroke-width="1.6"/></g>`,
 backpack:`<defs>${lg('bp1','#FCD34D','#F59E0B')}${lg('bp2','#F59E0B','#D97706')}</defs>${sh(50,94,26)}<path d="M37 22q13-16 26 0" stroke="#92400E" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M24 40q-9 22 3 44M76 40q9 22-3 44" stroke="#B45309" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="24" y="20" width="52" height="70" rx="18" fill="url(#bp1)"/>${hl('M34 23h32q8 0 9 8H25q1-8 9-8z')}<rect x="31" y="54" width="38" height="28" rx="9" fill="url(#bp2)"/><path d="M33 61h34" stroke="#92400E" stroke-width="2.2" stroke-linecap="round"/><circle cx="62" cy="61" r="2.4" fill="#FEF3C7"/><rect x="43" y="30" width="14" height="16" rx="5" fill="#FDE68A"/><path d="M46 36h8" stroke="#B45309" stroke-width="2" stroke-linecap="round"/>`,
 trolley:`<defs>${lg('tr1','#CBD5E1','#64748B')}${lg('tr2','#5EEAD4','#0F766E')}${lg('tr3','#C4B5FD','#7C3AED')}</defs>${sh(48,92,32)}<path d="M74 14v62H20" stroke="url(#tr1)" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M66 14h16" stroke="#475569" stroke-width="7" stroke-linecap="round"/><rect x="24" y="44" width="42" height="30" rx="7" fill="url(#tr2)"/><path d="M38 46v26M52 46v26" stroke="#115E59" stroke-width="3" opacity=".5"/><rect x="28" y="28" width="32" height="17" rx="8" fill="url(#tr3)"/><path d="M36 28q8-8 16 0" stroke="#5B21B6" stroke-width="2.6" fill="none"/><circle cx="26" cy="84" r="6.5" fill="#1E293B"/><circle cx="66" cy="84" r="6.5" fill="#1E293B"/><circle cx="26" cy="84" r="2.3" fill="#94A3B8"/><circle cx="66" cy="84" r="2.3" fill="#94A3B8"/>`,
 gate:`<defs>${lg('gt1','#E2E8F0','#94A3B8')}${lg('gt2','#BAE6FD','#38BDF8')}</defs>${sh(50,95,36)}<rect x="16" y="10" width="68" height="20" rx="5" fill="#1E3A8A"/><text x="44" y="25" text-anchor="middle" font-family="Arial" font-weight="800" font-size="11" fill="#fff">GATE</text><rect x="62" y="13" width="18" height="14" rx="3" fill="#FACC15"/><text x="71" y="24" text-anchor="middle" font-family="Arial" font-weight="800" font-size="10" fill="#1E3A8A">12</text><rect x="18" y="34" width="64" height="58" rx="6" fill="url(#gt1)"/><rect x="25" y="40" width="23" height="52" rx="3" fill="url(#gt2)"/><rect x="52" y="40" width="23" height="52" rx="3" fill="url(#gt2)"/><path d="M29 46l10 14M56 46l10 14" stroke="#fff" stroke-width="3" opacity=".55" stroke-linecap="round"/><path d="M46 66v8M54 66v8" stroke="#475569" stroke-width="3" stroke-linecap="round"/>`,
 plane:`<defs>${lg('pl1','#FFFFFF','#CBD5E1')}${lg('pl2','#60A5FA','#1D4ED8')}</defs>${sh(50,86,34)}<path d="M38 56L58 82h10L58 56z" fill="url(#pl2)"/><path d="M8 52q0-9 12-9h56q16 0 20 9-4 9-20 9H20Q8 61 8 52z" fill="url(#pl1)"/><path d="M84 44q8 2 12 8H82z" fill="#1E3A8A"/><path d="M14 46L7 26h9l12 20z" fill="url(#pl2)"/><path d="M42 50L58 24h9L58 50z" fill="url(#pl2)"/><path d="M8 54h88" stroke="#3B82F6" stroke-width="2.4"/>${[30,37,44,51,58,65,72].map(x=>`<circle cx="${x}" cy="49" r="1.9" fill="#1E3A8A"/>`).join('')}`,
 pilot:`<defs>${lg('pi1','#1E40AF','#172554')}${rg('pi2','#FED7AA','#FDBA74')}</defs><path d="M18 98q2-30 32-30t32 30z" fill="url(#pi1)"/><path d="M40 69l10 16 10-16z" fill="#fff"/><path d="M48 74h4l2 16h-8z" fill="#1E293B"/><path d="M22 86h14M64 86h14" stroke="#FACC15" stroke-width="3.4" stroke-linecap="round"/><path d="M66 74h10" stroke="#FACC15" stroke-width="2"/><circle cx="50" cy="47" r="18" fill="url(#pi2)"/><circle cx="41" cy="54" r="3.4" fill="#FB7185" opacity=".4"/><circle cx="59" cy="54" r="3.4" fill="#FB7185" opacity=".4"/><path d="M29 34q21-20 42 0l1 6H28z" fill="url(#pi1)"/><rect x="27" y="36" width="46" height="6" rx="3" fill="#0F172A"/><path d="M44 28l6-3 6 3-6 3z" fill="#FACC15"/><circle cx="44" cy="49" r="2.2" fill="#1E293B"/><circle cx="56" cy="49" r="2.2" fill="#1E293B"/><path d="M44 57q6 5 12 0" stroke="#9A3412" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
 seat:`<defs>${lg('st1','#60A5FA','#1D4ED8')}${lg('st2','#3B82F6','#1E3A8A')}</defs>${sh(50,94,24)}<rect x="30" y="10" width="36" height="58" rx="12" fill="url(#st1)"/>${hl('M36 12h24q5 0 5 6v4H31v-4q0-6 5-6z')}<rect x="34" y="8" width="28" height="15" rx="6" fill="#F8FAFC"/><rect x="25" y="60" width="50" height="17" rx="8" fill="url(#st2)"/><path d="M22 50h12v10H22zM66 50h12v10H66z" fill="#64748B" rx="3"/><path d="M38 66h20" stroke="#FACC15" stroke-width="3" stroke-linecap="round"/><path d="M34 77l-4 14M66 77l4 14" stroke="#475569" stroke-width="5" stroke-linecap="round"/>`,
 runway:`<defs>${lg('rw1','#86EFAC','#22C55E')}${lg('rw2','#64748B','#334155')}</defs><path d="M0 8h100v88H0z" fill="url(#rw1)" opacity="0"/><path d="M4 96L36 6h28l32 90z" fill="url(#rw1)"/><path d="M40 6h20l22 90H18z" fill="url(#rw2)"/><path d="M50 12v7M50 26v9M50 42v11M50 61v14" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M40 6L18 96M60 6l22 90" stroke="#F8FAFC" stroke-width="1.8"/>${[[37,22,1.8],[32,44,2.2],[26,68,2.6],[63,22,1.8],[68,44,2.2],[74,68,2.6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+1.6}" fill="#FDE047" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="#FACC15"/>`).join('')}`,
 harbour:`<defs>${lg('hb1','#7DD3FC','#0284C7')}${lg('hb2','#D97706','#92400E')}</defs><rect x="4" y="44" width="92" height="50" rx="10" fill="url(#hb1)"/><path d="M8 60q10-4 20 0t20 0 20 0 20 0M8 78q10-4 20 0t20 0 20 0 20 0" stroke="#E0F2FE" stroke-width="2" fill="none" opacity=".8"/><rect x="40" y="26" width="20" height="68" fill="url(#hb2)"/><path d="M40 38h20M40 50h20M40 62h20M40 74h20M40 86h20" stroke="#78350F" stroke-width="1.6"/><rect x="37" y="24" width="5" height="10" rx="2.5" fill="#334155"/><rect x="58" y="24" width="5" height="10" rx="2.5" fill="#334155"/><path d="M11 70h24l-4 8H15z" fill="#F8FAFC"/><path d="M22 70V52l11 17z" fill="#FB7185"/><path d="M22 70V56l-8 13z" fill="#FECDD3"/><path d="M66 74h26l-4 8H70z" fill="#FDE047"/><path d="M78 74V56l11 17z" fill="#fff"/><path d="M78 74V60l-8 13z" fill="#E0F2FE"/>`,
 ferry:`<defs>${lg('fr1','#3B82F6','#1E3A8A')}${lg('fr2','#FFFFFF','#E2E8F0')}</defs><path d="M2 86q12-6 24 0t24 0 24 0 24 0" stroke="#38BDF8" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M6 60h86l-11 20H17z" fill="url(#fr1)"/><path d="M6 60h86l-2 5H8z" fill="#F43F5E"/><rect x="18" y="40" width="62" height="20" rx="4" fill="url(#fr2)"/><rect x="28" y="27" width="40" height="14" rx="4" fill="url(#fr2)"/><rect x="56" y="13" width="11" height="15" rx="2" fill="#F43F5E"/><rect x="56" y="16" width="11" height="3" fill="#fff"/>${[24,33,42,51,60,69].map(x=>`<circle cx="${x}" cy="50" r="3" fill="#38BDF8"/>`).join('')}${[34,43,52].map(x=>`<rect x="${x}" y="31" width="6" height="5" rx="1.5" fill="#38BDF8"/>`).join('')}`,
 anchor:`<defs>${lg('an1','#94A3B8','#334155',1,1)}</defs>${sh(50,95,24)}<circle cx="50" cy="16" r="8" fill="none" stroke="url(#an1)" stroke-width="5.5"/><path d="M50 24v62" stroke="url(#an1)" stroke-width="8" stroke-linecap="round"/><path d="M32 36h36" stroke="url(#an1)" stroke-width="7" stroke-linecap="round"/><path d="M17 60q4 28 33 28t33-28" stroke="url(#an1)" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M10 63l9-10 5 12zM90 63l-9-10-5 12z" fill="#475569"/><path d="M58 15q24 2 24 28q0 10-8 14" stroke="#B45309" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="5 3"/>`,
 lighthouse:`<defs>${lg('lh1','#FFFFFF','#CBD5E1',1,0)}${lg('lh2','#F87171','#B91C1C',1,0)}${rg('lh3','#FEF9C3','#FACC15')}${lg('lh4','#A8A29E','#57534E')}</defs><g class="beam"><path d="M50 22L100 8v28z" fill="#FEF08A" opacity=".55"/><path d="M50 22L0 8v28z" fill="#FEF08A" opacity=".35"/></g><path d="M37 92l5-58h16l5 58z" fill="url(#lh1)"/><path d="M40.5 50h19l1.2 12H39.4zM38.6 74h22.8l1.1 12H37.5z" fill="url(#lh2)"/><circle cx="50" cy="24" r="12" fill="#FEF08A" opacity=".45"/><rect x="41" y="16" width="18" height="17" rx="3" fill="url(#lh3)"/><path d="M45 16v17M55 16v17" stroke="#B45309" stroke-width="1.2" opacity=".6"/><path d="M37 16h26l-13-10z" fill="#B91C1C"/><rect x="38" y="32" width="24" height="4" rx="1.5" fill="#1E293B"/><path d="M16 98q12-14 34-8 22-6 34 8z" fill="url(#lh4)"/>`,
 seagull:`<defs>${lg('sg1','#E2E8F0','#94A3B8')}${lg('sg2','#FFFFFF','#E2E8F0')}</defs>${sh(50,90,18)}<g class="wl"><path d="M47 52Q30 24 4 32q22 6 30 24z" fill="url(#sg1)"/><path d="M4 32q9-1 13 4l-6 2z" fill="#1E293B"/></g><g class="wr"><path d="M53 52Q70 24 96 32q-22 6-30 24z" fill="url(#sg1)"/><path d="M96 32q-9-1-13 4l6 2z" fill="#1E293B"/></g><ellipse cx="50" cy="58" rx="21" ry="12" fill="url(#sg2)"/><circle cx="67" cy="49" r="9" fill="url(#sg2)"/><path d="M75 48l11 2.5-11 3.5z" fill="#F59E0B"/><path d="M75 51l11-.5" stroke="#B45309" stroke-width=".8"/><circle cx="69" cy="47" r="2" fill="#1E293B"/><circle cx="69.6" cy="46.4" r=".6" fill="#fff"/><path d="M29 58l-12 5 12 2z" fill="#CBD5E1"/><path d="M46 69l-2 9M54 69l2 9" stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round"/>`,
 island:`<defs>${rg('il1','#7DD3FC','#0284C7')}${lg('il2','#FEF3C7','#FCD34D')}${lg('il3','#86EFAC','#16A34A')}</defs><ellipse cx="50" cy="72" rx="47" ry="20" fill="url(#il1)"/><path d="M10 74q5-5 11 0M76 80q5-5 11 0M30 86q5-4 10 0" stroke="#E0F2FE" stroke-width="2" fill="none"/><path d="M18 72q32-32 64 0z" fill="url(#il2)"/><path d="M27 70q23-24 46 0z" fill="url(#il3)"/><path d="M54 66q1-20 7-30" stroke="#92400E" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M61 36q-15-7-24 2M61 36q15-9 24 2M61 36q-7-13-18-12M61 36q9-13 20-10" stroke="#15803D" stroke-width="5.5" fill="none" stroke-linecap="round"/><circle cx="59" cy="39" r="2.4" fill="#78350F"/><rect x="32" y="56" width="12" height="9" rx="1" fill="#fff"/><path d="M31 57a7 6 0 0 1 14 0z" fill="#2563EB"/><rect x="36" y="60" width="4" height="5" fill="#93C5FD"/>`,
 olive:`<defs>${lg('ol1','#A3B18A','#6B8F3A')}${rg('ol2','#84CC16','#3F6212')}</defs><path d="M6 30q40 4 86 42" stroke="#8B6B4A" stroke-width="4.5" fill="none" stroke-linecap="round"/>${[[26,22,-22],[42,43,28],[66,44,-28],[80,76,48],[56,30,-50]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="15" ry="5" fill="url(#ol1)" transform="rotate(${r} ${x} ${y})"/><path d="M${x-12} ${y}h24" stroke="#4D7C0F" stroke-width=".8" opacity=".6" transform="rotate(${r} ${x} ${y})"/>`).join('')}<path d="M58 52v7" stroke="#8B6B4A" stroke-width="2"/><ellipse cx="58" cy="71" rx="11" ry="14" fill="url(#ol2)"/><ellipse cx="54" cy="65" rx="3" ry="4.5" fill="#fff" opacity=".45"/>`,
 vineyard:`<defs>${lg('vy1','#D9F99D','#65A30D')}${rg('vy2','#C084FC','#6B21A8')}</defs><path d="M0 28q50-18 100 0v68H0z" fill="url(#vy1)"/>`+[44,64,84].map(y=>`<path d="M4 ${y}h92" stroke="#78350F" stroke-width="2"/><path d="M4 ${y-4}q10-9 20 0t20 0 20 0 20 0 12 0" stroke="#15803D" stroke-width="6" fill="none" stroke-linecap="round"/>`+[16,40,64,86].map(x=>`<g fill="url(#vy2)"><circle cx="${x}" cy="${y+3}" r="3.1"/><circle cx="${x+4.4}" cy="${y+3}" r="3.1"/><circle cx="${x+2.2}" cy="${y+7.4}" r="3.1"/></g>`).join('')).join(''),
 goat:`<defs>${lg('go1','#FFFFFF','#E5E7EB')}${lg('go2','#E7E0D6','#A8957F')}${lg('go3','#F5F5F4','#D6D3D1')}</defs>${sh(48,94,30)}<path d="M30 74v16M40 76v15M58 76v15M68 74v16" stroke="url(#go3)" stroke-width="7" stroke-linecap="round"/><path d="M30 89v3M40 90v3M58 90v3M68 89v3" stroke="#57534E" stroke-width="7" stroke-linecap="round"/><path d="M22 52q-6-6-3-13 5 3 6 10z" fill="#E5E7EB"/><path d="M20 58q0-18 20-19h22q16 0 18 16v6q0 14-16 16H36q-16-1-16-19z" fill="url(#go1)"/><path d="M28 50q10-6 22-4" stroke="#fff" stroke-width="3" opacity=".9" fill="none" stroke-linecap="round"/><path d="M64 52q-2-14 6-22l10 2q8 6 6 16l-8 10z" fill="url(#go1)"/><path d="M72 26q-4-14-14-15 9 6 9 17zM78 27q2-14-6-20 4 8 1 20z" fill="url(#go2)"/><ellipse cx="62" cy="34" rx="8" ry="3.6" fill="#E5E7EB" transform="rotate(-25 62 34)"/><ellipse cx="62.5" cy="34" rx="5" ry="1.8" fill="#FDA4AF" transform="rotate(-25 62 34)"/><ellipse cx="80" cy="40" rx="10" ry="12" fill="url(#go1)"/><ellipse cx="84" cy="47" rx="6.5" ry="5" fill="#F5F5F4"/><circle cx="86" cy="46" r="1.2" fill="#78716C"/><path d="M80 52q1 9 5 11 3-6 1-10z" fill="#D6D3D1"/><circle cx="80" cy="38" r="2.6" fill="#1E293B"/><circle cx="80.9" cy="37.1" r=".9" fill="#fff"/><path d="M83 50q2 1.5 4 0" stroke="#78716C" stroke-width="1.2" fill="none" stroke-linecap="round"/><circle cx="74" cy="44" r="2.2" fill="#FDA4AF" opacity=".55"/>`,
 vase:`<defs>${lg('vs1','#FDBA74','#C2410C',1,0)}</defs>${sh(50,96,22)}<path d="M36 10h28v8q-6 6-4 14 22 10 22 34 0 18-14 26H32q-14-8-14-26 0-24 22-34 2-8-4-14z" fill="url(#vs1)"/>${hl('M30 46q6-10 14-12-2 10-10 20z')}<path d="M28 28q-12 2-10 14M72 28q12 2 10 14" stroke="#9A3412" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M22 58h56M24 76h52" stroke="#1C1917" stroke-width="3.6"/><path d="M27 64h5v6h5v-6h5v6h5v-6h5v6h5v-6h5v6h5v-6h5" stroke="#1C1917" stroke-width="2.2" fill="none"/><path d="M36 42q14-9 28 0" stroke="#1C1917" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="35" y="8" width="30" height="5" rx="2.5" fill="#9A3412"/>`
};
const pic=(id,cls='')=>`<svg class="tri ${cls}" viewBox="0 0 100 100" aria-hidden="true" style="overflow:visible">${I[id]||''}</svg>`;

/* postcard backdrops (viewBox 0 0 360 240) */
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".92"><ellipse cx="0" cy="0" rx="22" ry="10"/><ellipse cx="14" cy="-6" rx="14" ry="11"/><ellipse cx="-12" cy="-4" rx="11" ry="8"/></g>`;
const BG={
 airA:`<defs>${lg('aa1','#E0F2FE','#BAE6FD')}${lg('aa2','#F1F5F9','#CBD5E1')}${lg('aa3','#93C5FD','#DBEAFE')}</defs><rect width="360" height="240" fill="url(#aa1)"/><rect x="0" y="18" width="360" height="94" fill="url(#aa3)"/>${cloud(70,52,.9)}${cloud(300,40,.7)}<path d="M214 70l16-4.6 11 2.4 9-8.8 4.5 1.2-5.6 11 11 2.4-1.2 3.6-13-2.4-13 5.6z" fill="#fff"/><path d="M0 18h360M90 18v94M180 18v94M270 18v94M0 112h360" stroke="#64748B" stroke-width="5"/><rect x="0" y="112" width="360" height="128" fill="url(#aa2)"/><path d="M0 150h360M0 190h360M60 112l-30 128M150 112l-10 128M240 112l10 128M330 112l30 128" stroke="#E2E8F0" stroke-width="2"/><rect x="246" y="120" width="100" height="36" rx="6" fill="#1E293B"/><path d="M254 130h42M254 140h60M254 148h32" stroke="#FACC15" stroke-width="3" stroke-linecap="round"/><circle cx="330" cy="132" r="3" fill="#22C55E"/>`,
 airB:`<defs>${lg('ab1','#60A5FA','#E0F2FE')}${lg('ab2','#94A3B8','#64748B')}</defs><rect width="360" height="240" fill="url(#ab1)"/><circle cx="300" cy="44" r="26" fill="#FEF08A" opacity=".55"/><circle cx="300" cy="44" r="16" fill="#FDE047"/>${cloud(80,40)}${cloud(200,58,.7)}<rect x="0" y="150" width="360" height="90" fill="url(#ab2)"/><path d="M0 160h360" stroke="#CBD5E1" stroke-width="2"/><rect x="0" y="78" width="116" height="82" rx="4" fill="#E2E8F0"/><path d="M0 94h116M0 110h116M0 126h116M0 142h116M23 78v82M46 78v82M70 78v82M93 78v82" stroke="#93C5FD" stroke-width="2.4"/><rect x="0" y="72" width="120" height="8" rx="3" fill="#475569"/>`,
 grA:`<defs>${lg('ga1','#BAE6FD','#F0F9FF')}${lg('ga2','#38BDF8','#0369A1')}${lg('ga3','#FDE68A','#FCD34D')}</defs><rect width="360" height="240" fill="url(#ga1)"/><circle cx="312" cy="40" r="28" fill="#FEF08A" opacity=".5"/><circle cx="312" cy="40" r="18" fill="#FDE047"/>${cloud(70,36,.8)}<path d="M0 104q60-42 140-12 70-32 120 0 60-22 100 6v18H0z" fill="url(#ga3)"/><g fill="#fff"><rect x="150" y="82" width="18" height="14" rx="1"/><rect x="172" y="78" width="16" height="18" rx="1"/><rect x="194" y="84" width="18" height="12" rx="1"/></g><path d="M172 79a8 7 0 0 1 16 0z" fill="#2563EB"/><rect x="0" y="112" width="360" height="128" fill="url(#ga2)"/><path d="M0 138q30-8 60 0t60 0 60 0 60 0 60 0 60 0M0 186q30-8 60 0t60 0 60 0 60 0 60 0 60 0" stroke="#E0F2FE" stroke-width="3" fill="none" opacity=".6"/>`,
 grB:`<defs>${lg('gb1','#BFDBFE','#EFF6FF')}${lg('gb2','#FDE68A','#F59E0B')}${lg('gb3','#D9F99D','#84CC16')}</defs><rect width="360" height="240" fill="url(#gb1)"/>${cloud(300,34,.8)}<rect x="0" y="68" width="360" height="44" fill="#38BDF8"/><path d="M0 74q30-6 60 0t60 0 60 0 60 0 60 0 60 0" stroke="#E0F2FE" stroke-width="2" fill="none" opacity=".7"/><path d="M0 122q90-52 200-22 90-42 160 0v140H0z" fill="url(#gb2)"/><path d="M0 172q120-42 360 0v68H0z" fill="url(#gb3)"/><g fill="#fff"><rect x="212" y="94" width="24" height="20" rx="1"/><rect x="240" y="100" width="20" height="14" rx="1"/><rect x="262" y="92" width="22" height="22" rx="1"/></g><path d="M213 95a11 10 0 0 1 22 0zM263 93a10 9 0 0 1 20 0z" fill="#2563EB"/>`
};

/* ---------- content: 10 levels × 2 postcards × 5 words ---------- */
const W=(level,scene,id,en,he,x,y,s,anim)=>({level,scene,id,en,he,x,y,s,anim});
const LEVELS=[
 {id:'airport',n:'שדה התעופה',flag:'✈️',intro:'פותחים את המסע',cards:[
  {t:'בדלפק היציאה',bg:'airA',w:[W('airport',1,'passport','passport','דרכון',12,62,22,'zoom'),W('airport',1,'suitcase','suitcase','מזוודה',36,52,26,'hop'),W('airport',1,'ticket','ticket','כרטיס',62,66,22,'zoom'),W('airport',1,'backpack','backpack','תרמיל',84,56,22,'hop'),W('airport',1,'trolley','trolley','עגלה',58,30,24,'roll')]},
  {t:'מהשער אל המטוס',bg:'airB',w:[W('airport',2,'gate','gate','שער',14,46,26,'zoom'),W('airport',2,'plane','plane','מטוס',60,13,26,'fly'),W('airport',2,'pilot','pilot','טייס',40,60,24,'hop'),W('airport',2,'seat','seat','מושב',88,58,20,'hop'),W('airport',2,'runway','runway','מסלול',66,82,22,'zoom')]}]},
 {id:'italy',n:'איטליה',flag:'🇮🇹',soon:1},
 {id:'czechia',n:'צ׳כיה',flag:'🇨🇿',soon:1},
 {id:'japan',n:'יפן',flag:'🇯🇵',soon:1},
 {id:'uk',n:'בריטניה',flag:'🇬🇧',soon:1},
 {id:'netherlands',n:'הולנד',flag:'🇳🇱',soon:1},
 {id:'greece',n:'יוון',flag:'🇬🇷',intro:'יום באי יווני',cards:[
  {t:'בנמל',bg:'grA',w:[W('greece',1,'harbour','harbour','נמל',16,62,28,'zoom'),W('greece',1,'ferry','ferry','מעבורת',50,58,30,'sail'),W('greece',1,'anchor','anchor','עוגן',82,68,18,'drop'),W('greece',1,'lighthouse','lighthouse','מגדלור',86,26,22,'beam'),W('greece',1,'seagull','seagull','שחף',42,22,22,'flap')]},
  {t:'בכפר ובתצפית',bg:'grB',w:[W('greece',2,'island','island','אי',18,30,24,'zoom'),W('greece',2,'olive','olive','זית',50,56,22,'zoom'),W('greece',2,'vineyard','vineyard','כרם',82,40,26,'zoom'),W('greece',2,'goat','goat','עז',26,65,22,'hop'),W('greece',2,'vase','vase','אגרטל',72,70,18,'hop')]}]},
 {id:'brazil',n:'ברזיל',flag:'🇧🇷',soon:1},
 {id:'australia',n:'אוסטרליה',flag:'🇦🇺',soon:1},
 {id:'canada',n:'קנדה',flag:'🇨🇦',soon:1}
];
const LV=id=>LEVELS.find(l=>l.id===id);
const words=l=>l.cards.flatMap(c=>c.w);
const WD=(l,id)=>words(l).find(w=>w.id===id);
/* pictures that are easy to mix up never share a photo turn */
const CONF=[['harbour','ferry'],['island','harbour'],['gate','plane'],['runway','plane']];
const clash=(a,b)=>CONF.some(([x,y])=>(x===a&&y===b)||(x===b&&y===a));

/* ---------- progress ---------- */
function st(){const p=A.P();if(!p.trav)p.trav={v:1,cur:'airport',lv:{}};return p.trav}
function ls(id){const t=st();if(!t.lv[id])t.lv[id]={open:{},lab:{},mis:{},alb:{},rev:{},stamp:0,run:null};return t.lv[id]}
const albCount=id=>Object.keys(ls(id).alb).length;
const learned=l=>ls(l.id).lab[0]&&ls(l.id).lab[1];
const exitDone=()=>!!ls('airport').stamp;
const save=()=>A.save();
let say=t=>A.say(t);
const T=s=>{A.V.tr=s;A.render(true)};

/* ---------- screens ---------- */
function head(t,back){return A.subHead(t,back||'games')}
function vEntry(){
 const t=st(),l=LV(t.cur)||LEVELS[0],first=!Object.keys(t.lv).length;
 if(first)return head('מצלמים את המילה')+`<div class="wrap trw"><div class="trent">${pic('suitcase','big')}<div class="trdesk">✈️ DEPARTURES</div></div><h2>המסע מתחיל בשדה התעופה</h2><p class="note">נוגעים בדברים שבתמונה, לומדים איך קוראים להם באנגלית, ואז יוצאים לצלם אותם. כל תמונה נשמרת באלבום המסע.</p><button class="btn sun" data-a="tr:start" data-v="airport">מתחילים בשדה התעופה</button></div>`;
 const n=albCount(l.id);
 return head('מצלמים את המילה')+`<div class="wrap trw"><div class="trlast"><span class="trflag">${l.flag}</span><div><small>היעד האחרון</small><b>${l.n}</b><div class="pbar"><i style="width:${n*10}%"></i></div><small>${n}/10 תמונות באלבום</small></div></div>
 <button class="btn sun" data-a="tr:start" data-v="${l.id}">להמשיך ב${l.n}</button>
 <button class="btn ghost" data-a="tr:cardsof" data-v="${l.id}">🖼️ הגלויות של ${l.n}</button><div class="two eq"><button class="btn ghost" data-a="tr:map" ${exitDone()?'':'disabled'}>🗺️ מפה ודרכון</button><button class="btn ghost" data-a="tr:album">📔 אלבום</button></div>${exitDone()?'':'<p class="note" style="text-align:center">המפה נפתחת אחרי 10 תמונות בשדה התעופה.</p>'}</div>`;
}
/* a level: postcards first; once learned, the learner chooses */
function start(id){
 const l=LV(id);if(!l||l.soon)return;if(id!=='airport'&&!exitDone())return;
 st().cur=id;save();
 const s=ls(id);
 if(s.run&&s.run.turn){A.V.trl=id;return T('photo')}
 if(learned(l)){A.V.trl=id;return T('choose')}
 A.V.trl=id;A.V.trc=s.lab[0]?1:0;T('card');
}
function vChoose(){const l=LV(A.V.trl);return head(`${l.flag} ${l.n}`,'games')+`<div class="wrap trw"><p class="note">כבר למדת את המילים של ${l.n}. מה עושים עכשיו?</p><button class="btn sun" data-a="tr:shoot">📷 יוצאים לצלם</button><button class="btn ghost" data-a="tr:cards">🖼️ לחזור לגלויות</button><button class="btn ghost" data-a="tr:album">📔 אלבום</button></div>`}
function vCard(){
 const l=LV(A.V.trl),ci=A.V.trc||0,c=l.cards[ci],s=ls(l.id),open=c.w.filter(w=>s.open[w.id]).length,sel=A.V.trsel;
 const items=c.w.map(w=>{const o=s.open[w.id],edge=(w.x>68?' er':w.x<32?' el':'')+(w.y+w.s*.75>84?' up':'');return `<button class="trit${o?' op':''}${sel===w.id?' sel':''}${edge}" style="left:${w.x}%;top:${w.y}%;width:${w.s}%" data-a="tr:touch" data-v="${w.id}" aria-label="${o?w.en+' · '+w.he:'פריט בגלויה'}"><span class="anim a-${w.anim}">${pic(w.id)}</span>${o?(sel===w.id?`<span class="trlab"><b class="en">${w.en}</b> · ${w.he}</span>`:`<span class="trlab sm en">${w.en}</span>`):'<span class="dot"></span>'}</button>`}).join('');
 return head(`${l.flag} ${l.n} · גלויה ${ci+1}/2`,'games')+`<div class="wrap trw"><div class="trcap"><b>${c.t}</b><span class="trcnt">${open}/5 מילים</span></div><div class="pcard"><svg class="pbg" viewBox="0 0 360 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${BG[c.bg]}</svg>${items}</div>
 ${learned(l)?`<div class="trtabs trct">${l.cards.map((x,i)=>`<button class="${i===ci?'on':''}" data-a="tr:ctab" data-v="${i}">גלויה ${i+1} · ${x.t}</button>`).join('')}</div><p class="note" style="text-align:center">נוגעים בכל פריט כדי לשמוע שוב את המילה.</p><button class="btn sun" data-a="tr:shoot">📷 ${s.run&&s.run.turn?'חזרה לצילום':'יוצאים לצלם'}</button><button class="btn ghost" data-a="tr:label">לתרגיל קצר</button>`
 :`<p class="note" style="text-align:center">${open<5?'נוגעים בדברים שבגלויה כדי לשמוע איך קוראים להם באנגלית.':'מעולה! כל חמש המילים נפתחו.'}</p>${open===5?`<button class="btn sun" data-a="tr:label">לתרגיל קצר</button>`:''}`}</div>`;
}
function touch(id){
 const l=LV(A.V.trl),s=ls(l.id),w=WD(l,id);if(!w)return;
 say(w.en);s.open[id]=1;A.V.trsel=id;save();A.render();
 const el=document.querySelector(`[data-a="tr:touch"][data-v="${id}"] .anim`);if(el){el.classList.remove('go');void el.offsetWidth;el.classList.add('go')}
}
/* label exercise: one picture, two English labels */
function mkLabel(){
 const l=LV(A.V.trl),c=l.cards[A.V.trc||0],t=A.shuffle(c.w)[0],o=A.shuffle(c.w.filter(w=>w.id!==t.id&&!clash(w.id,t.id)))[0];
 A.V.trq={t:t.id,o:o.id,opts:A.shuffle([t.id,o.id]),bad:null,ok:false};
}
function vLabel(){
 const l=LV(A.V.trl),c=l.cards[A.V.trc||0],q=A.V.trq,t=WD(l,q.t),bad=q.bad&&WD(l,q.bad);
 return head(`${l.flag} ${l.n} · תרגיל`,'games')+`<div class="wrap trw"><h3 class="trq">איזו תווית מתאימה לתמונה?</h3>
 <div class="trlb${q.ok?' ok':''}">${pic(t.id,'big')}${q.ok?`<span class="tag en">${t.en}</span>`:''}</div>
 ${bad?`<div class="trbad">${pic(bad.id)}<span><b class="en">${bad.en}</b> · ${bad.he}</span></div>`:''}
 <div class="two eq trtags">${q.opts.map(id=>`<button class="btn ghost en${q.ok&&id===q.t?' trright':''}" data-a="tr:lab" data-v="${id}" ${q.ok||q.bad===id?'disabled':''}>${WD(l,id).en}</button>`).join('')}</div>
 ${q.ok?`<button class="btn sun" data-a="tr:labnext">${(A.V.trc||0)===0&&!learned(l)?'לגלויה הבאה':'📷 יוצאים לצלם'}</button>`:''}</div>`;
}
function lab(id){
 const l=LV(A.V.trl),q=A.V.trq,s=ls(l.id),w=WD(l,id);say(w.en);
 if(id===q.t){q.ok=true;s.lab[A.V.trc||0]=1;save()}else{q.bad=id;s.mis[q.t]=1;save()}
 A.render();
}
/* ---------- the photo game ---------- */
function newRun(id){
 const l=LV(id),s=ls(id),all=words(l).map(w=>w.id);
 const miss=A.shuffle(all.filter(x=>s.mis[x])),rest=A.shuffle(all.filter(x=>!s.mis[x]));
 s.run={queue:miss.concat(rest),due:[],reviewed:{},turn:null,taken:0};save();
}
function pickOpts(l,target){
 const others=A.shuffle(words(l).filter(w=>w.id!==target&&!clash(w.id,target))).slice(0,Math.random()<.5?2:3).map(w=>w.id);
 return A.shuffle(others.concat(target));
}
function nextTurn(){
 const l=LV(A.V.trl),s=ls(l.id),r=s.run;
 const due=r.due.find(d=>d.wait<=0)||(r.queue.length===0&&r.due[0]);
 if(due){r.due=r.due.filter(d=>d!==due);r.reviewed[due.id]=1;r.turn={id:due.id,type:'rev',opts:pickOpts(l,due.id),wrong:[],hint:0,shot:false}}
 else if(r.queue.length){const id=r.queue.shift();r.turn={id,type:'new',opts:pickOpts(l,id),wrong:[],hint:0,shot:false}}
 else{r.turn=null}
 save();
}
function shoot(){const id=A.V.trl;if(!ls(id).run||!ls(id).run.turn)newRun(id);if(!ls(id).run.turn)nextTurn();if(!ls(id).run.turn){T('stamp');return}T('photo')}
function vPhoto(){
 const l=LV(A.V.trl),s=ls(l.id),r=s.run,tn=r.turn;if(!tn)return vStampV();
 const w=WD(l,tn.id),n=albCount(l.id);
 const opts=tn.opts.map(id=>{const x=WD(l,id),wr=tn.wrong.includes(id),hit=tn.shot&&id===tn.id,show=tn.hint>=2&&id===tn.id&&!tn.shot;
  return `<button class="trop${wr?' wr':''}${hit?' hit':''}${show?' show':''}" data-a="tr:snap" data-v="${id}" aria-label="${wr||hit?x.en+' · '+x.he:'תמונה לבחירה'}">${pic(id)}${wr||hit?`<span class="trlab"><b class="en">${x.en}</b> · ${x.he}</span>`:''}${hit?'<span class="frame"></span><span class="tick">✓</span>':''}</button>`}).join('');
 return head(`${l.flag} ${l.n} · מצלמים`,'games')+`<div class="wrap trw"><div class="trtop"><span>📷 ${n}/10</span>${tn.type==='rev'?'<span class="trrev">↻ חזרה</span>':''}</div>
 <div class="trword"><small>צלמו את</small><b class="en">${w.en}</b>${spkSmall(w.en)}</div>
 ${tn.hint>=1&&!tn.shot?`<div class="trhint"><b class="en">${w.en}</b> · ${w.he}</div>`:''}
 <div class="trview"><span class="vf tl"></span><span class="vf tr"></span><span class="vf bl"></span><span class="vf br"></span><div class="trgrid g${tn.opts.length}">${opts}</div></div>
 <div class="trfoot">${tn.shot?`<button class="btn sun" data-a="tr:next">הבא</button>`:tn.hint>=1?(tn.hint<2?`<button class="btn ghost" data-a="tr:showme">👀 הראה לי</button>`:''):`<button class="btn ghost" data-a="tr:hint">💡 רמז</button>`}</div><button class="lnk trback" data-a="tr:cards">🖼️ לשמוע שוב את המילים בגלויות</button></div>`;
}
const spkSmall=t=>`<button class="spk" data-a="tr:say" data-v="${t}" aria-label="השמעה">🔊</button>`;
function snap(id){
 const l=LV(A.V.trl),s=ls(l.id),r=s.run,tn=r.turn;if(!tn)return;
 const x=WD(l,id);say(x.en);
 if(tn.shot){return}
 if(id!==tn.id){
  if(!tn.wrong.includes(id)){tn.wrong.push(id);if(tn.wrong.length>=2&&tn.hint<1)tn.hint=1}
  if(tn.type==='rev')tn.hint=2; /* a slip in a review: show the pair and outline the right picture */
  save();A.render();return;
 }
 /* the photo */
 tn.shot=true;const helped=tn.wrong.length>0||tn.hint>0;
 const first=!s.alb[id];
 if(first){s.alb[id]={t:Date.now()};const p=A.P();const k=`trav|${l.id}|${id}`;p.trCred=p.trCred||{};if(!p.trCred[k]){p.trCred[k]=1;p.xp+=PTS;if(p.todayDate!==A.day()){p.todayDate=A.day();p.todayXp=0}p.todayXp+=PTS;A.V.trgain=1}}
 if(tn.type==='new'){r.taken++;r.due.forEach(d=>d.wait--);if(helped){s.rev[id]=1;if(!r.reviewed[id])r.due.push({id,wait:2})}}
 else{if(helped)s.rev[id]=1;else delete s.rev[id]}
 A.bumpStreak(A.P());
 if(albCount(l.id)>=10&&!s.stamp){s.stamp=Date.now();A.V.trnew=l.id}
 save();A.render();
 const b=document.querySelector(`[data-a="tr:snap"][data-v="${id}"]`);
 if(b&&A.V.trgain){A.V.trgain=0;const[x1,y1]=A.mid(b);A.floatTxt(x1,y1-40,'+'+PTS)}
 const fl=document.createElement('div');fl.className='trflash';document.body.appendChild(fl);setTimeout(()=>fl.remove(),450);
}
function next(){
 const l=LV(A.V.trl),s=ls(l.id);
 if(A.V.trnew===l.id){A.V.trnew=null;nextTurn();return T('stamp')}
 nextTurn();if(!s.run.turn)return T('stamp');T('photo');
}
function vStampV(){
 const l=LV(A.V.trl),s=ls(l.id),r=s.run,pending=r&&r.due.length;
 return head(`${l.flag} ${l.n}`,'games')+`<div class="wrap trw"><div class="trstamp${s.stamp?' on':''}"><span>${l.flag}</span><b>${l.id==='airport'?'EXIT':l.n}</b><small>${s.stamp?new Date(s.stamp).toLocaleDateString('he-IL'):''}</small></div>
 <h2>${s.stamp?(l.id==='airport'?'חותמת יציאה! המפה נפתחה 🗺️':`חותמת של ${l.n} בדרכון!`):'סיבוב הצילום הסתיים'}</h2><p class="note">${albCount(l.id)}/10 תמונות באלבום של ${l.n}.</p>
 ${pending?`<button class="btn sun" data-a="tr:rev">↻ לחזרה קצרה</button>`:''}<button class="btn ${pending?'ghost':'sun'}" data-a="tr:map" ${exitDone()?'':'disabled'}>🗺️ למפה</button><button class="btn ghost" data-a="tr:album">📔 לאלבום</button><button class="btn ghost" data-a="tr:cards">🖼️ לגלויות</button></div>`;
}
function vMap(){
 const cs=LEVELS.filter(l=>l.id!=='airport');
 return head('🗺️ מפה ודרכון','games')+`<div class="wrap trw"><div class="trpass"><b>הדרכון שלי</b><div class="stamps">${LEVELS.map(l=>{const ok=!l.soon&&(l.id==='airport'||exitDone());return `<button class="sst${ls(l.id).stamp?' on':''}" data-a="tr:cardsof" data-v="${l.id}" ${ok?'':'disabled'} aria-label="${l.n}"><span>${ls(l.id).stamp?l.flag:'·'}</span><small>${l.n}</small></button>`}).join('')}</div><small>${LEVELS.filter(l=>ls(l.id).stamp).length}/10 חותמות</small></div>
 <div class="trmap">${cs.map(l=>`<button class="trc${l.soon?' soon':''}" data-a="tr:start" data-v="${l.id}" ${l.soon||!exitDone()?'disabled':''}><span>${l.flag}</span><b>${l.n}</b><small>${l.soon?'בקרוב':`${albCount(l.id)}/10 📷`}</small></button>`).join('')}</div></div>`;
}
function vAlbum(){
 const sel=A.V.tral||st().cur;
 const pages=LEVELS.filter(l=>!l.soon);
 const l=LV(sel)||pages[0],s=ls(l.id),revs=words(l).filter(w=>s.rev[w.id]&&s.alb[w.id]);
 return head('📔 אלבום המסע','games')+`<div class="wrap trw"><div class="trtabs">${pages.map(x=>`<button class="${x.id===l.id?'on':''}" data-a="tr:alp" data-v="${x.id}">${x.flag} ${x.n}</button>`).join('')}</div>
 <div class="tralb">${words(l).map(w=>s.alb[w.id]?`<button class="trph" data-a="tr:say" data-v="${w.en}">${pic(w.id)}<b class="en">${w.en}</b><small>${w.he}</small>${s.rev[w.id]?'<span class="rv">↻</span>':''}</button>`:'<div class="trph empty">📷</div>').join('')}</div>
 ${revs.length?`<button class="btn sun" data-a="tr:practice" data-v="${l.id}">↻ תרגול חוזר (${revs.length})</button>`:''}</div>`;
}
/* practice from the album: only ↻ words, no points */
function practice(id){
 const l=LV(id),s=ls(id),ids=words(l).filter(w=>s.rev[w.id]&&s.alb[w.id]).map(w=>w.id);if(!ids.length)return;
 A.V.trl=id;s.run={queue:[],due:ids.map(x=>({id:x,wait:0})),reviewed:{},turn:null,taken:0};nextTurn();T('photo');
}
const VIEWS={entry:vEntry,choose:vChoose,card:vCard,label:vLabel,photo:vPhoto,stamp:vStampV,map:vMap,album:vAlbum};
window.TRAVEL={
 view(){const s=A.V.tr||'entry';try{return (VIEWS[s]||vEntry)()}catch(e){A.V.tr='entry';return vEntry()}},
 act(a,v){
  if(a==='start')start(v);
  else if(a==='touch')touch(v);
  else if(a==='label'){mkLabel();T('label')}
  else if(a==='lab')lab(v);
  else if(a==='labnext'){if((A.V.trc||0)===0&&!learned(LV(A.V.trl))){A.V.trc=1;A.V.trsel=null;T('card')}else{shoot()}}
  else if(a==='shoot')shoot();
  else if(a==='cards'){A.V.trc=0;A.V.trsel=null;T('card')}
  else if(a==='ctab'){A.V.trc=+v;A.V.trsel=null;T('card')}
  else if(a==='cardsof'){const l=LV(v);if(!l||l.soon)return;A.V.trl=v;A.V.trc=learned(l)?0:(ls(v).lab[0]?1:0);A.V.trsel=null;T('card')}
  else if(a==='snap')snap(v);
  else if(a==='hint'){const tn=ls(A.V.trl).run.turn;tn.hint=Math.max(tn.hint,1);save();A.render()}
  else if(a==='showme'){const tn=ls(A.V.trl).run.turn;tn.hint=2;save();A.render()}
  else if(a==='next')next();
  else if(a==='rev'){nextTurn();T(ls(A.V.trl).run.turn?'photo':'stamp')}
  else if(a==='map'){if(exitDone())T('map')}
  else if(a==='album'){A.V.tral=A.V.trl||st().cur;T('album')}
  else if(a==='alp'){A.V.tral=v;A.render()}
  else if(a==='practice')practice(v);
  else if(a==='say')say(v);
 },
 enter(){A.V.tr='entry'},
 LEVELS,I,words
};
/* styles */
const css=`.trw{padding-bottom:30px}.trw h2{text-align:center;margin:14px 0 6px}
.tri{width:100%;height:auto;display:block;filter:drop-shadow(0 0 .6px rgba(15,23,42,.55)) drop-shadow(0 2px 3px rgba(15,23,42,.16))}.tri.big{width:150px;margin:0 auto}
.trent{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:10px;margin:24px 0 8px}.trdesk{background:#1E293B;color:#FACC15;font:800 14px Arial;padding:10px 14px;border-radius:10px}
.trlast{display:flex;gap:14px;align-items:center;background:var(--card);border:2px solid var(--line);border-bottom-width:5px;border-radius:20px;padding:14px;margin:16px 0 12px}.trflag{font-size:46px}.trlast>div{flex:1}.trlast b{display:block;font-size:22px}.trlast small{color:var(--mute)}.pbar{height:8px;border-radius:8px;background:var(--line);margin:6px 0 4px;overflow:hidden}.pbar i{display:block;height:100%;background:#2f9e44}
.trcap{display:flex;justify-content:space-between;align-items:center;margin:14px 2px 8px}.trcap b{font-size:18px}.trcnt{background:var(--ink);color:var(--bg);border-radius:20px;padding:3px 12px;font-weight:800;font-size:14px}
.pcard{position:relative;width:100%;aspect-ratio:3/2;border-radius:18px;overflow:hidden;border:6px solid #fff;box-shadow:0 8px 20px rgba(0,0,0,.18);transform:rotate(-1deg);background:#E0F2FE}
.pbg{position:absolute;inset:0;width:100%;height:100%}
.trit{position:absolute;transform:translate(-50%,-50%);padding:0;background:none;border:0;min-height:44px}.trit .anim{display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
.trit .dot{position:absolute;top:-4px;right:-4px;width:14px;height:14px;border-radius:50%;background:#fff;border:3px solid #F59E0B;animation:trpulse 1.6s infinite}
@keyframes trpulse{50%{transform:scale(1.35);opacity:.6}}
.trlab{position:absolute;left:50%;bottom:-6px;transform:translate(-50%,100%);white-space:nowrap;background:#fff;color:#1d2b64;border-radius:10px;padding:2px 7px;font-size:12px;box-shadow:0 2px 6px rgba(0,0,0,.2);z-index:2}.trlab b{font-size:13px;display:inline}.trlab.sm{font-size:11px;padding:1px 6px;opacity:.92}
.trit.sel{z-index:3}.trit.el .trlab{left:0;transform:translate(0,100%)}.trit.er .trlab{left:auto;right:0;transform:translate(0,100%)}.trit.up .trlab{bottom:auto;top:-6px;transform:translate(-50%,-100%)}.trit.up.el .trlab{transform:translate(0,-100%)}.trit.up.er .trlab{transform:translate(0,-100%)}.trit.sel .trlab{background:#FFD60A;font-size:13px}
.a-zoom.go{animation:trzoom .6s}.a-hop.go{animation:trhop .6s}.a-roll.go{animation:trroll .8s}.a-fly.go{animation:trfly 1.2s}.a-sail.go{animation:trsail 1.2s}.a-drop.go{animation:trdrop 1s}
.a-flap.go .wl{animation:trwl .3s 3 alternate;transform-origin:48px 50px}.a-flap.go .wr{animation:trwr .3s 3 alternate;transform-origin:52px 50px}.a-beam.go .beam{animation:trbeam 1.2s linear;transform-origin:50px 22px}
@keyframes trzoom{50%{transform:scale(1.3)}}@keyframes trhop{40%{transform:translateY(-14%)}}@keyframes trroll{50%{transform:translateX(-12%)}}@keyframes trfly{50%{transform:translate(10%,-14%) rotate(-8deg)}}@keyframes trsail{50%{transform:translateX(10%) rotate(3deg)}}@keyframes trdrop{50%{transform:translateY(16%)}}
@keyframes trwl{to{transform:rotate(-22deg)}}@keyframes trwr{to{transform:rotate(22deg)}}@keyframes trbeam{to{transform:rotate(360deg)}}
.trq{text-align:center;margin:16px 0 10px}.trlb{width:180px;margin:0 auto;padding:12px;background:#DCEBFA;border:3px solid var(--line);border-radius:22px;position:relative}.trlb.ok{border-color:#2f9e44}.trlb .tag{position:absolute;left:50%;bottom:-14px;transform:translateX(-50%);background:#2f9e44;color:#fff;font-weight:800;border-radius:10px;padding:3px 12px}
.trbad svg{background:#DCEBFA;border-radius:8px;padding:2px}.trbad{display:flex;align-items:center;gap:10px;justify-content:center;margin:16px auto 0;background:#FFF3BF;color:#3a3226;border-radius:14px;padding:6px 12px;width:max-content;animation:trzoom .5s}.trbad svg{width:44px}
.trtags{margin-top:26px}.trtags .btn.trright{border-color:#2f9e44;color:#2f9e44;background:color-mix(in srgb,#2f9e44 12%,transparent);opacity:1}.trtags+.btn{margin-top:22px}.trtags .btn{font-size:20px}
.trtop{display:flex;justify-content:space-between;align-items:center;margin:14px 2px 6px;font-weight:800}.trrev{background:#E0E7FF;color:#3730A3;border-radius:20px;padding:2px 10px;font-size:14px}
.trword{display:flex;align-items:center;justify-content:center;gap:10px;margin:4px 0 8px}.trword small{color:var(--mute);font-size:15px}.trword b{font-size:34px;direction:ltr}.trword .spk{font-size:20px;background:none}
.trhint{text-align:center;background:#FFF3BF;color:#3a3226;border-radius:12px;padding:6px;margin:0 auto 8px;width:max-content;font-size:17px}
.trview{position:relative;background:#0F172A;border-radius:20px;padding:22px 16px}.vf{position:absolute;width:26px;height:26px;border:4px solid #fff;opacity:.85}.vf.tl{top:8px;left:8px;border-right:0;border-bottom:0}.vf.tr{top:8px;right:8px;border-left:0;border-bottom:0}.vf.bl{bottom:8px;left:8px;border-right:0;border-top:0}.vf.br{bottom:8px;right:8px;border-left:0;border-top:0}
.trgrid{display:grid;gap:12px;grid-template-columns:1fr 1fr}.trgrid.g3 .trop:last-child{grid-column:1/-1;width:50%;margin:0 auto}
.trop{position:relative;background:#DCEBFA;border-radius:16px;padding:12px;border:4px solid transparent;min-height:110px}.trop .trlab{bottom:4px;transform:translate(-50%,0);font-size:13px}
.trop.wr{border-color:#F59E0B;opacity:.85}.trop.show{border-color:#22C55E;animation:trglow 1s infinite}@keyframes trglow{0%,100%{box-shadow:0 0 0 4px rgba(34,197,94,.5)}50%{box-shadow:0 0 0 12px rgba(34,197,94,.15)}}
.trop.hit{border-color:#2f9e44}.trop .frame{position:absolute;inset:-4px;border:4px solid #fff;border-radius:16px;animation:trframe .45s ease-out}.trop .tick{position:absolute;top:-10px;left:-10px;width:30px;height:30px;border-radius:50%;background:#2f9e44;color:#fff;display:grid;place-items:center;font-weight:800}
@keyframes trframe{from{inset:-40px;opacity:0}}
.trflash{position:fixed;inset:0;background:#fff;z-index:40;pointer-events:none;animation:trfl .45s forwards}@keyframes trfl{to{opacity:0}}
.trfoot{margin-top:14px;min-height:56px}
.trstamp{width:150px;height:150px;margin:24px auto 6px;border:5px dashed var(--line);border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--mute);transform:rotate(-8deg)}.trstamp span{font-size:44px}.trstamp b{font-size:18px}.trstamp.on{border:5px double #DC2626;color:#DC2626;animation:trstamp .6s cubic-bezier(.3,1.6,.5,1)}
@keyframes trstamp{from{transform:scale(2.4) rotate(-20deg);opacity:0}}
.trpass{background:#1E3A8A;color:#fff;border-radius:18px;padding:14px;margin:16px 0;text-align:center}.trpass .stamps{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:10px 0}.sst{position:relative;aspect-ratio:1;border-radius:50%;border:2px dashed rgba(255,255,255,.4);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:24px;color:#fff;background:none;padding:0}.sst small{font-size:9px;line-height:1;opacity:.85;margin-top:1px}.sst:not([disabled]){cursor:pointer}.sst[disabled]{opacity:.45}.sst.on{border:3px solid #FACC15;background:rgba(255,255,255,.12)}
.trmap{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.trc{display:flex;flex-direction:column;align-items:center;gap:2px;background:var(--card);border:2px solid var(--line);border-bottom-width:4px;border-radius:16px;padding:12px 4px}.trc span{font-size:34px}.trc b{font-size:15px}.trc small{color:var(--mute);font-size:12px}.trc.soon,.trc[disabled]{opacity:.5}
.trct{margin:12px 0 4px}.trct button{flex:1;font-size:13px}.trback{display:block;margin:10px auto 0}
.trtabs{display:flex;gap:6px;overflow-x:auto;margin:14px 0 10px}.trtabs button{white-space:nowrap;border:2px solid var(--line);border-radius:20px;padding:6px 12px;font-weight:700}.trtabs .on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.tralb{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:14px}.trph{position:relative;background:#fff;color:#1d2b64;border-radius:8px;padding:10px 10px 8px;box-shadow:0 3px 10px rgba(0,0,0,.15);display:flex;flex-direction:column;align-items:center}.trph svg{width:70%;background:#DCEBFA;border-radius:10px;padding:6px;margin-bottom:4px}.trph b{font-size:17px}.trph small{color:#64748b}.trph.empty{min-height:130px;justify-content:center;font-size:30px;opacity:.35;background:var(--card);border:2px dashed var(--line);box-shadow:none}
.trph .rv{position:absolute;top:6px;left:8px;background:#E0E7FF;color:#3730A3;border-radius:50%;width:24px;height:24px;display:grid;place-items:center;font-weight:800}
@media (prefers-reduced-motion:reduce){.anim.go,.anim.go *,.trop.show,.trit .dot,.trstamp.on,.trbad{animation:none!important}}`;
const stl=document.createElement('style');stl.textContent=css;document.head.appendChild(stl);
})();
