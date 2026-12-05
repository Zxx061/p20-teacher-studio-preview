import{k as pt}from"./vendor-katex-DNQxR4sp.js";import{P as ie,D as Q,G as mt,Q as gt,h as X,F as Ze,H as fe,J as se,K as Xe,L as ht,k as Be,l as Te,m as ye,n as $e}from"./index-C7V6eG8H.js";const Ge={ā:{base:"a",tone:1},á:{base:"a",tone:2},ǎ:{base:"a",tone:3},à:{base:"a",tone:4},ɑ:{base:"a",tone:0},ō:{base:"o",tone:1},ó:{base:"o",tone:2},ǒ:{base:"o",tone:3},ò:{base:"o",tone:4},ē:{base:"e",tone:1},é:{base:"e",tone:2},ě:{base:"e",tone:3},è:{base:"e",tone:4},ī:{base:"i",tone:1},í:{base:"i",tone:2},ǐ:{base:"i",tone:3},ì:{base:"i",tone:4},ū:{base:"u",tone:1},ú:{base:"u",tone:2},ǔ:{base:"u",tone:3},ù:{base:"u",tone:4},ǖ:{base:"ü",tone:1},ǘ:{base:"ü",tone:2},ǚ:{base:"ü",tone:3},ǜ:{base:"ü",tone:4},ü:{base:"ü",tone:0},v:{base:"ü",tone:0},ɡ:{base:"g",tone:0}},Oe={772:1,769:2,780:3,768:4};function ft(e){const t=String(e??"").trim().toLowerCase();if(!t)return[];const s=[],i=Array.from(t);for(let n=0;n<i.length;n+=1){const a=i[n],l=a.codePointAt(0)??0;if(Oe[l]&&s.length>0){s[s.length-1].tone=Oe[l];continue}if(l===776&&s.length>0&&s[s.length-1].base==="u"){s[s.length-1].base="ü";continue}if(Ge[a]){s.push({...Ge[a]});continue}(a>="a"&&a<="z"||a==="'"||a==="’"||a===" ")&&s.push({base:a==="’"?"'":a,tone:0})}return s}const T=36.5,ut=52,q=67.6,oe=12.5,te=89.5;function bt(e,t,s,i,n){if(!e)return"";const a=n?9.2:13.5,l=n?18.2:23.5,c=(a+l)/2,o=7.2,m=Math.max(2.6,i*.92);return e===1?`<path d="M ${(t-o).toFixed(1)} ${c.toFixed(1)} L ${(t+o).toFixed(1)} ${c.toFixed(1)}" fill="none" stroke="${s}" stroke-width="${m}" stroke-linecap="round"/>`:e===2?`<path d="M ${(t-o+.8).toFixed(1)} ${l.toFixed(1)} L ${(t+o-.8).toFixed(1)} ${a.toFixed(1)}" fill="none" stroke="${s}" stroke-width="${m}" stroke-linecap="round"/>`:e===3?`<path d="M ${(t-o).toFixed(1)} ${(a+.5).toFixed(1)} L ${t.toFixed(1)} ${l.toFixed(1)} L ${(t+o).toFixed(1)} ${(a+.5).toFixed(1)}" fill="none" stroke="${s}" stroke-width="${m}" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M ${(t-o+.8).toFixed(1)} ${a.toFixed(1)} L ${(t+o-.8).toFixed(1)} ${l.toFixed(1)}" fill="none" stroke="${s}" stroke-width="${m}" stroke-linecap="round"/>`}const be={a:{adv:26,toneCx:12.5,svg:(e,t)=>`<path d="M 20.5 42 C 18.2 36.3 9.2 35.8 5.2 41.5 C 1.5 46.8 1.5 57.5 5.2 63 C 9.2 68.4 18.2 67.8 20.5 61.5 M 20.8 ${T} L 20.8 64.5 C 20.8 67.2 22.2 67.8 24.0 67.6" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},o:{adv:25,toneCx:12.5,svg:(e,t)=>`<ellipse cx="12.5" cy="${ut}" rx="9.6" ry="15.5" fill="none" stroke="${e}" stroke-width="${t}"/>`},e:{adv:24,toneCx:12,svg:(e,t)=>`<path d="M 3.2 51.6 L 20.8 51.6 C 20.8 41.5 16.5 ${T} 11.8 ${T} C 6.2 ${T} 2.8 43.2 2.8 52.2 C 2.8 61.5 6.8 ${q} 12.8 ${q} C 16.8 ${q} 19.5 65.8 20.8 63.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},i:{adv:13,toneCx:6.5,svg:(e,t,s)=>`<path d="M 6.5 ${T} L 6.5 ${q}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`+(s?"":`<circle cx="6.5" cy="23.2" r="${(t*.68).toFixed(1)}" fill="${e}"/>`)},u:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${T} L 4.2 57.5 C 4.2 64.5 7.8 ${q} 12.2 ${q} C 16.8 ${q} 20.2 63.8 20.2 57.5 M 20.2 ${T} L 20.2 ${q}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},ü:{adv:25,toneCx:12.5,svg:(e,t,s)=>{const i=s?26.8:23.5,n=(t*.64).toFixed(1);return`<path d="M 4.2 ${T} L 4.2 57.5 C 4.2 64.5 7.8 ${q} 12.2 ${q} C 16.8 ${q} 20.2 63.8 20.2 57.5 M 20.2 ${T} L 20.2 ${q}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8.2" cy="${i}" r="${n}" fill="${e}"/><circle cx="16.8" cy="${i}" r="${n}" fill="${e}"/>`}},b:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${oe} L 4.2 ${q} M 4.2 43 C 6.8 36.2 15.8 35.8 19.6 41.8 C 22.8 46.8 22.8 57.5 19.6 62.6 C 15.8 68.4 6.8 67.8 4.2 61.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},p:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${T} L 4.2 ${te} M 4.2 43 C 6.8 36.2 15.8 35.8 19.6 41.8 C 22.8 46.8 22.8 57.5 19.6 62.6 C 15.8 68.4 6.8 67.8 4.2 61.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},m:{adv:35,toneCx:17.5,svg:(e,t)=>`<path d="M 3.5 ${T} L 3.5 ${q} M 3.5 44.5 C 5.8 37.2 11.2 ${T} 14.5 ${T} C 17.8 ${T} 17.5 41.5 17.5 46.5 L 17.5 ${q} M 17.5 44.5 C 19.8 37.2 25.2 ${T} 28.5 ${T} C 31.8 ${T} 31.5 41.5 31.5 46.5 L 31.5 ${q}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},f:{adv:18,toneCx:9,svg:(e,t)=>`<path d="M 15.5 16.5 C 14.2 12.2 8.2 11.8 7.5 18.5 L 7.5 ${q} M 2.2 ${T} L 14.8 ${T}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},d:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 20.8 ${oe} L 20.8 ${q} M 20.8 43 C 18.2 36.2 9.2 35.8 5.4 41.8 C 2.2 46.8 2.2 57.5 5.4 62.6 C 9.2 68.4 18.2 67.8 20.8 61.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},t:{adv:18,toneCx:9,svg:(e,t)=>`<path d="M 7.8 16.5 L 7.8 61.5 C 7.8 66.2 10.2 ${q} 14.5 66.8 M 2.2 ${T} L 14.8 ${T}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},n:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${T} L 4.2 ${q} M 4.2 45 C 6.8 37.5 13.2 ${T} 16.8 ${T} C 20.2 ${T} 20.8 41.2 20.8 47 L 20.8 ${q}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},l:{adv:12,toneCx:6,svg:(e,t)=>`<path d="M 6.0 ${oe} L 6.0 ${q}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`},g:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 20.5 42.5 C 18.0 36.2 9.0 35.8 5.2 41.8 C 2.0 46.8 2.0 57.5 5.2 62.6 C 9.0 68.4 18.0 67.8 20.5 61.2 M 20.5 ${T} L 20.5 80.5 C 20.5 87.8 15.8 ${te} 9.8 ${te} C 6.8 ${te} 4.8 88.2 3.8 86.5" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},k:{adv:23,toneCx:11.5,svg:(e,t)=>`<path d="M 4.5 ${oe} L 4.5 ${q} M 19.2 ${T} L 5.2 52.5 L 19.8 ${q}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},h:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${oe} L 4.2 ${q} M 4.2 45 C 6.8 37.5 13.2 ${T} 16.8 ${T} C 20.2 ${T} 20.8 41.2 20.8 47 L 20.8 ${q}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},j:{adv:16,toneCx:9.5,svg:(e,t,s)=>`<path d="M 10.2 ${T} L 10.2 81.5 C 10.2 87.5 7.2 ${te} 3.2 88.5" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`+(s?"":`<circle cx="10.2" cy="23.2" r="${(t*.68).toFixed(1)}" fill="${e}"/>`)},q:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 20.5 42.5 C 18.0 36.2 9.0 35.8 5.2 41.8 C 2.0 46.8 2.0 57.5 5.2 62.6 C 9.0 68.4 18.0 67.8 20.5 61.2 M 20.5 ${T} L 20.5 ${te}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},x:{adv:22,toneCx:11,svg:(e,t)=>`<path d="M 3.5 ${T} L 18.5 ${q} M 18.5 ${T} L 3.5 ${q}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`},z:{adv:22,toneCx:11,svg:(e,t)=>`<path d="M 3.5 ${T} L 18.5 ${T} L 3.5 ${q} L 18.5 ${q}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},c:{adv:22,toneCx:11,svg:(e,t)=>`<path d="M 18.8 42.5 C 16.5 37.2 12.5 ${T} 9.5 ${T} C 4.8 ${T} 2.8 43.5 2.8 52 C 2.8 60.8 5.2 ${q} 10.2 ${q} C 13.8 ${q} 16.8 66.2 18.8 62.5" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`},s:{adv:21,toneCx:10.5,svg:(e,t)=>`<path d="M 17.5 41.5 C 15.5 37.2 12.2 ${T} 9.2 ${T} C 4.8 ${T} 3.2 39.8 3.5 43.8 C 3.8 48.2 8.2 50.2 12.5 52.2 C 16.8 54.2 18.5 57.2 18.2 61.8 C 17.8 66.0 14.2 ${q} 9.5 ${q} C 6.2 ${q} 3.8 66.2 2.8 63.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`},r:{adv:17,toneCx:8.5,svg:(e,t)=>`<path d="M 4.5 ${T} L 4.5 ${q} M 4.5 46.5 C 6.5 39.2 10.8 ${T} 14.8 37.5" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},y:{adv:23,toneCx:11.5,svg:(e,t)=>`<path d="M 3.2 ${T} L 11.8 ${q} M 20.2 ${T} L 11.8 ${q} L 5.8 ${te}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},w:{adv:32,toneCx:16,svg:(e,t)=>`<path d="M 2.8 ${T} L 9.2 ${q} L 16.0 42.5 L 22.8 ${q} L 29.2 ${T}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},"'":{adv:8,toneCx:4,svg:(e,t)=>`<path d="M 4.5 15 L 3.0 24" fill="none" stroke="${e}" stroke-width="${Math.max(2,t*.8)}" stroke-linecap="round"/>`}," ":{adv:14,toneCx:7,svg:()=>""}};function xe(e,t={}){const s=ft(e),i=t.framed!==!1,n=!!t.faint,a=t.palette==="ink",l=n?"#cbd5e1":"#1e293b",c=3.1,o=1.6;let m=0;for(let p=0;p<s.length;p+=1){const f=be[s[p].base]??be[" "];m+=f.adv+(p<s.length-1?o:0)}const g=200,d=172,C=m>d?d/m:1;let b=(g-m)/2;const r=[];for(let p=0;p<s.length;p+=1){const f=s[p],h=be[f.base]??be[" "],u=h.svg(l,c,f.tone>0),k=f.tone>0?bt(f.tone,h.toneCx,l,c,f.base==="ü"):"";(u||k)&&r.push(`<g transform="translate(${b.toFixed(1)}, 0)">${u}${k}</g>`),b+=h.adv+o}const x=C<1?`<g transform="translate(100, 0) scale(${C.toFixed(3)}, 1) translate(-100, 0)">${r.join("")}</g>`:r.join(""),w=i?a?"#334155":"#b91c1c":"#cbd5e1",v=i?a?"#94a3b8":"#e57373":"#cbd5e1",M=i?a?4.8:3.6:2.2,y=i?2.8:2,z=a?3:1.8,H=`<line x1="${i?z:0}" y1="2.5" x2="${i?(g-z).toFixed(1):g}" y2="2.5" stroke="${w}" stroke-width="${M}"/><line x1="${i?z:0}" y1="35" x2="${i?(g-z).toFixed(1):g}" y2="35" stroke="${v}" stroke-width="${y}" stroke-dasharray="10,7"/><line x1="${i?z:0}" y1="69" x2="${i?(g-z).toFixed(1):g}" y2="69" stroke="${v}" stroke-width="${y}" stroke-dasharray="10,7"/><line x1="${i?z:0}" y1="98" x2="${i?(g-z).toFixed(1):g}" y2="98" stroke="${w}" stroke-width="${M}"/>`+(i?`<line x1="${z}" y1="0.8" x2="${z}" y2="99.5" stroke="${w}" stroke-width="${M}"/><line x1="${(g-z).toFixed(1)}" y1="0.8" x2="${(g-z).toFixed(1)}" y2="99.5" stroke="${w}" stroke-width="${M}"/>`:""),B=t.className?` class="${t.className}"`:"",I=t.widthCss?` width="${t.widthCss}"`:' width="100%"',$=t.heightCss?` height="${t.heightCss}"`:' height="100%"';return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${g} 100"${I}${$}${B} style="display:block;overflow:visible" aria-label="${e.replace(/"/g,"&quot;")}">${H}${x}</svg>`}function xt(e){const t=e.options;if(t&&typeof t=="object"&&!Array.isArray(t)){const a=t;if(Array.isArray(a.words)&&a.words.length>0){const l=a.words.map(c=>({pinyin:Array.isArray(c.pinyin)?c.pinyin.map(o=>String(o??"").trim()):[],chars:Array.isArray(c.chars)?c.chars.map(o=>String(o??"").trim()):[]})).filter(c=>c.pinyin.length>0||c.chars.length>0);if(l.length>0)return l}}const s=Array.isArray(e.answer)?e.answer.map(a=>String(a??"").trim()).filter(Boolean):typeof e.answer=="string"&&e.answer.trim()?e.answer.split(/[,，、;\s]+/).map(a=>a.trim()).filter(Boolean):[],i=String(e.stem??""),n=Array.from(i.matchAll(/[（(]([a-zA-Zāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜü\s']+)[)）]/g)).map(a=>a[1].trim().split(/\s+/).filter(Boolean));return s.length>0?s.map((a,l)=>{const c=Array.from(a);return{pinyin:n[l]&&n[l].length===c.length?n[l]:[],chars:c}}):n.length>0?n.map(a=>({pinyin:a,chars:Array.from({length:Math.max(2,a.length)},()=>"")})):[{pinyin:["",""],chars:["",""]}]}function _(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function et(e,t="standard",s="relaxed",i=1,n=1,a=!1){const l=Math.max(1,Math.min(6,Math.trunc(Number(e||3)))),c=l<=2,o=l===3||l===4;let m=c?13.5:o?12:11,g=c?1.82:o?1.72:1.64;t==="gb_large"?(m=c?15.5:o?13.8:12,g=c?1.9:o?1.8:1.72):t==="compact_save"&&(m=c?11.5:o?10.8:10.2,g=c?1.62:o?1.54:1.48);const d=s==="ultra"?.89:s==="compact"?.94:1,C=a?.82:1,b=Math.round(m*d*i*n*C*100)/100,r=Math.round(g*(s==="ultra"?.9:s==="compact"?.95:1)*n*100)/100,x=Math.round(Math.max(13.2,Math.min(22,b*1.32))*10)/10,w=Math.round(Math.min(20,Math.max(13,b*1.42))*10)/10,v=Math.round((b+.5)*10)/10,M=Math.round(Math.max(9.2,b-.3)*10)/10,y=c?`${se}, "Kaiti SC", "STKaiti", "KaiTi", "Noto Serif SC", "Songti SC", "SimSun", serif`:`${se}, "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif`,z=c?"KaiTi, STKaiti, SimSun, serif":"SimSun, Songti SC, serif",H=a?c?10.5:8.8:c?t==="gb_large"?14.2:13.2:10.8,B=Math.round(H*3.78),I=a?6.6:8.2,$=Math.round(I*3.55);return{bodyPt:b,canvasPx:x,titlePt:w,secTitlePt:v,optPt:M,lineHeight:r,fontFamily:y,wordFontFamily:z,tzgMm:H,tzgPx:B,essayCellMm:I,essayCellPx:$,enFourLineMm:a?8.2:9.5,enFourLineGapMm:a?2.6:3.6,shortLineMm:a?7.2:8.5,gradeBandLabel:c?"一二年级楷体大字":o?"三四年级舒展字号":"五六年级出版宋体"}}function Le(e,t=!1){let s=String(e??"").replace(/🎧\s*/g,"");return t||(s=s.replace(/"([^"\n]*[\u4e00-\u9fffāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ][^"\n]*)"/g,"“$1”"),s=s.replace(/([\u4e00-\u9fff]),(?=[\u4e00-\u9fff“「《])/g,"$1，"),s=s.replace(/([\u4e00-\u9fff）])\.(\s*$)/g,"$1。$2")),s}function A(e,t=!1,s={}){let i=Le(Xe(Q(String(e??""),t),t),t);s.appendChoiceBracket&&!/（[\u3000\s]*）|\(\s*\)/.test(i)&&(i=`${i.trimEnd()}（　　）`);const n=s.blankTier==="poem"?"q-fill-underline fill-poem":s.blankTier==="long"?"q-fill-underline fill-long":s.blankTier==="medium"?"q-fill-underline fill-medium":"q-fill-underline",a=c=>{let o=_(c).replace(/&lt;u&gt;([a-zA-Z-]{1,6})&lt;\/u&gt;/g,'<u class="phonics-u">$1</u>').replace(/（[\u3000\s]{0,10}）/g,'<span class="q-choice-blank">（&emsp;&emsp;）</span>').replace(/(^|[\u4e00-\u9fff：:？?。\s])\(\s*\)(?=[。？！?.,，\s]|$)/g,'$1<span class="q-choice-blank">（&emsp;&emsp;）</span>').replace(/？\s*(<span class="q-choice-blank">)/g,"？$1").replace(/_{3,}/g,`<span class="${n}"></span>`).replace(/(<span class="q-fill-underline[^"]*"><\/span>)\s*([。？！，、；：.?!,])/g,'<span class="q-tail-nowrap">$1$2</span>').replace(/□/g,'<span class="q-hollow-box" aria-label="方框"></span>').replace(/○/g,'<span class="q-compare-circle" aria-label="圆圈"></span>').replace(/\n/g,"<br/>");return s.glueTrailingBracket!==!1&&(o=o.replace(/([\u4e00-\u9fffA-Za-z0-9？?！!：:。.,]{1,2})\s*(<span class="q-choice-blank">[^<]+<\/span>[。？！?]?)\s*$/u,'<span class="q-tail-nowrap">$1$2</span>')),o=o.replace(/？/g,'<span class="cjk-qmark">？</span>'),o};return i.includes("$")?i.split(/(\$[^$]+\$)/g).map(c=>{if(c.startsWith("$")&&c.endsWith("$")&&c.length>2){const o=ht(c.slice(1,-1).trim()).replace(/\\frac(?=\s*\{)/g,"\\dfrac");try{const m=/\\(?:d|t)?frac\b/.test(o),g=pt.renderToString(o,{throwOnError:!1,displayMode:!1,output:"mathml"});return m?`<span class="math-tall-frac">${g}</span>`:g}catch{return _(o)}}return a(c)}).join(""):a(i)}function tt(e,t=!1){const i=Le(Q(String(e??""),t),t).split(/\n+/).map(a=>a.trim()).filter(Boolean);if(i.length===0)return"";const n=t?"gp-para en":"gp-para zh";return i.map(a=>`<p class="${n}">${A(a,t,{glueTrailingBracket:!1})}</p>`).join("")}function qe(e,t="",s=!1){const i=s?`${Math.round(e)}px`:`${e}mm`,n=t?`<text x="50" y="76" text-anchor="middle" font-size="68" fill="#cbd5e1" font-family="KaiTi, STKaiti, Kaiti SC, serif">${_(t)}</text>`:"";return`<span class="tzg-svg-box" style="display:inline-flex;flex:0 0 auto;vertical-align:middle;width:${i};height:${i}"><svg viewBox="0 0 100 100" width="100%" height="100%" style="display:block;width:100%;height:100%" xmlns="http://www.w3.org/2000/svg"><rect x="1.5" y="1.5" width="97" height="97" fill="#fff" stroke="#334155" stroke-width="2.6"/><line x1="50" y1="2" x2="50" y2="98" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="6,5"/><line x1="2" y1="50" x2="98" y2="50" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="6,5"/>${n}</svg></span>`}function ke(e){if(/补全诗句|默写|写出下句|写出上句/.test(e.stem||""))return"poem";const s=X(e.answer,{type:e.type,options:e.options}).replace(/\s+/g,"").length;return s>=11?"poem":s>=7?"long":s>=4?"medium":"short"}function ce(e,t,s,i,n="auto"){if(n==="row4")return 4;if(n==="grid2")return 2;if(n==="col1"||e.length===0)return 1;const a=i*.3528,l=Math.max(...e.map(o=>{const m=Q(String(o).replace(/^[A-F][.、．\s]+/,""),t);let g=0;for(const d of m)g+=/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(d)?1.02:.56;return g*a+9.5})),c=Math.max(80,s-8);return e.length===4&&l*4+12<=c?4:l*2+8<=c?2:1}function vt(e,t){return e==="exam"?{scenePreset:"exam",paperSize:"A3_2COL",density:"compact",typographyTier:"standard",showBindingLine:!0,infoLayout:"left",showHeaderMeta:!0,showScoreTable:!0,scoreTableReviewer:!0,sectionScoreBox:!0,showScoreMode:"smart",answerGuideLine:!0,answerSheetBarcode:!0,handwritingScore:(t==null?void 0:t.subjectId)===1?3:0,pageNumber:!0,notice:`1. 答题前请将学校、班级、姓名和学号填写在左侧密封线内。
2. 请保持卷面整洁，字迹工整，按题号规范作答。`}:e==="practice"?{scenePreset:"practice",paperSize:"A4",density:"compact",typographyTier:"standard",showBindingLine:!1,infoLayout:"top",showHeaderMeta:!0,showScoreTable:!1,scoreTableReviewer:!1,sectionScoreBox:!1,showScoreMode:"smart",answerGuideLine:!0,answerSheetBarcode:!1,handwritingScore:0,pageNumber:!0,notice:""}:{scenePreset:"unit",paperSize:"A4",density:"relaxed",typographyTier:"standard",showBindingLine:!1,infoLayout:"top",showHeaderMeta:!0,showScoreTable:!1,scoreTableReviewer:!1,sectionScoreBox:!1,showScoreMode:"smart",answerGuideLine:!0,answerSheetBarcode:!1,handwritingScore:0,pageNumber:!0,notice:""}}function Fe(e,t){const s=t.scenePreset==="practice"||t.scenePreset==="unit"||t.scenePreset==="exam"?t.scenePreset:e.kind==="lesson_worksheet"?"practice":"unit",i=t.paperSize&&ie[t.paperSize]?t.paperSize:s==="exam"?"A3_2COL":"A4",n=t.typographyTier==="gb_large"||t.typographyTier==="standard"||t.typographyTier==="compact_save"?t.typographyTier:"standard",a=t.density==="relaxed"||t.density==="compact"||t.density==="ultra"?t.density:t.compactMode===!0||s==="practice"||n==="compact_save"?"compact":"relaxed",l=t.exportBundle==="student_only"||t.exportBundle==="student_and_sheet"||t.exportBundle==="teacher_only"||t.exportBundle==="full"||t.exportBundle==="custom"?t.exportBundle:t.includeStudentPaper===!1&&t.includeTeacherExplanation?"teacher_only":t.includeAnswerSheet||t.includeQuickAnswerCard||t.includeTeacherExplanation||t.includeListeningScript?"custom":"student_only";let c=t.includeStudentPaper??!0,o=t.includeAnswerSheet??!1,m=!!t.includeQuickAnswerCard,g=t.includeTeacherExplanation??!1,d=t.includeListeningScript??!1;t.exportBundle==="student_only"?(c=!0,o=!1,m=!1,g=!1,d=!1):t.exportBundle==="student_and_sheet"?(c=!0,o=!0,g=t.includeTeacherExplanation??!1,d=t.includeListeningScript??!1):t.exportBundle==="teacher_only"?(c=!1,o=!1,g=!0,d=t.includeListeningScript??!0):t.exportBundle==="full"&&(c=!0,o=t.includeAnswerSheet??!0,g=t.includeTeacherExplanation??!0,d=t.includeListeningScript??!0);const C=t.showBindingLine??s==="exam",b=t.infoLayout==="top"||t.infoLayout==="left"||t.infoLayout==="none"?t.infoLayout:t.showHeaderMeta===!1?"none":C?"left":"top",r=Number(t.fontScale??1),x=r<=.92?.9:r>=1.08?1.1:1,w=t.oralColumns===4||t.oralColumns===5?t.oralColumns:3,v=t.verticalColumns===2||t.verticalColumns===4?t.verticalColumns:2,M=t.blankScale===.8||t.blankScale===1.3?t.blankScale:1,y=t.handwritingScore===3||t.handwritingScore===5||t.handwritingScore===10?t.handwritingScore:0,z=t.bonusScore===5||t.bonusScore===10||t.bonusScore===20?t.bonusScore:0,H=t.showScoreMode==="smart"||t.showScoreMode==="always"||t.showScoreMode==="none"?t.showScoreMode:t.showScore===!1?"none":"smart",B=t.evaluationMode==="star_encourage"||t.evaluationMode==="grade_level"||t.evaluationMode==="score_points"?t.evaluationMode:"auto",I=t.stealthTierBadge==="circle"||t.stealthTierBadge==="triangle"||t.stealthTierBadge==="square"?t.stealthTierBadge:"none",$=B==="star_encourage"||B==="grade_level"?"none":H;return{scenePreset:s,paperSize:i,exportBundle:l,density:a,typographyTier:n,fontScale:x,duplex:t.duplex??i==="A4_2UP_A5",duplexFlip:t.duplexFlip==="long"?"long":"short",a5Imposition:t.a5Imposition==="booklet"?"booklet":"copy2",optionLayout:t.optionLayout==="row4"||t.optionLayout==="grid2"||t.optionLayout==="col1"?t.optionLayout:"auto",answerSheetTheme:t.answerSheetTheme==="exam_red"?"exam_red":"classic_black",answerSheetBarcode:t.answerSheetBarcode??s==="exam",showBindingLine:C,schoolName:String(t.schoolName??"").trim(),infoLayout:b,notice:String(t.notice??"").trim(),sectionNaming:t.sectionNaming==="standard"||t.sectionNaming==="primary"?t.sectionNaming:"auto",judgeStyle:t.judgeStyle==="options"?"options":"bracket",oralColumns:w,verticalColumns:v,blankScale:M,showScore:$!=="none",showScoreMode:$,evaluationMode:B,stealthTierBadge:I,includeExamSignoffSheet:!!t.includeExamSignoffSheet,answerGuideLine:t.answerGuideLine??!0,includeStudentPaper:c,includeAnswerSheet:o,includeQuickAnswerCard:m,includeTeacherExplanation:g,includeListeningScript:d,includeBlueprintTable:!!t.includeBlueprintTable,fitOnePageTighten:!!t.fitOnePageTighten,showHeaderMeta:b!=="none",showScoreTable:t.showScoreTable??s==="exam",scoreTableReviewer:t.scoreTableReviewer??s==="exam",sectionScoreBox:t.sectionScoreBox??s==="exam",handwritingScore:y,bonusScore:z,scratch:t.scratch==="below"||t.scratch==="page"?t.scratch:"none",graphPaper:t.graphPaper==="grid"||t.graphPaper==="dot"?t.graphPaper:"none",graphPaperHeight:Math.min(120,Math.max(40,Number(t.graphPaperHeight??65))),essayColumns:Math.min(24,Math.max(14,Number(t.essayColumns??20))),essayMark:t.essayMark??!0,pageNumber:t.pageNumber??!0,printRuler:!!t.printRuler}}const yt={calculation:"算一算",single:"选一选",multiple:"选一选",judge:"判一判",fill:"填一填",cloze:"填一填",matching:"连一连",sorting:"排一排",pinyin_word:"看拼音，写词语",short_answer:"想一想，做一做"},st=["一","二","三","四","五","六","七","八","九","十"];function Ne(e){return String(e??"").replace(/\s*[（(][^）)]*(?:SVG|矢量图|四档评分|按四档评分)[^）)]*[）)]/gi,"").replace(/\s*[（(](?:必做|选做|套题|五选五套题)[）)]/g,"").replace(/\s*[（(]套题[，,]\s*读两遍[）)]/g,"（读两遍）").trim()}function it(e,t,s,i,n){const a=Ne(e);if(/基础过关|能力提升|思维拓展|数一数|比一比|画一画|分一分|认一认|看图列式|直接写出得数|解决问题|口算|听录音|听问句|听对话|听短文|听力|Listen/i.test(a)||!(i==="primary"||i==="auto"&&s<=2)||n.length===0)return a;const c=n[0].type;if(!n.every(C=>C.type===c))return a;const m=yt[c];if(!m)return a;const g=a.match(/^([一二三四五六七八九十]+[、.．]\s*)/);return`${g?g[1]:`${st[t]??t+1}、`}${m}`}function _e(e,t="auto"){const s=new Map(e.items.map(o=>[o.questionId,o])),i=[],n=[],a=new Set;let l=1;e.sections.forEach((o,m)=>{const g=[];let d=0,C=0;for(const b of o.questionIds){const r=s.get(b);if(!r||a.has(b))continue;a.add(b);const x=Math.max(-2,Math.min(8,Math.trunc(Number(r.extraBlankLines??0)||0))),w=ge(r.question,r.score,o.title,x),v={no:w?0:l++,oralOrder:w?++C:void 0,sectionIdx:m,sectionTitle:o.title,score:r.score,extraBlankLines:x,question:r.question};g.push(v),i.push(v),d+=r.score}g.length>0&&n.push({sectionIdx:m,title:o.title,displayTitle:it(o.title,m,e.grade,t,g.map(b=>b.question)),targetScore:Math.round(d*100)/100,entries:g})});const c=e.items.filter(o=>!a.has(o.questionId));if(c.length>0){const o=n.length;let m=0;const g=c.map(d=>{const C=Math.max(-2,Math.min(8,Math.trunc(Number(d.extraBlankLines??0)||0))),b=ge(d.question,d.score,"补充试题",C),r={no:b?0:l++,oralOrder:b?++m:void 0,sectionIdx:o,sectionTitle:"补充试题",score:d.score,extraBlankLines:C,question:d.question};return i.push(r),r});n.push({sectionIdx:o,title:"补充试题",displayTitle:"补充试题",targetScore:Math.round(g.reduce((d,C)=>d+C.score,0)*100)/100,entries:g})}return{numbered:i,sectionsRender:n}}function Ae(e){const{numbered:t}=_e(e,"standard"),s=t.length,i=Math.round(t.reduce((r,x)=>r+Number(x.score||0),0)*100)/100;let n=0;const a={basic:{count:0,score:0},medium:{count:0,score:0},challenge:{count:0,score:0}},l=new Map,c=new Map,o=new Map([["recall",0],["understand",0],["apply",0],["explore",0]]);for(const r of t){const x=Math.min(5,Math.max(1,Number(r.question.difficulty||2)));n+=x*(r.score||1),x<=2?(a.basic.count+=1,a.basic.score+=r.score):x===3?(a.medium.count+=1,a.medium.score+=r.score):(a.challenge.count+=1,a.challenge.score+=r.score);const w=l.get(r.question.type)??{count:0,score:0};w.count+=1,w.score+=r.score,l.set(r.question.type,w);const v=r.question.unitCode||"GENERAL",M=r.question.unitTitle||r.question.knowledgeName||"本册综合",y=c.get(v)??{unitTitle:M,count:0,score:0,questionNos:[]};y.count+=1,y.score+=r.score,y.questionNos.push(r.no),c.set(v,y);const z=r.question.cognitiveLevel??"understand";o.set(z,(o.get(z)??0)+1)}const m=i>0?n/i:2,g=Math.max(.55,Math.min(.95,Math.round((1.06-m*.1)*100)/100)),d=g>=.85?"基础友好":g>=.76?"难度均衡":g>=.68?"适度拔高":"综合挑战",C=(r,x)=>x>0?Math.round(r/x*100):0,b={recall:"识记再现",understand:"理解辨析",apply:"综合应用",explore:"探究拓展"};return{totalQuestions:s,totalScore:i,avgDifficulty:g,difficultyLabel:d,difficultyBuckets:[{level:"basic",label:"基础题",count:a.basic.count,score:Math.round(a.basic.score*10)/10,percent:C(a.basic.count,s)},{level:"medium",label:"中等题",count:a.medium.count,score:Math.round(a.medium.score*10)/10,percent:C(a.medium.count,s)},{level:"challenge",label:"拔高题",count:a.challenge.count,score:Math.round(a.challenge.score*10)/10,percent:C(a.challenge.count,s)}],typeBreakdown:Array.from(l.entries()).map(([r,x])=>({type:r,label:gt[r]??r,count:x.count,score:Math.round(x.score*10)/10,percent:C(x.score,i)})),unitCoverage:Array.from(c.entries()).map(([r,x])=>({unitCode:r,unitTitle:x.unitTitle,count:x.count,score:Math.round(x.score*10)/10,questionNos:x.questionNos})).sort((r,x)=>x.score-r.score),cognitiveBreakdown:["recall","understand","apply","explore"].map(r=>({level:r,label:b[r],count:o.get(r)??0,percent:C(o.get(r)??0,s)}))}}function nt(e,t=10.5,s){const i=[];for(let n=0;n<e;n+=1)i.push(qe(t,(s==null?void 0:s[n])??"",!1));return`<span class="tzg-group" style="display:inline-flex;flex-wrap:wrap;gap:3px;align-items:center">${i.join("")}</span>`}function le(e=3,t=!1,s){return Array.from({length:e}).map((i,n)=>{const a=s!=null&&s[n]?`<em class="en-trace-inline">${_(s[n])}</em>`:"";return`<div class="en-four-line ${t?"sm":""}"><span></span><span></span><span></span><span></span>${a}</div>`}).join("")}function $t(e,t=!1,s=3){if(e.kind==="zh_hanzi"){const n=t?8.8:s<=2?12.2:10.2,a=e.items.slice(0,t?4:6).map(l=>`<div class="md-hz-item">
          <div class="md-hz-lead">
            ${l.secondary?`<div class="md-hz-py">${_(l.secondary)}</div>`:""}
            <div class="md-hz-char">${_(l.primary)}</div>
          </div>
          <div class="md-hz-boxes">${nt(t?2:3,n,[l.primary])}</div>
        </div>`).join("");return`<div class="micro-drill-box">
      <div class="micro-drill-head"><span>${_(e.title)}</span><span class="micro-drill-sub">先描红 1 格，再工整临写</span></div>
      <div class="md-hz-grid">${a}</div>
    </div>`}if(e.kind==="math_oral"){const n=e.items.slice(0,t?6:8).map(a=>`<div class="md-math-cell">${A(a.primary)} <span class="md-math-line"></span></div>`).join("");return`<div class="micro-drill-box">
      <div class="micro-drill-head"><span>${_(e.title)}</span><span class="micro-drill-sub">限时 2 分钟 · 直接写出得数</span></div>
      <div class="md-math-grid ${t?"cols-3":"cols-4"}">${n}</div>
    </div>`}const i=e.items.slice(0,t?4:6).map(n=>`<div class="md-en-item">
        <div class="md-en-cue"><b>${_(n.primary)}</b><span>${_(n.secondary??"")}</span></div>
        ${le(1,!0,[n.primary])}
      </div>`).join("");return`<div class="micro-drill-box">
    <div class="micro-drill-head"><span>${_(e.title)}</span><span class="micro-drill-sub">在四线三格内规范抄写</span></div>
    <div class="md-en-grid">${i}</div>
  </div>`}function wt(e,t){const s=e==="grid"?5:10,i=e==="grid"?"作图与方格纸（每格 5mm）":"作图与点子图（点距 1cm）",n=`gp_${e}_${t}`,a=e==="grid"?`<path d="M ${s} 0 L 0 0 0 ${s}" fill="none" stroke="#94a3b8" stroke-width="0.22"/>`:`<circle cx="${s/2}" cy="${s/2}" r="0.6" fill="#64748b"/>`;return`<div class="graph-paper-box">
    <div class="graph-paper-title">${i}</div>
    <svg width="100%" height="${t}mm" viewBox="0 0 180 ${t}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="${n}" width="${s}" height="${s}" patternUnits="userSpaceOnUse">${a}</pattern>
      </defs>
      <rect x="0.2" y="0.2" width="179.6" height="${t-.4}" fill="url(#${n})" stroke="#475569" stroke-width="0.4"/>
    </svg>
  </div>`}function kt(){const e=[];for(let t=0;t<=100;t+=1){const s=t%10===0?5.2:t%5===0?3.5:2.1;e.push(`<line x1="${t+2}" y1="0" x2="${t+2}" y2="${s}" stroke="#334155" stroke-width="${t%10===0?.35:.2}"/>`),t%10===0&&e.push(`<text x="${t+2}" y="8.2" font-size="2.6" text-anchor="middle" fill="#334155">${t/10}</text>`)}return`<div class="print-ruler-box">
    <span class="ruler-label">打印比例校准尺（10 cm）：</span>
    <svg width="104mm" height="10mm" viewBox="0 0 104 10" xmlns="http://www.w3.org/2000/svg">
      <line x1="2" y1="0" x2="102" y2="0" stroke="#334155" stroke-width="0.4"/>
      ${e.join("")}
    </svg>
  </div>`}function ze(e,t,s=""){if(e.type!=="calculation"||e.groupId||e.mediaSvg)return!1;const i=/直接写出得数|口算/.test(s)&&!/竖式|脱式|递等式|解方程|简算|简便计算/.test(s);if(/竖式|脱式|递等式|解方程|简算|简便计算/.test(s)||!i&&t>=4||Ze(e))return!1;const n=Q(e.stem).replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g,"$1/$2").replace(/\\times\b/g,"×").replace(/\\div\b/g,"÷").replace(/\\cdot\b/g,"·").replace(/\\[a-zA-Z]+/g,"").replace(/\$/g,"").trim();return/竖式|脱式|递等式|简算|解方程|方程|看图|[a-z]/i.test(n)||!/[+\-×÷]/.test(n)?!1:n.length<=32}function je(e,t=0,s=""){if(e.type!=="calculation"||e.groupId||e.mediaSvg||e.grade===1&&e.semester===1||/直接写出得数|口算/.test(s)&&!/竖式|脱式|递等式|解方程|解比例|简算|简便计算/.test(s)||Ze(e))return!1;const i=Q(e.stem);return/竖式|脱式|递等式|解方程|解比例|简算|简便计算|列竖式|计算下面/.test(i)||/(?:^|\s)\d*\.?\d*x\s*[+\-×÷=:]|[:=]\s*x\b/i.test(i)?!0:t>=4&&/[+\-×÷=]/.test(i)}function Pe(e,t=""){let s=String(e??"").trim();const i=String(t??"");return/解比例|解方程|方程|比例/.test(i)||/^(?:解比例|解方程)[：:\s]/.test(s)?s=s.replace(/^(?:解比例|解方程)[：:\s]*/,"").replace(/[，,]\s*求\s*x\s*=\s*_+\s*$/i,"").trim():/竖式|脱式|递等式|简算|简便|计算|算一算/.test(i)&&(s=s.replace(/^(?:用竖式计算|列竖式计算|竖式计算|脱式计算|递等式计算|简便计算|简算|计算下列各题|计算下面各题|计算小数乘法|计算分数乘法|计算)[：:\s]*/,"").replace(/^运用[^：:]{2,14}简便计算[：:\s]*/,"").trim()),s||e}function pe(e,t=""){var c;let s=String(e.stem??"");const i=String(t??""),n=/听录音|听力|听问句|听短文|听对话|Listen/i.test(i),a=e.groupId!==null&&e.groupId!==void 0,l=/阅读|短文|完形|对话|听短文|听对话/.test(i);if(e.type==="judge"){if(s=s.replace(/^判断下列说法是否正确[：:]\s*/,"").replace(/^判断[：:]\s*/,""),e.subjectId===3&&e.audioText&&n){const o=s.replace(/^听录音[，,]?\s*判断(?:下面|下列)?(?:句子|对话|内容)?(?:内容)?(?:是否与(?:所听)?内容相符|正[（(]?T[）)]?误[（(]?F[）)]?|对[（(]?√[）)]?错[（(]?×[）)]?)[。：:]?\s*(?:（每小题读[一两]遍）|\(每小题读[一两]遍\)|（读[一两]遍）)?\s*/i,"").trim();o&&(s=o)}}else ee(e)&&(s=s.replace(/\s*□\s*[+\-○]\s*□\s*=\s*_*\s*$/,"").trim());if(e.subjectId===3){if(a||l){const o=s.replace(/^(?:阅读(?:短文|对话)?[，,]?\s*(?:选择(?:最?佳|正确)?答案|回答问题|判断下列句子正[（(]?T[）)]?误[（(]?F[）)]?)|听(?:短文|对话)[，,]?\s*(?:选择(?:最?佳|正确)?答案|回答问题|判断正误))[：:\s]*/i,"").trim();o&&(s=o)}if(s=s.replace(/^Choose the best answer[^:：]*[:：]\s*/i,"").trim(),e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg")){const o=s.replace(/^(?:看图[，,]\s*)?Look at the picture\.\s*/i,"").trim();o&&(s=o)}if(n&&(e.audioText&&e.audioText.trim())&&!((c=e.mediaSvg)!=null&&c.trim().startsWith("<svg"))&&(e.type==="single"||e.type==="multiple")&&/^(?:听录音(?:中的问句)?[，,]?\s*(?:根据所听内容)?(?:选出(?:你听到的|与所听内容相符的|最恰当的)?(?:单词|词组|短语|句子|图片|字母|答语|应答语|选项|一项|内容|正确答语|正确答案)(?:[或、/与](?:单词|词组|短语|句子|图片|字母|答语|应答语|选项|一项))?|选择正确的?(?:单词|词组|短语|句子|图片|字母|答语|一项)(?:[或、/与](?:单词|词组|短语|句子|图片|字母|答语|一项))?)[。.]?(?:（每小题读[一两]遍）|\(每小题读[一两]遍\)|（读[一两]遍）)?[。.]?\s*)$/.test(s.trim()))return{stem:"",isStemlessChoice:!0}}return{stem:s,isStemlessChoice:!1}}function We(e){return e.groupId||e.mediaSvg||e.type!=="judge"&&e.type!=="fill"?!1:Q(e.stem,e.subjectId===3).length<=24}function ne(e){const t=String(e||"").match(/viewBox\s*=\s*["']\s*[-\d.]+\s+[-\d.]+\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s*["']/i);if(!t)return null;const s=Number(t[1]),i=Number(t[2]);return Number.isFinite(s)&&Number.isFinite(i)&&s>0&&i>0?{w:s,h:i}:null}function me(e){if(!e||!e.trim().startsWith("<svg"))return!1;if(e.includes('data-p20-composite="1"')||e.includes("data-p20-composite='1'"))return!0;const t=ne(e);return!!(t&&t.w>=560&&t.w/t.h>=2.6)}function Ie(e){if(e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg")||e.type!=="fill"&&e.type!=="calculation")return null;const t=String(e.stem??"").split(/\r?\n/).map(c=>c.trim()).filter(Boolean);if(t.length<4||t.length>13)return null;const s=t[0],i=t.slice(1);if(!/[○□]|填上|直接写出|口算|算一算|单位换算|在横线上填|填一填|读写|换算|写出下面|给下面的字组词|按要求写词语|补全下列词语|词语积累|近义词|反义词|填上合适的量词|形近字组词/.test(s)||!i.every(c=>c.length<=34&&(c.includes("○")||c.includes("□")||c.includes("___")||/（[\u3000\s]{0,8}）/.test(c)||/[+\-×÷=]/.test(c))))return null;const a=Math.max(...i.map(c=>c.length)),l=i.length===4||a>20?2:3;return{prompt:s,items:i,cols:l}}function ee(e){if(e.subjectId!==2||e.grade>2)return!1;const t=e.stem||"";return!!(e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg"))&&(/看图列(?:式|减法算式|加法算式)/.test(t)||/□\s*[+\-○]\s*□\s*=/.test(t))}function ge(e,t,s="",i=0){return i===0&&ze(e,t,s)}function he(e){if(e.subjectId!==2||e.grade>2||e.type!=="short_answer"||ee(e))return null;const t=String(e.stem??"");if(/看图说一说|观察填数|猜数小挑战|推理并写清过程|够不够|说明理由|至少需要|最多|分别写出|相邻的两个数|各是多少|先[\s\S]{1,16}再|最后/.test(t)||/米/.test(t)&&/厘米|分米/.test(t))return"open_process_box";let s="";if(typeof e.answer=="string")try{const n=JSON.parse(e.answer);s=n&&typeof n=="object"&&"reference"in n?String(n.reference??""):e.answer}catch{s=e.answer}else e.answer&&typeof e.answer=="object"&&"reference"in e.answer?s=String(e.answer.reference??""):e.answer!=null&&(s=String(e.answer));if(/……|\.\.\.|余/.test(s))return"open_process_box";const i=s.match(/\d+(?:\.\d+)?\s*[+\-×÷＋－*/]\s*\d+(?:\.\d+)?(?:\s*[+\-×÷＋－*/]\s*\d+(?:\.\d+)?)*\s*[=＝]\s*\d+(?:\.\d+)?/g)??[];return i.length===1&&((i[0].split(/[=＝]/)[0]??"").match(/[+\-×÷＋－*/]/g)??[]).length===1?"single_eq_box":"open_process_box"}function we(e){if(!e.mediaSvg||!e.mediaSvg.trim().startsWith("<svg")||e.groupId||e.mediaSvg.includes("zh-scene-svg")||me(e.mediaSvg))return!1;const t=e.subjectId===3?String(e.stem||"").replace(/^(?:看图[，,]\s*)?Look at the picture\.\s*/i,"").trim():String(e.stem||""),s=e.subjectId===3?130:e.subjectId===1?64:74;if(t.length>s||e.type==="matching"||e.type==="sorting"||e.type==="pinyin_word")return!1;const i=ne(e.mediaSvg);if(i&&i.w>420)return!1;if(e.subjectId===2){if(e.type==="single"){const n=Array.isArray(e.options)?e.options:[];if(n.length===0||n.length>4||!n.every(a=>String(a).length<=18))return!1}else if(e.type==="short_answer"){if(!ee(e))return!1}else if(e.type!=="fill")return!1;if(e.grade<=2){if(/日字格|看图写数|数一数|看图列|分与合|分一分|钟面|认钟表|立体图形|数线|跳|尺子|刻度|测量|计数器|小棒|积木|分类|三阶推理|找图形|平面图形|圆点|点阵|平均装|每盘放/.test(t)||ee(e))return!0}else if(/看图求|看图测量|看图折叠|看图填空|通分模型|看图算|示意图|用量角器|周期规律|三阶推理|平移|对称|比例尺|天平|圆柱|长方体|正方体|周长|面积|角度|体积|表面积|钟面/.test(t)&&(!i||i.w<=380&&i.h<=220))return!0}if(e.subjectId===1){if(i&&(i.w>280||i.h>160))return!1;if(e.type==="single"){const n=Array.isArray(e.options)?e.options:[];return n.length>0&&n.length<=4&&n.every(a=>String(a).length<=16)}return e.type==="fill"||e.type==="judge"}if(e.subjectId===3&&e.type==="single"&&!e.audioText){if(i&&(i.w>300||i.h>180))return!1;const n=Array.isArray(e.options)?e.options:[];return n.length>0&&n.length<=4&&n.every(a=>String(a).length<=28)}return!1}function ve(e){if(!we(e)||ee(e)||(e.subjectId===3?String(e.stem||"").replace(/^(?:看图[，,]\s*)?Look at the picture\.\s*/i,"").trim():String(e.stem||"")).length>(e.subjectId===3?56:38))return!1;const s=ne(e.mediaSvg||"");return!(s&&s.w>(e.subjectId===3?220:290)||e.type==="single"&&!(Array.isArray(e.options)?e.options:[]).every(n=>String(n).length<=(e.subjectId===3?14:12)))}function Se(e,t,s,i,n=0){const a=mt(e),l=i?16:Math.min(22,Math.max(14,t||20)),c=Math.ceil(a*1.1/l),g=Math.max(i?6:8,Math.min(i?10:s==="ultra"?14:20,c+n));return{cols:l,rows:g,targetWords:a}}function Ee(e){return String(e??"").replace(/\s*[·•\-—]\s*开源真题(?:短文|对话|阅读)?\s*#?\d*/g,"").replace(/\s*[（(][^）)]*开源真题[^）)]*[）)]/g,"").replace(/\s*[（(][1-6一二三四五六]年级[上下]册[）)]/g,"").trim()}function De(e,t,s,i,n,a,l=!1,c=0,o=!0,m=!1,g=""){const d=e.subjectId===3,C=i.density!=="relaxed"||l,b=i.density==="ultra"||l,r=Math.max(-2,Math.min(8,Math.trunc(Number(c||0)))),x=o?` <span class="q-score">（${s}分）</span>`:"",w=e.audioText&&!m?'<span class="q-tag">听力</span>':"",v=Ie(e);if(v){const p=l||a<135?2:v.cols,f=A(v.prompt,d,{glueTrailingBracket:!1}),h=v.items.map(u=>`<div class="q-subgrid-cell">${A(u,d,{glueTrailingBracket:!1})}</div>`).join("");return`<div class="q-item ${i.density} ${l?"a5-item":""} q-item-subgrid" data-qid="${e.id}">
      <div class="q-stem"><span class="q-no">${t}.</span><div class="q-stem-body">${w}${f}${x}</div></div>
      <div class="q-subgrid cols-${p}">${h}</div>
    </div>`}const M=pe(e,g||(m?"听力":"")),y=M.stem,z=/（[\u3000\s]*）|\(\s*\)/.test(y),H=(e.type==="judge"&&i.judgeStyle==="bracket"||e.type==="single"||e.type==="multiple")&&!z&&!M.isStemlessChoice;if(M.isStemlessChoice&&(e.type==="single"||e.type==="multiple")&&Array.isArray(e.options)&&e.options.length>0){const p=e.options,f=ce(p,d,Math.max(40,a-8),n.optPt,i.optionLayout),h=p.map((u,k)=>{const S=String.fromCharCode(65+k),j=String(u).replace(/^[A-F][.、．\s]+/,"");return`<div class="q-opt"><span class="q-opt-lbl">${S}.</span><span class="q-opt-txt">${A(j,d,{glueTrailingBracket:!1})}</span></div>`}).join("");return`<div class="q-item ${i.density} ${l?"a5-item":""} is-stemless-choice" data-qid="${e.id}">
      <div class="q-stemless-row"><span class="q-no">${t}.</span><div class="q-options cols-${f}">${h}</div>${x}</div>
    </div>`}const B=e.type==="fill"||e.type==="cloze"?ke(e):"short",I=A(y,d,{blankTier:B,glueTrailingBracket:!0,appendChoiceBracket:H});let $=`<div class="q-item ${i.density} ${l?"a5-item":""}" data-qid="${e.id}">`;if($+=`<div class="q-stem"><span class="q-no">${t}.</span><div class="q-stem-body">${w}${I}${x}</div></div>`,e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg")){const p=me(e.mediaSvg)?"q-svg is-composite":"q-svg";$+=`<div class="${p}">${e.mediaSvg}</div>`}if(e.type==="single"||e.type==="multiple"){const p=Array.isArray(e.options)?e.options:[];if(p.length>0){const f=ce(p,d,a,n.optPt,i.optionLayout);$+=`<div class="q-options cols-${f}">`,p.forEach((h,u)=>{const k=String.fromCharCode(65+u),S=String(h).replace(/^[A-F][.、．\s]+/,"");$+=`<div class="q-opt"><span class="q-opt-lbl">${k}.</span><span class="q-opt-txt">${A(S,d,{glueTrailingBracket:!1})}</span></div>`}),$+="</div>"}}else if(e.type==="judge")i.judgeStyle==="options"&&($+='<div class="q-options cols-2"><div class="q-opt"><span class="q-opt-lbl">A.</span><span class="q-opt-txt">正确（√）</span></div><div class="q-opt"><span class="q-opt-lbl">B.</span><span class="q-opt-txt">错误（×）</span></div></div>');else if(e.type==="pinyin_word"){const p=xt(e),f=n.tzgMm,h=Number((f*.5).toFixed(2));$+='<div class="q-pinyin-row">';for(const u of p){const k=Array.isArray(u.pinyin)?u.pinyin:[],S=Math.max(Array.isArray(u.chars)?u.chars.length:0,k.length,2),j=Array.from({length:S}).map((P,L)=>`<span class="py-char-col" style="width:${f}mm"><span class="py-fourline-box" style="width:${f}mm;height:${h}mm">${xe(k[L]??"",{framed:!0,palette:"ink"})}</span>${qe(f)}</span>`).join("");$+=`<div class="py-word-group">${j}</div>`}$+="</div>"}else if(e.type==="matching"){const p=e.options&&typeof e.options=="object"?e.options:null;if(p!=null&&p.left&&(p!=null&&p.right)){$+='<div class="q-matching">';const f=Math.max(p.left.length,p.right.length);for(let h=0;h<f;h+=1){const u=String.fromCharCode(65+h);$+=`<div class="match-row">
          <div class="match-left"><span class="match-idx">${h+1}.</span><span class="match-text">${A(p.left[h]??"",d,{glueTrailingBracket:!1})}</span><span class="match-dot"></span></div>
          <div class="match-gap"></div>
          <div class="match-right"><span class="match-dot"></span><span class="match-idx">${u}.</span><span class="match-text">${A(p.right[h]??"",d,{glueTrailingBracket:!1})}</span></div>
        </div>`}$+="</div>"}}else if(e.type==="sorting"){const p=Array.isArray(e.options)?e.options:[];p.length>0&&($+=`<div class="q-sorting-pool">${p.map(f=>`<span class="sort-chip">${A(String(f),d,{glueTrailingBracket:!1})}</span>`).join("")}</div>`),d?$+=`<div class="q-en-writing single-line">${le(1,l)}</div>`:$+='<div class="q-write-line"></div>'}else if(e.type==="calculation")if(/竖式|脱式|简算|方程|解：|x/i.test(e.stem)||s>=3){const h=Math.max(12,(l?20:b?22:C?28:34)+r*7);$+=`<div class="q-work-area math-work" style="height:${h}mm"></div>`}else $+='<div class="q-write-line short"></div>';else if(e.type==="short_answer"){const p=Be(e),f=Te(e);if(p){const h=l||a<155?16:i.essayColumns,{cols:u,rows:k}=Se(e,h,i.density,l,r);$+=`<div class="q-essay-grid">${Array.from({length:k}).map((S,j)=>{const P=(j+1)*u,L=i.essayMark&&P%100===0?`<span class="essay-mark">${P}字</span>`:"";return`<div class="essay-row-wrap"><div class="essay-row" style="grid-template-columns:repeat(${u},1fr)">${Array.from({length:u}).map(()=>'<span class="essay-cell"></span>').join("")}</div>${L}</div>`}).join("")}</div>`}else if(f)$+=`<div class="q-en-writing">${le(Math.max(3,Math.min(12,(l?4:C?5:6)+r)),l)}</div>`;else if(ye(e)){const h=Math.max(11,13+r*5);$+=`<div class="zh-edit-box"><div class="zh-edit-pad" style="height:${h}mm"></div><div class="zh-edit-tip">请在原句上方空白处用规范修改符号批改</div></div>`}else if(ee(e))$+='<div class="q-pic-eq-row"><span class="eq-box"></span><span class="eq-op">○</span><span class="eq-box"></span><span class="eq-eq">＝</span><span class="eq-box"></span></div>';else if(he(e)){const h=he(e),u=i.answerGuideLine?'<div class="q-answer-guide">答：_______________________________________。</div>':"";if(h==="single_eq_box"){const S=Math.max(18,(l?21:b?22:C?25:27)+r*7);$+=`<div class="q-low-word-box single-eq" style="min-height:${S}mm"><div class="q-box-eq-row"><span class="eq-box"></span><span class="eq-op">○</span><span class="eq-box"></span><span class="eq-eq">＝</span><span class="eq-box"></span><span class="eq-unit">（&emsp;）</span></div>${u}</div>`}else{const S=Math.max(18,(l?22:b?23:C?28:33)+r*7);$+=`<div class="q-low-word-box open-box" style="height:${S}mm">${u}</div>`}}else if(e.subjectId===1){const h=s>=6?3:2,u=Math.max(1,Math.min(8,h+r));$+=`<div class="q-ruled-pad">${Array.from({length:u}).map(()=>'<div class="q-ruled-line"></div>').join("")}</div>`}else{const u=Math.max(14,(l||b?22:C?28:34)+r*7),k=e.subjectId===2&&i.answerGuideLine?'<div class="q-answer-guide">答：_________________________________________。</div>':"";$+=`<div class="q-work-area math-word" style="height:${u}mm">${k}</div>`}}else if(e.type==="fill"||e.type==="cloze")if($e(e)){const p=Math.max(1,Math.min(6,1+r));$+=`<div class="q-en-writing single-line">${le(p,l)}</div>`}else if(ye(e)){const p=Math.max(11,13+r*5);$+=`<div class="zh-edit-box"><div class="zh-edit-pad" style="height:${p}mm"></div><div class="zh-edit-tip">请在原句上方空白处用规范修改符号批改</div></div>`}else!e.stem.includes("___")&&!/（[\u3000\s]*）/.test(e.stem)&&!/[□○]/.test(e.stem)&&!/日字格/.test(e.stem)&&!me(e.mediaSvg)&&($+='<div class="q-write-line"></div>');return r>0&&e.type!=="short_answer"&&!$e(e)&&!(e.type==="calculation"&&(/竖式|脱式|简算|方程|解：|x/i.test(e.stem)||s>=3))&&($+=`<div class="q-extra-blank" style="height:${r*7}mm"></div>`),i.scratch==="below"&&(e.type==="calculation"||e.type==="short_answer")&&($+='<div class="q-scratch-below">草稿演算区</div>'),$+="</div>",$}function J(e,t){const s=t*.3528;let i=0;for(const n of e)i+=/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(n)?1:.56;return i*s}function Ye(e,t,s,i,n,a=!1,l=0,c,o=""){var $;const m=c??(s.fitOnePageTighten?.93:1),g=pe(e,o),d=g.stem,C=/（[\u3000\s]*）|\(\s*\)/.test(d),b=(e.type==="judge"&&s.judgeStyle==="bracket"||e.type==="single"||e.type==="multiple")&&!C&&!g.isStemlessChoice,r=Q(d,e.subjectId===3);let x=J(r,i.bodyPt);if(e.type==="fill"||e.type==="cloze"){const p=ke(e),f=(p==="poem"?78:p==="long"?56:p==="medium"?36:20)*s.blankScale,h=r.match(/_{3,}/g)||[];for(const u of h)x+=Math.max(0,f-J(u,i.bodyPt))}b&&(x+=13),e.audioText&&!/听录音|听力|听问句|听短文|听对话|Listen/i.test(o)&&(x+=10),s.showScoreMode==="always"&&(x+=14);const w=Ie(e);if(w){const p=a||n<135?2:w.cols,f=Math.ceil(w.items.length/p),h=i.bodyPt*.3528*i.lineHeight,u=(a?1.5:s.density==="ultra"?1.1:s.density==="compact"?1.6:2.4)*m,k=(h+2.4)*m;return Math.round((h+1.8+f*k+u)*10)/10}const v=(a?1.5:s.density==="ultra"?1.1:s.density==="compact"?1.6:2.4)*m;if(g.isStemlessChoice&&(e.type==="single"||e.type==="multiple")){const p=Array.isArray(e.options)?e.options:[];if(p.length>0){const f=Math.max(40,n-8),h=ce(p,e.subjectId===3,f,i.optPt,s.optionLayout),k=Math.max(24,(f-(h-1)*3.2)/h),S=i.optPt*.3528*i.lineHeight,j=p.map(F=>{const E=Q(String(F).replace(/^[A-F][.、．\s]+/,""),e.subjectId===3);return Math.max(1,Math.ceil((J(E,i.optPt)+6.5)/k))}),P=Math.ceil(p.length/h);let L=0;for(let F=0;F<P;F+=1){let E=1;for(let N=0;N<h;N+=1){const R=j[F*h+N];R&&R>E&&(E=R)}L+=E}return Math.round((L*S+Math.max(0,P-1)*.8+v)*10)/10}}const M=Math.max(52,n-8.5),y=i.bodyPt*.3528*i.lineHeight,z=r.includes(`
`)?r.split(`
`).reduce((p,f)=>p+Math.max(1,Math.ceil((J(f,i.bodyPt)+2)/M)),0):Math.max(1,Math.ceil(x/M)),H=/\\frac\s*\{/.test(d);let B=z*y+(H?2.6:0)+v;if(e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg"))if(e.mediaSvg.includes("zh-scene-svg"))B+=(a?40:s.density==="ultra"?46:s.density==="compact"?56:66)*m;else if(me(e.mediaSvg)){const f=ne(e.mediaSvg),h=a?32:s.density==="ultra"?36:s.density==="compact"?42:48,u=f?Math.min(h,Math.max(24,n*f.h/f.w+3)):h;B+=u*m}else{const f=ne(e.mediaSvg),h=a?26:s.density==="ultra"?28:s.density==="compact"?35:44,u=f?Math.min(h,Math.max(18,f.h*.2646+4)):h;B+=u*m}if(e.type==="single"||e.type==="multiple"){const p=Array.isArray(e.options)?e.options:[];if(p.length>0){const f=ce(p,e.subjectId===3,n,i.optPt,s.optionLayout),h=i.bodyPt*.3528*1.6,k=Math.max(26,(n-h-(f-1)*3.2)/f),S=i.optPt*.3528*i.lineHeight,j=p.map(F=>{const E=Q(String(F).replace(/^[A-F][.、．\s]+/,""),e.subjectId===3),N=J(E,i.optPt)+6.5;return Math.max(1,Math.ceil(N/k))}),P=Math.ceil(p.length/f);let L=0;for(let F=0;F<P;F+=1){let E=1;for(let N=0;N<f;N+=1){const R=j[F*f+N];R&&R>E&&(E=R)}L+=E}B+=L*S+Math.max(0,P-1)*.8+1.5}}else if(e.type==="pinyin_word"){const p=e.options&&typeof e.options=="object"?e.options:null,f=Array.isArray(p==null?void 0:p.words)?p.words:[],h=Math.max(60,n-i.bodyPt*.3528*1.6-2);let u=1,k=0;for(const S of f){const j=Math.max(Array.isArray(S.chars)?S.chars.length:0,Array.isArray(S.pinyin)?S.pinyin.length:0,2),P=j*i.tzgMm+Math.max(0,j-1)*.4;k>0&&k+4.8+P>h?(u+=1,k=P):k+=(k>0?4.8:0)+P}B+=u*(i.tzgMm+4.2)+Math.max(0,u-1)*1.85+1.8}else if(e.type==="matching"){const p=e.options&&typeof e.options=="object"?e.options:null,f=(($=p==null?void 0:p.left)==null?void 0:$.length)||4;B+=f*9.2*m+3.5}else if(e.type==="sorting")B+=e.subjectId===3?19:13.5;else if(e.type==="calculation"){const p=/竖式|脱式|简算|方程|解：|x/i.test(e.stem)||t>=3;B+=p?Math.max(12,(a?20:s.density==="ultra"?22:s.density==="compact"?28:34)+l*7)+2.2:9.2}else if(e.type==="short_answer"){const p=Be(e),f=Te(e);if(p){const h=a||n<155?16:s.essayColumns,{rows:u}=Se(e,h,s.density,a,l);B+=u*(i.essayCellMm+2.2)+2.2}else if(f){const h=a?4:s.density!=="relaxed"?5:6,u=Math.max(3,Math.min(12,h+l));B+=u*(i.enFourLineMm+i.enFourLineGapMm+.25)+2.5}else if(ye(e))B+=Math.max(11,13+l*5)+7.5;else if(ee(e))B+=10.5+Math.max(0,l)*5;else if(he(e)){const u=he(e)==="single_eq_box"?a?21:s.density==="ultra"?22:s.density==="compact"?25:27:a?22:s.density==="ultra"?23:s.density==="compact"?28:33;B+=Math.max(18,u+l*7)+3.2}else if(e.subjectId===1){const h=t>=6?3:2;B+=Math.max(1,Math.min(8,h+l))*i.shortLineMm+2.4}else{const h=a||s.density==="ultra"?22:s.density==="compact"?28:34;B+=Math.max(14,h+l*7)+2.4}}else if(e.type==="fill"||e.type==="cloze")if($e(e)){const p=Math.max(1,Math.min(6,1+l));B+=p*(i.enFourLineMm+i.enFourLineGapMm+.25)+2.5}else ye(e)?B+=Math.max(11,13+l*5)+7.5:!e.stem.includes("___")&&!/（[\u3000\s]*）/.test(e.stem)&&!/[□○]/.test(e.stem)&&!/日字格/.test(e.stem)&&(B+=9.2);else e.type==="judge"&&s.judgeStyle==="options"&&(B+=i.optPt*.3528*i.lineHeight+1.5);s.scratch==="below"&&(e.type==="calculation"||e.type==="short_answer")&&(B+=15.5);const I=Math.max(-2,Math.min(8,Math.trunc(Number(l||0))));return I>0&&e.type!=="short_answer"&&e.type!=="calculation"&&!$e(e)&&(B+=I*7.1),Math.round(B*10)/10}function _t(e,t,s,i,n=!1,a=!1,l,c=3){var g;const o=[],m=l??(t.fitOnePageTighten?.93:1);for(const d of e){const C=((g=d.entries[0])==null?void 0:g.score)??0,r=d.entries.length>1&&d.entries.every(h=>Math.abs(h.score-C)<.001)?C:null,w=t.judgeStyle==="bracket"&&d.entries.length>0&&d.entries.every(h=>h.question.type==="judge")?"对的打“√”，错的打“×”":"",v=t.showScoreMode==="always"?!0:t.showScoreMode==="none"?!1:r===null,M=/听录音|听力|听问句|听短文|听对话/.test(d.displayTitle),y=t.evaluationMode==="star_encourage"||t.evaluationMode==="grade_level"||t.showScoreMode==="none",z=[];y||(r!==null&&z.push(`每小题 ${r} 分`),z.push(`共 ${d.targetScore} 分`)),w&&z.push(w);const H=t.sectionScoreBox&&!y?`<span class="sec-score-box"><span>得分</span><i></i>${t.scoreTableReviewer?"<span>阅卷人</span><i></i>":""}</span>`:"",B=z.length>0?` <span class="sec-pts">（${z.join("，")}）</span>`:"",I=`<div class="sec-title-wrap">
      ${H}
      <h2 class="sec-title">${_(d.displayTitle)}${B}</h2>
    </div>`,$=Math.round((s.secTitlePt*.3528*1.45+4.4)*m*10)/10;o.push({html:I,estHeightMm:$,keepWithNext:!0,structured:{kind:"section",estHeightMm:$,sectionIdx:d.sectionIdx,title:d.title,displayTitle:d.displayTitle,targetScore:d.targetScore,itemCount:d.entries.length,uniformScore:r,ruleHint:w}});const p=new Set;let f=0;for(;f<d.entries.length;){const h=d.entries[f],u=h.question;if(u.group&&!p.has(u.group.id)){p.add(u.group.id);const S=u.group.kind==="dialogue_5choose5",j=Ee(u.group.title),P=u.group.passage||"";let L=P,F="",E=0;if(S){const G=P.match(/\n*【备选句子[^】]*】\s*([\s\S]*)$/i);if(G){L=P.slice(0,G.index).trim();const W=G[1].split(/\n+/).map(K=>K.trim()).filter(Boolean);W.length>0&&(E=Math.ceil(W.length/2),F=`<div class="dlg-option-bank">${W.map(K=>`<div class="dlg-opt-line">${A(K,!0,{glueTrailingBracket:!1})}</div>`).join("")}</div>`)}else if(Array.isArray(u.options)&&u.options.length>0){const W=u.options.map((K,ae)=>{const Z=String(K).replace(/^[A-F][.、．\s]+/,"");return`${String.fromCharCode(65+ae)}. ${Z}`});E=Math.ceil(W.length/2),F=`<div class="dlg-option-bank">${W.map(K=>`<div class="dlg-opt-line">${A(K,!0,{glueTrailingBracket:!1})}</div>`).join("")}</div>`}}const N=Math.max(9.5,s.bodyPt-.5),R=Math.max(60,i-6),U=L.split(/\n+/).filter(G=>G.trim().length>0),Y=U.reduce((G,W)=>{const K=u.subjectId===3?0:N*.3528*2,ae=J(W.trim(),N)+K;return G+Math.max(1,Math.ceil(ae/R))},0),O=Math.max(0,U.length-1)*.8,V=`<div class="group-box">
          <div class="group-title">${_(j)}</div>
          ${F}
          ${L?`<div class="group-passage">${tt(L,u.subjectId===3)}</div>`:""}
          ${u.group.mediaSvg&&u.group.mediaSvg.trim().startsWith("<svg")?`<div class="q-svg">${u.group.mediaSvg}</div>`:""}
        </div>`,D=(11.8+Math.max(1,Y)*(N*.3528*1.62)+O+(E>0?5.5+E*5.2:0)+(u.group.mediaSvg?42:0))*m;if(o.push({html:V,estHeightMm:Math.round(D*10)/10,keepWithNext:!0,structured:{kind:"group",estHeightMm:Math.round(D*10)/10,group:{...u.group,title:j,passage:L}}}),S){const G=u.group.id,W=[];for(;f<d.entries.length&&d.entries[f].question.groupId===G;)W.push(d.entries[f]),f+=1;const ae=`<div class="dlg-answer-strip"><div class="dlg-answer-tip">请将最恰当选项的字母代号填入对应括号内：</div><div class="dlg-slots-row">${W.map((Z,ct)=>`<span class="dlg-slot" data-qid="${Z.question.id}"><b>(${ct+1})</b> <span class="dlg-qno">第${Z.no}题</span> <span class="q-choice-blank">（&emsp;&emsp;）</span></span>`).join("")}</div></div>`;o.push({html:ae,estHeightMm:19*m,structured:{kind:"dialogue_slots",estHeightMm:19*m,sectionIdx:d.sectionIdx,entries:W.map(Z=>({no:Z.no,score:Z.score,question:Z.question}))}});continue}}if(ge(u,h.score,d.title,h.extraBlankLines)){const S=n||a?Math.min(3,t.oralColumns):t.oralColumns,j=!0,P=[];for(;f<d.entries.length&&ge(d.entries[f].question,d.entries[f].score,d.title,d.entries[f].extraBlankLines);)P.push(d.entries[f]),f+=1;for(let L=0;L<P.length;L+=S){const F=P.slice(L,L+S),E=Math.max(32,(i-(S-1)*(n?4:5))/S),N=0,R=F.map(D=>{const G=D.question.stem.replace(/^(?:直接写出得数|算一算|口算|计算下列各题)[：:]\s*/,""),W=G.includes("___");return`<div class="q-pack-cell no-item-no" data-qid="${D.question.id}"><span class="q-pack-body">${A(G,!1,{glueTrailingBracket:!1})}${W?"":'<span class="q-inline-ans"></span>'}</span></div>`}).join(""),U=s.bodyPt*.3528*s.lineHeight,Y=F.some(D=>/\\d?frac\s*\{/.test(Xe(D.question.stem))),O=Math.max(1,...F.map(D=>{const G=D.question.stem.replace(/^(?:直接写出得数|算一算|口算|计算下列各题)[：:]\s*/,"").replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g,"$1/$2").replace(/\$/g,""),W=G.includes("___")?10:18,K=J(G.replace(/_{3,}/g,""),s.bodyPt)+W;return Math.max(1,Math.ceil(K/Math.max(24,E-N)))})),V=Math.round((U*O+(Y?6.2:0)+2)*m*10)/10;o.push({html:`<div class="q-pack-grid cols-${S}">${R}</div>`,estHeightMm:V,structured:{kind:"pack_row",estHeightMm:V,sectionIdx:d.sectionIdx,cols:S,packKind:"oral",showItemScore:!1,hideItemNo:j,entries:F.map(D=>({no:D.no,score:D.score,extraBlankLines:D.extraBlankLines,question:D.question}))}})}continue}if(h.extraBlankLines===0&&je(u,h.score,d.title)){const S=n?2:Math.min(3,Math.max(2,t.verticalColumns)),j=[];for(;f<d.entries.length&&d.entries[f].extraBlankLines===0&&je(d.entries[f].question,d.entries[f].score,d.title);)j.push(d.entries[f]),f+=1;const P=n||t.density==="ultra"?24:t.density==="compact"?30:36,L=Math.max(40,(i-(S-1)*3.7)/S-2),F=s.bodyPt*.3528*s.lineHeight;for(let E=0;E<j.length;E+=S){const N=j.slice(E,E+S),R=N.map(O=>{const V=Pe(O.question.stem,d.title);return`<div class="q-vert-cell" data-qid="${O.question.id}">
                  <div class="q-vert-stem"><span class="q-no">${O.no}.</span> ${A(V,!1,{glueTrailingBracket:!1})}${v?` <span class="q-score">（${O.score}分）</span>`:""}</div>
                  <div class="q-work-area math-vert" style="height:${P}mm"></div>
                </div>`}).join(""),U=N.reduce((O,V)=>{const D=Pe(V.question.stem,d.title),G=J(Q(D,!1),s.bodyPt)+7;return Math.max(O,Math.ceil(G/L))},1),Y=Math.round((P+U*F+3.2)*m*10)/10;o.push({html:`<div class="q-pack-grid cols-${S} vert-grid">${R}</div>`,estHeightMm:Y,structured:{kind:"pack_row",estHeightMm:Y,sectionIdx:d.sectionIdx,cols:S,packKind:"vertical",showItemScore:v,entries:N.map(O=>({no:O.no,score:O.score,extraBlankLines:O.extraBlankLines,question:O.question}))}})}continue}if(!n&&!a&&i>=150&&h.extraBlankLines===0&&we(u)&&f+1<d.entries.length&&d.entries[f+1].extraBlankLines===0&&we(d.entries[f+1].question)){const S=i>=165&&f+2<d.entries.length&&d.entries[f+2].extraBlankLines===0&&ve(u)&&ve(d.entries[f+1].question)&&ve(d.entries[f+2].question),j=S?3:2,P=S?[d.entries[f],d.entries[f+1],d.entries[f+2]]:[d.entries[f],d.entries[f+1]];f+=j;const L=Math.max(48,Math.floor((i-(j-1)*(j===3?3:4))/j)-4),F=P.map(R=>`<div class="q-visual-card">${De(R.question,R.no,R.score,t,s,L,n,0,v,M,d.displayTitle)}</div>`).join(""),E=P.map(R=>{const U=Ye(R.question,R.score,t,s,L,n,0,m,d.displayTitle),Y=ne(R.question.mediaSvg||""),O=n?26:t.density==="ultra"?28:t.density==="compact"?35:44,V=(Y?Math.min(O,Math.max(18,Y.h*.2646+4)):O)*m,G=Math.max(0,V-(j===3?23:27)),W=j===3?4.2:5;return Math.max(j===3?36:40,U-G+W)}),N=Math.round((Math.max(...E)+3.2)*10)/10;o.push({html:`<div class="q-visual-grid cols-${j}">${F}</div>`,estHeightMm:N,structured:{kind:"pack_row",estHeightMm:N,sectionIdx:d.sectionIdx,cols:j,packKind:j===3?"visual_grid":"visual_pair",showItemScore:v,entries:P.map(R=>({no:R.no,score:R.score,extraBlankLines:R.extraBlankLines,question:R.question}))}});continue}if(t.density!=="relaxed"&&h.extraBlankLines===0&&We(u)&&f+1<d.entries.length&&d.entries[f+1].extraBlankLines===0&&We(d.entries[f+1].question)){const S=[d.entries[f],d.entries[f+1]];f+=2;const j=S.map(N=>{const R=pe(N.question,d.displayTitle).stem,U=/（[\u3000\s]*）|\(\s*\)/.test(R),Y=N.question.type==="judge"&&t.judgeStyle==="bracket"&&!U?'<span class="q-choice-blank">（&emsp;&emsp;）</span>':"";return`<div class="q-pack-cell" data-qid="${N.question.id}"><span class="q-no">${N.no}.</span> <span>${A(R,N.question.subjectId===3,{blankTier:ke(N.question)})}${Y}</span>${v?` <span class="q-score">（${N.score}分）</span>`:""}</div>`}).join(""),P=Math.max(45,(i-3.2)/2-2),L=s.bodyPt*.3528*s.lineHeight,F=S.reduce((N,R)=>{const U=pe(R.question,d.displayTitle).stem,Y=J(Q(U,R.question.subjectId===3),s.bodyPt)+14;return Math.max(N,Math.ceil(Y/P))},1),E=Math.round((F*L+2)*m*10)/10;o.push({html:`<div class="q-pack-grid cols-2 pair-grid">${j}</div>`,estHeightMm:E,structured:{kind:"pack_row",estHeightMm:E,sectionIdx:d.sectionIdx,cols:2,packKind:"pair",showItemScore:v,entries:S.map(N=>({no:N.no,score:N.score,extraBlankLines:N.extraBlankLines,question:N.question}))}});continue}const k=Ye(u,h.score,t,s,i,n,h.extraBlankLines,m,d.displayTitle);o.push({html:De(u,h.no,h.score,t,s,i,n,h.extraBlankLines,v,M,d.displayTitle),estHeightMm:k,structured:{kind:"question",estHeightMm:k,sectionIdx:d.sectionIdx,no:h.no,score:h.score,showItemScore:v,extraBlankLines:h.extraBlankLines,question:u}}),f+=1}}return o}function at(e,t,s){let i=e[t].estHeightMm,n=t;for(;e[n].keepWithNext&&n+1<e.length;)n+=1,i+=e[n].estHeightMm;return Math.min(i,s*.92)}function de(e,t){const s=[];let i=[],n=0;for(let a=0;a<e.length;a+=1){const l=e[a],c=l.keepWithNext?at(e,a,t):l.estHeightMm;i.some(m=>!m.keepWithNext)&&n+c>t&&(s.push(i),i=[],n=0),i.push(l),n+=l.estHeightMm}return i.length>0&&s.push(i),s.length>0?s:[[]]}function St(e,t,s){const i=e.reduce((b,r)=>b+r.estHeightMm,0),n=Math.max(85,s-i-6),a=[];let l=0,c=[],o=[],m="left",g=0;const d=()=>l===0?n:s,C=()=>{a.push({headerBlocks:l===0?e:[],leftBlocks:c,rightBlocks:o}),l+=1,c=[],o=[],m="left",g=0};for(let b=0;b<t.length;b+=1){const r=t[b],x=d(),w=r.keepWithNext?at(t,b,x):r.estHeightMm;(m==="left"?c:o).some(y=>!y.keepWithNext)&&g+w>x&&(m==="left"?(m="right",g=0):C()),m==="left"?c.push(r):o.push(r),g+=r.estHeightMm}return(c.length>0||o.length>0||a.length===0)&&C(),a}function Mt(e,t,s,i,n=""){const a=i?`<div class="a5-footer">${n?`${_(n)} · `:""}第 ${t} 页 / 共 ${s} 页</div>`:"";return`<div class="a5-half">
    <div class="a5-body">${e}</div>
    ${a}
  </div>`}function Ue(){return'<div class="a5-half blank-half"><div class="a5-body"></div></div>'}function re(e,t,s,i,n,a,l=!1){const c=e.length,o=e.map((b,r)=>Mt(b.map(x=>x.html).join(""),r+1,c,a,t)),m=[];if(s==="booklet"){const b=o.slice();for(;b.length%4!==0;)b.push(Ue());const r=b.length,x=r/4;for(let v=0;v<x;v+=1){const M=b[r-1-2*v],y=b[2*v],z=b[2*v+1],H=b[r-2-2*v];m.push(`<div class="a4-2up-sheet front">
        <div class="a5-slot left">${M}</div>
        <div class="cut-guide"></div>
        <div class="a5-slot right">${y}</div>
      </div>`),m.push(`<div class="a4-2up-sheet back ${n==="long"?"flip-180":""}">
        <div class="a5-slot left">${z}</div>
        <div class="cut-guide"></div>
        <div class="a5-slot right">${H}</div>
      </div>`)}const w=i?Math.ceil(m.length/2):m.length;return{html:m.join(""),logicalCount:c,physicalSheets:w}}const g=o.slice();i&&g.length%2===1&&(g.length>1||l)&&g.push(Ue());for(let b=0;b<g.length;b+=1){const r=i&&b%2===1;m.push(`<div class="a4-2up-sheet ${r?"back":"front"} ${r&&n==="long"?"flip-180":""}">
      <div class="a5-slot left">${g[b]}</div>
      <div class="cut-guide"></div>
      <div class="a5-slot right">${g[b]}</div>
    </div>`)}const C=i?Math.ceil(m.length/2):m.length;return{html:m.join(""),logicalCount:c,physicalSheets:C}}function Ct(e,t){const s=t.difficultyBuckets.map(a=>`<tr><td>${_(a.label)}</td><td>${a.count} 题</td><td>${a.score} 分</td><td>${a.percent}%</td></tr>`).join(""),i=t.unitCoverage.map(a=>`<tr><td>${_(a.unitTitle)}</td><td>第 ${a.questionNos.join("、")} 题</td><td>${a.count} 题</td><td>${a.score} 分</td></tr>`).join(""),n=t.typeBreakdown.map(a=>`<tr><td>${_(a.label)}</td><td>${a.count} 题</td><td>${a.score} 分</td><td>${a.percent}%</td></tr>`).join("");return[{html:`<div class="bp-sheet">
        <header class="paper-header compact">
          <h1 class="paper-title">${_(e.title)} · 双向细目表与试卷分析</h1>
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
      </div>`,estHeightMm:140}]}function He(e,t,s,i){var g,d,C,b,r,x;const n=[];if(s.includeAnswerSheet){const v=s.answerSheetTheme==="exam_red"?"as-card as-theme-red":"as-card",M=i<145,y=s.answerSheetBarcode?`<div class="as-exam-id-zone">
          <div class="as-barcode-box">
            <div class="as-barcode-title">贴条形码区</div>
            <div class="as-barcode-sub">（正面朝上，切勿贴出虚线方框）</div>
          </div>
          <div class="as-id-grid-box">
            <div class="as-id-grid-head">准考证号 / 学号填涂区</div>
            <div class="as-id-cols">
              ${Array.from({length:6}).map(()=>`<div class="as-id-col">
                    <div class="as-id-write"></div>
                    ${Array.from({length:10}).map(($,p)=>`<span class="as-id-num">[${p}]</span>`).join("")}
                  </div>`).join("")}
            </div>
          </div>
        </div>`:"";n.push({html:`<div class="${v} as-head-block">
        <div class="as-card-title">${_(s.schoolName?`${s.schoolName} · `:"")}${_(e.title)} · 答题卡</div>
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
      </div>`,estHeightMm:s.answerSheetBarcode?58:29});const z=t.filter($=>$.question.type==="single"||$.question.type==="multiple"||$.question.type==="judge"),H=t.filter($=>$.question.type==="fill"||$.question.type==="cloze"||$.question.type==="pinyin_word"||ze($.question,$.score,$.sectionTitle)),B=new Set(H.map($=>$.question.id)),I=t.filter($=>$.question.type!=="single"&&$.question.type!=="multiple"&&$.question.type!=="judge"&&!B.has($.question.id));if(z.length>0){const $=[];for(let h=0;h<z.length;h+=5){const k=z.slice(h,h+5).map(S=>{const j=S.question.type==="judge"?'<span class="as-b">[√]</span><span class="as-b">[×]</span>':'<span class="as-b">[A]</span><span class="as-b">[B]</span><span class="as-b">[C]</span><span class="as-b">[D]</span>';return`<div class="as-obj-row"><span class="as-qno">${S.no}</span><span class="as-bubbles">${j}</span></div>`}).join("");$.push(`<div class="as-obj-group">${k}</div>`)}const p=M?2:4,f=Math.ceil($.length/p);n.push({html:`<div class="${v} as-panel">
          <div class="as-panel-title">一、客观题填涂区（共 ${z.length} 小题）</div>
          <div class="as-obj-matrix cols-${p}">${$.join("")}</div>
        </div>`,estHeightMm:10+f*24})}if(H.length>0){const $=H.every(k=>ze(k.question,k.score,k.sectionTitle)),p=M?$?2:1:$?4:2,f=H.map(k=>{var S;if(k.question.type==="pinyin_word"){const j=k.question.options&&typeof k.question.options=="object"?k.question.options:null,P=((S=j==null?void 0:j.words)==null?void 0:S.reduce((L,F)=>L+(Array.isArray(F.chars)?F.chars.length:2),0))||4;return`<div class="as-fill-row full"><span class="as-qno">${k.no}.</span>${nt(Math.min(12,P),e.grade<=2?12:10)}</div>`}return k.no===0?`<div class="as-fill-row"><span class="as-fill-line"></span><span class="as-pts">(${k.score}分)</span></div>`:`<div class="as-fill-row"><span class="as-qno">${k.no}.</span><span class="as-fill-line"></span><span class="as-pts">(${k.score}分)</span></div>`}).join(""),h=H.filter(k=>k.question.type==="pinyin_word").length,u=H.length-h;n.push({html:`<div class="${v} as-panel">
          <div class="as-panel-title">${z.length>0?"二":"一"}、填空与直接作答区（共 ${H.length} 小题）</div>
          <div class="as-fill-grid cols-${p}">${f}</div>
        </div>`,estHeightMm:12+h*(e.grade<=2?15:13)+Math.ceil(u/p)*8.5})}if(I.length>0){const $=z.length>0&&H.length>0?"三":z.length>0||H.length>0?"二":"一";n.push({html:`<div class="${v} as-subj-header">${$}、计算、简答与表达作答区（请在对应题号边框内作答）</div>`,estHeightMm:8,keepWithNext:!0});for(const p of I){const f=p.question,h=Be(f,p.score),u=Te(f,p.score);if(h){const{cols:k,rows:S}=Se(f,M?16:s.essayColumns,s.density,M,0),j=Array.from({length:S}).map((P,L)=>{const F=(L+1)*k,E=s.essayMark&&F%100===0?`<span class="as-essay-mark">${F}字</span>`:"";return`<div class="as-essay-row" style="grid-template-columns:repeat(${k},1fr)">${Array.from({length:k}).map(()=>'<span class="as-essay-cell"></span>').join("")}${E}</div>`}).join("");n.push({html:`<div class="${v} as-subj-box">
              <div class="as-subj-bar"><span>第 ${p.no} 题 · 习作答题区（${p.score} 分）</span><span class="as-subj-hint">请在方格内工整书写</span></div>
              <div class="as-essay-grid">${j}</div>
            </div>`,estHeightMm:S*(M?6.8:8.4)+12})}else if(u){const k=M?5:7;n.push({html:`<div class="${v} as-subj-box">
              <div class="as-subj-bar"><span>第 ${p.no} 题 · 英语书面表达（${p.score} 分）</span><span class="as-subj-hint">四线三格规范书写</span></div>
              <div class="as-en-pad">${le(k,M)}</div>
            </div>`,estHeightMm:k*12.5+12})}else{const k=f.type==="calculation"?p.score>=5?30:22:p.score>=8?36:26,j=f.subjectId===1||f.subjectId===3?Array.from({length:Math.max(2,Math.floor(k/8.5))}).map(()=>'<div class="as-ruled-line"></div>').join(""):`<div class="as-math-pad" style="height:${k}mm"></div>`;n.push({html:`<div class="${v} as-subj-box">
              <div class="as-subj-bar"><span>第 ${p.no} 题（${p.score} 分）</span><span class="as-subj-hint">${f.subjectId===2?"请写出完整计算或解答步骤":"请在框内作答"}</span></div>
              <div class="as-subj-body">${j}</div>
            </div>`,estHeightMm:k+10})}}}}const a=s.includeBlueprintTable?Ct(e,Ae(e)):[],l=[];if(s.includeTeacherExplanation){l.push({html:`<header class="paper-header compact">
        <h1 class="paper-title">${_(e.title)} · 参考答案与教师讲解</h1>
        <div class="paper-sub">供教师批改讲评使用（含考点定位、分步讲解与易错提醒）</div>
      </header>`,estHeightMm:18});for(const w of t){const v=w.question,M=X(v.answer,{type:v.type,options:v.options}),y=v.explanation,z=(d=(g=v.rubric)==null?void 0:g.tiers)!=null&&d.length?`<div class="exp-rubric"><b>评分标准：</b>${v.rubric.tiers.map($=>`${_($.level)}(${_($.score)}): ${_($.criteria)}`).join(" ｜ ")}</div>`:"",H=w.no>0?`第 ${w.no} 题（${w.score}分）`:`直接写出得数 · 第 ${w.oralOrder??1} 题（${w.score}分）`,B=(((C=y==null?void 0:y.kpFocus)==null?void 0:C.length)??0)+(((b=y==null?void 0:y.steps)==null?void 0:b.length)??((r=v.solution)==null?void 0:r.length)??0)+(((x=y==null?void 0:y.pitfall)==null?void 0:x.length)??0)+M.length,I=12+Math.ceil(B/Math.max(24,Math.floor(i/3.1)))*4.2+(z?8:0);l.push({html:`<div class="exp-item">
          <div class="exp-head">
            <span class="exp-no">${H}</span>
            <span class="exp-ans">答案：${A(M,v.subjectId===3)}</span>
          </div>
          ${y!=null&&y.kpFocus?`<div class="exp-line kp">${A(y.kpFocus)}</div>`:""}
          ${y!=null&&y.steps?`<div class="exp-line">${A(y.steps)}</div>`:v.solution?`<div class="exp-line">${A(v.solution)}</div>`:""}
          ${y!=null&&y.pitfall?`<div class="exp-line pitfall">${A(y.pitfall)}</div>`:""}
          ${z}
        </div>`,estHeightMm:I})}}const c=[],o=t.filter(w=>{var v;return!!(w.question.audioText||(v=w.question.group)!=null&&v.audioScript)});if(s.includeListeningScript&&o.length>0){c.push({html:`<header class="paper-header compact">
        <h1 class="paper-title">${_(e.title)} · 英语听力原文</h1>
        <div class="paper-sub">提示：每小题读两遍，两遍间停顿 3 秒，题间停顿 5 秒</div>
      </header>`,estHeightMm:18});const w=new Set;for(const v of o){const M=v.question.group;M!=null&&M.audioScript?w.has(M.id)||(w.add(M.id),c.push({html:`<div class="listen-block"><div class="listen-head">【短文/对话听力 · ${_(Ee(M.title))}（读两遍）】</div><p>${A(M.audioScript,!0)}</p></div>`,estHeightMm:14+Math.ceil(M.audioScript.length/36)*4.5})):v.question.audioText&&c.push({html:`<div class="listen-row"><b>第 ${v.no} 题：</b>${A(v.question.audioText,!0)}</div>`,estHeightMm:7+Math.ceil(v.question.audioText.length/40)*4.2})}}const m=[];return s.includeQuickAnswerCard&&t.length>0&&m.push({html:ot(e,t,i),estHeightMm:140}),{answerBlocks:n,quickAnswerBlocks:m,blueprintBlocks:a,explanationBlocks:l,listeningBlocks:c}}function ot(e,t,s=180){const i=t??_e(e,"standard").numbered,n=new Map;for(const c of i){const o=Ne(c.sectionTitle||"精选试题")||"精选试题",m=n.get(o)??[];m.push(c),n.set(o,m)}const a=s<140,l=[];for(const[c,o]of n.entries()){const m=Math.round(o.reduce((b,r)=>b+Number(r.score||0),0)*100)/100,g=o.filter(b=>b.no===0),d=o.filter(b=>b.no>0),C=[];if(g.length>0){const b=a?3:4,r=g.map(x=>{const w=X(x.question.answer,{type:x.question.type,options:x.question.options});return`<div class="qa-oral-cell"><b class="qa-val">${A(w,!1)}</b></div>`}).join("");C.push(`<div class="qa-oral-block">
        <div class="qa-oral-tip">直接写出得数（按行从左到右，共 ${g.length} 小题）：</div>
        <div class="qa-oral-grid cols-${b}">${r}</div>
      </div>`)}if(d.length>0){const b=d.every(x=>{const w=X(x.question.answer,{type:x.question.type,options:x.question.options});return(x.question.type==="single"||x.question.type==="multiple"||x.question.type==="judge")&&w.length<=8}),r=!b&&d.length>=3&&d.every(x=>{const w=X(x.question.answer,{type:x.question.type,options:x.question.options});return w.length>0&&w.length<=14&&!w.includes(`
`)});if(b||r){const x=b?a?4:5:a?2:4,w=d.map(v=>{const M=X(v.question.answer,{type:v.question.type,options:v.question.options}),y=v.question.type==="judge"?/正确|√/.test(M)?"√":"×":b?M.replace(/^([A-F])[.、．\s].*$/,"$1"):M;return`<div class="qa-obj-cell"><span class="qa-no">${v.no}.</span><b class="qa-val">${b?_(y):A(y,v.question.subjectId===3)}</b><em class="qa-pt">(${v.score})</em></div>`}).join("");C.push(`<div class="qa-obj-grid cols-${x}">${w}</div>`)}else{const x=d.map(w=>{const v=X(w.question.answer,{type:w.question.type,options:w.question.options}),M=v.length>140?`${v.slice(0,138)}…`:v;return`<div class="qa-row">
              <span class="qa-no">${w.no}.</span>
              <span class="qa-ans">${A(M,w.question.subjectId===3)}</span>
              <span class="qa-pt">${w.score}分</span>
            </div>`}).join("");C.push(`<div class="qa-row-list">${x}</div>`)}}l.push(`<div class="qa-sec">
      <div class="qa-sec-head"><span>${_(c)}</span><span>共 ${o.length} 题 · ${m} 分</span></div>
      ${C.join("")}
    </div>`)}return`<div class="qa-card">
    <div class="qa-head">
      <div class="qa-title">${_(e.title)} · 批改速查答案卡</div>
      <div class="qa-sub">教师红笔批改专用（单页紧凑版 · 共 ${i.length} 题 · 满分 ${e.totalScore} 分）</div>
    </div>
    ${l.join("")}
  </div>`}function zt(e,t,s,i=!1){var H;const n=e.kind==="lesson_worksheet"||!!((H=e.reviewMeta)!=null&&H.lessonTitle),l={none:"",circle:"○",triangle:"△",square:"□"}[s.stealthTierBadge]??"",c=l?`<span class="stealth-tier-mark" style="float:right;font-size:11pt;color:#64748b;font-weight:600;letter-spacing:1px">${l}</span>`:"",o=s.schoolName?`<div class="paper-school">${_(s.schoolName)}</div>`:"",m=s.handwritingScore>0?` · 卷面分 ${s.handwritingScore} 分`:"",g=s.bonusScore>0?` · 附加题 ${s.bonusScore} 分`:"",d=s.evaluationMode==="star_encourage"||s.evaluationMode==="grade_level",C=d?`建议用时 ${e.duration} 分钟 · 素养达成诊断`:n?`建议用时 ${e.duration} 分钟 · 满分 ${e.totalScore} 分${m}`:`满分 ${e.totalScore} 分 · 建议用时 ${e.duration} 分钟${m}${g}`,b=s.evaluationMode==="star_encourage"?'<span class="meta-field">成长点亮：☆☆☆☆☆</span>':s.evaluationMode==="grade_level"?'<span class="meta-field">综合等第：□优秀 &nbsp;□良好 &nbsp;□合格 &nbsp;□待加强</span>':n?'<span class="meta-field">日期：<span class="meta-line date-sm"></span>月<span class="meta-line date-sm"></span>日</span>':'<span class="meta-field">得分：<span class="meta-line score"></span></span>',r=s.infoLayout==="top"?`<div class="student-meta">
            <span class="meta-field">班级：<span class="meta-line cls"></span></span>
            <span class="meta-field">姓名：<span class="meta-line name"></span></span>
            ${b}
          </div>`:"",x=s.notice?`<div class="paper-notice">${_(s.notice).replace(/\n/g,"<br/>")}</div>`:"",w=[...t.map((B,I)=>`<th>${st[I]??I+1}</th>`),...s.handwritingScore>0?["<th>卷面</th>"]:[],...s.bonusScore>0?["<th>附加</th>"]:[],"<th>总分</th>"],v=t.length+(s.handwritingScore>0?1:0)+(s.bonusScore>0?1:0)+1,M=s.showScoreTable&&!d&&t.length>0?`<table class="score-table">
          <tr><th>题号</th>${w.join("")}</tr>
          <tr><td>得分</td>${Array.from({length:v}).map(()=>"<td>&nbsp;</td>").join("")}</tr>
          ${s.scoreTableReviewer?`<tr><td>阅卷人</td>${Array.from({length:v}).map(()=>"<td>&nbsp;</td>").join("")}</tr>`:""}
        </table>`:"";let y=i?19:s.density==="relaxed"?22:19;return s.schoolName&&(y+=5.5),s.infoLayout==="top"&&(y+=i?9:10),s.notice&&(y+=9.5),s.showScoreTable&&!d&&(y+=s.scoreTableReviewer?17:12),{html:`<header class="paper-header ${i?"a5-header":""} ${s.density!=="relaxed"?"compact":""}">
    ${c}${o}
    <h1 class="paper-title">${_(e.title)}</h1>
    <div class="paper-sub">${_(C)}</div>
    ${r}
    ${x}
    ${M}
  </header>`,estHeightMm:y}}function Re(e,t,s){if(s)return 168;const i=t.density==="ultra"?21:t.density==="compact"?24:28,n=e.twoCol?11:7;return Math.max(120,e.heightMm-i-n)}function Ke(e,t){if(e.length<2)return!1;const s=n=>n.reduce((a,l)=>a+l.estHeightMm,0),i=n=>n.some(a=>a.estHeightMm>=t*.58);for(let n=0;n<e.length;n+=1){const a=e[n],l=s(a);if(n===e.length-1){const o=a.filter(m=>!m.keepWithNext).length;if(!i(a)&&l<t*.26&&o<=2)return!0}else if(!i(a)&&l<t*.48)return!0}return!1}function rt(e,t,s,i,n){const a=n?128:i.twoCol?(i.widthMm-(s.showBindingLine?52:38)-10)/2:i.widthMm-(s.showBindingLine?38:25),l=Re(i,s,n),c=zt(e,t,s,n),o=d=>{var v;const C=et(e.grade,s.typographyTier,s.density,s.fontScale,d,n),b=[],r=[];if(s.includeStudentPaper){if(b.push({html:c.html,estHeightMm:c.estHeightMm,structured:{kind:"header",estHeightMm:c.estHeightMm}}),(v=e.reviewMeta)!=null&&v.microDrill&&e.reviewMeta.microDrill.items.length>0){const M=e.reviewMeta.microDrill.kind==="zh_hanzi"?22:e.reviewMeta.microDrill.kind==="en_vocab"?25:17;b.push({html:$t(e.reviewMeta.microDrill,n,e.grade),estHeightMm:M,structured:{kind:"micro_drill",estHeightMm:M,drill:e.reviewMeta.microDrill}})}if(r.push(..._t(t,s,C,a,n,i.twoCol,d,e.grade)),s.bonusScore>0&&r.push({html:`<div class="bonus-box"><div class="bonus-head">附加拓展题（+${s.bonusScore} 分${n?"":"，不计入基础满分"}）</div><div class="bonus-body"></div></div>`,estHeightMm:n?26:30,structured:{kind:"bonus_box",estHeightMm:n?26:30,bonusScore:s.bonusScore}}),s.graphPaper!=="none"){const M=n?Math.min(s.graphPaperHeight,55):s.graphPaperHeight;r.push({html:wt(s.graphPaper,M),estHeightMm:M+(n?8:10),structured:{kind:"graph_paper",estHeightMm:M+(n?8:10),mode:s.graphPaper,heightMm:M}})}!n&&s.printRuler&&r.push({html:kt(),estHeightMm:16,structured:{kind:"print_ruler",estHeightMm:16}})}const x=s.includeStudentPaper&&i.twoCol?St(b,r,l):[],w=s.includeStudentPaper&&!i.twoCol?de([...b,...r],l):[];return{tighten:d,typo:C,contentWidthMm:a,singleColCapH:l,headerPackBlocks:b,bodyPackBlocks:r,singlePages:w,twoColPages:x}},m=s.fitOnePageTighten?.93:1,g=o(m);if(s.includeStudentPaper&&!i.twoCol&&!s.fitOnePageTighten&&Ke(g.singlePages,l))for(const d of[.93,.89]){const C=o(d);if(C.singlePages.length<g.singlePages.length&&!Ke(C.singlePages,l))return C}return g}function lt(e,t){const s=Fe(e,t),i=ie[s.paperSize]??ie.A4,{numbered:n,sectionsRender:a}=_e(e,s.sectionNaming),l=Ae(e),c=s.paperSize==="A4_2UP_A5",o=rt(e,a,s,i,c),{singleColCapH:m,headerPackBlocks:g,bodyPackBlocks:d}=o,b=[...g,...d].reduce((S,j)=>S+j.estHeightMm,0),r=i.twoCol?m*2:m,x=r>0?b/r:1,w=c?128:i.widthMm-28,v=Re({heightMm:i.heightMm,twoCol:!1},s,c),M=He(e,n,s,w),y=[];let z=0;const H=S=>S.structured??{kind:"raw_html",estHeightMm:S.estHeightMm,html:S.html};s.includeStudentPaper&&(i.twoCol?(z=o.twoColPages.length,o.twoColPages.forEach(S=>{y.push({pageNo:y.length+1,totalPages:0,part:"student",partLabel:"学生试卷",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!0,isA5TwoUp:!1,headerBlocks:S.headerBlocks.map(H),blocks:S.leftBlocks.map(H),rightBlocks:S.rightBlocks.map(H)})})):(z=o.singlePages.length,o.singlePages.forEach((S,j)=>{const P=S.map(H);y.push({pageNo:y.length+1,totalPages:0,part:"student",partLabel:c?`学生卷 A5 · 第 ${j+1} 面`:"学生试卷",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!1,isA5TwoUp:c,a5RightPageNo:c?j+1:void 0,blocks:P,rightBlocks:c?P:void 0})})));const B=!s.fitOnePageTighten&&z>1&&x-Math.floor(x)>0&&x-Math.floor(x)<=.22;s.scratch==="page"&&s.includeStudentPaper&&y.push({pageNo:y.length+1,totalPages:0,part:"draft",partLabel:"演算草稿页",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!1,isA5TwoUp:c,blocks:[{kind:"raw_html",estHeightMm:160,html:`<div class="anti-bleed-page"><div class="draft-title">演算与草稿区</div><div class="draft-sub">${_(e.title)} · 专用演算纸</div></div>`}]});const I=(S,j,P)=>{if(S.length===0)return;const L=de(S,v);for(const F of L){const E=F.map(N=>N.html).join("");y.push({pageNo:y.length+1,totalPages:0,part:j,partLabel:P,widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!1,isA5TwoUp:c,blocks:[{kind:"raw_html",estHeightMm:v,html:E}],rawHtml:E})}};I(M.answerBlocks,"answer_sheet","独立标准答题卡"),I(M.quickAnswerBlocks,"quick_answer","批改速查答案卡"),I(M.blueprintBlocks,"blueprint","双向细目表"),I(M.explanationBlocks,"explanation","参考答案与教师讲解"),I(M.listeningBlocks,"listening","英语听力原文"),y.length===0&&y.push({pageNo:1,totalPages:1,part:"student",partLabel:"学生试卷",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:i.twoCol,isA5TwoUp:c,blocks:[]});const $=y.length;y.forEach((S,j)=>{S.pageNo=j+1,S.totalPages=$});const p=$,f=Math.max(1,s.duplex?Math.ceil(p/2):p),h=c&&s.a5Imposition==="copy2"?2:1,u=c?s.a5Imposition==="booklet"?`共 ${p} 页 A5 · ${s.duplex?"双面":"单面"}对折成册（用 ${f} 张 A4）`:`共 ${p} 页 A5 · ${s.duplex?"双面":"单面"}用 ${f} 张 A4（裁切得 2 份）`:`共 ${p} 页 · ${i.shortLabel}（${s.duplex?`双面 ${f} 张`:`单面 ${f} 张`}）`,k={paperSize:s.paperSize,logicalPages:p,physicalSheets:f,baselineA4Sheets:p,copiesPerRun:h,savedPercent:0,duplex:s.duplex,nearOverflow:B,overflowRatio:Math.round(x*100)/100,summaryText:u};return{paperSize:s.paperSize,widthMm:i.widthMm,heightMm:i.heightMm,twoCol:i.twoCol,isA5TwoUp:c,pages:y,stats:k,diagnostics:l}}function jt(e,t){return lt(e,t).stats}const Qe=`
  ${fe}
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
  .phonics-u { text-decoration: underline; text-underline-offset: 2.5px; text-decoration-thickness: 1.35pt; font-weight: 600; }
  .q-stemless-row { display: grid; grid-template-columns: max-content minmax(0, 1fr) max-content; column-gap: 0.35em; align-items: baseline; }
  .q-stemless-row .q-options { padding-left: 0; margin-top: 0; }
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
  .q-visual-card .q-svg { margin: 1.2mm 0 1mm; }
  .q-visual-card .q-svg svg { max-height: 27mm; }
  .q-visual-grid.cols-3 .q-visual-card .q-svg svg { max-height: 23mm; }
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
`,Ve=`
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
`;function Pt(e,t){const s=Fe(e,t),i=ie[s.paperSize]??ie.A4,{numbered:n,sectionsRender:a}=_e(e,s.sectionNaming),l=s.paperSize==="A4_2UP_A5",c=rt(e,a,s,i,l),{typo:o,tighten:m}=c;if(l){const h=[],u=He(e,n,s,128),k=[...u.explanationBlocks,...u.listeningBlocks],S=u.answerBlocks.length>0||u.quickAnswerBlocks.length>0||u.blueprintBlocks.length>0||k.length>0;if(s.includeStudentPaper){const P=re(c.singlePages,"",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,S);h.push(P.html)}if(u.answerBlocks.length>0){const P=de(u.answerBlocks,172),L=u.quickAnswerBlocks.length>0||u.blueprintBlocks.length>0||k.length>0;h.push(re(P,"标准答题卡",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,L).html)}if(u.quickAnswerBlocks.length>0){const P=u.blueprintBlocks.length>0||k.length>0;h.push(re([u.quickAnswerBlocks],"批改速查答案卡",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,P).html)}if(u.blueprintBlocks.length>0&&h.push(re([u.blueprintBlocks],"双向细目表",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,k.length>0).html),k.length>0){const P=de(k,172);h.push(re(P,"教师参考与讲解",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,!1).html)}const j=`${(1.5*m).toFixed(2)}mm`;return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${_(e.title)}</title>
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
  .q-item { margin-bottom: ${j}; }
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
  ${Qe}
  ${Ve}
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
${s.schoolName?h.join("").replace(/<div class="a5-slot (left|right)">/g,`<div class="a5-slot $1"><div class="school-watermark" aria-hidden="true"><span>${_(s.schoolName)}</span></div>`):h.join("")}
</body>
</html>`}const g=i.heightMm<280,d=s.infoLayout==="left"?g?"学校：________ &nbsp; 班级：______ &nbsp; 姓名：______ &nbsp; 学号：____ &nbsp; …… 密 … 封 … 线 … 内 … 不 … 要 … 答 … 题 ……":"学校：____________ &nbsp; 班级：_______ &nbsp; 姓名：________ &nbsp; 学号：_____ &nbsp;&nbsp; ……… 密 …… 封 …… 线 …… 内 …… 不 …… 要 …… 答 …… 题 ………":"……… 密 …… 封 …… 线 …… 内 …… 不 …… 要 …… 答 …… 题 ………",C=i.widthMm-28,b=Re({heightMm:i.heightMm,twoCol:!1},s,!1),r=He(e,n,s,C),x=[];s.includeStudentPaper&&(i.twoCol?c.twoColPages.forEach((h,u)=>{const k=h.headerBlocks.map(P=>P.html).join(""),S=h.leftBlocks.map(P=>P.html).join(""),j=h.rightBlocks.map(P=>P.html).join("");x.push({htmlBody:`${k}<div class="explicit-cols-2"><div class="explicit-col left">${S}</div><div class="explicit-col right">${j}</div></div>`,isTwoCol:!0,showSeal:s.showBindingLine&&u===0,label:`${e.title}`})}):c.singlePages.forEach((h,u)=>{x.push({htmlBody:h.map(k=>k.html).join(""),isTwoCol:!1,showSeal:s.showBindingLine&&u===0,label:`${e.title}`})})),s.scratch==="page"&&s.includeStudentPaper&&x.push({htmlBody:`<div class="anti-bleed-page"><div class="draft-title">演算与草稿区</div><div class="draft-sub">${_(e.title)} · 专用演算纸</div></div>`,isTwoCol:!1,showSeal:!1,label:"演算草稿页"});const w=(h,u)=>{if(h.length===0)return;const k=de(h,b);for(const S of k)x.push({htmlBody:S.map(j=>j.html).join(""),isTwoCol:!1,showSeal:!1,label:u})};w(r.answerBlocks,`${e.title} · 答题卡`),w(r.quickAnswerBlocks,`${e.title} · 速查答案卡`),w(r.blueprintBlocks,`${e.title} · 双向细目表`),w(r.explanationBlocks,`${e.title} · 参考答案与讲解`),w(r.listeningBlocks,`${e.title} · 英语听力原文`),s.includeExamSignoffSheet&&x.push({htmlBody:`<div style="font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#1e293b">
        <h2 style="text-align:center;font-size:15pt;margin:0 0 4px;color:#0f172a">${_(s.schoolName||"学校教务处")} · 学科命题质量三审备案表</h2>
        <div style="text-align:center;font-size:9.5pt;color:#475569;margin-bottom:12px">试卷名称：${_(e.title)} &nbsp;|&nbsp; 适用年级：${e.grade}年级 &nbsp;|&nbsp; 试题总量：${e.items.length} 题 &nbsp;|&nbsp; 建议时长：${e.duration} 分钟</div>
        <table style="width:100%;border-collapse:collapse;font-size:9.5pt">
          <tr><th style="border:0.8pt solid #475569;padding:7px;background:#f8fafc;width:22%">核查维度</th><th style="border:0.8pt solid #475569;padding:7px;background:#f8fafc">命题质量与课标合规自查要点</th><th style="border:0.8pt solid #475569;padding:7px;background:#f8fafc;width:20%">自评结论</th></tr>
          <tr><td style="border:0.8pt solid #475569;padding:7px;font-weight:600">课标与学段边界</td><td style="border:0.8pt solid #475569;padding:7px">严格依据2022版义务教育课程标准命题，无跨学段超纲题、偏题、怪题及机械记忆凑数题。</td><td style="border:0.8pt solid #475569;padding:7px;text-align:center">□ 合规 &nbsp; □ 需修订</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:7px;font-weight:600">情境与素养导向</td><td style="border:0.8pt solid #475569;padding:7px">贴近学生生活、科技与传统文化情境，兼顾基础巩固、应用迁移与思维探究梯度。</td><td style="border:0.8pt solid #475569;padding:7px;text-align:center">□ 合规 &nbsp; □ 需修订</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:7px;font-weight:600">科学性与版面规范</td><td style="border:0.8pt solid #475569;padding:7px">题干表述准确、设问无歧义、参考答案经独立重做验算无误，字号行距符合近视防控卫生要求。</td><td style="border:0.8pt solid #475569;padding:7px;text-align:center">□ 合规 &nbsp; □ 需修订</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:12px 7px;font-weight:600">一审（学科备课组）</td><td colspan="2" style="border:0.8pt solid #475569;padding:12px 7px">审核意见：________________________________________________<br/><br/>命题人签字：______________ &nbsp;&nbsp;&nbsp; 备课组长签字：______________ &nbsp;&nbsp;&nbsp; 日期：____年__月__日</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:12px 7px;font-weight:600">二审（教研组/教导处）</td><td colspan="2" style="border:0.8pt solid #475569;padding:12px 7px">复审意见：________________________________________________<br/><br/>教导主任签字：______________ &nbsp;&nbsp;&nbsp; 日期：____年__月__日</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:12px 7px;font-weight:600">三审（分管教学副校长）</td><td colspan="2" style="border:0.8pt solid #475569;padding:12px 7px">终审批准付印意见：________________________________________<br/><br/>审定人签字：______________ &nbsp;&nbsp;&nbsp; 日期：____年__月__日</td></tr>
        </table>
      </div>`,isTwoCol:!1,showSeal:!1,label:`${e.title} · 命题三审备案表`});const v=s.schoolName?`<div class="school-watermark" aria-hidden="true"><span>${_(s.schoolName)}</span></div>`:"",M=x.length,y=x.map((h,u)=>{const k=h.showSeal?`<div class="seal-gutter"><span>${d}</span></div>`:"",S=s.pageNumber?`<footer class="sheet-page-foot">${_(h.label)} · 第 ${u+1} 页 / 共 ${M} 页</footer>`:"";return`<section class="print-sheet ${h.showSeal?"with-seal":""}">
        ${v}
        <div class="print-sheet-inner">
          ${k}
          <div class="sheet-main">${h.htmlBody}</div>
        </div>
        ${S}
      </section>`}).join(""),z=s.density==="ultra"?"7.5mm 10.5mm 6.5mm 10.5mm":s.density==="compact"?"8.5mm 12mm 7mm 12mm":"10.5mm 13.5mm 8mm 13.5mm",H=s.density==="ultra"?"26mm":s.density==="compact"?"33mm":"42mm",B=s.density==="ultra"?"44mm":s.density==="compact"?"54mm":"64mm",$=`${((s.density==="ultra"?3.5:s.density==="compact"?5.5:8.5)*m).toFixed(1)}px`,p=(i.heightMm-.8).toFixed(1),f=Math.max(150,i.heightMm-32);return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${_(e.title)}</title>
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
    min-height: ${p}mm;
    padding: ${z};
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
  .seal-gutter { width: 12mm; flex: 0 0 12mm; max-height: ${f}mm; overflow: hidden; border-right: 1px dashed #991b1b; display: flex; align-items: center; justify-content: center; writing-mode: vertical-rl; text-orientation: mixed; font-size: ${g?"7.2pt":"7.8pt"}; color: #475569; letter-spacing: ${g?"0.4px":"0.8px"}; padding: 3mm 2mm 3mm 0; white-space: nowrap; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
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
  .q-item { margin-bottom: ${$}; break-inside: avoid; page-break-inside: avoid; }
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
  .q-svg svg { max-width: 100%; max-height: ${H}; height: auto; overflow: visible; }
  .q-svg svg.zh-scene-svg { max-height: ${B}; }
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
  ${Qe}
  ${Ve}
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
</html>`}function ue(e,t,s){return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${_(e)}</title>
<style>
  @page { size: 297mm 210mm; margin: 0; }
  ${fe}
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
</html>`}function Me(e,t,s){return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${_(e)}</title>
<style>
  @page { size: 210mm 297mm; margin: 0; }
  ${fe}
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; width: 210mm; min-height: 297mm; background: #fff; color: #1e293b; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ws-a4-sheet { width: 210mm; min-height: 297mm; padding: 12mm 14mm; background: #fff; }
  ${s}
</style>
</head>
<body><div class="ws-a4-sheet">${t}</div></body>
</html>`}function Je(e,t,s,i){return Array.isArray(e)&&e.length>0?`<svg class="hz-vec-glyph" viewBox="0 0 1024 1024" aria-hidden="true"><g transform="translate(0, 900) scale(1, -1)">${e.map(a=>`<path d="${_(a)}" fill="${t}"/>`).join("")}</g></svg>`:`<span class="${i}">${_(s)}</span>`}function Ht(e){const t=!!e.a5TwoUp,s=e.gridType??"tian",i=s==="mi"||s==="huigong"||s==="pinyin-tian"?s:"tian",n=i==="pinyin-tian",a=t?8:9,l=Math.max(1,Math.min(a-1,e.traceCount??(t?2:3))),c=a-l,o=i==="mi"?"tzg-lg mzg":i==="huigong"?"tzg-lg hgg":"tzg-lg",m=(p,f=!1)=>`<span class="py-track">${xe(p,{faint:f,framed:!0})}</span>`,g=e.mode==="copybook"?e.chars.slice(0,t?n?8:10:n?10:12).map(p=>{const f=p.radical?`${p.radical}部`:"",h=p.strokes?`${p.strokes}画`:"",u=[f,h].filter(Boolean).join("·"),k=Array.isArray(p.words)&&p.words.length>0?p.words.slice(0,2).join(" "):"",S=Je(p.glyphPaths,"#b91c1c",p.char,"hz-big-txt"),j=Je(p.glyphPaths,"#cbd5e1",p.char,"tzg-trace-lg"),P=L=>{const F=L==="trace"?`<span class="${o}">${j}</span>`:`<span class="${o}"></span>`;return n?`<span class="py-tian-cell">${m(L==="trace"?p.pinyin??"":"",L==="trace")}${F}</span>`:F};return`<div class="hz-row">
              <div class="hz-sample">
                <div class="hz-py">${xe(p.pinyin??"",{framed:!1})}</div>
                <div class="hz-big">${S}</div>
                ${u?`<div class="hz-sub">${_(u)}</div>`:""}
                ${k?`<div class="hz-words">${_(k)}</div>`:""}
              </div>
              <div class="hz-boxes">
                ${Array.from({length:l}).map(()=>P("trace")).join("")}
                ${Array.from({length:c}).map(()=>P("empty")).join("")}
              </div>
            </div>`}).join(""):`<div class="dict-grid">${e.chars.slice(0,t?16:24).map(p=>{const f=p.word||p.char,h=Array.from(f),u=Math.max(2,h.length),k=(p.pinyin||"").trim(),S=k?k.split(/\s+/).filter(Boolean):[],j=Array.from({length:u}).map((P,L)=>{const F=S[L]??"";return`<div class="dict-char-col"><span class="dict-char-py">${xe(F,{framed:!0})}</span><span class="${o}"></span></div>`}).join("");return`<div class="dict-item${u>=4?" is-long":""}">
              <div class="dict-chars">${j}</div>
            </div>`}).join("")}</div>`,d=e.subtitle?`<div class="ws-sub">${_(e.subtitle)}</div>`:"",C=t?n?"11.2mm":"12.0mm":n?"13.6mm":"14.8mm",b=t?"10.6mm":"13.2mm",r=t?"5.6mm":"6.8mm",x=t?"5.8mm":"7.2mm",w=t?"5.3mm":"6.6mm",v=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><line x1="50" y1="0" x2="50" y2="100" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/><line x1="0" y1="50" x2="100" y2="50" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/></svg>'),M=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><line x1="0" y1="0" x2="100" y2="100" stroke="#f5a5a5" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="100" y1="0" x2="0" y2="100" stroke="#f5a5a5" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="50" y1="0" x2="50" y2="100" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/><line x1="0" y1="50" x2="100" y2="50" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/></svg>'),y=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><line x1="50" y1="0" x2="50" y2="100" stroke="#e57373" stroke-width="1.4" stroke-dasharray="5,4"/><line x1="0" y1="50" x2="100" y2="50" stroke="#e57373" stroke-width="1.4" stroke-dasharray="5,4"/><rect x="24" y="20" width="52" height="60" fill="none" stroke="#d97777" stroke-width="1.4" stroke-dasharray="4,3"/></svg>'),z=`url("data:image/svg+xml,${v}") center / 100% 100% no-repeat`,H=`url("data:image/svg+xml,${M}") center / 100% 100% no-repeat`,B=`url("data:image/svg+xml,${y}") center / 100% 100% no-repeat`,I=`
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
    .py-tian-cell { display: inline-flex; flex-direction: column; align-items: stretch; width: ${C}; }
    .py-track { display: block; width: ${C}; height: ${r}; line-height: 0; margin-bottom: -0.35mm; position: relative; z-index: 1; }
    .tzg-lg { position: relative; display: inline-flex; align-items: center; justify-content: center; width: ${C}; height: ${C}; border: 0.85pt solid #b91c1c; background: ${z}; box-sizing: border-box; }
    .tzg-lg.mzg { background: ${H}; }
    .tzg-lg.hgg { background: ${B}; }
    .tzg-trace-lg { font-size: ${t?"9.0mm":"11.2mm"}; color: #cbd5e1; line-height: 1; }
    .dict-grid { display: grid; grid-template-columns: repeat(${t?2:3}, minmax(0, 1fr)); gap: ${t?"7px 8px":"13px 12px"}; }
    .dict-item { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; break-inside: avoid; padding: 2px 0; }
    .dict-chars { display: inline-flex; align-items: flex-end; justify-content: center; gap: ${t?"1.1mm":"1.6mm"}; }
    .dict-char-col { display: inline-flex; flex-direction: column; align-items: center; width: ${C}; flex: 0 0 auto; }
    .dict-char-py { display: block; width: ${C}; height: ${x}; line-height: 0; margin-bottom: -0.35mm; position: relative; z-index: 1; }
    .dict-item.is-long .dict-chars { gap: ${t?"0.8mm":"1.2mm"}; }
    .dict-item.is-long .dict-char-col { width: ${b}; }
    .dict-item.is-long .tzg-lg { width: ${b}; height: ${b}; }
    .dict-item.is-long .dict-char-py { width: ${b}; height: ${w}; }
  `,$=`<div class="ws-body">
    <h1>${_(e.title)}</h1>
    ${d}
    <div class="meta">班级：________ &nbsp; 姓名：________ &nbsp; 日期：__月__日 &nbsp; 评价：☆☆☆☆☆</div>
    ${g}
  </div>`;return t?ue(e.title,$,I):Me(e.title,$,I)}function Bt(e){const t=!!e.a5TwoUp,s=e.words.slice(0,t?16:24),i=s.map((l,c)=>`<div class="en-row">
        <div class="en-cue">
          <b>${c+1}.</b>
          ${e.mode==="copy"?`<span class="en-word">${_(l.word)}</span>`:""}
          <span class="en-zh">${_(l.meaning)}</span>
        </div>
        <div class="en-four-line">
          <span></span><span></span><span></span><span></span>
          ${e.mode==="copy"?`<em class="trace-word">${_(l.word)}</em>`:""}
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
    <h1>${_(e.title)}</h1>
    <div class="meta">Class: _______ &nbsp; Name: _________ &nbsp; Score: ____ / ${s.length}</div>
    <div class="en-grid">${i}</div>
  </div>`;return t?ue(e.title,a,n):Me(e.title,a,n)}function Tt(e){const s=e.replace(/=/g,"").trim().match(/^(\d+(?:\.\d+)?)\s*([+\-×÷])\s*(\d+(?:\.\d+)?)$/);if(!s)return'<div class="drill-work"></div>';const[,i,n,a]=s;if(n==="÷")return`<div class="drill-vert-area">
      <div class="ld-box">
        <div class="ld-quotient"></div>
        <div class="ld-row">
          <span class="ld-divisor">${_(a)}</span>
          <span class="ld-bracket">${_(i)}</span>
        </div>
        <div class="ld-scratch"></div>
      </div>
    </div>`;const[l,c=""]=i.split("."),[o,m=""]=a.split("."),g=i.includes(".")||a.includes("."),d=Math.max(l.length,o.length),C=Math.max(c.length,m.length),b=(w,v)=>{const M=" ".repeat(Math.max(0,d-w.length))+w;return g?`${M}.${v.padEnd(C," ")}`:M},r=b(l,c),x=b(o,m);return`<div class="drill-vert-area">
    <div class="vc-stack">
      <div class="vc-row"><span class="vc-op"></span><span class="vc-num">${_(r)}</span></div>
      <div class="vc-row"><span class="vc-op">${_(n)}</span><span class="vc-num">${_(x)}</span></div>
      <div class="vc-rule"></div>
      <div class="vc-ans-space"></div>
    </div>
  </div>`}function Lt(e,t="#2f5d4e"){const s=String(e??"").trim();return/^#[0-9a-fA-F]{3,8}$/.test(s)?s:t}function qt(e,t){return`<svg class="drill-scaffold-svg make10" viewBox="0 0 210 104" width="100%" aria-hidden="true">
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
  </svg>`}function Ft(e,t){return`<svg class="drill-scaffold-svg break10" viewBox="0 0 216 106" width="100%" aria-hidden="true">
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
  </svg>`}function Nt(e,t){const s=e.blankPos==="top"?"":String(e.top),i=e.blankPos==="left"?"":String(e.left),n=e.blankPos==="right"?"":String(e.right);return`<svg class="drill-scaffold-svg split" viewBox="0 0 116 86" width="100%" aria-hidden="true">
    <rect x="40" y="4" width="36" height="26" rx="13" fill="${s?"#f8faf9":"#fff"}" stroke="${t}" stroke-width="${s?"1.2":"1.6"}"/>
    ${s?`<text x="58" y="22" text-anchor="middle" font-size="16" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${s}</text>`:""}
    <line x1="50" y1="30" x2="29" y2="52" stroke="${t}" stroke-width="1.25"/>
    <line x1="66" y1="30" x2="87" y2="52" stroke="${t}" stroke-width="1.25"/>
    <rect x="11" y="52" width="36" height="26" rx="4" fill="${i?"#f8faf9":"#fff"}" stroke="${t}" stroke-width="${i?"1.2":"1.6"}"/>
    ${i?`<text x="29" y="70" text-anchor="middle" font-size="16" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${i}</text>`:""}
    <rect x="69" y="52" width="36" height="26" rx="4" fill="${n?"#f8faf9":"#fff"}" stroke="${t}" stroke-width="${n?"1.2":"1.6"}"/>
    ${n?`<text x="87" y="70" text-anchor="middle" font-size="16" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${n}</text>`:""}
  </svg>`}function Ce(e,t){var C,b;const{twoUp:s,accent:i,showFooterKey:n}=t,a=e.category==="vertical"||e.layoutStyle==="vertical",l=e.oralType==="make10"||e.oralType==="break10"||e.oralType==="split",c=e.items.map(r=>{var M,y,z;if(((M=r.visualMeta)==null?void 0:M.kind)==="make10")return`<div class="drill-cell scaffold-card">
          <span class="drill-badge">${r.index}</span>
          ${qt(r.visualMeta,i)}
        </div>`;if(((y=r.visualMeta)==null?void 0:y.kind)==="break10")return`<div class="drill-cell scaffold-card">
          <span class="drill-badge">${r.index}</span>
          ${Ft(r.visualMeta,i)}
        </div>`;if(((z=r.visualMeta)==null?void 0:z.kind)==="split")return`<div class="drill-cell split-card">
          <span class="drill-badge">${r.index}</span>
          ${Nt(r.visualMeta,i)}
        </div>`;if(e.category==="equation")return`<div class="drill-cell equation">
          <div class="drill-head"><span class="drill-no">${r.index}.</span> <span class="drill-expr">${A(r.expression)}</span></div>
          <div class="drill-work"></div>
        </div>`;if(a&&/^[0-9.\s]+[+\-−×÷][0-9.\s]+=?$/.test(r.expression.trim()))return`<div class="drill-cell vertical">
          <div class="drill-head"><span class="drill-no">${r.index}.</span> <span class="drill-expr">${A(r.expression)}</span></div>
          ${Tt(r.expression)}
        </div>`;const x=e.showItemNumbers!==!1,w=r.oralType==="compare"||r.oralType==="fill"||r.expression.includes("○")||r.expression.includes("( )"),v=A(r.expression.replace(/\(\s*\)/g,"（　　）"));return`<div class="drill-cell oral">
        ${x?`<span class="drill-no">${r.index}.</span>`:""}
        <span class="drill-expr">${v}</span>
        ${w?"":'<span class="drill-blank"></span>'}
      </div>`}).join(""),o=(C=e.className)!=null&&C.trim()?`<span class="meta-val">${_(e.className.trim())}</span>`:'<span class="meta-line"></span>',m=(b=e.studentName)!=null&&b.trim()?`<span class="meta-val">${_(e.studentName.trim())}</span>`:'<span class="meta-line"></span>',g=e.totalPages&&e.totalPages>1?`<span class="page-pill">第 ${e.pageNumber??1} / ${e.totalPages} 份</span>`:"",d=n&&!s?`<div class="key-box">
          <div class="key-title">参考答案（打印后可沿虚线裁开）</div>
          <div class="key-grid">${e.items.map(r=>`<span><b>${r.index}.</b> ${A(r.answer,!1,{glueTrailingBracket:!1})}</span>`).join("")}</div>
        </div>`:"";return`<div class="ws-body${l?" is-scaffold":""}">
    <div class="ws-head-row">
      <h1>${_(e.title)}</h1>
      ${g}
    </div>
    <div class="meta">
      <span>班级：${o}</span>
      <span>姓名：${m}</span>
      <span>日期：<span class="meta-line sm"></span></span>
      <span>限时：${e.estimatedMinutes} 分</span>
      <span>对题：___ / ${e.items.length}</span>
    </div>
    <div class="drill-grid">${c}</div>
    ${d}
  </div>`}function dt(e,t={}){const s=e.length>0?e:[],i=s[0];if(!i)return Me("口算练习单","<p>暂无题目</p>","");const n=!!t.a5TwoUp,a=n||t.orientation==="landscape",l=Lt(t.lineColor??i.lineColor,"#2f5d4e"),c=t.printPreset??"footer_answer_strip",o=i.category==="vertical"||i.layoutStyle==="vertical",m=i.oralType==="make10"||i.oralType==="break10",g=i.oralType==="split",d=i.cols??(m?2:g?4:3),C=n?Math.min(d,g?3:2):d,b=i.items.length,r=!o&&!m&&!g&&b>=60,x=!o&&!m&&!g&&b>=90,w=`
    .ws-body { font-family: ${se}, "Noto Serif SC", "Songti SC", "SimSun", serif; color: #0f172a; }
    .ws-head-row { position: relative; display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 4px; }
    h1 { text-align: center; font-size: ${n?"11.8pt":"15pt"}; margin: 0; color: #162420; letter-spacing: 0.03em; }
    .page-pill { font-family: "PingFang SC", sans-serif; font-size: 8.2pt; font-weight: 700; color: ${l}; border: 0.8pt solid ${l}; border-radius: 99px; padding: 1px 7px; white-space: nowrap; }
    .meta { display: flex; flex-wrap: wrap; justify-content: center; gap: ${n?"4px 8px":"4px 14px"}; font-size: ${n?"7.8pt":"9.4pt"}; color: #334155; padding-bottom: 5px; border-bottom: 1.2pt solid ${l}; margin-bottom: ${n?"7px":r?"8px":"11px"}; font-family: "PingFang SC", "Noto Sans SC", sans-serif; }
    .meta-line { display: inline-block; min-width: ${n?"14mm":"22mm"}; border-bottom: 0.75pt solid #475569; height: 1em; vertical-align: bottom; }
    .meta-line.sm { min-width: ${n?"12mm":"18mm"}; }
    .meta-val { font-weight: 700; color: #0f172a; padding: 0 4px; border-bottom: 0.75pt solid ${l}; }
    .drill-grid {
      display: grid;
      grid-template-columns: repeat(${C}, minmax(0, 1fr));
      gap: ${m?n?"5px 7px":"5.5px 10px":g?n?"5px 7px":"8px 10px":o?n?"7px 9px":"10px 12px":x?"4px 10px":r?"6px 12px":n?"6px 10px":"10px 14px"};
    }
    .drill-cell { font-size: ${n?"9.2pt":x?"9.6pt":r?"10.4pt":"11.4pt"}; break-inside: avoid; }
    .drill-cell.oral { display: flex; align-items: baseline; gap: 4px; padding: ${x?"1.5px 0":"2.5px 0"}; }
    .drill-cell.vertical, .drill-cell.equation { border: 0.6pt dashed ${l}88; border-radius: 4px; padding: ${n?"4px 6px":"6px 8px"}; }
    .drill-cell.scaffold-card, .drill-cell.split-card {
      position: relative;
      border: 0.7pt solid ${l}44;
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
      color: ${l};
      opacity: 0.85;
    }
    .drill-scaffold-svg { display: block; width: 100%; height: auto; max-height: ${m?n?"24mm":"27.2mm":n?"22mm":"27mm"}; }
    .drill-head { display: flex; align-items: baseline; gap: 4px; font-size: ${n?"8.5pt":"9.8pt"}; color: #334155; }
    .drill-no { font-weight: 700; color: ${l}; font-size: ${n?"7.8pt":x?"8.2pt":"9pt"}; flex: 0 0 auto; }
    .drill-expr { white-space: nowrap; }
    .drill-blank { flex: 1; border-bottom: 0.75pt solid ${l}aa; min-width: 10mm; }
    .q-compare-circle { display: inline-block; width: 1.18em; height: 1.18em; border: 0.9pt solid ${l}; border-radius: 50%; vertical-align: -0.2em; margin: 0 3px; }
    .q-choice-blank { display: inline-block; min-width: 11mm; text-align: center; }
    .drill-work { height: ${n?"15mm":"22mm"}; border: 0.5pt dashed #cbd5e1; border-radius: 3px; margin-top: 4px; }
    .drill-vert-area { margin-top: ${n?"4px":"6px"}; padding-left: ${n?"4mm":"6mm"}; font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace; }
    .vc-stack { display: inline-flex; flex-direction: column; min-width: ${n?"18mm":"22mm"}; }
    .vc-row { display: flex; align-items: baseline; justify-content: flex-end; gap: 3px; font-size: ${n?"10pt":"11.6pt"}; line-height: 1.38; letter-spacing: 0.16em; }
    .vc-op { width: 1.1em; text-align: center; font-family: "Noto Serif SC", serif; font-weight: 700; letter-spacing: 0; color: ${l}; }
    .vc-num { white-space: pre; }
    .vc-rule { border-bottom: 1pt solid #0f172a; margin: 2px 0 3px; }
    .vc-ans-space { height: ${n?"11mm":"16mm"}; }
    .ld-box { display: inline-flex; flex-direction: column; }
    .ld-quotient { height: ${n?"4.5mm":"5.5mm"}; }
    .ld-row { display: inline-flex; align-items: center; font-size: ${n?"10pt":"11.5pt"}; line-height: 1.25; }
    .ld-divisor { padding-right: 3px; }
    .ld-bracket { display: inline-block; border-top: 0.95pt solid #0f172a; border-left: 1pt solid #0f172a; border-top-left-radius: 7px 14px; padding: 1px 6px 1px 5px; letter-spacing: 0.14em; }
    .ld-scratch { height: ${n?"11mm":"15mm"}; }
    .key-box { margin-top: 12px; border-top: 1pt dashed ${l}; padding-top: 6px; break-inside: avoid; }
    .key-title { font-size: 9pt; font-weight: 700; color: ${l}; margin-bottom: 5px; font-family: "PingFang SC", sans-serif; }
    .key-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 3px 8px; font-size: 8.6pt; color: #1f3a30; }
    .ans-section { margin-bottom: 10px; padding: 8px 10px; border: 0.75pt solid ${l}44; border-radius: 5px; break-inside: avoid; }
    .ans-section-head { font-size: 10pt; font-weight: 700; color: ${l}; margin-bottom: 6px; font-family: "PingFang SC", sans-serif; }
    .ans-grid-lg { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 4px 10px; font-size: 9.2pt; line-height: 1.5; }
  `;if(n&&s.length===1&&c!=="parent_answer_page"){const z=Ce(i,{twoUp:!0,accent:l,showFooterKey:!1});return ue(i.title,z,w)}const v=a?"297mm":"210mm",M=a?"210mm":"297mm",y=[];for(const z of s)if(n){const H=Ce(z,{twoUp:!0,accent:l,showFooterKey:!1});y.push(`<div class="ws-page ws-2up-sheet">
        <div class="ws-half">${H}</div>
        <div class="ws-cut"></div>
        <div class="ws-half">${H}</div>
      </div>`)}else{const H=Ce(z,{twoUp:!1,accent:l,showFooterKey:c==="footer_answer_strip"});y.push(`<div class="ws-page ws-a4-sheet">${H}</div>`)}if(c==="parent_answer_page"){const z=s.map((H,B)=>{const I=s.length>1?`第 ${B+1} 份参考答案（共 ${H.items.length} 题）`:`参考答案（共 ${H.items.length} 题）`,$=H.items.map(p=>`<span><b>${p.index}.</b> ${A(p.answer,!1,{glueTrailingBracket:!1})}</span>`).join("");return`<div class="ans-section"><div class="ans-section-head">${I}</div><div class="ans-grid-lg">${$}</div></div>`}).join("");y.push(`<div class="ws-page ws-a4-sheet">
      <div class="ws-body">
        <h1>${_(i.title)} · 核对答案页</h1>
        <div class="meta"><span>仅供教师批改 / 家长核对使用</span><span>共 ${s.length} 份练习</span></div>
        ${z}
      </div>
    </div>`)}return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${_(i.title)}</title>
<style>
  @page { size: ${v} ${M}; margin: 0; }
  ${fe}
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; width: ${v}; background: #fff; color: #0f172a; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ws-page { width: ${v}; min-height: ${M}; background: #fff; page-break-after: always; break-after: page; }
  .ws-page:last-child { page-break-after: auto; break-after: auto; }
  .ws-a4-sheet { padding: ${a?"10mm 13mm":"11mm 13mm"}; }
  .ws-2up-sheet { position: relative; height: 210mm; display: grid; grid-template-columns: 148.5mm 148.5mm; overflow: hidden; }
  .ws-half { width: 148.5mm; height: 210mm; padding: 7.5mm 9mm; overflow: hidden; }
  .ws-cut { position: absolute; left: 148.5mm; top: 0; bottom: 0; border-left: 0.5pt dashed #cbd5e1; pointer-events: none; }
  ${w}
</style>
</head>
<body>${y.join("")}</body>
</html>`}function At(e,t=!0,s=!1){return dt([e],{printPreset:t?"footer_answer_strip":"student",a5TwoUp:s,lineColor:e.lineColor})}function It(e){const t=!!e.onlyAnnotatedOrStarred,s=!!e.includeExplanation,i=new Date().toLocaleDateString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit"}),n=e.items.filter(m=>!!(m.inkDataUrl||m.scratchDataUrl)).length,a=e.items.filter(m=>m.starred).length,l=t?e.items.filter(m=>m.starred||!!(m.inkDataUrl||m.scratchDataUrl)):e.items,c=l.length>0?l:e.items,o=c.map(m=>{var H,B,I,$;const g=m.question,d=g.subjectId===3,C=!!m.inkDataUrl,b=!!m.scratchDataUrl,r=C||b,x=X(g.answer,{type:g.type,options:g.options});let w="";if((g.type==="single"||g.type==="multiple")&&Array.isArray(g.options))w=`<div class="bh-opts">${g.options.map((f,h)=>{const u=String.fromCharCode(65+h),k=String(f).replace(/^[A-F][.、．\s]+/,"");return`<div class="bh-opt"><b>${u}.</b> ${A(k,d)}</div>`}).join("")}</div>`;else if(g.type==="matching"&&g.options&&typeof g.options=="object"){const p=g.options;p.left&&p.right&&(w=`<div class="bh-match">${p.left.map((h,u)=>{var k;return`<span>${u+1}.${_(h)} ↔ ${String.fromCharCode(65+u)}.${_(((k=p.right)==null?void 0:k[u])??"")}</span>`}).join(" ｜ ")}</div>`)}const v=`<div class="bh-stem-wrap ${C?"has-ink":""}">
        <div class="bh-stem-content">
          <div class="bh-stem-text"><span class="bh-no">${m.no}.</span> ${A(g.stem,d)} <span class="bh-score">(${m.score}分)</span></div>
          ${g.mediaSvg&&g.mediaSvg.trim().startsWith("<svg")?`<div class="bh-svg">${g.mediaSvg}</div>`:""}
          ${w}
        </div>
        ${C?`<img class="bh-ink-overlay" src="${m.inkDataUrl}" alt="教师红笔批注"/>`:""}
      </div>`,M=b?`<div class="bh-scratch-box">
            <div class="bh-scratch-label">教师演算板书</div>
            <img class="bh-scratch-img" src="${m.scratchDataUrl}" alt="教师演算草稿板"/>
          </div>`:"",y=[m.starred?'<span class="bh-badge star">重点错题</span>':"",r?'<span class="bh-badge ink">含课堂板书</span>':""].filter(Boolean).join(""),z=s&&((H=g.explanation)!=null&&H.steps||g.solution)?`<div class="bh-exp">
              ${(B=g.explanation)!=null&&B.kpFocus?`<div class="bh-exp-line"><b>${A(g.explanation.kpFocus)}</b></div>`:""}
              <div class="bh-exp-line">${A(((I=g.explanation)==null?void 0:I.steps)||g.solution||"",d)}</div>
              ${($=g.explanation)!=null&&$.pitfall?`<div class="bh-exp-line pitfall">${A(g.explanation.pitfall)}</div>`:""}
            </div>`:"";return`<article class="bh-card ${r?"annotated":"compact"}">
        ${y?`<div class="bh-card-badges">${y}</div>`:""}
        <div class="bh-body ${b?"split":""}">
          ${v}
          ${M}
        </div>
        <div class="bh-ans-bar"><b>参考答案：</b><span>${A(x,d)}</span></div>
        ${z}
      </article>`}).join("");return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${_(e.title)} · 课堂讲评板书单</title>
<style>
  @page { size: 210mm 297mm; margin: 11mm 12mm; }
  ${fe}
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
    <h1>${_(e.title)} · 课堂讲评板书单</h1>
    <div class="bh-meta">${_(e.subtitle||"")} ${e.subtitle?"· ":""}讲评日期：${i} · 共 ${c.length} 题（含红笔/板书 ${n} 题 · 重点错题 ${a} 题）</div>
  </header>
  ${o}
</body>
</html>`}function Et(e){try{const t=JSON.parse(e);if(Array.isArray(t))return t.map(s=>String(s).trim()).filter(Boolean)}catch{}return String(e??"").split(/\n+/).map(t=>t.trim()).filter(Boolean)}function Rt(e){const t=[],s=/([^，。？！；、]+)([，。？！；、]?)/g;let i;for(;(i=s.exec(e))!==null;){const n=i[1].trim();n&&t.push({text:n,punct:i[2]||""})}return t}function Gt(e){const t=!!e.a5TwoUp,s=e.poems.slice(0,t?3:6),i={hide_second:"看上句写下句",hide_first:"看下句写上句",hide_random:"交错挖空默写",full_blank:"整首规范默写"},n=[],a=s.map((m,g)=>{const d=Et(m.lines),C=[],b=d.map((x,w)=>`<div class="poem-line">${Rt(x).map((y,z)=>(e.mode==="full_blank"?!0:e.mode==="hide_second"?z%2===1:e.mode==="hide_first"?z%2===0:(w+z)%2===1)?(C.push(y.text),`<span class="poem-blank" style="min-width:${Math.max(5,y.text.length+1.5)}em"></span><span class="poem-punct">${_(y.punct)}</span>`):`<span class="poem-txt">${_(y.text)}</span><span class="poem-punct">${_(y.punct)}</span>`).join("")}</div>`).join("");n.push(`<div class="key-item"><b>${g+1}. 《${_(m.title)}》：</b>${_(C.join(" / "))}</div>`);const r=[m.dynasty?`[${m.dynasty}]`:"",m.author].filter(Boolean).join(" ");return`<section class="poem-card">
        <div class="poem-head">
          <span class="poem-idx">${g+1}.</span>
          <strong class="poem-title">《${_(m.title)}》</strong>
          <span class="poem-author">${_(r)}</span>
        </div>
        <div class="poem-body">${b}</div>
      </section>`}).join(""),l=e.includeAnswerKey!==!1&&!t?`<div class="key-box">
          <div class="key-title">教师核对参考答案（打印后可沿虚线裁开）</div>
          ${n.join("")}
        </div>`:"",c=`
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
    <h1>${_(e.title)}</h1>
    <div class="meta">班级：______ &nbsp; 姓名：________ &nbsp; 模式：${i[e.mode]} &nbsp; 默写评价：☆☆☆☆☆</div>
    ${a}
    ${l}
  </div>`;return t?ue(e.title,o,c):Me(e.title,o,c)}function Ot(e){const t=e.stations.map(n=>`<div class="cv-station">
        <div class="cv-st-head">
          <span class="cv-st-no">第 ${n.stationNo} 关 · ${_(n.name)}</span>
          <span class="cv-st-focus">${_(n.abilityFocus)}</span>
        </div>
        <div class="cv-st-task">${_(n.taskSummary)}</div>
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
    ${e.schoolName?`<div class="cv-school">${_(e.schoolName)}</div>`:""}
    <div class="cv-title">${_(e.title)}</div>
    <div class="cv-sub">${_(e.subjectName)} · ${_(e.volumeLabel)} · 无纸笔素养游园集章卡</div>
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
  </div>`;return ue(e.title,i,s)}const Yt=Object.freeze(Object.defineProperty({__proto__:null,PAPER_SIZE_SPEC:ie,buildStructuredPrintModel:lt,computeAutoOptionColumns:ce,computeEssayGridLayout:Se,computePaperDiagnostics:Ae,estimatePrintStats:jt,getPrintSceneDefaults:vt,inferBlankTier:ke,isCompactVisualCardQuestion:we,isCompositeWideVisualSvg:me,isPictureEquationQuestion:ee,isThreeColCompactVisualCard:ve,isUnnumberedOralEntry:ge,isVerticalCalculation:je,normalizeChineseTypography:Le,normalizePrintOptions:Fe,parseMultiSubItemGrid:Ie,renderCarnivalStampCardHtml:Ot,renderClassroomBoardHandoutHtml:It,renderEnglishWorksheetHtml:Bt,renderHanziWorksheetHtml:Ht,renderMathDrillBatchHtml:dt,renderMathDrillHtml:At,renderPaperPrintHtml:Pt,renderPassageHtml:tt,renderPoemWorksheetHtml:Gt,renderQuickAnswerCardHtml:ot,renderRichTextHtml:A,renderTianzigeSvg:qe,resolveGradeTypography:et,resolveLowGradeWordProblemBox:he,resolveSectionDisplayTitle:it,sanitizeGroupTitle:Ee,sanitizeSectionTitle:Ne,stripRedundantSectionStem:pe,stripRedundantVerticalPrefix:Pe},Symbol.toStringTag,{value:"Module"}));export{Le as A,Ae as B,Ot as C,Yt as D,xe as a,lt as b,tt as c,A as d,xt as e,me as f,he as g,pe as h,ee as i,ke as j,Pe as k,ce as l,Se as m,vt as n,Ne as o,Ie as p,Pt as q,qe as r,Ee as s,et as t,Fe as u,ge as v,it as w,je as x,we as y,ve as z};
