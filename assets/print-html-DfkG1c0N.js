import{k as ct}from"./vendor-katex-DNQxR4sp.js";import{P as ie,C as Q,F as pt,Q as mt,h as Z,E as Je,G as ge,H as se,J as Ze,K as gt,k as je,l as He,m as xe,n as ve}from"./index-DRcMamxY.js";const Re={ā:{base:"a",tone:1},á:{base:"a",tone:2},ǎ:{base:"a",tone:3},à:{base:"a",tone:4},ɑ:{base:"a",tone:0},ō:{base:"o",tone:1},ó:{base:"o",tone:2},ǒ:{base:"o",tone:3},ò:{base:"o",tone:4},ē:{base:"e",tone:1},é:{base:"e",tone:2},ě:{base:"e",tone:3},è:{base:"e",tone:4},ī:{base:"i",tone:1},í:{base:"i",tone:2},ǐ:{base:"i",tone:3},ì:{base:"i",tone:4},ū:{base:"u",tone:1},ú:{base:"u",tone:2},ǔ:{base:"u",tone:3},ù:{base:"u",tone:4},ǖ:{base:"ü",tone:1},ǘ:{base:"ü",tone:2},ǚ:{base:"ü",tone:3},ǜ:{base:"ü",tone:4},ü:{base:"ü",tone:0},v:{base:"ü",tone:0},ɡ:{base:"g",tone:0}},Ge={772:1,769:2,780:3,768:4};function ht(e){const t=String(e??"").trim().toLowerCase();if(!t)return[];const s=[],i=Array.from(t);for(let n=0;n<i.length;n+=1){const a=i[n],r=a.codePointAt(0)??0;if(Ge[r]&&s.length>0){s[s.length-1].tone=Ge[r];continue}if(r===776&&s.length>0&&s[s.length-1].base==="u"){s[s.length-1].base="ü";continue}if(Re[a]){s.push({...Re[a]});continue}(a>="a"&&a<="z"||a==="'"||a==="’"||a===" ")&&s.push({base:a==="’"?"'":a,tone:0})}return s}const T=36.5,ft=52,L=67.6,ae=12.5,te=89.5;function ut(e,t,s,i,n){if(!e)return"";const a=n?9.2:13.5,r=n?18.2:23.5,d=(a+r)/2,o=7.2,m=Math.max(2.6,i*.92);return e===1?`<path d="M ${(t-o).toFixed(1)} ${d.toFixed(1)} L ${(t+o).toFixed(1)} ${d.toFixed(1)}" fill="none" stroke="${s}" stroke-width="${m}" stroke-linecap="round"/>`:e===2?`<path d="M ${(t-o+.8).toFixed(1)} ${r.toFixed(1)} L ${(t+o-.8).toFixed(1)} ${a.toFixed(1)}" fill="none" stroke="${s}" stroke-width="${m}" stroke-linecap="round"/>`:e===3?`<path d="M ${(t-o).toFixed(1)} ${(a+.5).toFixed(1)} L ${t.toFixed(1)} ${r.toFixed(1)} L ${(t+o).toFixed(1)} ${(a+.5).toFixed(1)}" fill="none" stroke="${s}" stroke-width="${m}" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M ${(t-o+.8).toFixed(1)} ${a.toFixed(1)} L ${(t+o-.8).toFixed(1)} ${r.toFixed(1)}" fill="none" stroke="${s}" stroke-width="${m}" stroke-linecap="round"/>`}const fe={a:{adv:26,toneCx:12.5,svg:(e,t)=>`<path d="M 20.5 42 C 18.2 36.3 9.2 35.8 5.2 41.5 C 1.5 46.8 1.5 57.5 5.2 63 C 9.2 68.4 18.2 67.8 20.5 61.5 M 20.8 ${T} L 20.8 64.5 C 20.8 67.2 22.2 67.8 24.0 67.6" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},o:{adv:25,toneCx:12.5,svg:(e,t)=>`<ellipse cx="12.5" cy="${ft}" rx="9.6" ry="15.5" fill="none" stroke="${e}" stroke-width="${t}"/>`},e:{adv:24,toneCx:12,svg:(e,t)=>`<path d="M 3.2 51.6 L 20.8 51.6 C 20.8 41.5 16.5 ${T} 11.8 ${T} C 6.2 ${T} 2.8 43.2 2.8 52.2 C 2.8 61.5 6.8 ${L} 12.8 ${L} C 16.8 ${L} 19.5 65.8 20.8 63.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},i:{adv:13,toneCx:6.5,svg:(e,t,s)=>`<path d="M 6.5 ${T} L 6.5 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`+(s?"":`<circle cx="6.5" cy="23.2" r="${(t*.68).toFixed(1)}" fill="${e}"/>`)},u:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${T} L 4.2 57.5 C 4.2 64.5 7.8 ${L} 12.2 ${L} C 16.8 ${L} 20.2 63.8 20.2 57.5 M 20.2 ${T} L 20.2 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},ü:{adv:25,toneCx:12.5,svg:(e,t,s)=>{const i=s?26.8:23.5,n=(t*.64).toFixed(1);return`<path d="M 4.2 ${T} L 4.2 57.5 C 4.2 64.5 7.8 ${L} 12.2 ${L} C 16.8 ${L} 20.2 63.8 20.2 57.5 M 20.2 ${T} L 20.2 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8.2" cy="${i}" r="${n}" fill="${e}"/><circle cx="16.8" cy="${i}" r="${n}" fill="${e}"/>`}},b:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${ae} L 4.2 ${L} M 4.2 43 C 6.8 36.2 15.8 35.8 19.6 41.8 C 22.8 46.8 22.8 57.5 19.6 62.6 C 15.8 68.4 6.8 67.8 4.2 61.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},p:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${T} L 4.2 ${te} M 4.2 43 C 6.8 36.2 15.8 35.8 19.6 41.8 C 22.8 46.8 22.8 57.5 19.6 62.6 C 15.8 68.4 6.8 67.8 4.2 61.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},m:{adv:35,toneCx:17.5,svg:(e,t)=>`<path d="M 3.5 ${T} L 3.5 ${L} M 3.5 44.5 C 5.8 37.2 11.2 ${T} 14.5 ${T} C 17.8 ${T} 17.5 41.5 17.5 46.5 L 17.5 ${L} M 17.5 44.5 C 19.8 37.2 25.2 ${T} 28.5 ${T} C 31.8 ${T} 31.5 41.5 31.5 46.5 L 31.5 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},f:{adv:18,toneCx:9,svg:(e,t)=>`<path d="M 15.5 16.5 C 14.2 12.2 8.2 11.8 7.5 18.5 L 7.5 ${L} M 2.2 ${T} L 14.8 ${T}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},d:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 20.8 ${ae} L 20.8 ${L} M 20.8 43 C 18.2 36.2 9.2 35.8 5.4 41.8 C 2.2 46.8 2.2 57.5 5.4 62.6 C 9.2 68.4 18.2 67.8 20.8 61.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},t:{adv:18,toneCx:9,svg:(e,t)=>`<path d="M 7.8 16.5 L 7.8 61.5 C 7.8 66.2 10.2 ${L} 14.5 66.8 M 2.2 ${T} L 14.8 ${T}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},n:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${T} L 4.2 ${L} M 4.2 45 C 6.8 37.5 13.2 ${T} 16.8 ${T} C 20.2 ${T} 20.8 41.2 20.8 47 L 20.8 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},l:{adv:12,toneCx:6,svg:(e,t)=>`<path d="M 6.0 ${ae} L 6.0 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`},g:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 20.5 42.5 C 18.0 36.2 9.0 35.8 5.2 41.8 C 2.0 46.8 2.0 57.5 5.2 62.6 C 9.0 68.4 18.0 67.8 20.5 61.2 M 20.5 ${T} L 20.5 80.5 C 20.5 87.8 15.8 ${te} 9.8 ${te} C 6.8 ${te} 4.8 88.2 3.8 86.5" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},k:{adv:23,toneCx:11.5,svg:(e,t)=>`<path d="M 4.5 ${ae} L 4.5 ${L} M 19.2 ${T} L 5.2 52.5 L 19.8 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},h:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${ae} L 4.2 ${L} M 4.2 45 C 6.8 37.5 13.2 ${T} 16.8 ${T} C 20.2 ${T} 20.8 41.2 20.8 47 L 20.8 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},j:{adv:16,toneCx:9.5,svg:(e,t,s)=>`<path d="M 10.2 ${T} L 10.2 81.5 C 10.2 87.5 7.2 ${te} 3.2 88.5" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`+(s?"":`<circle cx="10.2" cy="23.2" r="${(t*.68).toFixed(1)}" fill="${e}"/>`)},q:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 20.5 42.5 C 18.0 36.2 9.0 35.8 5.2 41.8 C 2.0 46.8 2.0 57.5 5.2 62.6 C 9.0 68.4 18.0 67.8 20.5 61.2 M 20.5 ${T} L 20.5 ${te}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},x:{adv:22,toneCx:11,svg:(e,t)=>`<path d="M 3.5 ${T} L 18.5 ${L} M 18.5 ${T} L 3.5 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`},z:{adv:22,toneCx:11,svg:(e,t)=>`<path d="M 3.5 ${T} L 18.5 ${T} L 3.5 ${L} L 18.5 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},c:{adv:22,toneCx:11,svg:(e,t)=>`<path d="M 18.8 42.5 C 16.5 37.2 12.5 ${T} 9.5 ${T} C 4.8 ${T} 2.8 43.5 2.8 52 C 2.8 60.8 5.2 ${L} 10.2 ${L} C 13.8 ${L} 16.8 66.2 18.8 62.5" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`},s:{adv:21,toneCx:10.5,svg:(e,t)=>`<path d="M 17.5 41.5 C 15.5 37.2 12.2 ${T} 9.2 ${T} C 4.8 ${T} 3.2 39.8 3.5 43.8 C 3.8 48.2 8.2 50.2 12.5 52.2 C 16.8 54.2 18.5 57.2 18.2 61.8 C 17.8 66.0 14.2 ${L} 9.5 ${L} C 6.2 ${L} 3.8 66.2 2.8 63.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`},r:{adv:17,toneCx:8.5,svg:(e,t)=>`<path d="M 4.5 ${T} L 4.5 ${L} M 4.5 46.5 C 6.5 39.2 10.8 ${T} 14.8 37.5" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},y:{adv:23,toneCx:11.5,svg:(e,t)=>`<path d="M 3.2 ${T} L 11.8 ${L} M 20.2 ${T} L 11.8 ${L} L 5.8 ${te}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},w:{adv:32,toneCx:16,svg:(e,t)=>`<path d="M 2.8 ${T} L 9.2 ${L} L 16.0 42.5 L 22.8 ${L} L 29.2 ${T}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},"'":{adv:8,toneCx:4,svg:(e,t)=>`<path d="M 4.5 15 L 3.0 24" fill="none" stroke="${e}" stroke-width="${Math.max(2,t*.8)}" stroke-linecap="round"/>`}," ":{adv:14,toneCx:7,svg:()=>""}};function ue(e,t={}){const s=ht(e),i=t.framed!==!1,n=!!t.faint,a=t.palette==="ink",r=n?"#cbd5e1":"#1e293b",d=3.1,o=1.6;let m=0;for(let g=0;g<s.length;g+=1){const h=fe[s[g].base]??fe[" "];m+=h.adv+(g<s.length-1?o:0)}const p=200,c=172,M=m>c?c/m:1;let f=(p-m)/2;const l=[];for(let g=0;g<s.length;g+=1){const h=s[g],k=fe[h.base]??fe[" "],_=k.svg(r,d,h.tone>0),P=h.tone>0?ut(h.tone,k.toneCx,r,d,h.base==="ü"):"";(_||P)&&l.push(`<g transform="translate(${f.toFixed(1)}, 0)">${_}${P}</g>`),f+=k.adv+o}const b=M<1?`<g transform="translate(100, 0) scale(${M.toFixed(3)}, 1) translate(-100, 0)">${l.join("")}</g>`:l.join(""),$=i?a?"#334155":"#b91c1c":"#cbd5e1",u=i?a?"#94a3b8":"#e57373":"#cbd5e1",C=i?a?4.8:3.6:2.2,y=i?2.8:2,w=a?3:1.8,q=`<line x1="${i?w:0}" y1="2.5" x2="${i?(p-w).toFixed(1):p}" y2="2.5" stroke="${$}" stroke-width="${C}"/><line x1="${i?w:0}" y1="35" x2="${i?(p-w).toFixed(1):p}" y2="35" stroke="${u}" stroke-width="${y}" stroke-dasharray="10,7"/><line x1="${i?w:0}" y1="69" x2="${i?(p-w).toFixed(1):p}" y2="69" stroke="${u}" stroke-width="${y}" stroke-dasharray="10,7"/><line x1="${i?w:0}" y1="98" x2="${i?(p-w).toFixed(1):p}" y2="98" stroke="${$}" stroke-width="${C}"/>`+(i?`<line x1="${w}" y1="0.8" x2="${w}" y2="99.5" stroke="${$}" stroke-width="${C}"/><line x1="${(p-w).toFixed(1)}" y1="0.8" x2="${(p-w).toFixed(1)}" y2="99.5" stroke="${$}" stroke-width="${C}"/>`:""),j=t.className?` class="${t.className}"`:"",v=t.widthCss?` width="${t.widthCss}"`:' width="100%"',x=t.heightCss?` height="${t.heightCss}"`:' height="100%"';return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p} 100"${v}${x}${j} style="display:block;overflow:visible" aria-label="${e.replace(/"/g,"&quot;")}">${q}${b}</svg>`}function bt(e){const t=e.options;if(t&&typeof t=="object"&&!Array.isArray(t)){const a=t;if(Array.isArray(a.words)&&a.words.length>0){const r=a.words.map(d=>({pinyin:Array.isArray(d.pinyin)?d.pinyin.map(o=>String(o??"").trim()):[],chars:Array.isArray(d.chars)?d.chars.map(o=>String(o??"").trim()):[]})).filter(d=>d.pinyin.length>0||d.chars.length>0);if(r.length>0)return r}}const s=Array.isArray(e.answer)?e.answer.map(a=>String(a??"").trim()).filter(Boolean):typeof e.answer=="string"&&e.answer.trim()?e.answer.split(/[,，、;\s]+/).map(a=>a.trim()).filter(Boolean):[],i=String(e.stem??""),n=Array.from(i.matchAll(/[（(]([a-zA-Zāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜü\s']+)[)）]/g)).map(a=>a[1].trim().split(/\s+/).filter(Boolean));return s.length>0?s.map((a,r)=>{const d=Array.from(a);return{pinyin:n[r]&&n[r].length===d.length?n[r]:[],chars:d}}):n.length>0?n.map(a=>({pinyin:a,chars:Array.from({length:Math.max(2,a.length)},()=>"")})):[{pinyin:["",""],chars:["",""]}]}function S(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Xe(e,t="standard",s="relaxed",i=1,n=1,a=!1){const r=Math.max(1,Math.min(6,Math.trunc(Number(e||3)))),d=r<=2,o=r===3||r===4;let m=d?13.5:o?12:11,p=d?1.82:o?1.72:1.64;t==="gb_large"?(m=d?15.5:o?13.8:12,p=d?1.9:o?1.8:1.72):t==="compact_save"&&(m=d?11.5:o?10.8:10.2,p=d?1.62:o?1.54:1.48);const c=s==="ultra"?.89:s==="compact"?.94:1,M=a?.82:1,f=Math.round(m*c*i*n*M*100)/100,l=Math.round(p*(s==="ultra"?.9:s==="compact"?.95:1)*n*100)/100,b=Math.round(Math.max(13.2,Math.min(22,f*1.32))*10)/10,$=Math.round(Math.min(20,Math.max(13,f*1.42))*10)/10,u=Math.round((f+.5)*10)/10,C=Math.round(Math.max(9.2,f-.3)*10)/10,y=d?`${se}, "Kaiti SC", "STKaiti", "KaiTi", "Noto Serif SC", "Songti SC", "SimSun", serif`:`${se}, "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif`,w=d?"KaiTi, STKaiti, SimSun, serif":"SimSun, Songti SC, serif",q=a?d?10.5:8.8:d?t==="gb_large"?14.2:13.2:10.8,j=Math.round(q*3.78),v=a?6.6:8.2,x=Math.round(v*3.55);return{bodyPt:f,canvasPx:b,titlePt:$,secTitlePt:u,optPt:C,lineHeight:l,fontFamily:y,wordFontFamily:w,tzgMm:q,tzgPx:j,essayCellMm:v,essayCellPx:x,enFourLineMm:a?8.2:9.5,enFourLineGapMm:a?2.6:3.6,shortLineMm:a?7.2:8.5,gradeBandLabel:d?"一二年级楷体大字":o?"三四年级舒展字号":"五六年级出版宋体"}}function qe(e,t=!1){let s=String(e??"").replace(/🎧\s*/g,"");return t||(s=s.replace(/"([^"\n]*[\u4e00-\u9fffāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ][^"\n]*)"/g,"“$1”"),s=s.replace(/([\u4e00-\u9fff]),(?=[\u4e00-\u9fff“「《])/g,"$1，"),s=s.replace(/([\u4e00-\u9fff）])\.(\s*$)/g,"$1。$2")),s}function N(e,t=!1,s={}){let i=qe(Ze(Q(String(e??""),t),t),t);s.appendChoiceBracket&&!/（[\u3000\s]*）|\(\s*\)/.test(i)&&(i=`${i.trimEnd()}（　　）`);const n=s.blankTier==="poem"?"q-fill-underline fill-poem":s.blankTier==="long"?"q-fill-underline fill-long":s.blankTier==="medium"?"q-fill-underline fill-medium":"q-fill-underline",a=d=>{let o=S(d).replace(/（[\u3000\s]{0,10}）/g,'<span class="q-choice-blank">（&emsp;&emsp;）</span>').replace(/(^|[\u4e00-\u9fff：:？?。\s])\(\s*\)(?=[。？！?.,，\s]|$)/g,'$1<span class="q-choice-blank">（&emsp;&emsp;）</span>').replace(/？\s*(<span class="q-choice-blank">)/g,"？$1").replace(/_{3,}/g,`<span class="${n}"></span>`).replace(/(<span class="q-fill-underline[^"]*"><\/span>)\s*([。？！，、；：.?!,])/g,'<span class="q-tail-nowrap">$1$2</span>').replace(/□/g,'<span class="q-hollow-box" aria-label="方框"></span>').replace(/○/g,'<span class="q-compare-circle" aria-label="圆圈"></span>').replace(/\n/g,"<br/>");return s.glueTrailingBracket!==!1&&(o=o.replace(/([\u4e00-\u9fffA-Za-z0-9？?！!：:。.,]{1,2})\s*(<span class="q-choice-blank">[^<]+<\/span>[。？！?]?)\s*$/u,'<span class="q-tail-nowrap">$1$2</span>')),o=o.replace(/？/g,'<span class="cjk-qmark">？</span>'),o};return i.includes("$")?i.split(/(\$[^$]+\$)/g).map(d=>{if(d.startsWith("$")&&d.endsWith("$")&&d.length>2){const o=gt(d.slice(1,-1).trim()).replace(/\\frac(?=\s*\{)/g,"\\dfrac");try{const m=/\\(?:d|t)?frac\b/.test(o),p=ct.renderToString(o,{throwOnError:!1,displayMode:!1,output:"mathml"});return m?`<span class="math-tall-frac">${p}</span>`:p}catch{return S(o)}}return a(d)}).join(""):a(i)}function et(e,t=!1){const i=qe(Q(String(e??""),t),t).split(/\n+/).map(a=>a.trim()).filter(Boolean);if(i.length===0)return"";const n=t?"gp-para en":"gp-para zh";return i.map(a=>`<p class="${n}">${N(a,t,{glueTrailingBracket:!1})}</p>`).join("")}function Be(e,t="",s=!1){const i=s?`${Math.round(e)}px`:`${e}mm`,n=t?`<text x="50" y="76" text-anchor="middle" font-size="68" fill="#cbd5e1" font-family="KaiTi, STKaiti, Kaiti SC, serif">${S(t)}</text>`:"";return`<span class="tzg-svg-box" style="display:inline-flex;flex:0 0 auto;vertical-align:middle;width:${i};height:${i}"><svg viewBox="0 0 100 100" width="100%" height="100%" style="display:block;width:100%;height:100%" xmlns="http://www.w3.org/2000/svg"><rect x="1.5" y="1.5" width="97" height="97" fill="#fff" stroke="#334155" stroke-width="2.6"/><line x1="50" y1="2" x2="50" y2="98" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="6,5"/><line x1="2" y1="50" x2="98" y2="50" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="6,5"/>${n}</svg></span>`}function $e(e){if(/补全诗句|默写|写出下句|写出上句/.test(e.stem||""))return"poem";const s=Z(e.answer,{type:e.type,options:e.options}).replace(/\s+/g,"").length;return s>=11?"poem":s>=7?"long":s>=4?"medium":"short"}function Te(e,t,s,i,n="auto"){if(n==="row4")return 4;if(n==="grid2")return 2;if(n==="col1"||e.length===0)return 1;const a=i*.3528,r=Math.max(...e.map(o=>{const m=Q(String(o).replace(/^[A-F][.、．\s]+/,""),t);let p=0;for(const c of m)p+=/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(c)?1.02:.56;return p*a+9.5})),d=Math.max(80,s-8);return e.length===4&&r*4+12<=d?4:r*2+8<=d?2:1}function xt(e,t){return e==="exam"?{scenePreset:"exam",paperSize:"A3_2COL",density:"compact",typographyTier:"standard",showBindingLine:!0,infoLayout:"left",showHeaderMeta:!0,showScoreTable:!0,scoreTableReviewer:!0,sectionScoreBox:!0,showScoreMode:"smart",answerGuideLine:!0,answerSheetBarcode:!0,handwritingScore:(t==null?void 0:t.subjectId)===1?3:0,pageNumber:!0,notice:`1. 答题前请将学校、班级、姓名和学号填写在左侧密封线内。
2. 请保持卷面整洁，字迹工整，按题号规范作答。`}:e==="practice"?{scenePreset:"practice",paperSize:"A4",density:"compact",typographyTier:"standard",showBindingLine:!1,infoLayout:"top",showHeaderMeta:!0,showScoreTable:!1,scoreTableReviewer:!1,sectionScoreBox:!1,showScoreMode:"smart",answerGuideLine:!0,answerSheetBarcode:!1,handwritingScore:0,pageNumber:!0,notice:""}:{scenePreset:"unit",paperSize:"A4",density:"relaxed",typographyTier:"standard",showBindingLine:!1,infoLayout:"top",showHeaderMeta:!0,showScoreTable:!1,scoreTableReviewer:!1,sectionScoreBox:!1,showScoreMode:"smart",answerGuideLine:!0,answerSheetBarcode:!1,handwritingScore:0,pageNumber:!0,notice:""}}function Le(e,t){const s=t.scenePreset==="practice"||t.scenePreset==="unit"||t.scenePreset==="exam"?t.scenePreset:e.kind==="lesson_worksheet"?"practice":"unit",i=t.paperSize&&ie[t.paperSize]?t.paperSize:s==="exam"?"A3_2COL":"A4",n=t.typographyTier==="gb_large"||t.typographyTier==="standard"||t.typographyTier==="compact_save"?t.typographyTier:"standard",a=t.density==="relaxed"||t.density==="compact"||t.density==="ultra"?t.density:t.compactMode===!0||s==="practice"||n==="compact_save"?"compact":"relaxed",r=t.exportBundle==="student_only"||t.exportBundle==="student_and_sheet"||t.exportBundle==="teacher_only"||t.exportBundle==="full"||t.exportBundle==="custom"?t.exportBundle:t.includeStudentPaper===!1&&t.includeTeacherExplanation?"teacher_only":t.includeAnswerSheet||t.includeQuickAnswerCard||t.includeTeacherExplanation||t.includeListeningScript?"custom":"student_only";let d=t.includeStudentPaper??!0,o=t.includeAnswerSheet??!1,m=!!t.includeQuickAnswerCard,p=t.includeTeacherExplanation??!1,c=t.includeListeningScript??!1;t.exportBundle==="student_only"?(d=!0,o=!1,m=!1,p=!1,c=!1):t.exportBundle==="student_and_sheet"?(d=!0,o=!0,p=t.includeTeacherExplanation??!1,c=t.includeListeningScript??!1):t.exportBundle==="teacher_only"?(d=!1,o=!1,p=!0,c=t.includeListeningScript??!0):t.exportBundle==="full"&&(d=!0,o=t.includeAnswerSheet??!0,p=t.includeTeacherExplanation??!0,c=t.includeListeningScript??!0);const M=t.showBindingLine??s==="exam",f=t.infoLayout==="top"||t.infoLayout==="left"||t.infoLayout==="none"?t.infoLayout:t.showHeaderMeta===!1?"none":M?"left":"top",l=Number(t.fontScale??1),b=l<=.92?.9:l>=1.08?1.1:1,$=t.oralColumns===4||t.oralColumns===5?t.oralColumns:3,u=t.verticalColumns===2||t.verticalColumns===4?t.verticalColumns:2,C=t.blankScale===.8||t.blankScale===1.3?t.blankScale:1,y=t.handwritingScore===3||t.handwritingScore===5||t.handwritingScore===10?t.handwritingScore:0,w=t.bonusScore===5||t.bonusScore===10||t.bonusScore===20?t.bonusScore:0,q=t.showScoreMode==="smart"||t.showScoreMode==="always"||t.showScoreMode==="none"?t.showScoreMode:t.showScore===!1?"none":"smart",j=t.evaluationMode==="star_encourage"||t.evaluationMode==="grade_level"||t.evaluationMode==="score_points"?t.evaluationMode:"auto",v=t.stealthTierBadge==="circle"||t.stealthTierBadge==="triangle"||t.stealthTierBadge==="square"?t.stealthTierBadge:"none",x=j==="star_encourage"||j==="grade_level"?"none":q;return{scenePreset:s,paperSize:i,exportBundle:r,density:a,typographyTier:n,fontScale:b,duplex:t.duplex??i==="A4_2UP_A5",duplexFlip:t.duplexFlip==="long"?"long":"short",a5Imposition:t.a5Imposition==="booklet"?"booklet":"copy2",optionLayout:t.optionLayout==="row4"||t.optionLayout==="grid2"||t.optionLayout==="col1"?t.optionLayout:"auto",answerSheetTheme:t.answerSheetTheme==="exam_red"?"exam_red":"classic_black",answerSheetBarcode:t.answerSheetBarcode??s==="exam",showBindingLine:M,schoolName:String(t.schoolName??"").trim(),infoLayout:f,notice:String(t.notice??"").trim(),sectionNaming:t.sectionNaming==="standard"||t.sectionNaming==="primary"?t.sectionNaming:"auto",judgeStyle:t.judgeStyle==="options"?"options":"bracket",oralColumns:$,verticalColumns:u,blankScale:C,showScore:x!=="none",showScoreMode:x,evaluationMode:j,stealthTierBadge:v,includeExamSignoffSheet:!!t.includeExamSignoffSheet,answerGuideLine:t.answerGuideLine??!0,includeStudentPaper:d,includeAnswerSheet:o,includeQuickAnswerCard:m,includeTeacherExplanation:p,includeListeningScript:c,includeBlueprintTable:!!t.includeBlueprintTable,fitOnePageTighten:!!t.fitOnePageTighten,showHeaderMeta:f!=="none",showScoreTable:t.showScoreTable??s==="exam",scoreTableReviewer:t.scoreTableReviewer??s==="exam",sectionScoreBox:t.sectionScoreBox??s==="exam",handwritingScore:y,bonusScore:w,scratch:t.scratch==="below"||t.scratch==="page"?t.scratch:"none",graphPaper:t.graphPaper==="grid"||t.graphPaper==="dot"?t.graphPaper:"none",graphPaperHeight:Math.min(120,Math.max(40,Number(t.graphPaperHeight??65))),essayColumns:Math.min(24,Math.max(14,Number(t.essayColumns??20))),essayMark:t.essayMark??!0,pageNumber:t.pageNumber??!0,printRuler:!!t.printRuler}}const vt={calculation:"算一算",single:"选一选",multiple:"选一选",judge:"判一判",fill:"填一填",cloze:"填一填",matching:"连一连",sorting:"排一排",pinyin_word:"看拼音，写词语",short_answer:"想一想，做一做"},tt=["一","二","三","四","五","六","七","八","九","十"];function Fe(e){return String(e??"").replace(/\s*[（(][^）)]*(?:SVG|矢量图|四档评分|按四档评分)[^）)]*[）)]/gi,"").replace(/\s*[（(](?:必做|选做|套题|五选五套题)[）)]/g,"").replace(/\s*[（(]套题[，,]\s*读两遍[）)]/g,"（读两遍）").trim()}function st(e,t,s,i,n){const a=Fe(e);if(/基础过关|能力提升|思维拓展|数一数|比一比|画一画|分一分|认一认|看图列式|直接写出得数|解决问题|口算/.test(a)||!(i==="primary"||i==="auto"&&s<=2)||n.length===0)return a;const d=n[0].type;if(!n.every(M=>M.type===d))return a;const m=vt[d];if(!m)return a;const p=a.match(/^([一二三四五六七八九十]+[、.．]\s*)/);return`${p?p[1]:`${tt[t]??t+1}、`}${m}`}function we(e,t="auto"){const s=new Map(e.items.map(o=>[o.questionId,o])),i=[],n=[],a=new Set;let r=1;e.sections.forEach((o,m)=>{const p=[];let c=0,M=0;for(const f of o.questionIds){const l=s.get(f);if(!l||a.has(f))continue;a.add(f);const b=Math.max(-2,Math.min(8,Math.trunc(Number(l.extraBlankLines??0)||0))),$=pe(l.question,l.score,o.title,b),u={no:$?0:r++,oralOrder:$?++M:void 0,sectionIdx:m,sectionTitle:o.title,score:l.score,extraBlankLines:b,question:l.question};p.push(u),i.push(u),c+=l.score}p.length>0&&n.push({sectionIdx:m,title:o.title,displayTitle:st(o.title,m,e.grade,t,p.map(f=>f.question)),targetScore:Math.round(c*100)/100,entries:p})});const d=e.items.filter(o=>!a.has(o.questionId));if(d.length>0){const o=n.length;let m=0;const p=d.map(c=>{const M=Math.max(-2,Math.min(8,Math.trunc(Number(c.extraBlankLines??0)||0))),f=pe(c.question,c.score,"补充试题",M),l={no:f?0:r++,oralOrder:f?++m:void 0,sectionIdx:o,sectionTitle:"补充试题",score:c.score,extraBlankLines:M,question:c.question};return i.push(l),l});n.push({sectionIdx:o,title:"补充试题",displayTitle:"补充试题",targetScore:Math.round(p.reduce((c,M)=>c+M.score,0)*100)/100,entries:p})}return{numbered:i,sectionsRender:n}}function Ne(e){const{numbered:t}=we(e,"standard"),s=t.length,i=Math.round(t.reduce((l,b)=>l+Number(b.score||0),0)*100)/100;let n=0;const a={basic:{count:0,score:0},medium:{count:0,score:0},challenge:{count:0,score:0}},r=new Map,d=new Map,o=new Map([["recall",0],["understand",0],["apply",0],["explore",0]]);for(const l of t){const b=Math.min(5,Math.max(1,Number(l.question.difficulty||2)));n+=b*(l.score||1),b<=2?(a.basic.count+=1,a.basic.score+=l.score):b===3?(a.medium.count+=1,a.medium.score+=l.score):(a.challenge.count+=1,a.challenge.score+=l.score);const $=r.get(l.question.type)??{count:0,score:0};$.count+=1,$.score+=l.score,r.set(l.question.type,$);const u=l.question.unitCode||"GENERAL",C=l.question.unitTitle||l.question.knowledgeName||"本册综合",y=d.get(u)??{unitTitle:C,count:0,score:0,questionNos:[]};y.count+=1,y.score+=l.score,y.questionNos.push(l.no),d.set(u,y);const w=l.question.cognitiveLevel??"understand";o.set(w,(o.get(w)??0)+1)}const m=i>0?n/i:2,p=Math.max(.55,Math.min(.95,Math.round((1.06-m*.1)*100)/100)),c=p>=.85?"基础友好":p>=.76?"难度均衡":p>=.68?"适度拔高":"综合挑战",M=(l,b)=>b>0?Math.round(l/b*100):0,f={recall:"识记再现",understand:"理解辨析",apply:"综合应用",explore:"探究拓展"};return{totalQuestions:s,totalScore:i,avgDifficulty:p,difficultyLabel:c,difficultyBuckets:[{level:"basic",label:"基础题",count:a.basic.count,score:Math.round(a.basic.score*10)/10,percent:M(a.basic.count,s)},{level:"medium",label:"中等题",count:a.medium.count,score:Math.round(a.medium.score*10)/10,percent:M(a.medium.count,s)},{level:"challenge",label:"拔高题",count:a.challenge.count,score:Math.round(a.challenge.score*10)/10,percent:M(a.challenge.count,s)}],typeBreakdown:Array.from(r.entries()).map(([l,b])=>({type:l,label:mt[l]??l,count:b.count,score:Math.round(b.score*10)/10,percent:M(b.score,i)})),unitCoverage:Array.from(d.entries()).map(([l,b])=>({unitCode:l,unitTitle:b.unitTitle,count:b.count,score:Math.round(b.score*10)/10,questionNos:b.questionNos})).sort((l,b)=>b.score-l.score),cognitiveBreakdown:["recall","understand","apply","explore"].map(l=>({level:l,label:f[l],count:o.get(l)??0,percent:M(o.get(l)??0,s)}))}}function it(e,t=10.5,s){const i=[];for(let n=0;n<e;n+=1)i.push(Be(t,(s==null?void 0:s[n])??"",!1));return`<span class="tzg-group" style="display:inline-flex;flex-wrap:wrap;gap:3px;align-items:center">${i.join("")}</span>`}function re(e=3,t=!1,s){return Array.from({length:e}).map((i,n)=>{const a=s!=null&&s[n]?`<em class="en-trace-inline">${S(s[n])}</em>`:"";return`<div class="en-four-line ${t?"sm":""}"><span></span><span></span><span></span><span></span>${a}</div>`}).join("")}function yt(e,t=!1,s=3){if(e.kind==="zh_hanzi"){const n=t?8.8:s<=2?12.2:10.2,a=e.items.slice(0,t?4:6).map(r=>`<div class="md-hz-item">
          <div class="md-hz-lead">
            ${r.secondary?`<div class="md-hz-py">${S(r.secondary)}</div>`:""}
            <div class="md-hz-char">${S(r.primary)}</div>
          </div>
          <div class="md-hz-boxes">${it(t?2:3,n,[r.primary])}</div>
        </div>`).join("");return`<div class="micro-drill-box">
      <div class="micro-drill-head"><span>${S(e.title)}</span><span class="micro-drill-sub">先描红 1 格，再工整临写</span></div>
      <div class="md-hz-grid">${a}</div>
    </div>`}if(e.kind==="math_oral"){const n=e.items.slice(0,t?6:8).map(a=>`<div class="md-math-cell">${N(a.primary)} <span class="md-math-line"></span></div>`).join("");return`<div class="micro-drill-box">
      <div class="micro-drill-head"><span>${S(e.title)}</span><span class="micro-drill-sub">限时 2 分钟 · 直接写出得数</span></div>
      <div class="md-math-grid ${t?"cols-3":"cols-4"}">${n}</div>
    </div>`}const i=e.items.slice(0,t?4:6).map(n=>`<div class="md-en-item">
        <div class="md-en-cue"><b>${S(n.primary)}</b><span>${S(n.secondary??"")}</span></div>
        ${re(1,!0,[n.primary])}
      </div>`).join("");return`<div class="micro-drill-box">
    <div class="micro-drill-head"><span>${S(e.title)}</span><span class="micro-drill-sub">在四线三格内规范抄写</span></div>
    <div class="md-en-grid">${i}</div>
  </div>`}function $t(e,t){const s=e==="grid"?5:10,i=e==="grid"?"作图与方格纸（每格 5mm）":"作图与点子图（点距 1cm）",n=`gp_${e}_${t}`,a=e==="grid"?`<path d="M ${s} 0 L 0 0 0 ${s}" fill="none" stroke="#94a3b8" stroke-width="0.22"/>`:`<circle cx="${s/2}" cy="${s/2}" r="0.6" fill="#64748b"/>`;return`<div class="graph-paper-box">
    <div class="graph-paper-title">${i}</div>
    <svg width="100%" height="${t}mm" viewBox="0 0 180 ${t}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="${n}" width="${s}" height="${s}" patternUnits="userSpaceOnUse">${a}</pattern>
      </defs>
      <rect x="0.2" y="0.2" width="179.6" height="${t-.4}" fill="url(#${n})" stroke="#475569" stroke-width="0.4"/>
    </svg>
  </div>`}function wt(){const e=[];for(let t=0;t<=100;t+=1){const s=t%10===0?5.2:t%5===0?3.5:2.1;e.push(`<line x1="${t+2}" y1="0" x2="${t+2}" y2="${s}" stroke="#334155" stroke-width="${t%10===0?.35:.2}"/>`),t%10===0&&e.push(`<text x="${t+2}" y="8.2" font-size="2.6" text-anchor="middle" fill="#334155">${t/10}</text>`)}return`<div class="print-ruler-box">
    <span class="ruler-label">打印比例校准尺（10 cm）：</span>
    <svg width="104mm" height="10mm" viewBox="0 0 104 10" xmlns="http://www.w3.org/2000/svg">
      <line x1="2" y1="0" x2="102" y2="0" stroke="#334155" stroke-width="0.4"/>
      ${e.join("")}
    </svg>
  </div>`}function Me(e,t,s=""){if(e.type!=="calculation"||e.groupId||e.mediaSvg)return!1;const i=/直接写出得数|口算/.test(s)&&!/竖式|脱式|递等式|解方程|简算|简便计算/.test(s);if(/竖式|脱式|递等式|解方程|简算|简便计算/.test(s)||!i&&t>=4||Je(e))return!1;const n=Q(e.stem).replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g,"$1/$2").replace(/\\times\b/g,"×").replace(/\\div\b/g,"÷").replace(/\\cdot\b/g,"·").replace(/\\[a-zA-Z]+/g,"").replace(/\$/g,"").trim();return/竖式|脱式|递等式|简算|解方程|方程|看图|[a-z]/i.test(n)||!/[+\-×÷]/.test(n)?!1:n.length<=32}function Ce(e,t=0,s=""){if(e.type!=="calculation"||e.groupId||e.mediaSvg||e.grade===1&&e.semester===1||/直接写出得数|口算/.test(s)&&!/竖式|脱式|递等式|解方程|解比例|简算|简便计算/.test(s)||Je(e))return!1;const i=Q(e.stem);return/竖式|脱式|递等式|解方程|解比例|简算|简便计算|列竖式|计算下面/.test(i)||/(?:^|\s)\d*\.?\d*x\s*[+\-×÷=:]|[:=]\s*x\b/i.test(i)?!0:t>=4&&/[+\-×÷=]/.test(i)}function ze(e,t=""){let s=String(e??"").trim();const i=String(t??"");return/解比例|解方程|方程|比例/.test(i)||/^(?:解比例|解方程)[：:\s]/.test(s)?s=s.replace(/^(?:解比例|解方程)[：:\s]*/,"").replace(/[，,]\s*求\s*x\s*=\s*_+\s*$/i,"").trim():/竖式|脱式|递等式|简算|简便|计算|算一算/.test(i)&&(s=s.replace(/^(?:用竖式计算|列竖式计算|竖式计算|脱式计算|递等式计算|简便计算|简算|计算下列各题|计算下面各题|计算小数乘法|计算分数乘法|计算)[：:\s]*/,"").replace(/^运用[^：:]{2,14}简便计算[：:\s]*/,"").trim()),s||e}function Oe(e){return e.groupId||e.mediaSvg||e.type!=="judge"&&e.type!=="fill"?!1:Q(e.stem,e.subjectId===3).length<=24}function de(e){const t=String(e||"").match(/viewBox\s*=\s*["']\s*[-\d.]+\s+[-\d.]+\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s*["']/i);if(!t)return null;const s=Number(t[1]),i=Number(t[2]);return Number.isFinite(s)&&Number.isFinite(i)&&s>0&&i>0?{w:s,h:i}:null}function ce(e){if(!e||!e.trim().startsWith("<svg"))return!1;if(e.includes('data-p20-composite="1"')||e.includes("data-p20-composite='1'"))return!0;const t=de(e);return!!(t&&t.w>=560&&t.w/t.h>=2.6)}function Ae(e){if(e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg")||e.type!=="fill"&&e.type!=="calculation")return null;const t=String(e.stem??"").split(/\r?\n/).map(d=>d.trim()).filter(Boolean);if(t.length<4||t.length>13)return null;const s=t[0],i=t.slice(1);if(!/[○□]|填上|直接写出|口算|算一算|单位换算|在横线上填|填一填|读写|换算|写出下面/.test(s)||!i.every(d=>d.length<=34&&(d.includes("○")||d.includes("□")||d.includes("___")||/[+\-×÷=]/.test(d))))return null;const a=Math.max(...i.map(d=>d.length)),r=i.length===4||a>20?2:3;return{prompt:s,items:i,cols:r}}function ee(e){if(e.subjectId!==2||e.grade>2)return!1;const t=e.stem||"";return!!(e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg"))&&(/看图列(?:式|减法算式|加法算式)/.test(t)||/□\s*[+\-○]\s*□\s*=/.test(t))}function pe(e,t,s="",i=0){return i===0&&Me(e,t,s)}function me(e){if(e.subjectId!==2||e.grade>2||e.type!=="short_answer"||ee(e))return null;const t=String(e.stem??"");if(/看图说一说|观察填数|猜数小挑战|推理并写清过程|够不够|说明理由|至少需要|最多|分别写出|相邻的两个数|各是多少|先[\s\S]{1,16}再|最后/.test(t)||/米/.test(t)&&/厘米|分米/.test(t))return"open_process_box";let s="";if(typeof e.answer=="string")try{const n=JSON.parse(e.answer);s=n&&typeof n=="object"&&"reference"in n?String(n.reference??""):e.answer}catch{s=e.answer}else e.answer&&typeof e.answer=="object"&&"reference"in e.answer?s=String(e.answer.reference??""):e.answer!=null&&(s=String(e.answer));if(/……|\.\.\.|余/.test(s))return"open_process_box";const i=s.match(/\d+(?:\.\d+)?\s*[+\-×÷＋－*/]\s*\d+(?:\.\d+)?(?:\s*[+\-×÷＋－*/]\s*\d+(?:\.\d+)?)*\s*[=＝]\s*\d+(?:\.\d+)?/g)??[];return i.length===1&&((i[0].split(/[=＝]/)[0]??"").match(/[+\-×÷＋－*/]/g)??[]).length===1?"single_eq_box":"open_process_box"}function ye(e){if(!e.mediaSvg||!e.mediaSvg.trim().startsWith("<svg")||e.groupId||e.mediaSvg.includes("zh-scene-svg")||ce(e.mediaSvg))return!1;const t=String(e.stem||"");if(t.length>74||e.type==="matching"||e.type==="sorting"||e.type==="pinyin_word")return!1;const s=de(e.mediaSvg);if(s&&s.w>420)return!1;if(e.subjectId===2){if(e.type==="single"){const i=Array.isArray(e.options)?e.options:[];if(i.length===0||i.length>4||!i.every(n=>String(n).length<=18))return!1}else if(e.type==="short_answer"){if(!ee(e))return!1}else if(e.type!=="fill")return!1;if(e.grade<=2){if(/日字格|看图写数|数一数|看图列|分与合|分一分|钟面|认钟表|立体图形|数线|跳|尺子|刻度|测量|计数器|小棒|积木|分类|三阶推理|找图形|平面图形|圆点|点阵|平均装|每盘放/.test(t)||ee(e))return!0}else if(/看图求|看图测量|看图折叠|看图填空|通分模型|看图算|示意图|用量角器|周期规律|三阶推理|平移|对称|比例尺|天平|圆柱|长方体|正方体|周长|面积|角度|体积|表面积|钟面/.test(t)&&(!s||s.w<=380&&s.h<=220))return!0}if(e.subjectId===3&&e.type==="single"&&!e.audioText){const i=Array.isArray(e.options)?e.options:[];return i.length>0&&i.length<=4&&i.every(n=>String(n).length<=22)}return!1}function be(e){if(!ye(e)||ee(e)||String(e.stem||"").length>38)return!1;const s=de(e.mediaSvg||"");return!(s&&s.w>290||e.type==="single"&&!(Array.isArray(e.options)?e.options:[]).every(n=>String(n).length<=12))}function ke(e,t,s,i,n=0){const a=pt(e),r=i?16:Math.min(22,Math.max(14,t||20)),d=Math.ceil(a*1.1/r),p=Math.max(i?6:8,Math.min(i?10:s==="ultra"?14:20,d+n));return{cols:r,rows:p,targetWords:a}}function Ie(e){return String(e??"").replace(/\s*[·•\-—]\s*开源真题(?:短文|对话|阅读)?\s*#?\d*/g,"").replace(/\s*[（(][^）)]*开源真题[^）)]*[）)]/g,"").replace(/\s*[（(][1-6一二三四五六]年级[上下]册[）)]/g,"").trim()}function We(e,t,s,i,n,a,r=!1,d=0,o=!0,m=!1){const p=e.subjectId===3,c=i.density!=="relaxed"||r,M=i.density==="ultra"||r,f=Math.max(-2,Math.min(8,Math.trunc(Number(d||0)))),l=o?` <span class="q-score">（${s}分）</span>`:"",b=e.audioText&&!m?'<span class="q-tag">听力</span>':"",$=Ae(e);if($){const v=r||a<135?2:$.cols,x=N($.prompt,p,{glueTrailingBracket:!1}),g=$.items.map(h=>`<div class="q-subgrid-cell">${N(h,p,{glueTrailingBracket:!1})}</div>`).join("");return`<div class="q-item ${i.density} ${r?"a5-item":""} q-item-subgrid" data-qid="${e.id}">
      <div class="q-stem"><span class="q-no">${t}.</span><div class="q-stem-body">${b}${x}${l}</div></div>
      <div class="q-subgrid cols-${v}">${g}</div>
    </div>`}let u=String(e.stem??"");e.type==="judge"?u=u.replace(/^判断下列说法是否正确[：:]\s*/,"").replace(/^判断[：:]\s*/,""):ee(e)&&(u=u.replace(/\s*□\s*[+\-○]\s*□\s*=\s*_*\s*$/,"").trim());const C=/（[\u3000\s]*）|\(\s*\)/.test(u),y=(e.type==="judge"&&i.judgeStyle==="bracket"||e.type==="single"||e.type==="multiple")&&!C,w=e.type==="fill"||e.type==="cloze"?$e(e):"short",q=N(u,p,{blankTier:w,glueTrailingBracket:!0,appendChoiceBracket:y});let j=`<div class="q-item ${i.density} ${r?"a5-item":""}" data-qid="${e.id}">`;if(j+=`<div class="q-stem"><span class="q-no">${t}.</span><div class="q-stem-body">${b}${q}${l}</div></div>`,e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg")){const v=ce(e.mediaSvg)?"q-svg is-composite":"q-svg";j+=`<div class="${v}">${e.mediaSvg}</div>`}if(e.type==="single"||e.type==="multiple"){const v=Array.isArray(e.options)?e.options:[];if(v.length>0){const x=Te(v,p,a,n.optPt,i.optionLayout);j+=`<div class="q-options cols-${x}">`,v.forEach((g,h)=>{const k=String.fromCharCode(65+h),_=String(g).replace(/^[A-F][.、．\s]+/,"");j+=`<div class="q-opt"><span class="q-opt-lbl">${k}.</span><span class="q-opt-txt">${N(_,p,{glueTrailingBracket:!1})}</span></div>`}),j+="</div>"}}else if(e.type==="judge")i.judgeStyle==="options"&&(j+='<div class="q-options cols-2"><div class="q-opt"><span class="q-opt-lbl">A.</span><span class="q-opt-txt">正确（√）</span></div><div class="q-opt"><span class="q-opt-lbl">B.</span><span class="q-opt-txt">错误（×）</span></div></div>');else if(e.type==="pinyin_word"){const v=bt(e),x=n.tzgMm,g=Number((x*.5).toFixed(2));j+='<div class="q-pinyin-row">';for(const h of v){const k=Array.isArray(h.pinyin)?h.pinyin:[],_=Math.max(Array.isArray(h.chars)?h.chars.length:0,k.length,2),P=Array.from({length:_}).map((z,H)=>`<span class="py-char-col" style="width:${x}mm"><span class="py-fourline-box" style="width:${x}mm;height:${g}mm">${ue(k[H]??"",{framed:!0,palette:"ink"})}</span>${Be(x)}</span>`).join("");j+=`<div class="py-word-group">${P}</div>`}j+="</div>"}else if(e.type==="matching"){const v=e.options&&typeof e.options=="object"?e.options:null;if(v!=null&&v.left&&(v!=null&&v.right)){j+='<div class="q-matching">';const x=Math.max(v.left.length,v.right.length);for(let g=0;g<x;g+=1){const h=String.fromCharCode(65+g);j+=`<div class="match-row">
          <div class="match-left"><span class="match-idx">${g+1}.</span><span class="match-text">${N(v.left[g]??"",p,{glueTrailingBracket:!1})}</span><span class="match-dot"></span></div>
          <div class="match-gap"></div>
          <div class="match-right"><span class="match-dot"></span><span class="match-idx">${h}.</span><span class="match-text">${N(v.right[g]??"",p,{glueTrailingBracket:!1})}</span></div>
        </div>`}j+="</div>"}}else if(e.type==="sorting"){const v=Array.isArray(e.options)?e.options:[];v.length>0&&(j+=`<div class="q-sorting-pool">${v.map(x=>`<span class="sort-chip">${N(String(x),p,{glueTrailingBracket:!1})}</span>`).join("")}</div>`),p?j+=`<div class="q-en-writing single-line">${re(1,r)}</div>`:j+='<div class="q-write-line"></div>'}else if(e.type==="calculation")if(/竖式|脱式|简算|方程|解：|x/i.test(e.stem)||s>=3){const g=Math.max(12,(r?20:M?22:c?28:34)+f*7);j+=`<div class="q-work-area math-work" style="height:${g}mm"></div>`}else j+='<div class="q-write-line short"></div>';else if(e.type==="short_answer"){const v=je(e),x=He(e);if(v){const g=r||a<155?16:i.essayColumns,{cols:h,rows:k}=ke(e,g,i.density,r,f);j+=`<div class="q-essay-grid">${Array.from({length:k}).map((_,P)=>{const z=(P+1)*h,H=i.essayMark&&z%100===0?`<span class="essay-mark">${z}字</span>`:"";return`<div class="essay-row-wrap"><div class="essay-row" style="grid-template-columns:repeat(${h},1fr)">${Array.from({length:h}).map(()=>'<span class="essay-cell"></span>').join("")}</div>${H}</div>`}).join("")}</div>`}else if(x)j+=`<div class="q-en-writing">${re(Math.max(3,Math.min(12,(r?4:c?5:6)+f)),r)}</div>`;else if(xe(e)){const g=Math.max(11,13+f*5);j+=`<div class="zh-edit-box"><div class="zh-edit-pad" style="height:${g}mm"></div><div class="zh-edit-tip">请在原句上方空白处用规范修改符号批改</div></div>`}else if(ee(e))j+='<div class="q-pic-eq-row"><span class="eq-box"></span><span class="eq-op">○</span><span class="eq-box"></span><span class="eq-eq">＝</span><span class="eq-box"></span></div>';else if(me(e)){const g=me(e),h=i.answerGuideLine?'<div class="q-answer-guide">答：_______________________________________。</div>':"";if(g==="single_eq_box"){const _=Math.max(18,(r?21:M?22:c?25:27)+f*7);j+=`<div class="q-low-word-box single-eq" style="min-height:${_}mm"><div class="q-box-eq-row"><span class="eq-box"></span><span class="eq-op">○</span><span class="eq-box"></span><span class="eq-eq">＝</span><span class="eq-box"></span><span class="eq-unit">（&emsp;）</span></div>${h}</div>`}else{const _=Math.max(18,(r?22:M?23:c?28:33)+f*7);j+=`<div class="q-low-word-box open-box" style="height:${_}mm">${h}</div>`}}else if(e.subjectId===1){const g=s>=6?3:2,h=Math.max(1,Math.min(8,g+f));j+=`<div class="q-ruled-pad">${Array.from({length:h}).map(()=>'<div class="q-ruled-line"></div>').join("")}</div>`}else{const h=Math.max(14,(r||M?22:c?28:34)+f*7),k=e.subjectId===2&&i.answerGuideLine?'<div class="q-answer-guide">答：_________________________________________。</div>':"";j+=`<div class="q-work-area math-word" style="height:${h}mm">${k}</div>`}}else if(e.type==="fill"||e.type==="cloze")if(ve(e)){const v=Math.max(1,Math.min(6,1+f));j+=`<div class="q-en-writing single-line">${re(v,r)}</div>`}else if(xe(e)){const v=Math.max(11,13+f*5);j+=`<div class="zh-edit-box"><div class="zh-edit-pad" style="height:${v}mm"></div><div class="zh-edit-tip">请在原句上方空白处用规范修改符号批改</div></div>`}else!e.stem.includes("___")&&!/（[\u3000\s]*）/.test(e.stem)&&!/[□○]/.test(e.stem)&&!/日字格/.test(e.stem)&&!ce(e.mediaSvg)&&(j+='<div class="q-write-line"></div>');return f>0&&e.type!=="short_answer"&&!ve(e)&&!(e.type==="calculation"&&(/竖式|脱式|简算|方程|解：|x/i.test(e.stem)||s>=3))&&(j+=`<div class="q-extra-blank" style="height:${f*7}mm"></div>`),i.scratch==="below"&&(e.type==="calculation"||e.type==="short_answer")&&(j+='<div class="q-scratch-below">草稿演算区</div>'),j+="</div>",j}function X(e,t){const s=t*.3528;let i=0;for(const n of e)i+=/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(n)?1:.56;return i*s}function De(e,t,s,i,n,a=!1,r=0,d){var j;const o=d??(s.fitOnePageTighten?.93:1);let m=String(e.stem??"");e.type==="judge"&&(m=m.replace(/^判断下列说法是否正确[：:]\s*/,"").replace(/^判断[：:]\s*/,""));const p=/（[\u3000\s]*）|\(\s*\)/.test(m),c=(e.type==="judge"&&s.judgeStyle==="bracket"||e.type==="single"||e.type==="multiple")&&!p,M=Q(m,e.subjectId===3);let f=X(M,i.bodyPt);if(e.type==="fill"||e.type==="cloze"){const v=$e(e),x=(v==="poem"?78:v==="long"?56:v==="medium"?36:20)*s.blankScale,g=M.match(/_{3,}/g)||[];for(const h of g)f+=Math.max(0,x-X(h,i.bodyPt))}c&&(f+=13),e.audioText&&(f+=10),s.showScoreMode==="always"&&(f+=14);const l=Ae(e);if(l){const v=a||n<135?2:l.cols,x=Math.ceil(l.items.length/v),g=i.bodyPt*.3528*i.lineHeight,h=(a?1.5:s.density==="ultra"?1.1:s.density==="compact"?1.6:2.4)*o,k=(g+2.4)*o;return Math.round((g+1.8+x*k+h)*10)/10}const b=Math.max(52,n-8.5),$=i.bodyPt*.3528*i.lineHeight,u=M.includes(`
`)?M.split(`
`).reduce((v,x)=>v+Math.max(1,Math.ceil((X(x,i.bodyPt)+2)/b)),0):Math.max(1,Math.ceil(f/b)),C=/\\frac\s*\{/.test(m),y=(a?1.5:s.density==="ultra"?1.1:s.density==="compact"?1.6:2.4)*o;let w=u*$+(C?2.6:0)+y;if(e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg"))if(e.mediaSvg.includes("zh-scene-svg"))w+=(a?40:s.density==="ultra"?46:s.density==="compact"?56:66)*o;else if(ce(e.mediaSvg)){const x=de(e.mediaSvg),g=a?32:s.density==="ultra"?36:s.density==="compact"?42:48,h=x?Math.min(g,Math.max(24,n*x.h/x.w+3)):g;w+=h*o}else{const x=de(e.mediaSvg),g=a?26:s.density==="ultra"?28:s.density==="compact"?35:44,h=x?Math.min(g,Math.max(18,x.h*.2646+4)):g;w+=h*o}if(e.type==="single"||e.type==="multiple"){const v=Array.isArray(e.options)?e.options:[];if(v.length>0){const x=Te(v,e.subjectId===3,n,i.optPt,s.optionLayout),g=i.bodyPt*.3528*1.6,k=Math.max(26,(n-g-(x-1)*3.2)/x),_=i.optPt*.3528*i.lineHeight,P=v.map(B=>{const F=Q(String(B).replace(/^[A-F][.、．\s]+/,""),e.subjectId===3),A=X(F,i.optPt)+6.5;return Math.max(1,Math.ceil(A/k))}),z=Math.ceil(v.length/x);let H=0;for(let B=0;B<z;B+=1){let F=1;for(let A=0;A<x;A+=1){const E=P[B*x+A];E&&E>F&&(F=E)}H+=F}w+=H*_+Math.max(0,z-1)*.8+1.5}}else if(e.type==="pinyin_word"){const v=e.options&&typeof e.options=="object"?e.options:null,x=Array.isArray(v==null?void 0:v.words)?v.words:[],g=Math.max(60,n-i.bodyPt*.3528*1.6-2);let h=1,k=0;for(const _ of x){const P=Math.max(Array.isArray(_.chars)?_.chars.length:0,Array.isArray(_.pinyin)?_.pinyin.length:0,2),z=P*i.tzgMm+Math.max(0,P-1)*.4;k>0&&k+4.8+z>g?(h+=1,k=z):k+=(k>0?4.8:0)+z}w+=h*(i.tzgMm+4.2)+Math.max(0,h-1)*1.85+1.8}else if(e.type==="matching"){const v=e.options&&typeof e.options=="object"?e.options:null,x=((j=v==null?void 0:v.left)==null?void 0:j.length)||4;w+=x*9.2*o+3.5}else if(e.type==="sorting")w+=e.subjectId===3?19:13.5;else if(e.type==="calculation"){const v=/竖式|脱式|简算|方程|解：|x/i.test(e.stem)||t>=3;w+=v?Math.max(12,(a?20:s.density==="ultra"?22:s.density==="compact"?28:34)+r*7)+2.2:9.2}else if(e.type==="short_answer"){const v=je(e),x=He(e);if(v){const g=a||n<155?16:s.essayColumns,{rows:h}=ke(e,g,s.density,a,r);w+=h*(i.essayCellMm+2.2)+2.2}else if(x){const g=a?4:s.density!=="relaxed"?5:6,h=Math.max(3,Math.min(12,g+r));w+=h*(i.enFourLineMm+i.enFourLineGapMm+.25)+2.5}else if(xe(e))w+=Math.max(11,13+r*5)+7.5;else if(ee(e))w+=10.5+Math.max(0,r)*5;else if(me(e)){const h=me(e)==="single_eq_box"?a?21:s.density==="ultra"?22:s.density==="compact"?25:27:a?22:s.density==="ultra"?23:s.density==="compact"?28:33;w+=Math.max(18,h+r*7)+3.2}else if(e.subjectId===1){const g=t>=6?3:2;w+=Math.max(1,Math.min(8,g+r))*i.shortLineMm+2.4}else{const g=a||s.density==="ultra"?22:s.density==="compact"?28:34;w+=Math.max(14,g+r*7)+2.4}}else if(e.type==="fill"||e.type==="cloze")if(ve(e)){const v=Math.max(1,Math.min(6,1+r));w+=v*(i.enFourLineMm+i.enFourLineGapMm+.25)+2.5}else xe(e)?w+=Math.max(11,13+r*5)+7.5:!e.stem.includes("___")&&!/（[\u3000\s]*）/.test(e.stem)&&!/[□○]/.test(e.stem)&&!/日字格/.test(e.stem)&&(w+=9.2);else e.type==="judge"&&s.judgeStyle==="options"&&(w+=i.optPt*.3528*i.lineHeight+1.5);s.scratch==="below"&&(e.type==="calculation"||e.type==="short_answer")&&(w+=15.5);const q=Math.max(-2,Math.min(8,Math.trunc(Number(r||0))));return q>0&&e.type!=="short_answer"&&e.type!=="calculation"&&!ve(e)&&(w+=q*7.1),Math.round(w*10)/10}function kt(e,t,s,i,n=!1,a=!1,r,d=3){var p;const o=[],m=r??(t.fitOnePageTighten?.93:1);for(const c of e){const M=((p=c.entries[0])==null?void 0:p.score)??0,l=c.entries.length>1&&c.entries.every(k=>Math.abs(k.score-M)<.001)?M:null,$=t.judgeStyle==="bracket"&&c.entries.length>0&&c.entries.every(k=>k.question.type==="judge")?"对的打“√”，错的打“×”":"",u=t.showScoreMode==="always"?!0:t.showScoreMode==="none"?!1:l===null,C=/听录音|听力|听问句|听短文|听对话/.test(c.displayTitle),y=t.evaluationMode==="star_encourage"||t.evaluationMode==="grade_level"||t.showScoreMode==="none",w=[];y||(l!==null&&w.push(`每小题 ${l} 分`),w.push(`共 ${c.targetScore} 分`)),$&&w.push($);const q=t.sectionScoreBox&&!y?`<span class="sec-score-box"><span>得分</span><i></i>${t.scoreTableReviewer?"<span>阅卷人</span><i></i>":""}</span>`:"",j=w.length>0?` <span class="sec-pts">（${w.join("，")}）</span>`:"",v=`<div class="sec-title-wrap">
      ${q}
      <h2 class="sec-title">${S(c.displayTitle)}${j}</h2>
    </div>`,x=Math.round((s.secTitlePt*.3528*1.45+4.4)*m*10)/10;o.push({html:v,estHeightMm:x,keepWithNext:!0,structured:{kind:"section",estHeightMm:x,sectionIdx:c.sectionIdx,title:c.title,displayTitle:c.displayTitle,targetScore:c.targetScore,itemCount:c.entries.length,uniformScore:l,ruleHint:$}});const g=new Set;let h=0;for(;h<c.entries.length;){const k=c.entries[h],_=k.question;if(_.group&&!g.has(_.group.id)){g.add(_.group.id);const z=_.group.kind==="dialogue_5choose5",H=Ie(_.group.title),B=_.group.passage||"";let F=B,A="",E=0;if(z){const G=B.match(/\n*【备选句子[^】]*】\s*([\s\S]*)$/i);if(G){F=B.slice(0,G.index).trim();const W=G[1].split(/\n+/).map(U=>U.trim()).filter(Boolean);W.length>0&&(E=Math.ceil(W.length/2),A=`<div class="dlg-option-bank">${W.map(U=>`<div class="dlg-opt-line">${N(U,!0,{glueTrailingBracket:!1})}</div>`).join("")}</div>`)}else if(Array.isArray(_.options)&&_.options.length>0){const W=_.options.map((U,ne)=>{const J=String(U).replace(/^[A-F][.、．\s]+/,"");return`${String.fromCharCode(65+ne)}. ${J}`});E=Math.ceil(W.length/2),A=`<div class="dlg-option-bank">${W.map(U=>`<div class="dlg-opt-line">${N(U,!0,{glueTrailingBracket:!1})}</div>`).join("")}</div>`}}const I=Math.max(9.5,s.bodyPt-.5),R=Math.max(60,i-6),Y=F.split(/\n+/).filter(G=>G.trim().length>0),K=Y.reduce((G,W)=>{const U=_.subjectId===3?0:I*.3528*2,ne=X(W.trim(),I)+U;return G+Math.max(1,Math.ceil(ne/R))},0),D=Math.max(0,Y.length-1)*.8,V=`<div class="group-box">
          <div class="group-title">${S(H)}</div>
          ${A}
          ${F?`<div class="group-passage">${et(F,_.subjectId===3)}</div>`:""}
          ${_.group.mediaSvg&&_.group.mediaSvg.trim().startsWith("<svg")?`<div class="q-svg">${_.group.mediaSvg}</div>`:""}
        </div>`,O=(11.8+Math.max(1,K)*(I*.3528*1.62)+D+(E>0?5.5+E*5.2:0)+(_.group.mediaSvg?42:0))*m;if(o.push({html:V,estHeightMm:Math.round(O*10)/10,keepWithNext:!0,structured:{kind:"group",estHeightMm:Math.round(O*10)/10,group:{..._.group,title:H,passage:F}}}),z){const G=_.group.id,W=[];for(;h<c.entries.length&&c.entries[h].question.groupId===G;)W.push(c.entries[h]),h+=1;const ne=`<div class="dlg-answer-strip"><div class="dlg-answer-tip">请将最恰当选项的字母代号填入对应括号内：</div><div class="dlg-slots-row">${W.map((J,dt)=>`<span class="dlg-slot" data-qid="${J.question.id}"><b>(${dt+1})</b> <span class="dlg-qno">第${J.no}题</span> <span class="q-choice-blank">（&emsp;&emsp;）</span></span>`).join("")}</div></div>`;o.push({html:ne,estHeightMm:19*m,structured:{kind:"dialogue_slots",estHeightMm:19*m,sectionIdx:c.sectionIdx,entries:W.map(J=>({no:J.no,score:J.score,question:J.question}))}});continue}}if(pe(_,k.score,c.title,k.extraBlankLines)){const z=n||a?Math.min(3,t.oralColumns):t.oralColumns,H=!0,B=[];for(;h<c.entries.length&&pe(c.entries[h].question,c.entries[h].score,c.title,c.entries[h].extraBlankLines);)B.push(c.entries[h]),h+=1;for(let F=0;F<B.length;F+=z){const A=B.slice(F,F+z),E=Math.max(32,(i-(z-1)*(n?4:5))/z),I=0,R=A.map(O=>{const G=O.question.stem.replace(/^(?:直接写出得数|算一算|口算|计算下列各题)[：:]\s*/,""),W=G.includes("___");return`<div class="q-pack-cell no-item-no" data-qid="${O.question.id}"><span class="q-pack-body">${N(G,!1,{glueTrailingBracket:!1})}${W?"":'<span class="q-inline-ans"></span>'}</span></div>`}).join(""),Y=s.bodyPt*.3528*s.lineHeight,K=A.some(O=>/\\d?frac\s*\{/.test(Ze(O.question.stem))),D=Math.max(1,...A.map(O=>{const G=O.question.stem.replace(/^(?:直接写出得数|算一算|口算|计算下列各题)[：:]\s*/,"").replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g,"$1/$2").replace(/\$/g,""),W=G.includes("___")?10:18,U=X(G.replace(/_{3,}/g,""),s.bodyPt)+W;return Math.max(1,Math.ceil(U/Math.max(24,E-I)))})),V=Math.round((Y*D+(K?6.2:0)+2)*m*10)/10;o.push({html:`<div class="q-pack-grid cols-${z}">${R}</div>`,estHeightMm:V,structured:{kind:"pack_row",estHeightMm:V,sectionIdx:c.sectionIdx,cols:z,packKind:"oral",showItemScore:!1,hideItemNo:H,entries:A.map(O=>({no:O.no,score:O.score,extraBlankLines:O.extraBlankLines,question:O.question}))}})}continue}if(k.extraBlankLines===0&&Ce(_,k.score,c.title)){const z=n?2:Math.min(3,Math.max(2,t.verticalColumns)),H=[];for(;h<c.entries.length&&c.entries[h].extraBlankLines===0&&Ce(c.entries[h].question,c.entries[h].score,c.title);)H.push(c.entries[h]),h+=1;const B=n||t.density==="ultra"?24:t.density==="compact"?30:36,F=Math.max(40,(i-(z-1)*3.7)/z-2),A=s.bodyPt*.3528*s.lineHeight;for(let E=0;E<H.length;E+=z){const I=H.slice(E,E+z),R=I.map(D=>{const V=ze(D.question.stem,c.title);return`<div class="q-vert-cell" data-qid="${D.question.id}">
                  <div class="q-vert-stem"><span class="q-no">${D.no}.</span> ${N(V,!1,{glueTrailingBracket:!1})}${u?` <span class="q-score">（${D.score}分）</span>`:""}</div>
                  <div class="q-work-area math-vert" style="height:${B}mm"></div>
                </div>`}).join(""),Y=I.reduce((D,V)=>{const O=ze(V.question.stem,c.title),G=X(Q(O,!1),s.bodyPt)+7;return Math.max(D,Math.ceil(G/F))},1),K=Math.round((B+Y*A+3.2)*m*10)/10;o.push({html:`<div class="q-pack-grid cols-${z} vert-grid">${R}</div>`,estHeightMm:K,structured:{kind:"pack_row",estHeightMm:K,sectionIdx:c.sectionIdx,cols:z,packKind:"vertical",showItemScore:u,entries:I.map(D=>({no:D.no,score:D.score,extraBlankLines:D.extraBlankLines,question:D.question}))}})}continue}if(!n&&!a&&i>=150&&k.extraBlankLines===0&&ye(_)&&h+1<c.entries.length&&c.entries[h+1].extraBlankLines===0&&ye(c.entries[h+1].question)){const z=i>=165&&h+2<c.entries.length&&c.entries[h+2].extraBlankLines===0&&be(_)&&be(c.entries[h+1].question)&&be(c.entries[h+2].question),H=z?3:2,B=z?[c.entries[h],c.entries[h+1],c.entries[h+2]]:[c.entries[h],c.entries[h+1]];h+=H;const F=Math.max(48,Math.floor((i-(H-1)*(H===3?3:4))/H)-4),A=B.map(R=>`<div class="q-visual-card">${We(R.question,R.no,R.score,t,s,F,n,0,u,C)}</div>`).join(""),E=B.map(R=>{const Y=De(R.question,R.score,t,s,F,n,0,m),K=H===3?t.density==="relaxed"?14:7:t.density==="relaxed"?10:4;return Math.max(H===3?32:36,Y-K)}),I=Math.round((Math.max(...E)+4)*10)/10;o.push({html:`<div class="q-visual-grid cols-${H}">${A}</div>`,estHeightMm:I,structured:{kind:"pack_row",estHeightMm:I,sectionIdx:c.sectionIdx,cols:H,packKind:H===3?"visual_grid":"visual_pair",showItemScore:u,entries:B.map(R=>({no:R.no,score:R.score,extraBlankLines:R.extraBlankLines,question:R.question}))}});continue}if(t.density!=="relaxed"&&k.extraBlankLines===0&&Oe(_)&&h+1<c.entries.length&&c.entries[h+1].extraBlankLines===0&&Oe(c.entries[h+1].question)){const z=[c.entries[h],c.entries[h+1]];h+=2;const H=z.map(I=>{const R=I.question.type==="judge"?I.question.stem.replace(/^判断下列说法是否正确[：:]\s*/,"").replace(/^判断[：:]\s*/,""):I.question.stem,Y=/（[\u3000\s]*）|\(\s*\)/.test(R),K=I.question.type==="judge"&&t.judgeStyle==="bracket"&&!Y?'<span class="q-choice-blank">（&emsp;&emsp;）</span>':"";return`<div class="q-pack-cell" data-qid="${I.question.id}"><span class="q-no">${I.no}.</span> <span>${N(R,I.question.subjectId===3,{blankTier:$e(I.question)})}${K}</span>${u?` <span class="q-score">（${I.score}分）</span>`:""}</div>`}).join(""),B=Math.max(45,(i-3.2)/2-2),F=s.bodyPt*.3528*s.lineHeight,A=z.reduce((I,R)=>{const Y=X(Q(R.question.stem,R.question.subjectId===3),s.bodyPt)+14;return Math.max(I,Math.ceil(Y/B))},1),E=Math.round((A*F+2)*m*10)/10;o.push({html:`<div class="q-pack-grid cols-2 pair-grid">${H}</div>`,estHeightMm:E,structured:{kind:"pack_row",estHeightMm:E,sectionIdx:c.sectionIdx,cols:2,packKind:"pair",showItemScore:u,entries:z.map(I=>({no:I.no,score:I.score,extraBlankLines:I.extraBlankLines,question:I.question}))}});continue}const P=De(_,k.score,t,s,i,n,k.extraBlankLines,m);o.push({html:We(_,k.no,k.score,t,s,i,n,k.extraBlankLines,u,C),estHeightMm:P,structured:{kind:"question",estHeightMm:P,sectionIdx:c.sectionIdx,no:k.no,score:k.score,showItemScore:u,extraBlankLines:k.extraBlankLines,question:_}}),h+=1}}return o}function nt(e,t,s){let i=e[t].estHeightMm,n=t;for(;e[n].keepWithNext&&n+1<e.length;)n+=1,i+=e[n].estHeightMm;return Math.min(i,s*.92)}function le(e,t){const s=[];let i=[],n=0;for(let a=0;a<e.length;a+=1){const r=e[a],d=r.keepWithNext?nt(e,a,t):r.estHeightMm;i.some(m=>!m.keepWithNext)&&n+d>t&&(s.push(i),i=[],n=0),i.push(r),n+=r.estHeightMm}return i.length>0&&s.push(i),s.length>0?s:[[]]}function _t(e,t,s){const i=e.reduce((f,l)=>f+l.estHeightMm,0),n=Math.max(85,s-i-6),a=[];let r=0,d=[],o=[],m="left",p=0;const c=()=>r===0?n:s,M=()=>{a.push({headerBlocks:r===0?e:[],leftBlocks:d,rightBlocks:o}),r+=1,d=[],o=[],m="left",p=0};for(let f=0;f<t.length;f+=1){const l=t[f],b=c(),$=l.keepWithNext?nt(t,f,b):l.estHeightMm;(m==="left"?d:o).some(y=>!y.keepWithNext)&&p+$>b&&(m==="left"?(m="right",p=0):M()),m==="left"?d.push(l):o.push(l),p+=l.estHeightMm}return(d.length>0||o.length>0||a.length===0)&&M(),a}function St(e,t,s,i,n=""){const a=i?`<div class="a5-footer">${n?`${S(n)} · `:""}第 ${t} 页 / 共 ${s} 页</div>`:"";return`<div class="a5-half">
    <div class="a5-body">${e}</div>
    ${a}
  </div>`}function Ye(){return'<div class="a5-half blank-half"><div class="a5-body"></div></div>'}function oe(e,t,s,i,n,a,r=!1){const d=e.length,o=e.map((f,l)=>St(f.map(b=>b.html).join(""),l+1,d,a,t)),m=[];if(s==="booklet"){const f=o.slice();for(;f.length%4!==0;)f.push(Ye());const l=f.length,b=l/4;for(let u=0;u<b;u+=1){const C=f[l-1-2*u],y=f[2*u],w=f[2*u+1],q=f[l-2-2*u];m.push(`<div class="a4-2up-sheet front">
        <div class="a5-slot left">${C}</div>
        <div class="cut-guide"></div>
        <div class="a5-slot right">${y}</div>
      </div>`),m.push(`<div class="a4-2up-sheet back ${n==="long"?"flip-180":""}">
        <div class="a5-slot left">${w}</div>
        <div class="cut-guide"></div>
        <div class="a5-slot right">${q}</div>
      </div>`)}const $=i?Math.ceil(m.length/2):m.length;return{html:m.join(""),logicalCount:d,physicalSheets:$}}const p=o.slice();i&&p.length%2===1&&(p.length>1||r)&&p.push(Ye());for(let f=0;f<p.length;f+=1){const l=i&&f%2===1;m.push(`<div class="a4-2up-sheet ${l?"back":"front"} ${l&&n==="long"?"flip-180":""}">
      <div class="a5-slot left">${p[f]}</div>
      <div class="cut-guide"></div>
      <div class="a5-slot right">${p[f]}</div>
    </div>`)}const M=i?Math.ceil(m.length/2):m.length;return{html:m.join(""),logicalCount:d,physicalSheets:M}}function Mt(e,t){const s=t.difficultyBuckets.map(a=>`<tr><td>${S(a.label)}</td><td>${a.count} 题</td><td>${a.score} 分</td><td>${a.percent}%</td></tr>`).join(""),i=t.unitCoverage.map(a=>`<tr><td>${S(a.unitTitle)}</td><td>第 ${a.questionNos.join("、")} 题</td><td>${a.count} 题</td><td>${a.score} 分</td></tr>`).join(""),n=t.typeBreakdown.map(a=>`<tr><td>${S(a.label)}</td><td>${a.count} 题</td><td>${a.score} 分</td><td>${a.percent}%</td></tr>`).join("");return[{html:`<div class="bp-sheet">
        <header class="paper-header compact">
          <h1 class="paper-title">${S(e.title)} · 双向细目表与试卷分析</h1>
          <div class="paper-sub">总题量 ${t.totalQuestions} 题 · 满分 ${t.totalScore} 分 · 预计难度系数 ${t.avgDifficulty.toFixed(2)}（${t.difficultyLabel}）</div>
        </header>
        <div class="bp-grid-2">
          <div>
            <div class="bp-sub-title">一、难度梯度结构</div>
            <table class="bp-table"><thead><tr><th>难度层</th><th>题量</th><th>分值</th><th>占比</th></tr></thead><tbody>${s}</tbody></table>
          </div>
          <div>
            <div class="bp-sub-title">二、题型分值配比</div>
            <table class="bp-table"><thead><tr><th>题型</th><th>题量</th><th>分值</th><th>分值占比</th></tr></thead><tbody>${n}</tbody></table>
          </div>
        </div>
        <div class="bp-sub-title" style="margin-top:8px">三、教材单元与考点覆盖明细</div>
        <table class="bp-table"><thead><tr><th>所属单元 / 考点</th><th>对应题号</th><th>题量</th><th>分值</th></tr></thead><tbody>${i}</tbody></table>
      </div>`,estHeightMm:140}]}function Pe(e,t,s,i){var p,c,M,f,l,b;const n=[];if(s.includeAnswerSheet){const u=s.answerSheetTheme==="exam_red"?"as-card as-theme-red":"as-card",C=i<145,y=s.answerSheetBarcode?`<div class="as-exam-id-zone">
          <div class="as-barcode-box">
            <div class="as-barcode-title">贴条形码区</div>
            <div class="as-barcode-sub">（正面朝上，切勿贴出虚线方框）</div>
          </div>
          <div class="as-id-grid-box">
            <div class="as-id-grid-head">准考证号 / 学号填涂区</div>
            <div class="as-id-cols">
              ${Array.from({length:6}).map(()=>`<div class="as-id-col">
                    <div class="as-id-write"></div>
                    ${Array.from({length:10}).map((x,g)=>`<span class="as-id-num">[${g}]</span>`).join("")}
                  </div>`).join("")}
            </div>
          </div>
        </div>`:"";n.push({html:`<div class="${u} as-head-block">
        <div class="as-card-title">${S(s.schoolName?`${s.schoolName} · `:"")}${S(e.title)} · 答题卡</div>
        <div class="as-meta-bar">
          <span>班级：<span class="meta-line cls"></span></span>
          <span>姓名：<span class="meta-line name"></span></span>
          <span>得分：<span class="meta-line score"></span></span>
        </div>
        ${y}
        <div class="as-notice">
          <span><b>答题规范：</b>1. 选择与判断题请用 2B 铅笔规范涂满对应方框；2. 填空与解答题请用黑色签字笔在对应边框内工整作答，超出答题框无效。</span>
          <span class="as-demo">正确填涂 <i class="as-fill-demo"></i></span>
        </div>
      </div>`,estHeightMm:s.answerSheetBarcode?58:29});const w=t.filter(x=>x.question.type==="single"||x.question.type==="multiple"||x.question.type==="judge"),q=t.filter(x=>x.question.type==="fill"||x.question.type==="cloze"||x.question.type==="pinyin_word"||Me(x.question,x.score,x.sectionTitle)),j=new Set(q.map(x=>x.question.id)),v=t.filter(x=>x.question.type!=="single"&&x.question.type!=="multiple"&&x.question.type!=="judge"&&!j.has(x.question.id));if(w.length>0){const x=[];for(let k=0;k<w.length;k+=5){const P=w.slice(k,k+5).map(z=>{const H=z.question.type==="judge"?'<span class="as-b">[√]</span><span class="as-b">[×]</span>':'<span class="as-b">[A]</span><span class="as-b">[B]</span><span class="as-b">[C]</span><span class="as-b">[D]</span>';return`<div class="as-obj-row"><span class="as-qno">${z.no}</span><span class="as-bubbles">${H}</span></div>`}).join("");x.push(`<div class="as-obj-group">${P}</div>`)}const g=C?2:4,h=Math.ceil(x.length/g);n.push({html:`<div class="${u} as-panel">
          <div class="as-panel-title">一、客观题填涂区（共 ${w.length} 小题）</div>
          <div class="as-obj-matrix cols-${g}">${x.join("")}</div>
        </div>`,estHeightMm:10+h*24})}if(q.length>0){const x=q.every(P=>Me(P.question,P.score,P.sectionTitle)),g=C?x?2:1:x?4:2,h=q.map(P=>{var z;if(P.question.type==="pinyin_word"){const H=P.question.options&&typeof P.question.options=="object"?P.question.options:null,B=((z=H==null?void 0:H.words)==null?void 0:z.reduce((F,A)=>F+(Array.isArray(A.chars)?A.chars.length:2),0))||4;return`<div class="as-fill-row full"><span class="as-qno">${P.no}.</span>${it(Math.min(12,B),e.grade<=2?12:10)}</div>`}return P.no===0?`<div class="as-fill-row"><span class="as-fill-line"></span><span class="as-pts">(${P.score}分)</span></div>`:`<div class="as-fill-row"><span class="as-qno">${P.no}.</span><span class="as-fill-line"></span><span class="as-pts">(${P.score}分)</span></div>`}).join(""),k=q.filter(P=>P.question.type==="pinyin_word").length,_=q.length-k;n.push({html:`<div class="${u} as-panel">
          <div class="as-panel-title">${w.length>0?"二":"一"}、填空与直接作答区（共 ${q.length} 小题）</div>
          <div class="as-fill-grid cols-${g}">${h}</div>
        </div>`,estHeightMm:12+k*(e.grade<=2?15:13)+Math.ceil(_/g)*8.5})}if(v.length>0){const x=w.length>0&&q.length>0?"三":w.length>0||q.length>0?"二":"一";n.push({html:`<div class="${u} as-subj-header">${x}、计算、简答与表达作答区（请在对应题号边框内作答）</div>`,estHeightMm:8,keepWithNext:!0});for(const g of v){const h=g.question,k=je(h,g.score),_=He(h,g.score);if(k){const{cols:P,rows:z}=ke(h,C?16:s.essayColumns,s.density,C,0),H=Array.from({length:z}).map((B,F)=>{const A=(F+1)*P,E=s.essayMark&&A%100===0?`<span class="as-essay-mark">${A}字</span>`:"";return`<div class="as-essay-row" style="grid-template-columns:repeat(${P},1fr)">${Array.from({length:P}).map(()=>'<span class="as-essay-cell"></span>').join("")}${E}</div>`}).join("");n.push({html:`<div class="${u} as-subj-box">
              <div class="as-subj-bar"><span>第 ${g.no} 题 · 习作答题区（${g.score} 分）</span><span class="as-subj-hint">请在方格内工整书写</span></div>
              <div class="as-essay-grid">${H}</div>
            </div>`,estHeightMm:z*(C?6.8:8.4)+12})}else if(_){const P=C?5:7;n.push({html:`<div class="${u} as-subj-box">
              <div class="as-subj-bar"><span>第 ${g.no} 题 · 英语书面表达（${g.score} 分）</span><span class="as-subj-hint">四线三格规范书写</span></div>
              <div class="as-en-pad">${re(P,C)}</div>
            </div>`,estHeightMm:P*12.5+12})}else{const P=h.type==="calculation"?g.score>=5?30:22:g.score>=8?36:26,H=h.subjectId===1||h.subjectId===3?Array.from({length:Math.max(2,Math.floor(P/8.5))}).map(()=>'<div class="as-ruled-line"></div>').join(""):`<div class="as-math-pad" style="height:${P}mm"></div>`;n.push({html:`<div class="${u} as-subj-box">
              <div class="as-subj-bar"><span>第 ${g.no} 题（${g.score} 分）</span><span class="as-subj-hint">${h.subjectId===2?"请写出完整计算或解答步骤":"请在框内作答"}</span></div>
              <div class="as-subj-body">${H}</div>
            </div>`,estHeightMm:P+10})}}}}const a=s.includeBlueprintTable?Mt(e,Ne(e)):[],r=[];if(s.includeTeacherExplanation){r.push({html:`<header class="paper-header compact">
        <h1 class="paper-title">${S(e.title)} · 参考答案与教师讲解</h1>
        <div class="paper-sub">供教师批改讲评使用（含考点定位、分步讲解与易错提醒）</div>
      </header>`,estHeightMm:18});for(const $ of t){const u=$.question,C=Z(u.answer,{type:u.type,options:u.options}),y=u.explanation,w=(c=(p=u.rubric)==null?void 0:p.tiers)!=null&&c.length?`<div class="exp-rubric"><b>评分标准：</b>${u.rubric.tiers.map(x=>`${S(x.level)}(${S(x.score)}): ${S(x.criteria)}`).join(" ｜ ")}</div>`:"",q=$.no>0?`第 ${$.no} 题（${$.score}分）`:`直接写出得数 · 第 ${$.oralOrder??1} 题（${$.score}分）`,j=(((M=y==null?void 0:y.kpFocus)==null?void 0:M.length)??0)+(((f=y==null?void 0:y.steps)==null?void 0:f.length)??((l=u.solution)==null?void 0:l.length)??0)+(((b=y==null?void 0:y.pitfall)==null?void 0:b.length)??0)+C.length,v=12+Math.ceil(j/Math.max(24,Math.floor(i/3.1)))*4.2+(w?8:0);r.push({html:`<div class="exp-item">
          <div class="exp-head">
            <span class="exp-no">${q}</span>
            <span class="exp-ans">答案：${N(C,u.subjectId===3)}</span>
          </div>
          ${y!=null&&y.kpFocus?`<div class="exp-line kp">${N(y.kpFocus)}</div>`:""}
          ${y!=null&&y.steps?`<div class="exp-line">${N(y.steps)}</div>`:u.solution?`<div class="exp-line">${N(u.solution)}</div>`:""}
          ${y!=null&&y.pitfall?`<div class="exp-line pitfall">${N(y.pitfall)}</div>`:""}
          ${w}
        </div>`,estHeightMm:v})}}const d=[],o=t.filter($=>{var u;return!!($.question.audioText||(u=$.question.group)!=null&&u.audioScript)});if(s.includeListeningScript&&o.length>0){d.push({html:`<header class="paper-header compact">
        <h1 class="paper-title">${S(e.title)} · 英语听力原文</h1>
        <div class="paper-sub">提示：每小题读两遍，两遍间停顿 3 秒，题间停顿 5 秒</div>
      </header>`,estHeightMm:18});const $=new Set;for(const u of o){const C=u.question.group;C!=null&&C.audioScript?$.has(C.id)||($.add(C.id),d.push({html:`<div class="listen-block"><div class="listen-head">【短文/对话听力 · ${S(Ie(C.title))}（读两遍）】</div><p>${N(C.audioScript,!0)}</p></div>`,estHeightMm:14+Math.ceil(C.audioScript.length/36)*4.5})):u.question.audioText&&d.push({html:`<div class="listen-row"><b>第 ${u.no} 题：</b>${N(u.question.audioText,!0)}</div>`,estHeightMm:7+Math.ceil(u.question.audioText.length/40)*4.2})}}const m=[];return s.includeQuickAnswerCard&&t.length>0&&m.push({html:at(e,t,i),estHeightMm:140}),{answerBlocks:n,quickAnswerBlocks:m,blueprintBlocks:a,explanationBlocks:r,listeningBlocks:d}}function at(e,t,s=180){const i=t??we(e,"standard").numbered,n=new Map;for(const d of i){const o=Fe(d.sectionTitle||"精选试题")||"精选试题",m=n.get(o)??[];m.push(d),n.set(o,m)}const a=s<140,r=[];for(const[d,o]of n.entries()){const m=Math.round(o.reduce((f,l)=>f+Number(l.score||0),0)*100)/100,p=o.filter(f=>f.no===0),c=o.filter(f=>f.no>0),M=[];if(p.length>0){const f=a?3:4,l=p.map(b=>{const $=Z(b.question.answer,{type:b.question.type,options:b.question.options});return`<div class="qa-oral-cell"><b class="qa-val">${N($,!1)}</b></div>`}).join("");M.push(`<div class="qa-oral-block">
        <div class="qa-oral-tip">直接写出得数（按行从左到右，共 ${p.length} 小题）：</div>
        <div class="qa-oral-grid cols-${f}">${l}</div>
      </div>`)}if(c.length>0){const f=c.every(b=>{const $=Z(b.question.answer,{type:b.question.type,options:b.question.options});return(b.question.type==="single"||b.question.type==="multiple"||b.question.type==="judge")&&$.length<=8}),l=!f&&c.length>=3&&c.every(b=>{const $=Z(b.question.answer,{type:b.question.type,options:b.question.options});return $.length>0&&$.length<=14&&!$.includes(`
`)});if(f||l){const b=f?a?4:5:a?2:4,$=c.map(u=>{const C=Z(u.question.answer,{type:u.question.type,options:u.question.options}),y=u.question.type==="judge"?/正确|√/.test(C)?"√":"×":f?C.replace(/^([A-F])[.、．\s].*$/,"$1"):C;return`<div class="qa-obj-cell"><span class="qa-no">${u.no}.</span><b class="qa-val">${f?S(y):N(y,u.question.subjectId===3)}</b><em class="qa-pt">(${u.score})</em></div>`}).join("");M.push(`<div class="qa-obj-grid cols-${b}">${$}</div>`)}else{const b=c.map($=>{const u=Z($.question.answer,{type:$.question.type,options:$.question.options}),C=u.length>140?`${u.slice(0,138)}…`:u;return`<div class="qa-row">
              <span class="qa-no">${$.no}.</span>
              <span class="qa-ans">${N(C,$.question.subjectId===3)}</span>
              <span class="qa-pt">${$.score}分</span>
            </div>`}).join("");M.push(`<div class="qa-row-list">${b}</div>`)}}r.push(`<div class="qa-sec">
      <div class="qa-sec-head"><span>${S(d)}</span><span>共 ${o.length} 题 · ${m} 分</span></div>
      ${M.join("")}
    </div>`)}return`<div class="qa-card">
    <div class="qa-head">
      <div class="qa-title">${S(e.title)} · 批改速查答案卡</div>
      <div class="qa-sub">教师红笔批改专用（单页紧凑版 · 共 ${i.length} 题 · 满分 ${e.totalScore} 分）</div>
    </div>
    ${r.join("")}
  </div>`}function Ct(e,t,s,i=!1){var q;const n=e.kind==="lesson_worksheet"||!!((q=e.reviewMeta)!=null&&q.lessonTitle),r={none:"",circle:"○",triangle:"△",square:"□"}[s.stealthTierBadge]??"",d=r?`<span class="stealth-tier-mark" style="float:right;font-size:11pt;color:#64748b;font-weight:600;letter-spacing:1px">${r}</span>`:"",o=s.schoolName?`<div class="paper-school">${S(s.schoolName)}</div>`:"",m=s.handwritingScore>0?` · 卷面分 ${s.handwritingScore} 分`:"",p=s.bonusScore>0?` · 附加题 ${s.bonusScore} 分`:"",c=s.evaluationMode==="star_encourage"||s.evaluationMode==="grade_level",M=c?`建议用时 ${e.duration} 分钟 · 素养达成诊断`:n?`建议用时 ${e.duration} 分钟 · 满分 ${e.totalScore} 分${m}`:`满分 ${e.totalScore} 分 · 建议用时 ${e.duration} 分钟${m}${p}`,f=s.evaluationMode==="star_encourage"?'<span class="meta-field">成长点亮：☆☆☆☆☆</span>':s.evaluationMode==="grade_level"?'<span class="meta-field">综合等第：□优秀 &nbsp;□良好 &nbsp;□合格 &nbsp;□待加强</span>':n?'<span class="meta-field">日期：<span class="meta-line date-sm"></span>月<span class="meta-line date-sm"></span>日</span>':'<span class="meta-field">得分：<span class="meta-line score"></span></span>',l=s.infoLayout==="top"?`<div class="student-meta">
            <span class="meta-field">班级：<span class="meta-line cls"></span></span>
            <span class="meta-field">姓名：<span class="meta-line name"></span></span>
            ${f}
          </div>`:"",b=s.notice?`<div class="paper-notice">${S(s.notice).replace(/\n/g,"<br/>")}</div>`:"",$=[...t.map((j,v)=>`<th>${tt[v]??v+1}</th>`),...s.handwritingScore>0?["<th>卷面</th>"]:[],...s.bonusScore>0?["<th>附加</th>"]:[],"<th>总分</th>"],u=t.length+(s.handwritingScore>0?1:0)+(s.bonusScore>0?1:0)+1,C=s.showScoreTable&&!c&&t.length>0?`<table class="score-table">
          <tr><th>题号</th>${$.join("")}</tr>
          <tr><td>得分</td>${Array.from({length:u}).map(()=>"<td>&nbsp;</td>").join("")}</tr>
          ${s.scoreTableReviewer?`<tr><td>阅卷人</td>${Array.from({length:u}).map(()=>"<td>&nbsp;</td>").join("")}</tr>`:""}
        </table>`:"";let y=i?19:s.density==="relaxed"?22:19;return s.schoolName&&(y+=5.5),s.infoLayout==="top"&&(y+=i?9:10),s.notice&&(y+=9.5),s.showScoreTable&&!c&&(y+=s.scoreTableReviewer?17:12),{html:`<header class="paper-header ${i?"a5-header":""} ${s.density!=="relaxed"?"compact":""}">
    ${d}${o}
    <h1 class="paper-title">${S(e.title)}</h1>
    <div class="paper-sub">${S(M)}</div>
    ${l}
    ${b}
    ${C}
  </header>`,estHeightMm:y}}function Ee(e,t,s){if(s)return 168;const i=t.density==="ultra"?21:t.density==="compact"?24:28,n=e.twoCol?11:7;return Math.max(120,e.heightMm-i-n)}function Ue(e,t){if(e.length<2)return!1;const s=n=>n.reduce((a,r)=>a+r.estHeightMm,0),i=n=>n.some(a=>a.estHeightMm>=t*.58);for(let n=0;n<e.length;n+=1){const a=e[n],r=s(a);if(n===e.length-1){const o=a.filter(m=>!m.keepWithNext).length;if(!i(a)&&r<t*.26&&o<=2)return!0}else if(!i(a)&&r<t*.48)return!0}return!1}function ot(e,t,s,i,n){const a=n?128:i.twoCol?(i.widthMm-(s.showBindingLine?52:38)-10)/2:i.widthMm-(s.showBindingLine?38:25),r=Ee(i,s,n),d=Ct(e,t,s,n),o=c=>{var u;const M=Xe(e.grade,s.typographyTier,s.density,s.fontScale,c,n),f=[],l=[];if(s.includeStudentPaper){if(f.push({html:d.html,estHeightMm:d.estHeightMm,structured:{kind:"header",estHeightMm:d.estHeightMm}}),(u=e.reviewMeta)!=null&&u.microDrill&&e.reviewMeta.microDrill.items.length>0){const C=e.reviewMeta.microDrill.kind==="zh_hanzi"?22:e.reviewMeta.microDrill.kind==="en_vocab"?25:17;f.push({html:yt(e.reviewMeta.microDrill,n,e.grade),estHeightMm:C,structured:{kind:"micro_drill",estHeightMm:C,drill:e.reviewMeta.microDrill}})}if(l.push(...kt(t,s,M,a,n,i.twoCol,c,e.grade)),s.bonusScore>0&&l.push({html:`<div class="bonus-box"><div class="bonus-head">附加拓展题（+${s.bonusScore} 分${n?"":"，不计入基础满分"}）</div><div class="bonus-body"></div></div>`,estHeightMm:n?26:30,structured:{kind:"bonus_box",estHeightMm:n?26:30,bonusScore:s.bonusScore}}),s.graphPaper!=="none"){const C=n?Math.min(s.graphPaperHeight,55):s.graphPaperHeight;l.push({html:$t(s.graphPaper,C),estHeightMm:C+(n?8:10),structured:{kind:"graph_paper",estHeightMm:C+(n?8:10),mode:s.graphPaper,heightMm:C}})}!n&&s.printRuler&&l.push({html:wt(),estHeightMm:16,structured:{kind:"print_ruler",estHeightMm:16}})}const b=s.includeStudentPaper&&i.twoCol?_t(f,l,r):[],$=s.includeStudentPaper&&!i.twoCol?le([...f,...l],r):[];return{tighten:c,typo:M,contentWidthMm:a,singleColCapH:r,headerPackBlocks:f,bodyPackBlocks:l,singlePages:$,twoColPages:b}},m=s.fitOnePageTighten?.93:1,p=o(m);if(s.includeStudentPaper&&!i.twoCol&&!s.fitOnePageTighten&&Ue(p.singlePages,r))for(const c of[.93,.89]){const M=o(c);if(M.singlePages.length<p.singlePages.length&&!Ue(M.singlePages,r))return M}return p}function rt(e,t){const s=Le(e,t),i=ie[s.paperSize]??ie.A4,{numbered:n,sectionsRender:a}=we(e,s.sectionNaming),r=Ne(e),d=s.paperSize==="A4_2UP_A5",o=ot(e,a,s,i,d),{singleColCapH:m,headerPackBlocks:p,bodyPackBlocks:c}=o,f=[...p,...c].reduce((z,H)=>z+H.estHeightMm,0),l=i.twoCol?m*2:m,b=l>0?f/l:1,$=d?128:i.widthMm-28,u=Ee({heightMm:i.heightMm,twoCol:!1},s,d),C=Pe(e,n,s,$),y=[];let w=0;const q=z=>z.structured??{kind:"raw_html",estHeightMm:z.estHeightMm,html:z.html};s.includeStudentPaper&&(i.twoCol?(w=o.twoColPages.length,o.twoColPages.forEach(z=>{y.push({pageNo:y.length+1,totalPages:0,part:"student",partLabel:"学生试卷",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!0,isA5TwoUp:!1,headerBlocks:z.headerBlocks.map(q),blocks:z.leftBlocks.map(q),rightBlocks:z.rightBlocks.map(q)})})):(w=o.singlePages.length,o.singlePages.forEach((z,H)=>{const B=z.map(q);y.push({pageNo:y.length+1,totalPages:0,part:"student",partLabel:d?`学生卷 A5 · 第 ${H+1} 面`:"学生试卷",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!1,isA5TwoUp:d,a5RightPageNo:d?H+1:void 0,blocks:B,rightBlocks:d?B:void 0})})));const j=!s.fitOnePageTighten&&w>1&&b-Math.floor(b)>0&&b-Math.floor(b)<=.22;s.scratch==="page"&&s.includeStudentPaper&&y.push({pageNo:y.length+1,totalPages:0,part:"draft",partLabel:"演算草稿页",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!1,isA5TwoUp:d,blocks:[{kind:"raw_html",estHeightMm:160,html:`<div class="anti-bleed-page"><div class="draft-title">演算与草稿区</div><div class="draft-sub">${S(e.title)} · 专用演算纸</div></div>`}]});const v=(z,H,B)=>{if(z.length===0)return;const F=le(z,u);for(const A of F){const E=A.map(I=>I.html).join("");y.push({pageNo:y.length+1,totalPages:0,part:H,partLabel:B,widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!1,isA5TwoUp:d,blocks:[{kind:"raw_html",estHeightMm:u,html:E}],rawHtml:E})}};v(C.answerBlocks,"answer_sheet","独立标准答题卡"),v(C.quickAnswerBlocks,"quick_answer","批改速查答案卡"),v(C.blueprintBlocks,"blueprint","双向细目表"),v(C.explanationBlocks,"explanation","参考答案与教师讲解"),v(C.listeningBlocks,"listening","英语听力原文"),y.length===0&&y.push({pageNo:1,totalPages:1,part:"student",partLabel:"学生试卷",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:i.twoCol,isA5TwoUp:d,blocks:[]});const x=y.length;y.forEach((z,H)=>{z.pageNo=H+1,z.totalPages=x});const g=x,h=Math.max(1,s.duplex?Math.ceil(g/2):g),k=d&&s.a5Imposition==="copy2"?2:1,_=d?s.a5Imposition==="booklet"?`共 ${g} 页 A5 · ${s.duplex?"双面":"单面"}对折成册（用 ${h} 张 A4）`:`共 ${g} 页 A5 · ${s.duplex?"双面":"单面"}用 ${h} 张 A4（裁切得 2 份）`:`共 ${g} 页 · ${i.shortLabel}（${s.duplex?`双面 ${h} 张`:`单面 ${h} 张`}）`,P={paperSize:s.paperSize,logicalPages:g,physicalSheets:h,baselineA4Sheets:g,copiesPerRun:k,savedPercent:0,duplex:s.duplex,nearOverflow:j,overflowRatio:Math.round(b*100)/100,summaryText:_};return{paperSize:s.paperSize,widthMm:i.widthMm,heightMm:i.heightMm,twoCol:i.twoCol,isA5TwoUp:d,pages:y,stats:P,diagnostics:r}}function zt(e,t){return rt(e,t).stats}const Ke=`
  ${ge}
  .q-tail-nowrap { white-space: nowrap; }
  .q-choice-blank { display: inline-block; min-width: 12.5mm; text-align: center; white-space: nowrap; font-family: "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif; }
  .q-fill-underline { display: inline-block; min-width: calc(20mm * var(--blank-scale, 1)); border-bottom: 0.75pt solid #334155; vertical-align: baseline; height: 1em; margin: 0 2px; }
  .q-fill-underline.fill-medium { min-width: calc(36mm * var(--blank-scale, 1)); }
  .q-fill-underline.fill-long { min-width: calc(56mm * var(--blank-scale, 1)); }
  .q-fill-underline.fill-poem { min-width: calc(78mm * var(--blank-scale, 1)); }
  .math-tall-frac { display: inline-block; padding: 1px 2px; line-height: 1.9; vertical-align: middle; font-size: 1.05em; }
  .q-extra-blank { width: 100%; }
  .paper-school { font-size: 9.5pt; font-weight: 600; color: #334155; letter-spacing: 1px; margin-bottom: 2px; }
  .paper-notice { margin-top: 5px; text-align: left; font-size: 8pt; color: #475569; background: #f8fafc; border: 0.5pt solid #cbd5e1; border-radius: 2px; padding: 4px 8px; line-height: 1.45; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .meta-field { display: inline-flex; align-items: baseline; white-space: nowrap; }
  .meta-line { display: inline-block; border-bottom: 0.85pt solid #1e293b; height: 1em; vertical-align: baseline; margin: 0 1px; }
  .meta-line.cls { width: 34mm; }
  .meta-line.name { width: 40mm; }
  .meta-line.score { width: 25mm; }
  .meta-line.date-sm { width: 11mm; }
  .a5-header .meta-line.cls { width: 20mm; }
  .a5-header .meta-line.name { width: 24mm; }
  .a5-header .meta-line.score { width: 15mm; }
  .a5-header .meta-line.date-sm { width: 8mm; }
  .sec-title-wrap { display: flex; align-items: stretch; gap: 6px; margin: 9px 0 5px; break-after: avoid; page-break-after: avoid; }
  .sec-title-wrap .sec-title { flex: 1; margin: 0; }
  .sec-score-box { display: inline-flex; align-items: stretch; border: 0.7pt solid #334155; font-size: 7.4pt; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; background: #fff; }
  .sec-score-box span { padding: 1px 4px; background: #f8fafc; border-right: 0.5pt solid #334155; display: inline-flex; align-items: center; }
  .sec-score-box i { display: inline-block; width: 10mm; border-right: 0.5pt solid #334155; font-style: normal; }
  .sec-score-box i:last-child { border-right: none; }
  /* Publisher-grade CSS Grid Hanging Indents on Stems & Options */
  .q-stem { display: grid; grid-template-columns: max-content minmax(0, 1fr); column-gap: 0.35em; align-items: baseline; margin-bottom: 2.5px; }
  .q-no { font-weight: 700; color: #0f172a; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .q-stem-body { min-width: 0; }
  .q-subgrid { display: grid; gap: 2.2mm 5mm; padding-left: 1.6em; margin: 1.6mm 0 1mm; break-inside: avoid; page-break-inside: avoid; }
  .q-subgrid.cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .q-subgrid.cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .q-subgrid-cell { display: flex; align-items: center; min-height: 6.4mm; white-space: nowrap; letter-spacing: 0.02em; }
  .q-pack-grid.pair-grid .q-pack-cell { display: grid; grid-template-columns: max-content minmax(0, 1fr); column-gap: 0.3em; align-items: baseline; }
  .q-opt { display: grid; grid-template-columns: max-content minmax(0, 1fr); column-gap: 0.32em; align-items: baseline; }
  .q-opt-lbl { font-weight: 700; color: #0f172a; white-space: nowrap; }
  .q-opt-txt { min-width: 0; }
  /* Reading passage paragraphs with 2em Chinese indentation */
  .gp-para { margin: 0 0 3px; }
  .gp-para:last-child { margin-bottom: 0; }
  .gp-para.zh { text-indent: 2em; }
  /* Compact English 5-choose-5 Dialogue Option Bank & Answer Strip */
  .dlg-option-bank { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px 12px; margin: 4px 0 6px; padding: 5px 8px; border: 0.7pt solid #94a3b8; border-radius: 3px; background: #f8fafc; font-size: 9pt; line-height: 1.48; break-inside: avoid; }
  .dlg-opt-line { min-width: 0; color: #0f172a; }
  .dlg-answer-strip { margin: 4px 0 6px; padding: 5px 8px; border: 0.6pt dashed #94a3b8; border-radius: 3px; background: #fcfcfb; break-inside: avoid; }
  .dlg-answer-tip { font-size: 8.2pt; color: #475569; margin-bottom: 4px; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .dlg-slots-row { display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: baseline; }
  .dlg-slot { display: inline-flex; align-items: baseline; gap: 2px; white-space: nowrap; }
  .dlg-qno { font-size: 7.6pt; color: #64748b; }
  /* Low-Grade Math Hollow Box □, Compare Circle ○ & Chinese Editing-Marks Workspace */
  .q-hollow-box { display: inline-block; width: 1.18em; height: 1.18em; border: 0.9pt solid #1e293b; border-radius: 1.5px; vertical-align: -0.18em; margin: 0 2px; background: #fff; }
  .q-compare-circle { display: inline-block; width: 1.24em; height: 1.24em; border: 0.9pt solid #1e293b; border-radius: 50%; vertical-align: -0.22em; margin: 0 3px; background: #fff; }
  /* Authentic G1-G2 Picture Equation Row (□ ○ □ ＝ □) & 2-Column Visual Exam Cards */
  .q-pic-eq-row { display: flex; align-items: center; justify-content: center; gap: 6px; margin: 2.2mm 0 1mm; break-inside: avoid; }
  .q-pic-eq-row .eq-box { display: inline-block; width: 9.5mm; height: 7.5mm; border: 0.95pt solid #1f3a30; border-radius: 2px; background: #fff; }
  .q-pic-eq-row .eq-op { display: inline-flex; align-items: center; justify-content: center; width: 6.2mm; height: 6.2mm; border: 0.85pt solid #475569; border-radius: 50%; font-size: 9pt; color: transparent; background: #fff; }
  .q-pic-eq-row .eq-eq { font-size: 12pt; font-weight: 700; color: #1e293b; margin: 0 1px; }
  .q-visual-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4mm; margin-bottom: 3mm; break-inside: avoid; page-break-inside: avoid; }
  .q-visual-grid.cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 3mm; }
  .q-visual-card { border: 0.5pt solid #e2ddd2; border-radius: 4px; padding: 2.5mm 3mm 2mm; background: #fff; min-width: 0; }
  .q-visual-grid.cols-3 .q-visual-card { padding: 2mm 2.4mm 1.8mm; }
  .q-visual-card .q-item { margin-bottom: 0; }
  .q-visual-card .q-svg { margin: 2mm 0 1.5mm; }
  .q-visual-card .q-svg svg { max-height: 30mm; }
  .q-visual-grid.cols-3 .q-visual-card .q-svg svg { max-height: 25mm; }
  .q-visual-card .q-options { padding-left: 0.8em; gap: 2px 6px; }
  .q-svg.is-composite { margin: 2mm 0 1.5mm; }
  .q-svg.is-composite svg { width: 100%; max-width: 100%; max-height: 46mm; height: auto; }
  .zh-edit-box { margin: 3px 0 5px 1.6em; padding: 3px 8px 3px; border: 0.6pt dashed #94a3b8; border-radius: 3px; background: #fdfcf9; break-inside: avoid; }
  .zh-edit-pad { width: 100%; }
  .zh-edit-tip { font-size: 7.5pt; color: #64748b; text-align: right; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  /* Crisp Inline Vector SVG Tianzige + Per-Character Pinyin Alignment */
  .tzg-svg-box { display: inline-block; line-height: 0; vertical-align: middle; }
  .tzg-group { display: inline-flex; gap: 1.5px; align-items: center; }
  .q-pinyin-row { display: flex; flex-wrap: wrap; gap: 7px 18px; padding-left: 1.6em; margin-top: 4px; }
  .py-word-group { display: inline-flex; gap: 2px; align-items: flex-end; }
  .py-char-col { display: inline-flex; flex-direction: column; align-items: center; gap: 0; }
  .py-fourline-box { display: block; line-height: 0; margin-bottom: -0.32mm; }
  /* Matching Question */
  .q-matching { padding: 4px 8px 4px 1.6em; margin-top: 2px; }
  .match-row { display: grid; grid-template-columns: minmax(0, 1fr) 36mm minmax(0, 1fr); align-items: center; min-height: 8.8mm; padding: 1.5px 0; }
  .match-left { display: flex; align-items: center; justify-content: flex-end; gap: 5px; text-align: right; }
  .match-right { display: flex; align-items: center; justify-content: flex-start; gap: 5px; text-align: left; }
  .match-idx { font-weight: 700; color: #334155; font-size: 8.8pt; white-space: nowrap; }
  .match-text { color: #0f172a; }
  .match-dot { width: 5px; height: 5px; border-radius: 50%; background: #1e293b; flex: 0 0 5px; }
  .match-gap { height: 1px; }
  /* Open Spacious Math Work Areas & Chinese Ruled Short-Answer Pads */
  .q-vert-cell { break-inside: avoid; padding-right: 4px; }
  .q-vert-stem { margin-bottom: 3px; }
  .q-work-area { position: relative; margin: 2px 0 3px 1.6em; border: 0.45pt dashed #d8dee6; border-radius: 2px; background: #fff; }
  .q-work-area.math-vert { margin-left: 0; border-color: #e2e8f0; }
  .q-answer-guide { position: absolute; left: 4px; right: 4px; bottom: 2.5mm; text-align: right; font-size: 9pt; color: #475569; }
  .q-low-word-box { display: flex; flex-direction: column; justify-content: space-between; margin: 2.4mm 0 2mm 1.6em; padding: 3mm 4mm 2.4mm; border: 0.85pt solid #334155; border-radius: 3px; background: #fff; break-inside: avoid; page-break-inside: avoid; }
  .q-low-word-box.open-box { justify-content: flex-end; }
  .q-low-word-box .q-answer-guide { position: static; margin-top: auto; padding-top: 2mm; text-align: right; font-size: 9.2pt; color: #1e293b; }
  .q-box-eq-row { display: flex; align-items: center; justify-content: flex-start; gap: 6px; padding: 1.5mm 0 1mm; break-inside: avoid; }
  .q-box-eq-row .eq-box { display: inline-block; width: 10mm; height: 7.8mm; border: 0.95pt solid #1f3a30; border-radius: 2px; background: #fff; }
  .q-box-eq-row .eq-op { display: inline-flex; align-items: center; justify-content: center; width: 6.4mm; height: 6.4mm; border: 0.85pt solid #475569; border-radius: 50%; font-size: 9pt; color: transparent; background: #fff; }
  .q-box-eq-row .eq-eq { font-size: 12pt; font-weight: 700; color: #1e293b; margin: 0 1px; }
  .q-box-eq-row .eq-unit { font-size: 10.5pt; color: #1e293b; letter-spacing: 0.08em; }
  .q-ruled-pad { margin: 2px 0 4px 1.6em; }
  .q-ruled-line { height: var(--short-line-mm, 8.5mm); border-bottom: 0.6pt dashed #94a3b8; }
  /* GB 40070—2021 Composition Grid (8.2mm square cells + 1.8mm inter-row gutter + 100字 marks) */
  .q-essay-grid { margin-top: 5px; border-top: 0.8pt solid #334155; border-left: 0.8pt solid #334155; border-right: 0.8pt solid #334155; }
  .essay-row-wrap { position: relative; border-bottom: 0.8pt solid #334155; margin-bottom: 1.8mm; }
  .essay-row-wrap:last-child { margin-bottom: 0; }
  .essay-row { display: grid; }
  .essay-cell { height: var(--essay-cell-mm, 8.2mm); border-right: 0.45pt solid #64748b; }
  .essay-cell:last-child { border-right: none; }
  .essay-mark { position: absolute; right: 2px; bottom: -2.1mm; font-size: 6.4pt; color: #1e293b; background: #fff; padding: 0 3px; font-weight: 700; font-family: "PingFang SC", sans-serif; z-index: 2; }
  /* GB 40070—2021 English Four-Line Three-Space Grid (9.5mm height + 3.6mm clear inter-row gap) */
  .q-en-writing { padding-left: 1.6em; margin-top: 4px; }
  .q-en-writing.single-line { margin-top: 5px; }
  .en-four-line { position: relative; height: var(--en-four-mm, 9.5mm); margin-bottom: var(--en-four-gap, 3.6mm); display: flex; flex-direction: column; justify-content: space-between; }
  .en-four-line.sm { height: 8.2mm; margin-bottom: 2.6mm; }
  .en-four-line span { display: block; border-top: 0.55pt solid #94a3b8; }
  .en-four-line span:nth-child(2) { border-top-style: dashed; border-top-color: #94a3b8; }
  .en-four-line span:nth-child(3) { border-top-style: dashed; border-top-color: #dc2626; }
  .en-trace-inline { position: absolute; left: 3px; top: 1mm; font-style: normal; font-family: Georgia, serif; font-size: 9pt; color: #cbd5e1; }
  .q-scratch-below { margin: 3px 0 4px 1.6em; height: 14mm; border: 0.5pt dashed #cbd5e1; border-radius: 2px; font-size: 7.2pt; color: #94a3b8; padding: 2px 5px; font-family: "PingFang SC", sans-serif; }
  .micro-drill-box { border: 0.8pt solid #94a3b8; border-radius: 3px; padding: 5px 8px; margin: 4px 0 8px; background: #fcfcfb; break-inside: avoid; }
  .micro-drill-head { display: flex; justify-content: space-between; align-items: center; font-size: 8.6pt; font-weight: 700; color: #1f3a30; border-bottom: 0.5pt dashed #cbd5e1; padding-bottom: 3px; margin-bottom: 5px; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .micro-drill-sub { font-weight: 400; font-size: 7.5pt; color: #64748b; }
  .md-hz-grid { display: flex; flex-wrap: wrap; gap: 6px 12px; }
  .md-hz-item { display: inline-flex; align-items: center; gap: 4px; }
  .md-hz-lead { display: flex; flex-direction: column; align-items: center; min-width: 18px; }
  .md-hz-py { font-family: Arial, sans-serif; font-size: 7pt; color: #475569; line-height: 1.05; }
  .md-hz-char { font-family: "KaiTi", "STKaiti", serif; font-size: 13pt; font-weight: 700; color: #991b1b; min-width: 16px; text-align: center; line-height: 1.1; }
  .md-math-grid { display: grid; gap: 4px 10px; }
  .md-math-grid.cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .md-math-grid.cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .md-math-cell { display: flex; align-items: baseline; gap: 4px; font-size: 9.5pt; }
  .md-math-line { flex: 1; border-bottom: 0.6pt solid #475569; min-width: 10mm; }
  .md-en-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px 12px; }
  .md-en-cue { display: flex; gap: 5px; font-size: 8.2pt; margin-bottom: 2px; font-family: "PingFang SC", sans-serif; }
  .md-en-cue b { color: #1f3a30; font-family: Georgia, serif; }
  .bonus-box { border: 0.8pt dashed #64748b; border-radius: 3px; margin-top: 6px; padding: 5px 8px; break-inside: avoid; }
  .bonus-head { font-weight: 700; font-size: 9.2pt; color: #1f3a30; font-family: "PingFang SC", sans-serif; margin-bottom: 4px; }
  .bonus-body { height: 24mm; }
  .graph-paper-box { margin-top: 6px; break-inside: avoid; }
  .graph-paper-title { font-size: 8.2pt; font-weight: 600; color: #475569; margin-bottom: 2px; font-family: "PingFang SC", sans-serif; }
  .print-ruler-box { margin-top: 6px; display: flex; align-items: center; gap: 8px; font-size: 7.4pt; color: #475569; font-family: "PingFang SC", sans-serif; break-inside: avoid; }
  .bp-sheet { font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .bp-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 6px; }
  .bp-sub-title { font-size: 8.8pt; font-weight: 700; color: #1f3a30; margin-bottom: 3px; border-left: 2.5pt solid #2f5d4e; padding-left: 5px; }
  .bp-table { width: 100%; border-collapse: collapse; font-size: 8pt; }
  .bp-table th, .bp-table td { border: 0.6pt solid #94a3b8; padding: 3px 5px; text-align: center; }
  .bp-table th { background: #f1f5f9; font-weight: 600; }
  .bp-table td:first-child { text-align: left; }
  .paper-page-footer { margin-top: 6px; padding-top: 3px; border-top: 0.4pt solid #e2e8f0; text-align: center; font-size: 7.8pt; color: #64748b; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .qa-card { font-family: "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif; color: #1e293b; }
  .qa-head { border: 1.1pt solid #991b1b; border-radius: 3px; padding: 5px 8px; background: #fef2f2; text-align: center; margin-bottom: 6px; }
  .qa-title { font-size: 11.2pt; font-weight: 700; color: #991b1b; }
  .qa-sub { font-size: 7.6pt; color: #7f1d1d; margin-top: 2px; }
  .qa-sec { border: 0.7pt solid #cbd5e1; border-radius: 3px; margin-bottom: 5px; overflow: hidden; break-inside: avoid; }
  .qa-sec-head { display: flex; justify-content: space-between; align-items: center; padding: 2.5px 7px; background: #fff7ed; border-bottom: 0.6pt solid #fed7aa; font-size: 8.2pt; font-weight: 700; color: #9a3412; }
  .qa-obj-grid { display: grid; gap: 3px 6px; padding: 4px 6px; }
  .qa-obj-grid.cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .qa-obj-grid.cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .qa-obj-cell { display: flex; align-items: baseline; gap: 3px; font-size: 8.4pt; padding: 1.5px 4px; border-radius: 2px; background: #fafaf9; border: 0.4pt solid #e2e8f0; }
  .qa-no { font-weight: 700; color: #334155; font-variant-numeric: tabular-nums; }
  .qa-val { color: #b91c1c; font-weight: 700; font-size: 9pt; }
  .qa-pt { font-style: normal; font-size: 7pt; color: #64748b; margin-left: auto; white-space: nowrap; }
  .qa-row-list { padding: 3px 7px; }
  .qa-row { display: flex; align-items: baseline; gap: 6px; padding: 2.5px 0; border-bottom: 0.4pt dashed #e2e8f0; font-size: 8.2pt; line-height: 1.42; }
  .qa-row:last-child { border-bottom: none; }
  .qa-ans { flex: 1; color: #991b1b; font-weight: 600; }
  .qa-oral-block { padding: 4px 7px 5px; border-bottom: 0.4pt dashed #fed7aa; }
  .qa-oral-block:last-child { border-bottom: none; }
  .qa-oral-tip { font-size: 7.5pt; color: #9a3412; margin-bottom: 3px; font-weight: 600; }
  .qa-oral-grid { display: grid; gap: 3px 6px; }
  .qa-oral-grid.cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .qa-oral-grid.cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .qa-oral-cell { display: flex; align-items: center; justify-content: center; padding: 2px 5px; border-radius: 2px; background: #fafaf9; border: 0.4pt solid #e2e8f0; }
`,Qe=`
  .as-card { --as-ink: #1e293b; --as-line: #334155; --as-soft: #f8fafc; --as-muted: #475569; font-family: "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif; color: var(--as-ink); }
  .as-card.as-theme-red { --as-ink: #991b1b; --as-line: #b91c1c; --as-soft: #fef2f2; --as-muted: #7f1d1d; }
  .as-head-block { border: 1.1pt solid var(--as-line); border-radius: 2px; padding: 6px 9px; margin-bottom: 5px; background: #fff; }
  .as-card-title { text-align: center; font-size: 12pt; font-weight: 700; color: var(--as-ink); letter-spacing: 0.4px; }
  .as-meta-bar { display: flex; justify-content: center; flex-wrap: wrap; gap: 16px; margin-top: 6px; padding-bottom: 6px; border-bottom: 0.6pt dashed var(--as-line); font-size: 9pt; }
  .as-exam-id-zone { display: grid; grid-template-columns: 1fr 1.35fr; gap: 8px; margin: 5px 0 4px; }
  .as-barcode-box { border: 0.9pt dashed var(--as-line); border-radius: 2px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 6px; min-height: 24mm; background: var(--as-soft); }
  .as-barcode-title { font-size: 9pt; font-weight: 700; color: var(--as-ink); }
  .as-barcode-sub { font-size: 6.8pt; color: var(--as-muted); margin-top: 2px; text-align: center; }
  .as-id-grid-box { border: 0.7pt solid var(--as-line); border-radius: 2px; padding: 3px 5px; }
  .as-id-grid-head { font-size: 7.2pt; font-weight: 700; text-align: center; color: var(--as-ink); border-bottom: 0.5pt solid var(--as-line); padding-bottom: 2px; margin-bottom: 2px; }
  .as-id-cols { display: grid; grid-template-columns: repeat(6, 1fr); gap: 2px; }
  .as-id-col { display: flex; flex-direction: column; align-items: center; gap: 0.5px; }
  .as-id-write { width: 100%; height: 4.5mm; border: 0.5pt solid var(--as-line); margin-bottom: 1px; }
  .as-id-num { font-size: 5.8pt; line-height: 1.15; font-family: Consolas, monospace; color: var(--as-line); }
  .as-notice { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 4px; font-size: 7.4pt; color: var(--as-muted); line-height: 1.35; }
  .as-demo { white-space: nowrap; font-weight: 600; display: inline-flex; align-items: center; gap: 3px; }
  .as-fill-demo { display: inline-block; width: 10px; height: 6px; background: var(--as-ink); border-radius: 1px; }
  .as-panel { border: 0.9pt solid var(--as-line); border-radius: 2px; margin-bottom: 5px; overflow: hidden; break-inside: avoid; }
  .as-panel-title { background: var(--as-soft); border-bottom: 0.7pt solid var(--as-line); padding: 2.5px 7px; font-size: 8.6pt; font-weight: 700; color: var(--as-ink); }
  .as-obj-matrix { display: grid; gap: 4px 6px; padding: 5px 6px; }
  .as-obj-matrix.cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .as-obj-matrix.cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .as-obj-group { border: 0.5pt solid var(--as-line); border-radius: 2px; padding: 3px 4px; background: #fff; }
  .as-obj-row { display: flex; align-items: center; gap: 4px; padding: 1.2px 0; font-size: 7.8pt; font-variant-numeric: tabular-nums; }
  .as-qno { font-weight: 700; min-width: 18px; color: var(--as-ink); }
  .as-bubbles { display: inline-flex; gap: 3px; font-family: "SFMono-Regular", Consolas, monospace; font-size: 7.4pt; letter-spacing: -0.3px; }
  .as-b { color: var(--as-line); }
  .as-fill-grid { display: grid; gap: 4px 10px; padding: 6px 8px; }
  .as-fill-grid.cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .as-fill-grid.cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .as-fill-grid.cols-1 { grid-template-columns: 1fr; }
  .as-fill-row { display: flex; align-items: flex-end; gap: 5px; font-size: 8.4pt; }
  .as-fill-row.full { grid-column: 1 / -1; align-items: center; }
  .as-fill-line { flex: 1; border-bottom: 0.8pt solid var(--as-line); height: 5.5mm; }
  .as-pts { font-size: 7.2pt; color: var(--as-muted); white-space: nowrap; }
  .as-subj-header { font-size: 8.8pt; font-weight: 700; color: var(--as-ink); background: var(--as-soft); border-left: 2.8pt solid var(--as-line); padding: 2px 6px; margin: 5px 0 4px; }
  .as-subj-box { border: 0.9pt solid var(--as-line); border-radius: 2px; margin-bottom: 5px; break-inside: avoid; overflow: hidden; }
  .as-subj-bar { display: flex; justify-content: space-between; align-items: center; padding: 2px 7px; background: var(--as-soft); border-bottom: 0.6pt solid var(--as-line); font-size: 8pt; font-weight: 700; color: var(--as-ink); }
  .as-subj-hint { font-weight: 400; font-size: 7.2pt; color: var(--as-muted); }
  .as-subj-body { padding: 3px 8px 6px; background: #fff; }
  .as-ruled-line { height: 8.5mm; border-bottom: 0.5pt dashed var(--as-line); opacity: 0.65; }
  .as-math-pad { width: 100%; background: #fff; }
  .as-essay-grid { padding: 4px; background: #fff; }
  .as-essay-row { position: relative; display: grid; border-top: 0.5pt solid var(--as-line); border-left: 0.5pt solid var(--as-line); border-bottom: 0.5pt solid var(--as-line); margin-bottom: 1.5mm; }
  .as-essay-row:last-child { margin-bottom: 0; }
  .as-essay-cell { height: 7.8mm; border-right: 0.45pt solid var(--as-line); }
  .as-essay-mark { position: absolute; right: 2px; bottom: -1.8mm; font-size: 6pt; color: var(--as-ink); background: #fff; padding: 0 2px; font-weight: 700; }
  .as-en-pad { padding: 6px 8px; background: #fff; }
`;function Pt(e,t){const s=Le(e,t),i=ie[s.paperSize]??ie.A4,{numbered:n,sectionsRender:a}=we(e,s.sectionNaming),r=s.paperSize==="A4_2UP_A5",d=ot(e,a,s,i,r),{typo:o,tighten:m}=d;if(r){const k=[],_=Pe(e,n,s,128),P=[..._.explanationBlocks,..._.listeningBlocks],z=_.answerBlocks.length>0||_.quickAnswerBlocks.length>0||_.blueprintBlocks.length>0||P.length>0;if(s.includeStudentPaper){const B=oe(d.singlePages,"",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,z);k.push(B.html)}if(_.answerBlocks.length>0){const B=le(_.answerBlocks,172),F=_.quickAnswerBlocks.length>0||_.blueprintBlocks.length>0||P.length>0;k.push(oe(B,"标准答题卡",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,F).html)}if(_.quickAnswerBlocks.length>0){const B=_.blueprintBlocks.length>0||P.length>0;k.push(oe([_.quickAnswerBlocks],"批改速查答案卡",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,B).html)}if(_.blueprintBlocks.length>0&&k.push(oe([_.blueprintBlocks],"双向细目表",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,P.length>0).html),P.length>0){const B=le(P,172);k.push(oe(B,"教师参考与讲解",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,!1).html)}const H=`${(1.5*m).toFixed(2)}mm`;return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${S(e.title)}</title>
<style>
  @page { size: 297mm 210mm; margin: 0; }
  :root {
    --blank-scale: ${s.blankScale};
    --essay-cell-mm: ${o.essayCellMm}mm;
    --en-four-mm: ${o.enFourLineMm}mm;
    --en-four-gap: ${o.enFourLineGapMm}mm;
    --short-line-mm: ${o.shortLineMm}mm;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; color: #1a1d21; font-family: ${o.fontFamily}; font-size: ${o.bodyPt}pt; line-height: ${o.lineHeight}; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .a4-2up-sheet { position: relative; width: 297mm; height: 209.2mm; display: grid; grid-template-columns: 148.5mm 148.5mm; overflow: hidden; background: #fff; }
  .a4-2up-sheet + .a4-2up-sheet { page-break-before: always; break-before: page; }
  .a4-2up-sheet.flip-180 { transform: rotate(180deg); transform-origin: center center; }
  .a5-slot { position: relative; width: 148.5mm; height: 209.2mm; overflow: hidden; }
  .cut-guide { position: absolute; left: 148.5mm; top: 0; bottom: 0; width: 0; border-left: 0.5pt dashed #cbd5e1; z-index: 5; pointer-events: none; }
  .a5-half { position: relative; z-index: 1; width: 100%; height: 100%; padding: 7.5mm 9mm 6mm 9mm; display: flex; flex-direction: column; justify-content: space-between; }
  .school-watermark { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; overflow: hidden; z-index: 10; }
  .school-watermark span { font-family: "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif; font-size: 28pt; font-weight: 700; letter-spacing: 0.14em; color: rgba(47, 93, 78, 0.075); transform: rotate(-24deg); white-space: nowrap; user-select: none; }
  .a5-body { flex: 1; min-height: 0; overflow: hidden; }
  .a5-footer { text-align: center; font-size: 7.2pt; color: #64748b; padding-top: 2mm; border-top: 0.4pt solid #e2e8f0; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .paper-header { text-align: center; border-bottom: 1.2pt solid #1e293b; padding-bottom: 3mm; margin-bottom: 3mm; }
  .paper-title { margin: 0; font-size: ${o.titlePt}pt; font-weight: 700; color: #0f172a; }
  .paper-sub { margin-top: 1.5mm; font-size: 7.8pt; color: #475569; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .student-meta { margin-top: 3mm; padding: 1.5mm 0 1mm; display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; font-size: 8.4pt; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .score-table { width: 100%; border-collapse: collapse; margin-top: 2mm; font-size: 7.2pt; }
  .score-table th, .score-table td { border: 0.6pt solid #334155; padding: 1px 2px; text-align: center; }
  .score-table th { background: #f8fafc; font-weight: 600; }
  .sec-title { font-size: ${o.secTitlePt}pt; font-weight: 700; padding: 1.5px 5px; background: #f1f5f9; border-left: 2.4pt solid #2f5d4e; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .sec-pts, .sec-tip { font-weight: 400; font-size: 7.6pt; color: #475569; }
  .group-box { border: 0.6pt solid #94a3b8; background: #fafaf9; padding: 4px 6px; margin: 1.5mm 0 2.5mm; border-radius: 2px; }
  .group-title { font-weight: 700; font-size: 8.6pt; color: #1f3a30; margin-bottom: 2px; }
  .group-passage { font-size: 8.5pt; line-height: 1.5; }
  .q-item { margin-bottom: ${H}; }
  .q-score { font-size: 7.6pt; color: #64748b; }
  .q-tag { display: inline-block; font-size: 7pt; padding: 0 3px; margin-right: 3px; border: 0.5pt solid #2f5d4e; color: #2f5d4e; border-radius: 2px; font-family: sans-serif; }
  .q-pack-grid { display: grid; gap: 1.6mm 4mm; margin-bottom: 1.8mm; }
  .q-pack-grid.cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .q-pack-grid.cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .q-pack-grid.cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .q-pack-grid.cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .q-pack-cell { display: grid; grid-template-columns: max-content minmax(0, 1fr); column-gap: 3px; align-items: baseline; }
  .q-pack-cell.no-item-no { display: block; }
  .q-pack-body { min-width: 0; }
  .q-inline-ans { display: inline-block; min-width: calc(13mm * var(--blank-scale, 1)); border-bottom: 0.6pt solid #475569; }
  .q-svg { margin: 1.5mm 0; text-align: center; }
  .q-svg svg { max-width: 100%; max-height: 24mm; height: auto; overflow: visible; }
  .q-svg svg.zh-scene-svg { max-height: 38mm; }
  .q-options { display: grid; gap: 2px 8px; padding-left: 1.4em; margin-top: 1.5px; }
  .q-options.cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .q-options.cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .q-options.cols-1 { grid-template-columns: 1fr; }
  .q-opt { font-size: ${o.optPt}pt; }
  .q-sorting-pool { display: flex; flex-wrap: wrap; gap: 3px; padding-left: 1.4em; margin: 1.5px 0; }
  .sort-chip { border: 0.5pt solid #64748b; border-radius: 2px; padding: 0.5px 4px; font-size: 7.8pt; }
  .q-write-line { border-bottom: 0.6pt solid #475569; height: 6mm; margin: 1.5px 0 2px 1.4em; }
  .q-write-line.short { width: 32mm; }
  .match-row { grid-template-columns: minmax(0, 1fr) 24mm minmax(0, 1fr); min-height: 7.2mm; }
  ${Ke}
  ${Qe}
  .exp-item { border: 0.5pt solid #cbd5e1; border-left: 2pt solid #2f5d4e; padding: 3px 6px; margin-bottom: 2mm; border-radius: 2px; }
  .exp-head { display: flex; justify-content: space-between; gap: 6px; font-weight: 700; font-size: 8.2pt; color: #0f172a; }
  .exp-ans { color: #2f5d4e; }
  .exp-line { font-size: 7.8pt; line-height: 1.38; color: #1e293b; }
  .exp-line.kp { font-weight: 600; color: #334155; }
  .exp-line.pitfall { color: #9a3412; }
  .exp-rubric { font-size: 7.3pt; color: #475569; }
  .listen-block { border: 0.5pt solid #94a3b8; padding: 4px 6px; background: #fafaf9; margin-bottom: 2mm; }
  .listen-head { font-weight: 700; color: #1f3a30; font-size: 8.2pt; }
  .listen-row { padding: 2px 0; border-bottom: 0.4pt dashed #cbd5e1; font-size: 8.2pt; }
  math { font-family: "Cambria Math", "STIX Two Math", serif; }
</style>
</head>
<body>
${s.schoolName?k.join("").replace(/<div class="a5-slot (left|right)">/g,`<div class="a5-slot $1"><div class="school-watermark" aria-hidden="true"><span>${S(s.schoolName)}</span></div>`):k.join("")}
</body>
</html>`}const p=i.heightMm<280,c=s.infoLayout==="left"?p?"学校：________ &nbsp; 班级：______ &nbsp; 姓名：______ &nbsp; 学号：____ &nbsp; …… 密 … 封 … 线 … 内 … 不 … 要 … 答 … 题 ……":"学校：____________ &nbsp; 班级：_______ &nbsp; 姓名：________ &nbsp; 学号：_____ &nbsp;&nbsp; ……… 密 …… 封 …… 线 …… 内 …… 不 …… 要 …… 答 …… 题 ………":"……… 密 …… 封 …… 线 …… 内 …… 不 …… 要 …… 答 …… 题 ………",M=i.widthMm-28,f=Ee({heightMm:i.heightMm,twoCol:!1},s,!1),l=Pe(e,n,s,M),b=[];s.includeStudentPaper&&(i.twoCol?d.twoColPages.forEach((k,_)=>{const P=k.headerBlocks.map(B=>B.html).join(""),z=k.leftBlocks.map(B=>B.html).join(""),H=k.rightBlocks.map(B=>B.html).join("");b.push({htmlBody:`${P}<div class="explicit-cols-2"><div class="explicit-col left">${z}</div><div class="explicit-col right">${H}</div></div>`,isTwoCol:!0,showSeal:s.showBindingLine&&_===0,label:`${e.title}`})}):d.singlePages.forEach((k,_)=>{b.push({htmlBody:k.map(P=>P.html).join(""),isTwoCol:!1,showSeal:s.showBindingLine&&_===0,label:`${e.title}`})})),s.scratch==="page"&&s.includeStudentPaper&&b.push({htmlBody:`<div class="anti-bleed-page"><div class="draft-title">演算与草稿区</div><div class="draft-sub">${S(e.title)} · 专用演算纸</div></div>`,isTwoCol:!1,showSeal:!1,label:"演算草稿页"});const $=(k,_)=>{if(k.length===0)return;const P=le(k,f);for(const z of P)b.push({htmlBody:z.map(H=>H.html).join(""),isTwoCol:!1,showSeal:!1,label:_})};$(l.answerBlocks,`${e.title} · 答题卡`),$(l.quickAnswerBlocks,`${e.title} · 速查答案卡`),$(l.blueprintBlocks,`${e.title} · 双向细目表`),$(l.explanationBlocks,`${e.title} · 参考答案与讲解`),$(l.listeningBlocks,`${e.title} · 英语听力原文`),s.includeExamSignoffSheet&&b.push({htmlBody:`<div style="font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#1e293b">
        <h2 style="text-align:center;font-size:15pt;margin:0 0 4px;color:#0f172a">${S(s.schoolName||"学校教务处")} · 学科命题质量三审备案表</h2>
        <div style="text-align:center;font-size:9.5pt;color:#475569;margin-bottom:12px">试卷名称：${S(e.title)} &nbsp;|&nbsp; 适用年级：${e.grade}年级 &nbsp;|&nbsp; 试题总量：${e.items.length} 题 &nbsp;|&nbsp; 建议时长：${e.duration} 分钟</div>
        <table style="width:100%;border-collapse:collapse;font-size:9.5pt">
          <tr><th style="border:0.8pt solid #475569;padding:7px;background:#f8fafc;width:22%">核查维度</th><th style="border:0.8pt solid #475569;padding:7px;background:#f8fafc">命题质量与课标合规自查要点</th><th style="border:0.8pt solid #475569;padding:7px;background:#f8fafc;width:20%">自评结论</th></tr>
          <tr><td style="border:0.8pt solid #475569;padding:7px;font-weight:600">课标与学段边界</td><td style="border:0.8pt solid #475569;padding:7px">严格依据2022版义务教育课程标准命题，无跨学段超纲题、偏题、怪题及机械记忆凑数题。</td><td style="border:0.8pt solid #475569;padding:7px;text-align:center">□ 合规 &nbsp; □ 需修订</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:7px;font-weight:600">情境与素养导向</td><td style="border:0.8pt solid #475569;padding:7px">贴近学生生活、科技与传统文化情境，兼顾基础巩固、应用迁移与思维探究梯度。</td><td style="border:0.8pt solid #475569;padding:7px;text-align:center">□ 合规 &nbsp; □ 需修订</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:7px;font-weight:600">科学性与版面规范</td><td style="border:0.8pt solid #475569;padding:7px">题干表述准确、设问无歧义、参考答案经独立重做验算无误，字号行距符合近视防控卫生要求。</td><td style="border:0.8pt solid #475569;padding:7px;text-align:center">□ 合规 &nbsp; □ 需修订</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:12px 7px;font-weight:600">一审（学科备课组）</td><td colspan="2" style="border:0.8pt solid #475569;padding:12px 7px">审核意见：________________________________________________<br/><br/>命题人签字：______________ &nbsp;&nbsp;&nbsp; 备课组长签字：______________ &nbsp;&nbsp;&nbsp; 日期：____年__月__日</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:12px 7px;font-weight:600">二审（教研组/教导处）</td><td colspan="2" style="border:0.8pt solid #475569;padding:12px 7px">复审意见：________________________________________________<br/><br/>教导主任签字：______________ &nbsp;&nbsp;&nbsp; 日期：____年__月__日</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:12px 7px;font-weight:600">三审（分管教学副校长）</td><td colspan="2" style="border:0.8pt solid #475569;padding:12px 7px">终审批准付印意见：________________________________________<br/><br/>审定人签字：______________ &nbsp;&nbsp;&nbsp; 日期：____年__月__日</td></tr>
        </table>
      </div>`,isTwoCol:!1,showSeal:!1,label:`${e.title} · 命题三审备案表`});const u=s.schoolName?`<div class="school-watermark" aria-hidden="true"><span>${S(s.schoolName)}</span></div>`:"",C=b.length,y=b.map((k,_)=>{const P=k.showSeal?`<div class="seal-gutter"><span>${c}</span></div>`:"",z=s.pageNumber?`<footer class="sheet-page-foot">${S(k.label)} · 第 ${_+1} 页 / 共 ${C} 页</footer>`:"";return`<section class="print-sheet ${k.showSeal?"with-seal":""}">
        ${u}
        <div class="print-sheet-inner">
          ${P}
          <div class="sheet-main">${k.htmlBody}</div>
        </div>
        ${z}
      </section>`}).join(""),w=s.density==="ultra"?"7.5mm 10.5mm 6.5mm 10.5mm":s.density==="compact"?"8.5mm 12mm 7mm 12mm":"10.5mm 13.5mm 8mm 13.5mm",q=s.density==="ultra"?"26mm":s.density==="compact"?"33mm":"42mm",j=s.density==="ultra"?"44mm":s.density==="compact"?"54mm":"64mm",x=`${((s.density==="ultra"?3.5:s.density==="compact"?5.5:8.5)*m).toFixed(1)}px`,g=(i.heightMm-.8).toFixed(1),h=Math.max(150,i.heightMm-32);return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${S(e.title)}</title>
<style>
  @page { size: ${i.cssPage}; margin: 0; }
  :root {
    --blank-scale: ${s.blankScale};
    --essay-cell-mm: ${o.essayCellMm}mm;
    --en-four-mm: ${o.enFourLineMm}mm;
    --en-four-gap: ${o.enFourLineGapMm}mm;
    --short-line-mm: ${o.shortLineMm}mm;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; color: #1a1d21; font-family: ${o.fontFamily}; font-size: ${o.bodyPt}pt; line-height: ${o.lineHeight}; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .print-sheet {
    position: relative;
    width: ${i.widthMm}mm;
    min-height: ${g}mm;
    padding: ${w};
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: #fff;
  }
  .print-sheet + .print-sheet { page-break-before: always; break-before: page; }
  .school-watermark { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; overflow: hidden; z-index: 10; }
  .school-watermark span { font-family: "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif; font-size: 38pt; font-weight: 700; letter-spacing: 0.16em; color: rgba(47, 93, 78, 0.075); transform: rotate(-24deg); white-space: nowrap; user-select: none; }
  .print-sheet-inner { position: relative; z-index: 1; flex: 1; display: flex; gap: 5mm; min-height: 0; }
  .sheet-page-foot {
    position: relative;
    z-index: 1;
    margin-top: 2.5mm;
    padding-top: 1.8mm;
    border-top: 0.4pt solid #e2e8f0;
    text-align: center;
    font-size: 7.8pt;
    color: #64748b;
    font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
  }
  .anti-bleed-page { height: 220mm; border: 0.8pt dashed #cbd5e1; border-radius: 4mm; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #94a3b8; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .draft-title { font-size: 14pt; font-weight: 700; margin-bottom: 4mm; }
  .draft-sub { font-size: 9pt; }
  .seal-gutter { width: 12mm; flex: 0 0 12mm; max-height: ${h}mm; overflow: hidden; border-right: 1px dashed #991b1b; display: flex; align-items: center; justify-content: center; writing-mode: vertical-rl; text-orientation: mixed; font-size: ${p?"7.2pt":"7.8pt"}; color: #475569; letter-spacing: ${p?"0.4px":"0.8px"}; padding: 3mm 2mm 3mm 0; white-space: nowrap; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .sheet-main { flex: 1; min-width: 0; }
  .explicit-cols-2 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: 10mm; align-items: start; }
  .explicit-col { min-width: 0; }
  .explicit-col.right { border-left: 0.6pt solid #cbd5e1; padding-left: 5mm; margin-left: -5mm; }
  .paper-header { text-align: center; border-bottom: 1.4pt solid #1e293b; padding-bottom: 2.5mm; margin-bottom: 3.5mm; }
  .paper-header.compact { padding-bottom: 2mm; margin-bottom: 2.8mm; }
  .paper-title { margin: 0; font-size: ${o.titlePt}pt; font-weight: 700; letter-spacing: 0.6px; color: #0f172a; }
  .paper-sub { margin-top: 1.5mm; font-size: 8.8pt; color: #475569; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .student-meta { margin: 3mm 0 1mm; padding: 1mm 0; display: flex; justify-content: center; flex-wrap: nowrap; gap: 8mm; font-size: 10pt; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; color: #1e293b; }
  .score-table { width: 100%; border-collapse: collapse; margin-top: 2.5mm; font-size: 8.4pt; }
  .score-table th, .score-table td { border: 0.7pt solid #334155; padding: 2.5px 4px; text-align: center; }
  .score-table th { background: #f8fafc; font-weight: 600; }
  .sec-title { font-size: ${o.secTitlePt}pt; font-weight: 700; padding: 2px 7px; background: #f1f5f9; border-left: 3pt solid #2f5d4e; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .sec-pts, .sec-tip { font-weight: 400; font-size: 8.8pt; color: #475569; }
  .group-box { border: 0.7pt solid #94a3b8; background: #fafaf9; padding: 6px 9px; margin: 5px 0 7px; border-radius: 3px; break-inside: avoid; }
  .group-title { font-weight: 700; font-size: 9.8pt; color: #1f3a30; margin-bottom: 3.5px; }
  .group-passage { font-size: ${Math.max(9.5,o.bodyPt-.5).toFixed(1)}pt; line-height: 1.62; }
  .q-item { margin-bottom: ${x}; break-inside: avoid; page-break-inside: avoid; }
  .q-score { font-size: 8.4pt; color: #64748b; white-space: nowrap; }
  .q-tag { display: inline-block; font-size: 7.8pt; padding: 0 4px; margin-right: 4px; border: 0.6pt solid #2f5d4e; color: #2f5d4e; border-radius: 2px; font-family: "PingFang SC", sans-serif; vertical-align: 0.5px; }
  .q-pack-grid { display: grid; gap: 4px 12px; margin-bottom: 6px; break-inside: avoid; }
  .q-pack-grid.vert-grid { gap: 8px 14px; margin-bottom: 8px; }
  .q-pack-grid.cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .q-pack-grid.cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .q-pack-grid.cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .q-pack-grid.cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .q-pack-cell { display: grid; grid-template-columns: max-content minmax(0, 1fr); column-gap: 4px; align-items: baseline; }
  .q-pack-cell.no-item-no { display: block; }
  .q-pack-body { min-width: 0; }
  .q-inline-ans { display: inline-block; min-width: calc(18mm * var(--blank-scale, 1)); border-bottom: 0.7pt solid #475569; }
  .q-svg { margin: 4px 0; text-align: center; }
  .q-svg svg { max-width: 100%; max-height: ${q}; height: auto; overflow: visible; }
  .q-svg svg.zh-scene-svg { max-height: ${j}; }
  .q-options { display: grid; gap: 3px 12px; padding-left: 1.6em; margin-top: 3px; }
  .q-options.cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .q-options.cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .q-options.cols-1 { grid-template-columns: 1fr; }
  .q-opt { font-size: ${o.optPt}pt; }
  .muted { color: #64748b; font-size: 8.4pt; }
  .q-sorting-pool { display: flex; flex-wrap: wrap; gap: 5px; padding-left: 1.6em; margin: 3px 0 4px; }
  .sort-chip { border: 0.6pt solid #64748b; border-radius: 2px; padding: 1.5px 6px; font-size: 9pt; }
  .q-write-line { border-bottom: 0.75pt solid #475569; height: 7.5mm; margin: 2px 0 4px 1.6em; }
  .q-write-line.short { width: 38mm; }
  ${Ke}
  ${Qe}
  .exp-item { border: 0.6pt solid #cbd5e1; border-left: 2.5pt solid #2f5d4e; padding: 4px 8px; margin-bottom: 5px; border-radius: 2px; break-inside: avoid; }
  .exp-head { display: flex; justify-content: space-between; gap: 10px; font-weight: 700; font-size: 9.2pt; margin-bottom: 2px; color: #0f172a; }
  .exp-ans { color: #2f5d4e; }
  .exp-line { font-size: 8.8pt; line-height: 1.46; color: #1e293b; }
  .exp-line.kp { color: #334155; font-weight: 600; }
  .exp-line.pitfall { color: #9a3412; }
  .exp-rubric { margin-top: 2px; font-size: 8.2pt; color: #475569; }
  .listen-block { border: 0.6pt solid #94a3b8; padding: 5px 8px; background: #fafaf9; margin-bottom: 5px; break-inside: avoid; }
  .listen-head { font-weight: 700; color: #1f3a30; margin-bottom: 2px; }
  .listen-row { padding: 2.5px 0; border-bottom: 0.4pt dashed #cbd5e1; }
  math { font-family: "Cambria Math", "STIX Two Math", serif; }
</style>
</head>
<body>
${y}
</body>
</html>`}function he(e,t,s){return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${S(e)}</title>
<style>
  @page { size: 297mm 210mm; margin: 0; }
  ${ge}
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; width: 297mm; height: 210mm; overflow: hidden; background: #fff; color: #1e293b; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ws-2up-sheet { position: relative; width: 297mm; height: 210mm; display: grid; grid-template-columns: 148.5mm 148.5mm; overflow: hidden; background: #fff; }
  .ws-half { width: 148.5mm; height: 210mm; padding: 7.5mm 9mm; overflow: hidden; }
  .ws-cut { position: absolute; left: 148.5mm; top: 0; bottom: 0; border-left: 0.5pt dashed #cbd5e1; pointer-events: none; }
  ${s}
</style>
</head>
<body>
  <div class="ws-2up-sheet">
    <div class="ws-half">${t}</div>
    <div class="ws-cut"></div>
    <div class="ws-half">${t}</div>
  </div>
</body>
</html>`}function _e(e,t,s){return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${S(e)}</title>
<style>
  @page { size: 210mm 297mm; margin: 0; }
  ${ge}
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; width: 210mm; min-height: 297mm; background: #fff; color: #1e293b; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ws-a4-sheet { width: 210mm; min-height: 297mm; padding: 12mm 14mm; background: #fff; }
  ${s}
</style>
</head>
<body><div class="ws-a4-sheet">${t}</div></body>
</html>`}function Ve(e,t,s,i){return Array.isArray(e)&&e.length>0?`<svg class="hz-vec-glyph" viewBox="0 0 1024 1024" aria-hidden="true"><g transform="translate(0, 900) scale(1, -1)">${e.map(a=>`<path d="${S(a)}" fill="${t}"/>`).join("")}</g></svg>`:`<span class="${i}">${S(s)}</span>`}function jt(e){const t=!!e.a5TwoUp,s=e.gridType??"tian",i=s==="mi"||s==="huigong"||s==="pinyin-tian"?s:"tian",n=i==="pinyin-tian",a=t?8:9,r=Math.max(1,Math.min(a-1,e.traceCount??(t?2:3))),d=a-r,o=i==="mi"?"tzg-lg mzg":i==="huigong"?"tzg-lg hgg":"tzg-lg",m=(g,h=!1)=>`<span class="py-track">${ue(g,{faint:h,framed:!0})}</span>`,p=e.mode==="copybook"?e.chars.slice(0,t?n?8:10:n?10:12).map(g=>{const h=g.radical?`${g.radical}部`:"",k=g.strokes?`${g.strokes}画`:"",_=[h,k].filter(Boolean).join("·"),P=Array.isArray(g.words)&&g.words.length>0?g.words.slice(0,2).join(" "):"",z=Ve(g.glyphPaths,"#b91c1c",g.char,"hz-big-txt"),H=Ve(g.glyphPaths,"#cbd5e1",g.char,"tzg-trace-lg"),B=F=>{const A=F==="trace"?`<span class="${o}">${H}</span>`:`<span class="${o}"></span>`;return n?`<span class="py-tian-cell">${m(F==="trace"?g.pinyin??"":"",F==="trace")}${A}</span>`:A};return`<div class="hz-row">
              <div class="hz-sample">
                <div class="hz-py">${ue(g.pinyin??"",{framed:!1})}</div>
                <div class="hz-big">${z}</div>
                ${_?`<div class="hz-sub">${S(_)}</div>`:""}
                ${P?`<div class="hz-words">${S(P)}</div>`:""}
              </div>
              <div class="hz-boxes">
                ${Array.from({length:r}).map(()=>B("trace")).join("")}
                ${Array.from({length:d}).map(()=>B("empty")).join("")}
              </div>
            </div>`}).join(""):`<div class="dict-grid">${e.chars.slice(0,t?16:24).map(g=>{const h=g.word||g.char,k=Array.from(h),_=Math.max(2,k.length),P=(g.pinyin||"").trim(),z=P?P.split(/\s+/).filter(Boolean):[],H=Array.from({length:_}).map((B,F)=>{const A=z[F]??"";return`<div class="dict-char-col"><span class="dict-char-py">${ue(A,{framed:!0})}</span><span class="${o}"></span></div>`}).join("");return`<div class="dict-item${_>=4?" is-long":""}">
              <div class="dict-chars">${H}</div>
            </div>`}).join("")}</div>`,c=e.subtitle?`<div class="ws-sub">${S(e.subtitle)}</div>`:"",M=t?n?"11.2mm":"12.0mm":n?"13.6mm":"14.8mm",f=t?"10.6mm":"13.2mm",l=t?"5.6mm":"6.8mm",b=t?"5.8mm":"7.2mm",$=t?"5.3mm":"6.6mm",u=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><line x1="50" y1="0" x2="50" y2="100" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/><line x1="0" y1="50" x2="100" y2="50" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/></svg>'),C=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><line x1="0" y1="0" x2="100" y2="100" stroke="#f5a5a5" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="100" y1="0" x2="0" y2="100" stroke="#f5a5a5" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="50" y1="0" x2="50" y2="100" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/><line x1="0" y1="50" x2="100" y2="50" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/></svg>'),y=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><line x1="50" y1="0" x2="50" y2="100" stroke="#e57373" stroke-width="1.4" stroke-dasharray="5,4"/><line x1="0" y1="50" x2="100" y2="50" stroke="#e57373" stroke-width="1.4" stroke-dasharray="5,4"/><rect x="24" y="20" width="52" height="60" fill="none" stroke="#d97777" stroke-width="1.4" stroke-dasharray="4,3"/></svg>'),w=`url("data:image/svg+xml,${u}") center / 100% 100% no-repeat`,q=`url("data:image/svg+xml,${C}") center / 100% 100% no-repeat`,j=`url("data:image/svg+xml,${y}") center / 100% 100% no-repeat`,v=`
    .ws-body { font-family: ${se}, "Kaiti SC", "KaiTi", "STKaiti", "Noto Serif SC", serif; color: #1e293b; }
    h1 { text-align: center; font-size: ${t?"12pt":"15.5pt"}; margin: 0 0 2px; letter-spacing: 0.5px; color: #0f172a; }
    .ws-sub { text-align: center; font-size: ${t?"7.5pt":"9pt"}; color: #475569; margin-bottom: 3px; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
    .meta { text-align: center; font-size: ${t?"7.6pt":"9.2pt"}; color: #475569; padding-bottom: 5px; border-bottom: 1.1pt solid #1e293b; margin-bottom: ${t?"6px":"11px"}; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
    .hz-row { display: flex; align-items: center; gap: ${t?"2.2mm":"3.6mm"}; margin-bottom: ${t?"2.0mm":"2.8mm"}; padding-bottom: ${t?"1.3mm":"1.8mm"}; border-bottom: 0.4pt dashed #e2e8f0; break-inside: avoid; }
    .hz-row:last-child { border-bottom: none; }
    .hz-sample { width: ${t?"22mm":"28mm"}; flex: 0 0 ${t?"22mm":"28mm"}; text-align: center; display: flex; flex-direction: column; align-items: center; }
    .hz-py { width: ${t?"13.6mm":"17.2mm"}; height: ${t?"6.4mm":"8.0mm"}; line-height: 0; margin-bottom: 0.3mm; }
    .hz-big { width: ${t?"9.2mm":"11.8mm"}; height: ${t?"9.2mm":"11.8mm"}; display: inline-flex; align-items: center; justify-content: center; margin: 0.3mm 0; }
    .hz-big-txt { font-size: ${t?"8.8mm":"11.4mm"}; line-height: 1.05; color: #b91c1c; font-weight: 700; }
    .hz-vec-glyph { width: 84%; height: 84%; display: block; }
    .hz-big .hz-vec-glyph { width: 96%; height: 96%; }
    .hz-sub { font-size: ${t?"6.2pt":"7.4pt"}; color: #64748b; font-family: "PingFang SC", sans-serif; line-height: 1.15; }
    .hz-words { font-size: ${t?"6.2pt":"7.4pt"}; color: #475569; font-family: "PingFang SC", sans-serif; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
    .hz-boxes { display: flex; gap: ${t?"1.1mm":"1.4mm"}; flex-wrap: nowrap; align-items: flex-end; }
    .py-tian-cell { display: inline-flex; flex-direction: column; align-items: stretch; width: ${M}; }
    .py-track { display: block; width: ${M}; height: ${l}; line-height: 0; margin-bottom: -0.35mm; position: relative; z-index: 1; }
    .tzg-lg { position: relative; display: inline-flex; align-items: center; justify-content: center; width: ${M}; height: ${M}; border: 0.85pt solid #b91c1c; background: ${w}; box-sizing: border-box; }
    .tzg-lg.mzg { background: ${q}; }
    .tzg-lg.hgg { background: ${j}; }
    .tzg-trace-lg { font-size: ${t?"9.0mm":"11.2mm"}; color: #cbd5e1; line-height: 1; }
    .dict-grid { display: grid; grid-template-columns: repeat(${t?2:3}, minmax(0, 1fr)); gap: ${t?"7px 8px":"13px 12px"}; }
    .dict-item { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; break-inside: avoid; padding: 2px 0; }
    .dict-chars { display: inline-flex; align-items: flex-end; justify-content: center; gap: ${t?"1.1mm":"1.6mm"}; }
    .dict-char-col { display: inline-flex; flex-direction: column; align-items: center; width: ${M}; flex: 0 0 auto; }
    .dict-char-py { display: block; width: ${M}; height: ${b}; line-height: 0; margin-bottom: -0.35mm; position: relative; z-index: 1; }
    .dict-item.is-long .dict-chars { gap: ${t?"0.8mm":"1.2mm"}; }
    .dict-item.is-long .dict-char-col { width: ${f}; }
    .dict-item.is-long .tzg-lg { width: ${f}; height: ${f}; }
    .dict-item.is-long .dict-char-py { width: ${f}; height: ${$}; }
  `,x=`<div class="ws-body">
    <h1>${S(e.title)}</h1>
    ${c}
    <div class="meta">班级：________ &nbsp; 姓名：________ &nbsp; 日期：__月__日 &nbsp; 评价：☆☆☆☆☆</div>
    ${p}
  </div>`;return t?he(e.title,x,v):_e(e.title,x,v)}function Ht(e){const t=!!e.a5TwoUp,s=e.words.slice(0,t?16:24),i=s.map((r,d)=>`<div class="en-row">
        <div class="en-cue">
          <b>${d+1}.</b>
          ${e.mode==="copy"?`<span class="en-word">${S(r.word)}</span>`:""}
          <span class="en-zh">${S(r.meaning)}</span>
        </div>
        <div class="en-four-line">
          <span></span><span></span><span></span><span></span>
          ${e.mode==="copy"?`<em class="trace-word">${S(r.word)}</em>`:""}
        </div>
      </div>`).join(""),n=`
    .ws-body { font-family: "PingFang SC", "Microsoft YaHei", sans-serif; color: #1e293b; }
    h1 { text-align: center; font-size: ${t?"12pt":"15pt"}; margin: 0 0 4px; }
    .meta { text-align: center; font-size: ${t?"7.8pt":"9.5pt"}; color: #475569; padding-bottom: 5px; border-bottom: 1pt solid #1e293b; margin-bottom: ${t?"7px":"12px"}; }
    .en-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: ${t?"6px 10px":"10px 16px"}; }
    .en-row { break-inside: avoid; }
    .en-cue { font-size: ${t?"8.2pt":"10pt"}; margin-bottom: 2px; display: flex; gap: 4px; align-items: baseline; }
    .en-word { font-family: Georgia, serif; font-weight: 700; color: #2f5d4e; }
    .en-zh { color: #334155; }
    .en-four-line { position: relative; height: ${t?"8.5mm":"11mm"}; display: flex; flex-direction: column; justify-content: space-between; }
    .en-four-line span { display: block; border-top: 0.6pt solid #94a3b8; }
    .en-four-line span:nth-child(3) { border-top-color: #dc2626; }
    .trace-word { position: absolute; left: 3px; top: 1mm; font-family: "Comic Sans MS", Georgia, serif; font-style: normal; font-size: ${t?"10.5pt":"13pt"}; color: #cbd5e1; letter-spacing: 0.8px; }
  `,a=`<div class="ws-body">
    <h1>${S(e.title)}</h1>
    <div class="meta">Class: _______ &nbsp; Name: _________ &nbsp; Score: ____ / ${s.length}</div>
    <div class="en-grid">${i}</div>
  </div>`;return t?he(e.title,a,n):_e(e.title,a,n)}function qt(e){const s=e.replace(/=/g,"").trim().match(/^(\d+(?:\.\d+)?)\s*([+\-×÷])\s*(\d+(?:\.\d+)?)$/);if(!s)return'<div class="drill-work"></div>';const[,i,n,a]=s;if(n==="÷")return`<div class="drill-vert-area">
      <div class="ld-box">
        <div class="ld-quotient"></div>
        <div class="ld-row">
          <span class="ld-divisor">${S(a)}</span>
          <span class="ld-bracket">${S(i)}</span>
        </div>
        <div class="ld-scratch"></div>
      </div>
    </div>`;const[r,d=""]=i.split("."),[o,m=""]=a.split("."),p=i.includes(".")||a.includes("."),c=Math.max(r.length,o.length),M=Math.max(d.length,m.length),f=($,u)=>{const C=" ".repeat(Math.max(0,c-$.length))+$;return p?`${C}.${u.padEnd(M," ")}`:C},l=f(r,d),b=f(o,m);return`<div class="drill-vert-area">
    <div class="vc-stack">
      <div class="vc-row"><span class="vc-op"></span><span class="vc-num">${S(l)}</span></div>
      <div class="vc-row"><span class="vc-op">${S(n)}</span><span class="vc-num">${S(b)}</span></div>
      <div class="vc-rule"></div>
      <div class="vc-ans-space"></div>
    </div>
  </div>`}function Bt(e,t="#2f5d4e"){const s=String(e??"").trim();return/^#[0-9a-fA-F]{3,8}$/.test(s)?s:t}function Tt(e,t){return`<svg class="drill-scaffold-svg make10" viewBox="0 0 210 104" width="100%" aria-hidden="true">
    <text x="26" y="26" text-anchor="middle" font-size="18" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${e.a}</text>
    <text x="58" y="25" text-anchor="middle" font-size="17" font-weight="700" fill="#475569">+</text>
    <text x="90" y="26" text-anchor="middle" font-size="18" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${e.b}</text>
    <text x="122" y="25" text-anchor="middle" font-size="17" font-weight="700" fill="#475569">=</text>
    <rect x="142" y="7" width="38" height="26" rx="4" fill="#fff" stroke="${t}" stroke-width="1.35"/>
    <!-- Split b into left & right boxes -->
    <line x1="90" y1="33" x2="72" y2="52" stroke="${t}" stroke-width="1.2"/>
    <line x1="90" y1="33" x2="108" y2="52" stroke="${t}" stroke-width="1.2"/>
    <rect x="57" y="52" width="28" height="22" rx="3.5" fill="#fff" stroke="${t}" stroke-width="1.15"/>
    <rect x="95" y="52" width="28" height="22" rx="3.5" fill="#fff" stroke="${t}" stroke-width="1.15"/>
    <!-- Hook a and left split box down to 10 -->
    <path d="M 26 34 L 26 88 L 71 88 L 71 74" fill="none" stroke="${t}" stroke-width="1.15" stroke-dasharray="3 2"/>
    <rect x="35" y="77" width="28" height="22" rx="11" fill="#fff" stroke="${t}" stroke-width="1.2"/>
    <text x="49" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="${t}">10</text>
  </svg>`}function Lt(e,t){return`<svg class="drill-scaffold-svg break10" viewBox="0 0 216 106" width="100%" aria-hidden="true">
    <text x="44" y="26" text-anchor="middle" font-size="18" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${e.minuend}</text>
    <text x="82" y="25" text-anchor="middle" font-size="17" font-weight="700" fill="#475569">−</text>
    <text x="114" y="26" text-anchor="middle" font-size="18" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${e.subtrahend}</text>
    <text x="144" y="25" text-anchor="middle" font-size="17" font-weight="700" fill="#475569">=</text>
    <rect x="162" y="7" width="38" height="26" rx="4" fill="#fff" stroke="${t}" stroke-width="1.35"/>
    <!-- Split minuend into ones (left) & 10 (right) -->
    <line x1="44" y1="33" x2="26" y2="52" stroke="${t}" stroke-width="1.2"/>
    <line x1="44" y1="33" x2="64" y2="52" stroke="${t}" stroke-width="1.2"/>
    <rect x="12" y="52" width="28" height="22" rx="3.5" fill="#fff" stroke="${t}" stroke-width="1.15"/>
    <rect x="50" y="52" width="28" height="22" rx="3.5" fill="#fff" stroke="${t}" stroke-width="1.15"/>
    <!-- Hook 10-box and subtrahend down to difference box -->
    <path d="M 64 74 L 64 90 L 114 90 L 114 34" fill="none" stroke="${t}" stroke-width="1.15" stroke-dasharray="3 2"/>
    <rect x="76" y="79" width="28" height="22" rx="3.5" fill="#fff" stroke="${t}" stroke-width="1.2"/>
  </svg>`}function Ft(e,t){const s=e.blankPos==="top"?"":String(e.top),i=e.blankPos==="left"?"":String(e.left),n=e.blankPos==="right"?"":String(e.right);return`<svg class="drill-scaffold-svg split" viewBox="0 0 116 86" width="100%" aria-hidden="true">
    <rect x="40" y="4" width="36" height="26" rx="13" fill="${s?"#f8faf9":"#fff"}" stroke="${t}" stroke-width="${s?"1.2":"1.6"}"/>
    ${s?`<text x="58" y="22" text-anchor="middle" font-size="16" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${s}</text>`:""}
    <line x1="50" y1="30" x2="29" y2="52" stroke="${t}" stroke-width="1.25"/>
    <line x1="66" y1="30" x2="87" y2="52" stroke="${t}" stroke-width="1.25"/>
    <rect x="11" y="52" width="36" height="26" rx="4" fill="${i?"#f8faf9":"#fff"}" stroke="${t}" stroke-width="${i?"1.2":"1.6"}"/>
    ${i?`<text x="29" y="70" text-anchor="middle" font-size="16" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${i}</text>`:""}
    <rect x="69" y="52" width="36" height="26" rx="4" fill="${n?"#f8faf9":"#fff"}" stroke="${t}" stroke-width="${n?"1.2":"1.6"}"/>
    ${n?`<text x="87" y="70" text-anchor="middle" font-size="16" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${n}</text>`:""}
  </svg>`}function Se(e,t){var M,f;const{twoUp:s,accent:i,showFooterKey:n}=t,a=e.category==="vertical"||e.layoutStyle==="vertical",r=e.oralType==="make10"||e.oralType==="break10"||e.oralType==="split",d=e.items.map(l=>{var C,y,w;if(((C=l.visualMeta)==null?void 0:C.kind)==="make10")return`<div class="drill-cell scaffold-card">
          <span class="drill-badge">${l.index}</span>
          ${Tt(l.visualMeta,i)}
        </div>`;if(((y=l.visualMeta)==null?void 0:y.kind)==="break10")return`<div class="drill-cell scaffold-card">
          <span class="drill-badge">${l.index}</span>
          ${Lt(l.visualMeta,i)}
        </div>`;if(((w=l.visualMeta)==null?void 0:w.kind)==="split")return`<div class="drill-cell split-card">
          <span class="drill-badge">${l.index}</span>
          ${Ft(l.visualMeta,i)}
        </div>`;if(e.category==="equation")return`<div class="drill-cell equation">
          <div class="drill-head"><span class="drill-no">${l.index}.</span> <span class="drill-expr">${N(l.expression)}</span></div>
          <div class="drill-work"></div>
        </div>`;if(a&&/^[0-9.\s]+[+\-−×÷][0-9.\s]+=?$/.test(l.expression.trim()))return`<div class="drill-cell vertical">
          <div class="drill-head"><span class="drill-no">${l.index}.</span> <span class="drill-expr">${N(l.expression)}</span></div>
          ${qt(l.expression)}
        </div>`;const b=e.showItemNumbers!==!1,$=l.oralType==="compare"||l.oralType==="fill"||l.expression.includes("○")||l.expression.includes("( )"),u=N(l.expression.replace(/\(\s*\)/g,"（　　）"));return`<div class="drill-cell oral">
        ${b?`<span class="drill-no">${l.index}.</span>`:""}
        <span class="drill-expr">${u}</span>
        ${$?"":'<span class="drill-blank"></span>'}
      </div>`}).join(""),o=(M=e.className)!=null&&M.trim()?`<span class="meta-val">${S(e.className.trim())}</span>`:'<span class="meta-line"></span>',m=(f=e.studentName)!=null&&f.trim()?`<span class="meta-val">${S(e.studentName.trim())}</span>`:'<span class="meta-line"></span>',p=e.totalPages&&e.totalPages>1?`<span class="page-pill">第 ${e.pageNumber??1} / ${e.totalPages} 份</span>`:"",c=n&&!s?`<div class="key-box">
          <div class="key-title">参考答案（打印后可沿虚线裁开）</div>
          <div class="key-grid">${e.items.map(l=>`<span><b>${l.index}.</b> ${N(l.answer,!1,{glueTrailingBracket:!1})}</span>`).join("")}</div>
        </div>`:"";return`<div class="ws-body${r?" is-scaffold":""}">
    <div class="ws-head-row">
      <h1>${S(e.title)}</h1>
      ${p}
    </div>
    <div class="meta">
      <span>班级：${o}</span>
      <span>姓名：${m}</span>
      <span>日期：<span class="meta-line sm"></span></span>
      <span>限时：${e.estimatedMinutes} 分</span>
      <span>对题：___ / ${e.items.length}</span>
    </div>
    <div class="drill-grid">${d}</div>
    ${c}
  </div>`}function lt(e,t={}){const s=e.length>0?e:[],i=s[0];if(!i)return _e("口算练习单","<p>暂无题目</p>","");const n=!!t.a5TwoUp,a=n||t.orientation==="landscape",r=Bt(t.lineColor??i.lineColor,"#2f5d4e"),d=t.printPreset??"footer_answer_strip",o=i.category==="vertical"||i.layoutStyle==="vertical",m=i.oralType==="make10"||i.oralType==="break10",p=i.oralType==="split",c=i.cols??(m?2:p?4:3),M=n?Math.min(c,p?3:2):c,f=i.items.length,l=!o&&!m&&!p&&f>=60,b=!o&&!m&&!p&&f>=90,$=`
    .ws-body { font-family: ${se}, "Noto Serif SC", "Songti SC", "SimSun", serif; color: #0f172a; }
    .ws-head-row { position: relative; display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 4px; }
    h1 { text-align: center; font-size: ${n?"11.8pt":"15pt"}; margin: 0; color: #162420; letter-spacing: 0.03em; }
    .page-pill { font-family: "PingFang SC", sans-serif; font-size: 8.2pt; font-weight: 700; color: ${r}; border: 0.8pt solid ${r}; border-radius: 99px; padding: 1px 7px; white-space: nowrap; }
    .meta { display: flex; flex-wrap: wrap; justify-content: center; gap: ${n?"4px 8px":"4px 14px"}; font-size: ${n?"7.8pt":"9.4pt"}; color: #334155; padding-bottom: 5px; border-bottom: 1.2pt solid ${r}; margin-bottom: ${n?"7px":l?"8px":"11px"}; font-family: "PingFang SC", "Noto Sans SC", sans-serif; }
    .meta-line { display: inline-block; min-width: ${n?"14mm":"22mm"}; border-bottom: 0.75pt solid #475569; height: 1em; vertical-align: bottom; }
    .meta-line.sm { min-width: ${n?"12mm":"18mm"}; }
    .meta-val { font-weight: 700; color: #0f172a; padding: 0 4px; border-bottom: 0.75pt solid ${r}; }
    .drill-grid {
      display: grid;
      grid-template-columns: repeat(${M}, minmax(0, 1fr));
      gap: ${m?n?"5px 7px":"5.5px 10px":p?n?"5px 7px":"8px 10px":o?n?"7px 9px":"10px 12px":b?"4px 10px":l?"6px 12px":n?"6px 10px":"10px 14px"};
    }
    .drill-cell { font-size: ${n?"9.2pt":b?"9.6pt":l?"10.4pt":"11.4pt"}; break-inside: avoid; }
    .drill-cell.oral { display: flex; align-items: baseline; gap: 4px; padding: ${b?"1.5px 0":"2.5px 0"}; }
    .drill-cell.vertical, .drill-cell.equation { border: 0.6pt dashed ${r}88; border-radius: 4px; padding: ${n?"4px 6px":"6px 8px"}; }
    .drill-cell.scaffold-card, .drill-cell.split-card {
      position: relative;
      border: 0.7pt solid ${r}44;
      border-radius: 6px;
      padding: ${n?"3px 5px 2px":"3.5px 7px 2px"};
      background: #fff;
    }
    .drill-badge {
      position: absolute;
      top: 4px;
      left: 6px;
      font-family: "PingFang SC", sans-serif;
      font-size: 7.8pt;
      font-weight: 700;
      color: ${r};
      opacity: 0.85;
    }
    .drill-scaffold-svg { display: block; width: 100%; height: auto; max-height: ${m?n?"24mm":"27.2mm":n?"22mm":"27mm"}; }
    .drill-head { display: flex; align-items: baseline; gap: 4px; font-size: ${n?"8.5pt":"9.8pt"}; color: #334155; }
    .drill-no { font-weight: 700; color: ${r}; font-size: ${n?"7.8pt":b?"8.2pt":"9pt"}; flex: 0 0 auto; }
    .drill-expr { white-space: nowrap; }
    .drill-blank { flex: 1; border-bottom: 0.75pt solid ${r}aa; min-width: 10mm; }
    .q-compare-circle { display: inline-block; width: 1.18em; height: 1.18em; border: 0.9pt solid ${r}; border-radius: 50%; vertical-align: -0.2em; margin: 0 3px; }
    .q-choice-blank { display: inline-block; min-width: 11mm; text-align: center; }
    .drill-work { height: ${n?"15mm":"22mm"}; border: 0.5pt dashed #cbd5e1; border-radius: 3px; margin-top: 4px; }
    .drill-vert-area { margin-top: ${n?"4px":"6px"}; padding-left: ${n?"4mm":"6mm"}; font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace; }
    .vc-stack { display: inline-flex; flex-direction: column; min-width: ${n?"18mm":"22mm"}; }
    .vc-row { display: flex; align-items: baseline; justify-content: flex-end; gap: 3px; font-size: ${n?"10pt":"11.6pt"}; line-height: 1.38; letter-spacing: 0.16em; }
    .vc-op { width: 1.1em; text-align: center; font-family: "Noto Serif SC", serif; font-weight: 700; letter-spacing: 0; color: ${r}; }
    .vc-num { white-space: pre; }
    .vc-rule { border-bottom: 1pt solid #0f172a; margin: 2px 0 3px; }
    .vc-ans-space { height: ${n?"11mm":"16mm"}; }
    .ld-box { display: inline-flex; flex-direction: column; }
    .ld-quotient { height: ${n?"4.5mm":"5.5mm"}; }
    .ld-row { display: inline-flex; align-items: center; font-size: ${n?"10pt":"11.5pt"}; line-height: 1.25; }
    .ld-divisor { padding-right: 3px; }
    .ld-bracket { display: inline-block; border-top: 0.95pt solid #0f172a; border-left: 1pt solid #0f172a; border-top-left-radius: 7px 14px; padding: 1px 6px 1px 5px; letter-spacing: 0.14em; }
    .ld-scratch { height: ${n?"11mm":"15mm"}; }
    .key-box { margin-top: 12px; border-top: 1pt dashed ${r}; padding-top: 6px; break-inside: avoid; }
    .key-title { font-size: 9pt; font-weight: 700; color: ${r}; margin-bottom: 5px; font-family: "PingFang SC", sans-serif; }
    .key-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 3px 8px; font-size: 8.6pt; color: #1f3a30; }
    .ans-section { margin-bottom: 10px; padding: 8px 10px; border: 0.75pt solid ${r}44; border-radius: 5px; break-inside: avoid; }
    .ans-section-head { font-size: 10pt; font-weight: 700; color: ${r}; margin-bottom: 6px; font-family: "PingFang SC", sans-serif; }
    .ans-grid-lg { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 4px 10px; font-size: 9.2pt; line-height: 1.5; }
  `;if(n&&s.length===1&&d!=="parent_answer_page"){const w=Se(i,{twoUp:!0,accent:r,showFooterKey:!1});return he(i.title,w,$)}const u=a?"297mm":"210mm",C=a?"210mm":"297mm",y=[];for(const w of s)if(n){const q=Se(w,{twoUp:!0,accent:r,showFooterKey:!1});y.push(`<div class="ws-page ws-2up-sheet">
        <div class="ws-half">${q}</div>
        <div class="ws-cut"></div>
        <div class="ws-half">${q}</div>
      </div>`)}else{const q=Se(w,{twoUp:!1,accent:r,showFooterKey:d==="footer_answer_strip"});y.push(`<div class="ws-page ws-a4-sheet">${q}</div>`)}if(d==="parent_answer_page"){const w=s.map((q,j)=>{const v=s.length>1?`第 ${j+1} 份参考答案（共 ${q.items.length} 题）`:`参考答案（共 ${q.items.length} 题）`,x=q.items.map(g=>`<span><b>${g.index}.</b> ${N(g.answer,!1,{glueTrailingBracket:!1})}</span>`).join("");return`<div class="ans-section"><div class="ans-section-head">${v}</div><div class="ans-grid-lg">${x}</div></div>`}).join("");y.push(`<div class="ws-page ws-a4-sheet">
      <div class="ws-body">
        <h1>${S(i.title)} · 核对答案页</h1>
        <div class="meta"><span>仅供教师批改 / 家长核对使用</span><span>共 ${s.length} 份练习</span></div>
        ${w}
      </div>
    </div>`)}return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${S(i.title)}</title>
<style>
  @page { size: ${u} ${C}; margin: 0; }
  ${ge}
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; width: ${u}; background: #fff; color: #0f172a; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ws-page { width: ${u}; min-height: ${C}; background: #fff; page-break-after: always; break-after: page; }
  .ws-page:last-child { page-break-after: auto; break-after: auto; }
  .ws-a4-sheet { padding: ${a?"10mm 13mm":"11mm 13mm"}; }
  .ws-2up-sheet { position: relative; height: 210mm; display: grid; grid-template-columns: 148.5mm 148.5mm; overflow: hidden; }
  .ws-half { width: 148.5mm; height: 210mm; padding: 7.5mm 9mm; overflow: hidden; }
  .ws-cut { position: absolute; left: 148.5mm; top: 0; bottom: 0; border-left: 0.5pt dashed #cbd5e1; pointer-events: none; }
  ${$}
</style>
</head>
<body>${y.join("")}</body>
</html>`}function Nt(e,t=!0,s=!1){return lt([e],{printPreset:t?"footer_answer_strip":"student",a5TwoUp:s,lineColor:e.lineColor})}function At(e){const t=!!e.onlyAnnotatedOrStarred,s=!!e.includeExplanation,i=new Date().toLocaleDateString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit"}),n=e.items.filter(m=>!!(m.inkDataUrl||m.scratchDataUrl)).length,a=e.items.filter(m=>m.starred).length,r=t?e.items.filter(m=>m.starred||!!(m.inkDataUrl||m.scratchDataUrl)):e.items,d=r.length>0?r:e.items,o=d.map(m=>{var q,j,v,x;const p=m.question,c=p.subjectId===3,M=!!m.inkDataUrl,f=!!m.scratchDataUrl,l=M||f,b=Z(p.answer,{type:p.type,options:p.options});let $="";if((p.type==="single"||p.type==="multiple")&&Array.isArray(p.options))$=`<div class="bh-opts">${p.options.map((h,k)=>{const _=String.fromCharCode(65+k),P=String(h).replace(/^[A-F][.、．\s]+/,"");return`<div class="bh-opt"><b>${_}.</b> ${N(P,c)}</div>`}).join("")}</div>`;else if(p.type==="matching"&&p.options&&typeof p.options=="object"){const g=p.options;g.left&&g.right&&($=`<div class="bh-match">${g.left.map((k,_)=>{var P;return`<span>${_+1}.${S(k)} ↔ ${String.fromCharCode(65+_)}.${S(((P=g.right)==null?void 0:P[_])??"")}</span>`}).join(" ｜ ")}</div>`)}const u=`<div class="bh-stem-wrap ${M?"has-ink":""}">
        <div class="bh-stem-content">
          <div class="bh-stem-text"><span class="bh-no">${m.no}.</span> ${N(p.stem,c)} <span class="bh-score">(${m.score}分)</span></div>
          ${p.mediaSvg&&p.mediaSvg.trim().startsWith("<svg")?`<div class="bh-svg">${p.mediaSvg}</div>`:""}
          ${$}
        </div>
        ${M?`<img class="bh-ink-overlay" src="${m.inkDataUrl}" alt="教师红笔批注"/>`:""}
      </div>`,C=f?`<div class="bh-scratch-box">
            <div class="bh-scratch-label">教师演算板书</div>
            <img class="bh-scratch-img" src="${m.scratchDataUrl}" alt="教师演算草稿板"/>
          </div>`:"",y=[m.starred?'<span class="bh-badge star">重点错题</span>':"",l?'<span class="bh-badge ink">含课堂板书</span>':""].filter(Boolean).join(""),w=s&&((q=p.explanation)!=null&&q.steps||p.solution)?`<div class="bh-exp">
              ${(j=p.explanation)!=null&&j.kpFocus?`<div class="bh-exp-line"><b>${N(p.explanation.kpFocus)}</b></div>`:""}
              <div class="bh-exp-line">${N(((v=p.explanation)==null?void 0:v.steps)||p.solution||"",c)}</div>
              ${(x=p.explanation)!=null&&x.pitfall?`<div class="bh-exp-line pitfall">${N(p.explanation.pitfall)}</div>`:""}
            </div>`:"";return`<article class="bh-card ${l?"annotated":"compact"}">
        ${y?`<div class="bh-card-badges">${y}</div>`:""}
        <div class="bh-body ${f?"split":""}">
          ${u}
          ${C}
        </div>
        <div class="bh-ans-bar"><b>参考答案：</b><span>${N(b,c)}</span></div>
        ${w}
      </article>`}).join("");return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${S(e.title)} · 课堂讲评板书单</title>
<style>
  @page { size: 210mm 297mm; margin: 11mm 12mm; }
  ${ge}
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; color: #1e293b; font-family: ${se}, "Noto Serif SC", "Songti SC", "SimSun", serif; font-size: 9.8pt; line-height: 1.48; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .bh-header { text-align: center; border-bottom: 1.4pt solid #1f3a30; padding-bottom: 6px; margin-bottom: 10px; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .bh-header h1 { margin: 0; font-size: 14.5pt; color: #0f172a; }
  .bh-meta { margin-top: 3px; font-size: 8.4pt; color: #475569; }
  .bh-card { border: 0.7pt solid #cbd5e1; border-radius: 4px; padding: 7px 9px; margin-bottom: 7px; break-inside: avoid; page-break-inside: avoid; background: #fff; }
  .bh-card.annotated { border-color: #991b1b; border-left: 2.8pt solid #991b1b; background: #fffdfc; }
  .bh-card.compact { padding: 5px 8px; margin-bottom: 5px; }
  .bh-card-badges { display: flex; gap: 5px; margin-bottom: 4px; font-family: "PingFang SC", sans-serif; }
  .bh-badge { font-size: 7.2pt; padding: 1px 6px; border-radius: 99px; font-weight: 700; }
  .bh-badge.star { background: #fef3c7; color: #92400e; border: 0.5pt solid #f59e0b; }
  .bh-badge.ink { background: #fee2e2; color: #991b1b; border: 0.5pt solid #fca5a5; }
  .bh-body.split { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 8px; align-items: start; }
  .bh-stem-wrap { position: relative; min-height: 16mm; }
  .bh-stem-wrap.has-ink { min-height: 36mm; padding: 4px; border: 0.5pt dashed #fecaca; border-radius: 3px; background: #fff; }
  .bh-ink-overlay { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; pointer-events: none; z-index: 2; }
  .bh-no { font-weight: 700; color: #0f172a; }
  .bh-score { font-size: 8pt; color: #64748b; }
  .bh-svg { margin: 4px 0; text-align: center; }
  .bh-svg svg { max-width: 100%; max-height: 28mm; height: auto; }
  .bh-opts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px 10px; padding-left: 12px; margin-top: 3px; font-size: 9pt; }
  .bh-match { padding-left: 12px; margin-top: 3px; font-size: 8.6pt; color: #334155; }
  .bh-scratch-box { border: 0.7pt solid #cbd5e1; border-radius: 3px; padding: 4px; background: #fafaf9; }
  .bh-scratch-label { font-size: 7.4pt; font-weight: 700; color: #2f5d4e; font-family: "PingFang SC", sans-serif; margin-bottom: 3px; }
  .bh-scratch-img { display: block; width: 100%; max-height: 52mm; object-fit: contain; background: #fff; border-radius: 2px; }
  .bh-ans-bar { margin-top: 5px; padding-top: 4px; border-top: 0.5pt dashed #cbd5e1; font-size: 8.8pt; font-family: "PingFang SC", sans-serif; color: #1f3a30; }
  .bh-ans-bar span { color: #991b1b; font-weight: 600; }
  .bh-exp { margin-top: 4px; padding: 4px 7px; background: #f8fafc; border-left: 2pt solid #2f5d4e; font-size: 8.2pt; font-family: "PingFang SC", sans-serif; color: #334155; }
  .bh-exp-line { margin-bottom: 2px; }
  .bh-exp-line.pitfall { color: #9a3412; }
  math { font-family: "Cambria Math", "STIX Two Math", serif; }
</style>
</head>
<body>
  <header class="bh-header">
    <h1>${S(e.title)} · 课堂讲评板书单</h1>
    <div class="bh-meta">${S(e.subtitle||"")} ${e.subtitle?"· ":""}讲评日期：${i} · 共 ${d.length} 题（含红笔/板书 ${n} 题 · 重点错题 ${a} 题）</div>
  </header>
  ${o}
</body>
</html>`}function It(e){try{const t=JSON.parse(e);if(Array.isArray(t))return t.map(s=>String(s).trim()).filter(Boolean)}catch{}return String(e??"").split(/\n+/).map(t=>t.trim()).filter(Boolean)}function Et(e){const t=[],s=/([^，。？！；、]+)([，。？！；、]?)/g;let i;for(;(i=s.exec(e))!==null;){const n=i[1].trim();n&&t.push({text:n,punct:i[2]||""})}return t}function Rt(e){const t=!!e.a5TwoUp,s=e.poems.slice(0,t?3:6),i={hide_second:"看上句写下句",hide_first:"看下句写上句",hide_random:"交错挖空默写",full_blank:"整首规范默写"},n=[],a=s.map((m,p)=>{const c=It(m.lines),M=[],f=c.map((b,$)=>`<div class="poem-line">${Et(b).map((y,w)=>(e.mode==="full_blank"?!0:e.mode==="hide_second"?w%2===1:e.mode==="hide_first"?w%2===0:($+w)%2===1)?(M.push(y.text),`<span class="poem-blank" style="min-width:${Math.max(5,y.text.length+1.5)}em"></span><span class="poem-punct">${S(y.punct)}</span>`):`<span class="poem-txt">${S(y.text)}</span><span class="poem-punct">${S(y.punct)}</span>`).join("")}</div>`).join("");n.push(`<div class="key-item"><b>${p+1}. 《${S(m.title)}》：</b>${S(M.join(" / "))}</div>`);const l=[m.dynasty?`[${m.dynasty}]`:"",m.author].filter(Boolean).join(" ");return`<section class="poem-card">
        <div class="poem-head">
          <span class="poem-idx">${p+1}.</span>
          <strong class="poem-title">《${S(m.title)}》</strong>
          <span class="poem-author">${S(l)}</span>
        </div>
        <div class="poem-body">${f}</div>
      </section>`}).join(""),r=e.includeAnswerKey!==!1&&!t?`<div class="key-box">
          <div class="key-title">教师核对参考答案（打印后可沿虚线裁开）</div>
          ${n.join("")}
        </div>`:"",d=`
    .ws-body { font-family: ${se}, "Noto Serif SC", "Songti SC", "KaiTi", serif; color: #1e293b; }
    h1 { text-align: center; font-size: ${t?"12pt":"15pt"}; margin: 0 0 4px; color: #0f172a; }
    .meta { text-align: center; font-size: ${t?"7.8pt":"9.5pt"}; color: #475569; padding-bottom: 5px; border-bottom: 1pt solid #1e293b; margin-bottom: ${t?"8px":"12px"}; font-family: "PingFang SC", sans-serif; }
    .poem-card { border: 0.7pt solid #cbd5e1; border-radius: 4px; padding: ${t?"6px 8px":"9px 12px"}; margin-bottom: ${t?"7px":"10px"}; break-inside: avoid; background: #fff; }
    .poem-head { display: flex; align-items: baseline; gap: 6px; margin-bottom: ${t?"5px":"7px"}; border-bottom: 0.5pt dashed #cbd5e1; padding-bottom: 3px; }
    .poem-idx { font-weight: 700; color: #2f5d4e; font-size: ${t?"9pt":"10.5pt"}; }
    .poem-title { font-size: ${t?"10.5pt":"12pt"}; color: #0f172a; }
    .poem-author { font-size: ${t?"8pt":"9.2pt"}; color: #64748b; margin-left: auto; font-family: "PingFang SC", sans-serif; }
    .poem-body { text-align: center; }
    .poem-line { margin: ${t?"5px 0":"8px 0"}; font-size: ${t?"10.5pt":"12.5pt"}; line-height: 1.9; letter-spacing: 0.8px; }
    .poem-blank { display: inline-block; border-bottom: 0.9pt solid #334155; height: 1.15em; vertical-align: baseline; margin: 0 2px; }
    .poem-punct { color: #334155; }
    .key-box { margin-top: 12px; border-top: 1pt dashed #64748b; padding-top: 6px; font-family: "PingFang SC", sans-serif; }
    .key-title { font-size: 8.8pt; font-weight: 700; color: #475569; margin-bottom: 4px; }
    .key-item { font-size: 8.4pt; color: #2f5d4e; margin-bottom: 3px; line-height: 1.45; }
  `,o=`<div class="ws-body">
    <h1>${S(e.title)}</h1>
    <div class="meta">班级：______ &nbsp; 姓名：________ &nbsp; 模式：${i[e.mode]} &nbsp; 默写评价：☆☆☆☆☆</div>
    ${a}
    ${r}
  </div>`;return t?he(e.title,o,d):_e(e.title,o,d)}function Gt(e){const t=e.stations.map(n=>`<div class="cv-station">
        <div class="cv-st-head">
          <span class="cv-st-no">第 ${n.stationNo} 关 · ${S(n.name)}</span>
          <span class="cv-st-focus">${S(n.abilityFocus)}</span>
        </div>
        <div class="cv-st-task">${S(n.taskSummary)}</div>
        <div class="cv-st-eval">
          <span>闯关星章：☆ &nbsp; ☆ &nbsp; ☆ &nbsp; ☆ &nbsp; ☆</span>
          <span class="cv-stamp-circle">盖章区</span>
        </div>
      </div>`).join(""),s=`
    .cv-card { font-family: ${se}, "Kaiti SC", "KaiTi", "STKaiti", "Noto Serif SC", serif; color: #1e293b; border: 1.2pt solid #1f3a30; border-radius: 6px; padding: 10px 12px; background: #fff; }
    .cv-school { text-align: center; font-size: 8.5pt; color: #475569; margin-bottom: 2px; font-family: "PingFang SC", sans-serif; }
    .cv-title { text-align: center; font-size: 13pt; font-weight: 700; color: #1f3a30; margin: 0 0 3px; }
    .cv-sub { text-align: center; font-size: 8.5pt; color: #475569; margin-bottom: 6px; font-family: "PingFang SC", sans-serif; }
    .cv-meta { display: flex; justify-content: space-between; font-size: 9.5pt; border-bottom: 0.8pt solid #334155; padding-bottom: 5px; margin-bottom: 8px; }
    .cv-station { border: 0.7pt solid #cbd5e1; border-radius: 5px; padding: 6px 8px; margin-bottom: 6px; background: #fcfdfd; }
    .cv-st-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3px; }
    .cv-st-no { font-weight: 700; font-size: 10pt; color: #1f3a30; }
    .cv-st-focus { font-size: 8pt; color: #2f5d4e; background: #ecfdf5; border: 0.5pt solid #a7f3d0; border-radius: 3px; padding: 1px 5px; font-family: "PingFang SC", sans-serif; }
    .cv-st-task { font-size: 8.8pt; color: #334155; margin-bottom: 5px; line-height: 1.4; }
    .cv-st-eval { display: flex; justify-content: space-between; align-items: center; font-size: 9.2pt; color: #0f172a; border-top: 0.5pt dashed #cbd5e1; padding-top: 4px; }
    .cv-stamp-circle { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 22px; border: 0.8pt dashed #c99a3b; border-radius: 11px; font-size: 7.5pt; color: #92400e; font-family: "PingFang SC", sans-serif; }
    .cv-foot { margin-top: 6px; font-size: 8.8pt; display: flex; justify-content: space-between; color: #334155; }
  `,i=`<div class="cv-card">
    ${e.schoolName?`<div class="cv-school">${S(e.schoolName)}</div>`:""}
    <div class="cv-title">${S(e.title)}</div>
    <div class="cv-sub">${S(e.subjectName)} · ${S(e.volumeLabel)} · 无纸笔素养游园集章卡</div>
    <div class="cv-meta">
      <span>班级：________</span>
      <span>姓名：__________</span>
      <span>游园号：____</span>
    </div>
    ${t}
    <div class="cv-foot">
      <span>综合星级：□ 金星小达人 &nbsp; □ 进步小能手</span>
      <span>教师寄语签章：__________</span>
    </div>
  </div>`;return he(e.title,i,s)}const Dt=Object.freeze(Object.defineProperty({__proto__:null,PAPER_SIZE_SPEC:ie,buildStructuredPrintModel:rt,computeAutoOptionColumns:Te,computeEssayGridLayout:ke,computePaperDiagnostics:Ne,estimatePrintStats:zt,getPrintSceneDefaults:xt,inferBlankTier:$e,isCompactVisualCardQuestion:ye,isCompositeWideVisualSvg:ce,isPictureEquationQuestion:ee,isThreeColCompactVisualCard:be,isUnnumberedOralEntry:pe,isVerticalCalculation:Ce,normalizeChineseTypography:qe,normalizePrintOptions:Le,parseMultiSubItemGrid:Ae,renderCarnivalStampCardHtml:Gt,renderClassroomBoardHandoutHtml:At,renderEnglishWorksheetHtml:Ht,renderHanziWorksheetHtml:jt,renderMathDrillBatchHtml:lt,renderMathDrillHtml:Nt,renderPaperPrintHtml:Pt,renderPassageHtml:et,renderPoemWorksheetHtml:Rt,renderQuickAnswerCardHtml:at,renderRichTextHtml:N,renderTianzigeSvg:Be,resolveGradeTypography:Xe,resolveLowGradeWordProblemBox:me,resolveSectionDisplayTitle:st,sanitizeGroupTitle:Ie,sanitizeSectionTitle:Fe,stripRedundantVerticalPrefix:ze},Symbol.toStringTag,{value:"Module"}));export{Ne as A,Gt as B,Dt as C,ue as a,rt as b,et as c,N as d,bt as e,ce as f,me as g,$e as h,ee as i,ze as j,Te as k,ke as l,xt as m,Fe as n,Pt as o,Ae as p,Xe as q,Be as r,Ie as s,Le as t,pe as u,st as v,Ce as w,ye as x,be as y,qe as z};
