import{k as ot}from"./vendor-katex-DNQxR4sp.js";import{P as se,C as K,F as rt,Q as lt,h as V,G as pe,H as ee,J as Ue,K as dt,k as Se,l as Me,E as Ke,m as fe,n as ue}from"./index-C4tE2Bqe.js";const Fe={ā:{base:"a",tone:1},á:{base:"a",tone:2},ǎ:{base:"a",tone:3},à:{base:"a",tone:4},ɑ:{base:"a",tone:0},ō:{base:"o",tone:1},ó:{base:"o",tone:2},ǒ:{base:"o",tone:3},ò:{base:"o",tone:4},ē:{base:"e",tone:1},é:{base:"e",tone:2},ě:{base:"e",tone:3},è:{base:"e",tone:4},ī:{base:"i",tone:1},í:{base:"i",tone:2},ǐ:{base:"i",tone:3},ì:{base:"i",tone:4},ū:{base:"u",tone:1},ú:{base:"u",tone:2},ǔ:{base:"u",tone:3},ù:{base:"u",tone:4},ǖ:{base:"ü",tone:1},ǘ:{base:"ü",tone:2},ǚ:{base:"ü",tone:3},ǜ:{base:"ü",tone:4},ü:{base:"ü",tone:0},v:{base:"ü",tone:0},ɡ:{base:"g",tone:0}},Ne={772:1,769:2,780:3,768:4};function ct(e){const t=String(e??"").trim().toLowerCase();if(!t)return[];const s=[],i=Array.from(t);for(let n=0;n<i.length;n+=1){const a=i[n],r=a.codePointAt(0)??0;if(Ne[r]&&s.length>0){s[s.length-1].tone=Ne[r];continue}if(r===776&&s.length>0&&s[s.length-1].base==="u"){s[s.length-1].base="ü";continue}if(Fe[a]){s.push({...Fe[a]});continue}(a>="a"&&a<="z"||a==="'"||a==="’"||a===" ")&&s.push({base:a==="’"?"'":a,tone:0})}return s}const B=36.5,pt=52,L=67.6,ae=12.5,X=89.5;function mt(e,t,s,i,n){if(!e)return"";const a=n?9.2:13.5,r=n?18.2:23.5,c=(a+r)/2,o=7.2,p=Math.max(2.6,i*.92);return e===1?`<path d="M ${(t-o).toFixed(1)} ${c.toFixed(1)} L ${(t+o).toFixed(1)} ${c.toFixed(1)}" fill="none" stroke="${s}" stroke-width="${p}" stroke-linecap="round"/>`:e===2?`<path d="M ${(t-o+.8).toFixed(1)} ${r.toFixed(1)} L ${(t+o-.8).toFixed(1)} ${a.toFixed(1)}" fill="none" stroke="${s}" stroke-width="${p}" stroke-linecap="round"/>`:e===3?`<path d="M ${(t-o).toFixed(1)} ${(a+.5).toFixed(1)} L ${t.toFixed(1)} ${r.toFixed(1)} L ${(t+o).toFixed(1)} ${(a+.5).toFixed(1)}" fill="none" stroke="${s}" stroke-width="${p}" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M ${(t-o+.8).toFixed(1)} ${a.toFixed(1)} L ${(t+o-.8).toFixed(1)} ${r.toFixed(1)}" fill="none" stroke="${s}" stroke-width="${p}" stroke-linecap="round"/>`}const ge={a:{adv:26,toneCx:12.5,svg:(e,t)=>`<path d="M 20.5 42 C 18.2 36.3 9.2 35.8 5.2 41.5 C 1.5 46.8 1.5 57.5 5.2 63 C 9.2 68.4 18.2 67.8 20.5 61.5 M 20.8 ${B} L 20.8 64.5 C 20.8 67.2 22.2 67.8 24.0 67.6" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},o:{adv:25,toneCx:12.5,svg:(e,t)=>`<ellipse cx="12.5" cy="${pt}" rx="9.6" ry="15.5" fill="none" stroke="${e}" stroke-width="${t}"/>`},e:{adv:24,toneCx:12,svg:(e,t)=>`<path d="M 3.2 51.6 L 20.8 51.6 C 20.8 41.5 16.5 ${B} 11.8 ${B} C 6.2 ${B} 2.8 43.2 2.8 52.2 C 2.8 61.5 6.8 ${L} 12.8 ${L} C 16.8 ${L} 19.5 65.8 20.8 63.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},i:{adv:13,toneCx:6.5,svg:(e,t,s)=>`<path d="M 6.5 ${B} L 6.5 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`+(s?"":`<circle cx="6.5" cy="23.2" r="${(t*.68).toFixed(1)}" fill="${e}"/>`)},u:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${B} L 4.2 57.5 C 4.2 64.5 7.8 ${L} 12.2 ${L} C 16.8 ${L} 20.2 63.8 20.2 57.5 M 20.2 ${B} L 20.2 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},ü:{adv:25,toneCx:12.5,svg:(e,t,s)=>{const i=s?26.8:23.5,n=(t*.64).toFixed(1);return`<path d="M 4.2 ${B} L 4.2 57.5 C 4.2 64.5 7.8 ${L} 12.2 ${L} C 16.8 ${L} 20.2 63.8 20.2 57.5 M 20.2 ${B} L 20.2 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8.2" cy="${i}" r="${n}" fill="${e}"/><circle cx="16.8" cy="${i}" r="${n}" fill="${e}"/>`}},b:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${ae} L 4.2 ${L} M 4.2 43 C 6.8 36.2 15.8 35.8 19.6 41.8 C 22.8 46.8 22.8 57.5 19.6 62.6 C 15.8 68.4 6.8 67.8 4.2 61.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},p:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${B} L 4.2 ${X} M 4.2 43 C 6.8 36.2 15.8 35.8 19.6 41.8 C 22.8 46.8 22.8 57.5 19.6 62.6 C 15.8 68.4 6.8 67.8 4.2 61.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},m:{adv:35,toneCx:17.5,svg:(e,t)=>`<path d="M 3.5 ${B} L 3.5 ${L} M 3.5 44.5 C 5.8 37.2 11.2 ${B} 14.5 ${B} C 17.8 ${B} 17.5 41.5 17.5 46.5 L 17.5 ${L} M 17.5 44.5 C 19.8 37.2 25.2 ${B} 28.5 ${B} C 31.8 ${B} 31.5 41.5 31.5 46.5 L 31.5 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},f:{adv:18,toneCx:9,svg:(e,t)=>`<path d="M 15.5 16.5 C 14.2 12.2 8.2 11.8 7.5 18.5 L 7.5 ${L} M 2.2 ${B} L 14.8 ${B}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},d:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 20.8 ${ae} L 20.8 ${L} M 20.8 43 C 18.2 36.2 9.2 35.8 5.4 41.8 C 2.2 46.8 2.2 57.5 5.4 62.6 C 9.2 68.4 18.2 67.8 20.8 61.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},t:{adv:18,toneCx:9,svg:(e,t)=>`<path d="M 7.8 16.5 L 7.8 61.5 C 7.8 66.2 10.2 ${L} 14.5 66.8 M 2.2 ${B} L 14.8 ${B}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},n:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${B} L 4.2 ${L} M 4.2 45 C 6.8 37.5 13.2 ${B} 16.8 ${B} C 20.2 ${B} 20.8 41.2 20.8 47 L 20.8 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},l:{adv:12,toneCx:6,svg:(e,t)=>`<path d="M 6.0 ${ae} L 6.0 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`},g:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 20.5 42.5 C 18.0 36.2 9.0 35.8 5.2 41.8 C 2.0 46.8 2.0 57.5 5.2 62.6 C 9.0 68.4 18.0 67.8 20.5 61.2 M 20.5 ${B} L 20.5 80.5 C 20.5 87.8 15.8 ${X} 9.8 ${X} C 6.8 ${X} 4.8 88.2 3.8 86.5" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},k:{adv:23,toneCx:11.5,svg:(e,t)=>`<path d="M 4.5 ${ae} L 4.5 ${L} M 19.2 ${B} L 5.2 52.5 L 19.8 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},h:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 4.2 ${ae} L 4.2 ${L} M 4.2 45 C 6.8 37.5 13.2 ${B} 16.8 ${B} C 20.2 ${B} 20.8 41.2 20.8 47 L 20.8 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},j:{adv:16,toneCx:9.5,svg:(e,t,s)=>`<path d="M 10.2 ${B} L 10.2 81.5 C 10.2 87.5 7.2 ${X} 3.2 88.5" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`+(s?"":`<circle cx="10.2" cy="23.2" r="${(t*.68).toFixed(1)}" fill="${e}"/>`)},q:{adv:25,toneCx:12.5,svg:(e,t)=>`<path d="M 20.5 42.5 C 18.0 36.2 9.0 35.8 5.2 41.8 C 2.0 46.8 2.0 57.5 5.2 62.6 C 9.0 68.4 18.0 67.8 20.5 61.2 M 20.5 ${B} L 20.5 ${X}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},x:{adv:22,toneCx:11,svg:(e,t)=>`<path d="M 3.5 ${B} L 18.5 ${L} M 18.5 ${B} L 3.5 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`},z:{adv:22,toneCx:11,svg:(e,t)=>`<path d="M 3.5 ${B} L 18.5 ${B} L 3.5 ${L} L 18.5 ${L}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},c:{adv:22,toneCx:11,svg:(e,t)=>`<path d="M 18.8 42.5 C 16.5 37.2 12.5 ${B} 9.5 ${B} C 4.8 ${B} 2.8 43.5 2.8 52 C 2.8 60.8 5.2 ${L} 10.2 ${L} C 13.8 ${L} 16.8 66.2 18.8 62.5" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`},s:{adv:21,toneCx:10.5,svg:(e,t)=>`<path d="M 17.5 41.5 C 15.5 37.2 12.2 ${B} 9.2 ${B} C 4.8 ${B} 3.2 39.8 3.5 43.8 C 3.8 48.2 8.2 50.2 12.5 52.2 C 16.8 54.2 18.5 57.2 18.2 61.8 C 17.8 66.0 14.2 ${L} 9.5 ${L} C 6.2 ${L} 3.8 66.2 2.8 63.2" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`},r:{adv:17,toneCx:8.5,svg:(e,t)=>`<path d="M 4.5 ${B} L 4.5 ${L} M 4.5 46.5 C 6.5 39.2 10.8 ${B} 14.8 37.5" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},y:{adv:23,toneCx:11.5,svg:(e,t)=>`<path d="M 3.2 ${B} L 11.8 ${L} M 20.2 ${B} L 11.8 ${L} L 5.8 ${X}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},w:{adv:32,toneCx:16,svg:(e,t)=>`<path d="M 2.8 ${B} L 9.2 ${L} L 16.0 42.5 L 22.8 ${L} L 29.2 ${B}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`},"'":{adv:8,toneCx:4,svg:(e,t)=>`<path d="M 4.5 15 L 3.0 24" fill="none" stroke="${e}" stroke-width="${Math.max(2,t*.8)}" stroke-linecap="round"/>`}," ":{adv:14,toneCx:7,svg:()=>""}};function he(e,t={}){const s=ct(e),i=t.framed!==!1,n=!!t.faint,a=t.palette==="ink",r=n?"#cbd5e1":"#1e293b",c=3.1,o=1.6;let p=0;for(let h=0;h<s.length;h+=1){const f=ge[s[h].base]??ge[" "];p+=f.adv+(h<s.length-1?o:0)}const d=200,m=172,M=p>m?m/p:1;let g=(d-p)/2;const l=[];for(let h=0;h<s.length;h+=1){const f=s[h],k=ge[f.base]??ge[" "],_=k.svg(r,c,f.tone>0),P=f.tone>0?mt(f.tone,k.toneCx,r,c,f.base==="ü"):"";(_||P)&&l.push(`<g transform="translate(${g.toFixed(1)}, 0)">${_}${P}</g>`),g+=k.adv+o}const b=M<1?`<g transform="translate(100, 0) scale(${M.toFixed(3)}, 1) translate(-100, 0)">${l.join("")}</g>`:l.join(""),v=i?a?"#334155":"#b91c1c":"#cbd5e1",u=i?a?"#94a3b8":"#e57373":"#cbd5e1",C=i?a?4.8:3.6:2.2,x=i?2.8:2,w=a?3:1.8,H=`<line x1="${i?w:0}" y1="2.5" x2="${i?(d-w).toFixed(1):d}" y2="2.5" stroke="${v}" stroke-width="${C}"/><line x1="${i?w:0}" y1="35" x2="${i?(d-w).toFixed(1):d}" y2="35" stroke="${u}" stroke-width="${x}" stroke-dasharray="10,7"/><line x1="${i?w:0}" y1="69" x2="${i?(d-w).toFixed(1):d}" y2="69" stroke="${u}" stroke-width="${x}" stroke-dasharray="10,7"/><line x1="${i?w:0}" y1="98" x2="${i?(d-w).toFixed(1):d}" y2="98" stroke="${v}" stroke-width="${C}"/>`+(i?`<line x1="${w}" y1="0.8" x2="${w}" y2="99.5" stroke="${v}" stroke-width="${C}"/><line x1="${(d-w).toFixed(1)}" y1="0.8" x2="${(d-w).toFixed(1)}" y2="99.5" stroke="${v}" stroke-width="${C}"/>`:""),j=t.className?` class="${t.className}"`:"",y=t.widthCss?` width="${t.widthCss}"`:' width="100%"',$=t.heightCss?` height="${t.heightCss}"`:' height="100%"';return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${d} 100"${y}${$}${j} style="display:block;overflow:visible" aria-label="${e.replace(/"/g,"&quot;")}">${H}${b}</svg>`}function gt(e){const t=e.options;if(t&&typeof t=="object"&&!Array.isArray(t)){const a=t;if(Array.isArray(a.words)&&a.words.length>0){const r=a.words.map(c=>({pinyin:Array.isArray(c.pinyin)?c.pinyin.map(o=>String(o??"").trim()):[],chars:Array.isArray(c.chars)?c.chars.map(o=>String(o??"").trim()):[]})).filter(c=>c.pinyin.length>0||c.chars.length>0);if(r.length>0)return r}}const s=Array.isArray(e.answer)?e.answer.map(a=>String(a??"").trim()).filter(Boolean):typeof e.answer=="string"&&e.answer.trim()?e.answer.split(/[,，、;\s]+/).map(a=>a.trim()).filter(Boolean):[],i=String(e.stem??""),n=Array.from(i.matchAll(/[（(]([a-zA-Zāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜü\s']+)[)）]/g)).map(a=>a[1].trim().split(/\s+/).filter(Boolean));return s.length>0?s.map((a,r)=>{const c=Array.from(a);return{pinyin:n[r]&&n[r].length===c.length?n[r]:[],chars:c}}):n.length>0?n.map(a=>({pinyin:a,chars:Array.from({length:Math.max(2,a.length)},()=>"")})):[{pinyin:["",""],chars:["",""]}]}function S(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Qe(e,t="standard",s="relaxed",i=1,n=1,a=!1){const r=Math.max(1,Math.min(6,Math.trunc(Number(e||3)))),c=r<=2,o=r===3||r===4;let p=c?13.5:o?12:11,d=c?1.82:o?1.72:1.64;t==="gb_large"?(p=c?15.5:o?13.8:12,d=c?1.9:o?1.8:1.72):t==="compact_save"&&(p=c?11.5:o?10.8:10.2,d=c?1.62:o?1.54:1.48);const m=s==="ultra"?.89:s==="compact"?.94:1,M=a?.82:1,g=Math.round(p*m*i*n*M*100)/100,l=Math.round(d*(s==="ultra"?.9:s==="compact"?.95:1)*n*100)/100,b=Math.round(Math.max(13.2,Math.min(22,g*1.32))*10)/10,v=Math.round(Math.min(20,Math.max(13,g*1.42))*10)/10,u=Math.round((g+.5)*10)/10,C=Math.round(Math.max(9.2,g-.3)*10)/10,x=c?`${ee}, "Kaiti SC", "STKaiti", "KaiTi", "Noto Serif SC", "Songti SC", "SimSun", serif`:`${ee}, "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif`,w=c?"KaiTi, STKaiti, SimSun, serif":"SimSun, Songti SC, serif",H=a?c?10.5:8.8:c?t==="gb_large"?14.2:13.2:10.8,j=Math.round(H*3.78),y=a?6.6:8.2,$=Math.round(y*3.55);return{bodyPt:g,canvasPx:b,titlePt:v,secTitlePt:u,optPt:C,lineHeight:l,fontFamily:x,wordFontFamily:w,tzgMm:H,tzgPx:j,essayCellMm:y,essayCellPx:$,enFourLineMm:a?8.2:9.5,enFourLineGapMm:a?2.6:3.6,shortLineMm:a?7.2:8.5,gradeBandLabel:c?"一二年级楷体大字":o?"三四年级舒展字号":"五六年级出版宋体"}}function Ce(e,t=!1){let s=String(e??"").replace(/🎧\s*/g,"");return t||(s=s.replace(/"([^"\n]*[\u4e00-\u9fffāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ][^"\n]*)"/g,"“$1”"),s=s.replace(/([\u4e00-\u9fff]),(?=[\u4e00-\u9fff“「《])/g,"$1，"),s=s.replace(/([\u4e00-\u9fff）])\.(\s*$)/g,"$1。$2")),s}function N(e,t=!1,s={}){let i=Ce(Ue(K(String(e??""),t),t),t);s.appendChoiceBracket&&!/（[\u3000\s]*）|\(\s*\)/.test(i)&&(i=`${i.trimEnd()}（　　）`);const n=s.blankTier==="poem"?"q-fill-underline fill-poem":s.blankTier==="long"?"q-fill-underline fill-long":s.blankTier==="medium"?"q-fill-underline fill-medium":"q-fill-underline",a=c=>{let o=S(c).replace(/（[\u3000\s]{0,10}）/g,'<span class="q-choice-blank">（&emsp;&emsp;）</span>').replace(/(^|[\u4e00-\u9fff：:？?。\s])\(\s*\)(?=[。？！?.,，\s]|$)/g,'$1<span class="q-choice-blank">（&emsp;&emsp;）</span>').replace(/？\s*(<span class="q-choice-blank">)/g,"？$1").replace(/_{3,}/g,`<span class="${n}"></span>`).replace(/(<span class="q-fill-underline[^"]*"><\/span>)\s*([。？！，、；：.?!,])/g,'<span class="q-tail-nowrap">$1$2</span>').replace(/□/g,'<span class="q-hollow-box" aria-label="方框"></span>').replace(/○/g,'<span class="q-compare-circle" aria-label="圆圈"></span>').replace(/\n/g,"<br/>");return s.glueTrailingBracket!==!1&&(o=o.replace(/([\u4e00-\u9fffA-Za-z0-9？?！!：:。.,]{1,2})\s*(<span class="q-choice-blank">[^<]+<\/span>[。？！?]?)\s*$/u,'<span class="q-tail-nowrap">$1$2</span>')),o=o.replace(/？/g,'<span class="cjk-qmark">？</span>'),o};return i.includes("$")?i.split(/(\$[^$]+\$)/g).map(c=>{if(c.startsWith("$")&&c.endsWith("$")&&c.length>2){const o=dt(c.slice(1,-1).trim()).replace(/\\frac(?=\s*\{)/g,"\\dfrac");try{const p=/\\(?:d|t)?frac\b/.test(o),d=ot.renderToString(o,{throwOnError:!1,displayMode:!1,output:"mathml"});return p?`<span class="math-tall-frac">${d}</span>`:d}catch{return S(o)}}return a(c)}).join(""):a(i)}function Je(e,t=!1){const i=Ce(K(String(e??""),t),t).split(/\n+/).map(a=>a.trim()).filter(Boolean);if(i.length===0)return"";const n=t?"gp-para en":"gp-para zh";return i.map(a=>`<p class="${n}">${N(a,t,{glueTrailingBracket:!1})}</p>`).join("")}function ze(e,t="",s=!1){const i=s?`${Math.round(e)}px`:`${e}mm`,n=t?`<text x="50" y="76" text-anchor="middle" font-size="68" fill="#cbd5e1" font-family="KaiTi, STKaiti, Kaiti SC, serif">${S(t)}</text>`:"";return`<span class="tzg-svg-box" style="display:inline-flex;flex:0 0 auto;vertical-align:middle;width:${i};height:${i}"><svg viewBox="0 0 100 100" width="100%" height="100%" style="display:block;width:100%;height:100%" xmlns="http://www.w3.org/2000/svg"><rect x="1.5" y="1.5" width="97" height="97" fill="#fff" stroke="#334155" stroke-width="2.6"/><line x1="50" y1="2" x2="50" y2="98" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="6,5"/><line x1="2" y1="50" x2="98" y2="50" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="6,5"/>${n}</svg></span>`}function be(e){if(/补全诗句|默写|写出下句|写出上句/.test(e.stem||""))return"poem";const s=V(e.answer,{type:e.type,options:e.options}).replace(/\s+/g,"").length;return s>=11?"poem":s>=7?"long":s>=4?"medium":"short"}function Pe(e,t,s,i,n="auto"){if(n==="row4")return 4;if(n==="grid2")return 2;if(n==="col1"||e.length===0)return 1;const a=i*.3528,r=Math.max(...e.map(o=>{const p=K(String(o).replace(/^[A-F][.、．\s]+/,""),t);let d=0;for(const m of p)d+=/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(m)?1.02:.56;return d*a+9.5})),c=Math.max(80,s-8);return e.length===4&&r*4+12<=c?4:r*2+8<=c?2:1}function ht(e,t){return e==="exam"?{scenePreset:"exam",paperSize:"A3_2COL",density:"compact",typographyTier:"standard",showBindingLine:!0,infoLayout:"left",showHeaderMeta:!0,showScoreTable:!0,scoreTableReviewer:!0,sectionScoreBox:!0,showScoreMode:"smart",answerGuideLine:!0,answerSheetBarcode:!0,handwritingScore:(t==null?void 0:t.subjectId)===1?3:0,pageNumber:!0,notice:`1. 答题前请将学校、班级、姓名和学号填写在左侧密封线内。
2. 请保持卷面整洁，字迹工整，按题号规范作答。`}:e==="practice"?{scenePreset:"practice",paperSize:"A4",density:"compact",typographyTier:"standard",showBindingLine:!1,infoLayout:"top",showHeaderMeta:!0,showScoreTable:!1,scoreTableReviewer:!1,sectionScoreBox:!1,showScoreMode:"smart",answerGuideLine:!0,answerSheetBarcode:!1,handwritingScore:0,pageNumber:!0,notice:""}:{scenePreset:"unit",paperSize:"A4",density:"relaxed",typographyTier:"standard",showBindingLine:!1,infoLayout:"top",showHeaderMeta:!0,showScoreTable:!1,scoreTableReviewer:!1,sectionScoreBox:!1,showScoreMode:"smart",answerGuideLine:!0,answerSheetBarcode:!1,handwritingScore:0,pageNumber:!0,notice:""}}function je(e,t){const s=t.scenePreset==="practice"||t.scenePreset==="unit"||t.scenePreset==="exam"?t.scenePreset:e.kind==="lesson_worksheet"?"practice":"unit",i=t.paperSize&&se[t.paperSize]?t.paperSize:s==="exam"?"A3_2COL":"A4",n=t.typographyTier==="gb_large"||t.typographyTier==="standard"||t.typographyTier==="compact_save"?t.typographyTier:"standard",a=t.density==="relaxed"||t.density==="compact"||t.density==="ultra"?t.density:t.compactMode===!0||s==="practice"||n==="compact_save"?"compact":"relaxed",r=t.exportBundle==="student_only"||t.exportBundle==="student_and_sheet"||t.exportBundle==="teacher_only"||t.exportBundle==="full"||t.exportBundle==="custom"?t.exportBundle:t.includeStudentPaper===!1&&t.includeTeacherExplanation?"teacher_only":t.includeAnswerSheet||t.includeQuickAnswerCard||t.includeTeacherExplanation||t.includeListeningScript?"custom":"student_only";let c=t.includeStudentPaper??!0,o=t.includeAnswerSheet??!1,p=!!t.includeQuickAnswerCard,d=t.includeTeacherExplanation??!1,m=t.includeListeningScript??!1;t.exportBundle==="student_only"?(c=!0,o=!1,p=!1,d=!1,m=!1):t.exportBundle==="student_and_sheet"?(c=!0,o=!0,d=t.includeTeacherExplanation??!1,m=t.includeListeningScript??!1):t.exportBundle==="teacher_only"?(c=!1,o=!1,d=!0,m=t.includeListeningScript??!0):t.exportBundle==="full"&&(c=!0,o=t.includeAnswerSheet??!0,d=t.includeTeacherExplanation??!0,m=t.includeListeningScript??!0);const M=t.showBindingLine??s==="exam",g=t.infoLayout==="top"||t.infoLayout==="left"||t.infoLayout==="none"?t.infoLayout:t.showHeaderMeta===!1?"none":M?"left":"top",l=Number(t.fontScale??1),b=l<=.92?.9:l>=1.08?1.1:1,v=t.oralColumns===4||t.oralColumns===5?t.oralColumns:3,u=t.verticalColumns===2||t.verticalColumns===4?t.verticalColumns:2,C=t.blankScale===.8||t.blankScale===1.3?t.blankScale:1,x=t.handwritingScore===3||t.handwritingScore===5||t.handwritingScore===10?t.handwritingScore:0,w=t.bonusScore===5||t.bonusScore===10||t.bonusScore===20?t.bonusScore:0,H=t.showScoreMode==="smart"||t.showScoreMode==="always"||t.showScoreMode==="none"?t.showScoreMode:t.showScore===!1?"none":"smart",j=t.evaluationMode==="star_encourage"||t.evaluationMode==="grade_level"||t.evaluationMode==="score_points"?t.evaluationMode:"auto",y=t.stealthTierBadge==="circle"||t.stealthTierBadge==="triangle"||t.stealthTierBadge==="square"?t.stealthTierBadge:"none",$=j==="star_encourage"||j==="grade_level"?"none":H;return{scenePreset:s,paperSize:i,exportBundle:r,density:a,typographyTier:n,fontScale:b,duplex:t.duplex??i==="A4_2UP_A5",duplexFlip:t.duplexFlip==="long"?"long":"short",a5Imposition:t.a5Imposition==="booklet"?"booklet":"copy2",optionLayout:t.optionLayout==="row4"||t.optionLayout==="grid2"||t.optionLayout==="col1"?t.optionLayout:"auto",answerSheetTheme:t.answerSheetTheme==="exam_red"?"exam_red":"classic_black",answerSheetBarcode:t.answerSheetBarcode??s==="exam",showBindingLine:M,schoolName:String(t.schoolName??"").trim(),infoLayout:g,notice:String(t.notice??"").trim(),sectionNaming:t.sectionNaming==="standard"||t.sectionNaming==="primary"?t.sectionNaming:"auto",judgeStyle:t.judgeStyle==="options"?"options":"bracket",oralColumns:v,verticalColumns:u,blankScale:C,showScore:$!=="none",showScoreMode:$,evaluationMode:j,stealthTierBadge:y,includeExamSignoffSheet:!!t.includeExamSignoffSheet,answerGuideLine:t.answerGuideLine??!0,includeStudentPaper:c,includeAnswerSheet:o,includeQuickAnswerCard:p,includeTeacherExplanation:d,includeListeningScript:m,includeBlueprintTable:!!t.includeBlueprintTable,fitOnePageTighten:!!t.fitOnePageTighten,showHeaderMeta:g!=="none",showScoreTable:t.showScoreTable??s==="exam",scoreTableReviewer:t.scoreTableReviewer??s==="exam",sectionScoreBox:t.sectionScoreBox??s==="exam",handwritingScore:x,bonusScore:w,scratch:t.scratch==="below"||t.scratch==="page"?t.scratch:"none",graphPaper:t.graphPaper==="grid"||t.graphPaper==="dot"?t.graphPaper:"none",graphPaperHeight:Math.min(120,Math.max(40,Number(t.graphPaperHeight??65))),essayColumns:Math.min(24,Math.max(14,Number(t.essayColumns??20))),essayMark:t.essayMark??!0,pageNumber:t.pageNumber??!0,printRuler:!!t.printRuler}}const ft={calculation:"算一算",single:"选一选",multiple:"选一选",judge:"判一判",fill:"填一填",cloze:"填一填",matching:"连一连",sorting:"排一排",pinyin_word:"看拼音，写词语",short_answer:"想一想，做一做"},Ve=["一","二","三","四","五","六","七","八","九","十"];function He(e){return String(e??"").replace(/\s*[（(][^）)]*(?:SVG|矢量图|四档评分|按四档评分)[^）)]*[）)]/gi,"").replace(/\s*[（(](?:必做|选做|套题|五选五套题)[）)]/g,"").replace(/\s*[（(]套题[，,]\s*读两遍[）)]/g,"（读两遍）").trim()}function Ze(e,t,s,i,n){const a=He(e);if(/基础过关|能力提升|思维拓展|数一数|比一比|画一画|分一分|认一认|看图列式|直接写出得数|解决问题|口算/.test(a)||!(i==="primary"||i==="auto"&&s<=2)||n.length===0)return a;const c=n[0].type;if(!n.every(M=>M.type===c))return a;const p=ft[c];if(!p)return a;const d=a.match(/^([一二三四五六七八九十]+[、.．]\s*)/);return`${d?d[1]:`${Ve[t]??t+1}、`}${p}`}function xe(e,t="auto"){const s=new Map(e.items.map(o=>[o.questionId,o])),i=[],n=[],a=new Set;let r=1;e.sections.forEach((o,p)=>{const d=[];let m=0,M=0;for(const g of o.questionIds){const l=s.get(g);if(!l||a.has(g))continue;a.add(g);const b=Math.max(-2,Math.min(8,Math.trunc(Number(l.extraBlankLines??0)||0))),v=de(l.question,l.score,o.title,b),u={no:v?0:r++,oralOrder:v?++M:void 0,sectionIdx:p,sectionTitle:o.title,score:l.score,extraBlankLines:b,question:l.question};d.push(u),i.push(u),m+=l.score}d.length>0&&n.push({sectionIdx:p,title:o.title,displayTitle:Ze(o.title,p,e.grade,t,d.map(g=>g.question)),targetScore:Math.round(m*100)/100,entries:d})});const c=e.items.filter(o=>!a.has(o.questionId));if(c.length>0){const o=n.length;let p=0;const d=c.map(m=>{const M=Math.max(-2,Math.min(8,Math.trunc(Number(m.extraBlankLines??0)||0))),g=de(m.question,m.score,"补充试题",M),l={no:g?0:r++,oralOrder:g?++p:void 0,sectionIdx:o,sectionTitle:"补充试题",score:m.score,extraBlankLines:M,question:m.question};return i.push(l),l});n.push({sectionIdx:o,title:"补充试题",displayTitle:"补充试题",targetScore:Math.round(d.reduce((m,M)=>m+M.score,0)*100)/100,entries:d})}return{numbered:i,sectionsRender:n}}function qe(e){const{numbered:t}=xe(e,"standard"),s=t.length,i=Math.round(t.reduce((l,b)=>l+Number(b.score||0),0)*100)/100;let n=0;const a={basic:{count:0,score:0},medium:{count:0,score:0},challenge:{count:0,score:0}},r=new Map,c=new Map,o=new Map([["recall",0],["understand",0],["apply",0],["explore",0]]);for(const l of t){const b=Math.min(5,Math.max(1,Number(l.question.difficulty||2)));n+=b*(l.score||1),b<=2?(a.basic.count+=1,a.basic.score+=l.score):b===3?(a.medium.count+=1,a.medium.score+=l.score):(a.challenge.count+=1,a.challenge.score+=l.score);const v=r.get(l.question.type)??{count:0,score:0};v.count+=1,v.score+=l.score,r.set(l.question.type,v);const u=l.question.unitCode||"GENERAL",C=l.question.unitTitle||l.question.knowledgeName||"本册综合",x=c.get(u)??{unitTitle:C,count:0,score:0,questionNos:[]};x.count+=1,x.score+=l.score,x.questionNos.push(l.no),c.set(u,x);const w=l.question.cognitiveLevel??"understand";o.set(w,(o.get(w)??0)+1)}const p=i>0?n/i:2,d=Math.max(.55,Math.min(.95,Math.round((1.06-p*.1)*100)/100)),m=d>=.85?"基础友好":d>=.76?"难度均衡":d>=.68?"适度拔高":"综合挑战",M=(l,b)=>b>0?Math.round(l/b*100):0,g={recall:"识记再现",understand:"理解辨析",apply:"综合应用",explore:"探究拓展"};return{totalQuestions:s,totalScore:i,avgDifficulty:d,difficultyLabel:m,difficultyBuckets:[{level:"basic",label:"基础题",count:a.basic.count,score:Math.round(a.basic.score*10)/10,percent:M(a.basic.count,s)},{level:"medium",label:"中等题",count:a.medium.count,score:Math.round(a.medium.score*10)/10,percent:M(a.medium.count,s)},{level:"challenge",label:"拔高题",count:a.challenge.count,score:Math.round(a.challenge.score*10)/10,percent:M(a.challenge.count,s)}],typeBreakdown:Array.from(r.entries()).map(([l,b])=>({type:l,label:lt[l]??l,count:b.count,score:Math.round(b.score*10)/10,percent:M(b.score,i)})),unitCoverage:Array.from(c.entries()).map(([l,b])=>({unitCode:l,unitTitle:b.unitTitle,count:b.count,score:Math.round(b.score*10)/10,questionNos:b.questionNos})).sort((l,b)=>b.score-l.score),cognitiveBreakdown:["recall","understand","apply","explore"].map(l=>({level:l,label:g[l],count:o.get(l)??0,percent:M(o.get(l)??0,s)}))}}function Xe(e,t=10.5,s){const i=[];for(let n=0;n<e;n+=1)i.push(ze(t,(s==null?void 0:s[n])??"",!1));return`<span class="tzg-group" style="display:inline-flex;flex-wrap:wrap;gap:3px;align-items:center">${i.join("")}</span>`}function re(e=3,t=!1,s){return Array.from({length:e}).map((i,n)=>{const a=s!=null&&s[n]?`<em class="en-trace-inline">${S(s[n])}</em>`:"";return`<div class="en-four-line ${t?"sm":""}"><span></span><span></span><span></span><span></span>${a}</div>`}).join("")}function ut(e,t=!1,s=3){if(e.kind==="zh_hanzi"){const n=t?8.8:s<=2?12.2:10.2,a=e.items.slice(0,t?4:6).map(r=>`<div class="md-hz-item">
          <div class="md-hz-lead">
            ${r.secondary?`<div class="md-hz-py">${S(r.secondary)}</div>`:""}
            <div class="md-hz-char">${S(r.primary)}</div>
          </div>
          <div class="md-hz-boxes">${Xe(t?2:3,n,[r.primary])}</div>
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
  </div>`}function bt(e,t){const s=e==="grid"?5:10,i=e==="grid"?"作图与方格纸（每格 5mm）":"作图与点子图（点距 1cm）",n=`gp_${e}_${t}`,a=e==="grid"?`<path d="M ${s} 0 L 0 0 0 ${s}" fill="none" stroke="#94a3b8" stroke-width="0.22"/>`:`<circle cx="${s/2}" cy="${s/2}" r="0.6" fill="#64748b"/>`;return`<div class="graph-paper-box">
    <div class="graph-paper-title">${i}</div>
    <svg width="100%" height="${t}mm" viewBox="0 0 180 ${t}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="${n}" width="${s}" height="${s}" patternUnits="userSpaceOnUse">${a}</pattern>
      </defs>
      <rect x="0.2" y="0.2" width="179.6" height="${t-.4}" fill="url(#${n})" stroke="#475569" stroke-width="0.4"/>
    </svg>
  </div>`}function xt(){const e=[];for(let t=0;t<=100;t+=1){const s=t%10===0?5.2:t%5===0?3.5:2.1;e.push(`<line x1="${t+2}" y1="0" x2="${t+2}" y2="${s}" stroke="#334155" stroke-width="${t%10===0?.35:.2}"/>`),t%10===0&&e.push(`<text x="${t+2}" y="8.2" font-size="2.6" text-anchor="middle" fill="#334155">${t/10}</text>`)}return`<div class="print-ruler-box">
    <span class="ruler-label">打印比例校准尺（10 cm）：</span>
    <svg width="104mm" height="10mm" viewBox="0 0 104 10" xmlns="http://www.w3.org/2000/svg">
      <line x1="2" y1="0" x2="102" y2="0" stroke="#334155" stroke-width="0.4"/>
      ${e.join("")}
    </svg>
  </div>`}function we(e,t,s=""){if(e.type!=="calculation"||e.groupId||e.mediaSvg)return!1;const i=/直接写出得数|口算/.test(s)&&!/竖式|脱式|递等式|解方程|简算|简便计算/.test(s);if(/竖式|脱式|递等式|解方程|简算|简便计算/.test(s)||!i&&t>=4||Ke(e))return!1;const n=K(e.stem).replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g,"$1/$2").replace(/\\times\b/g,"×").replace(/\\div\b/g,"÷").replace(/\\cdot\b/g,"·").replace(/\\[a-zA-Z]+/g,"").replace(/\$/g,"").trim();return/竖式|脱式|递等式|简算|解方程|方程|看图|[a-z]/i.test(n)||!/[+\-×÷]/.test(n)?!1:n.length<=32}function Ae(e,t=0,s=""){if(e.type!=="calculation"||e.groupId||e.mediaSvg||e.grade===1&&e.semester===1||/直接写出得数|口算/.test(s)&&!/竖式|脱式|递等式|解方程|简算|简便计算/.test(s)||Ke(e))return!1;const i=K(e.stem);return/竖式|脱式|递等式|解方程|简算|简便计算|列竖式|计算下面/.test(i)||/(?:^|\s)\d*\.?\d*x\s*[+\-×÷=]/i.test(i)?!0:t>=4&&/[+\-×÷=]/.test(i)}function Ie(e){return e.groupId||e.mediaSvg||e.type!=="judge"&&e.type!=="fill"?!1:K(e.stem,e.subjectId===3).length<=24}function Be(e){if(e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg")||e.type!=="fill"&&e.type!=="calculation")return null;const t=String(e.stem??"").split(/\r?\n/).map(r=>r.trim()).filter(Boolean);if(t.length<4||t.length>13)return null;const s=t[0],i=t.slice(1);if(!/[○□]|填上|直接写出|口算|算一算/.test(s)||!i.every(r=>r.length<=28&&(r.includes("○")||r.includes("□")||/[+\-×÷=]/.test(r))))return null;const a=i.length===4?2:3;return{prompt:s,items:i,cols:a}}function ie(e){if(e.subjectId!==2||e.grade>2)return!1;const t=e.stem||"";return!!(e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg"))&&(/看图列(?:式|减法算式|加法算式)/.test(t)||/□\s*[+\-○]\s*□\s*=/.test(t))}function de(e,t,s="",i=0){return i===0&&we(e,t,s)}function ce(e){if(e.subjectId!==2||e.grade>2||e.type!=="short_answer"||ie(e))return null;const t=String(e.stem??"");if(/看图说一说|观察填数|猜数小挑战|推理并写清过程|够不够|说明理由|至少需要|最多|分别写出|相邻的两个数|各是多少|先[\s\S]{1,16}再|最后/.test(t)||/米/.test(t)&&/厘米|分米/.test(t))return"open_process_box";let s="";if(typeof e.answer=="string")try{const n=JSON.parse(e.answer);s=n&&typeof n=="object"&&"reference"in n?String(n.reference??""):e.answer}catch{s=e.answer}else e.answer&&typeof e.answer=="object"&&"reference"in e.answer?s=String(e.answer.reference??""):e.answer!=null&&(s=String(e.answer));if(/……|\.\.\.|余/.test(s))return"open_process_box";const i=s.match(/\d+(?:\.\d+)?\s*[+\-×÷＋－*/]\s*\d+(?:\.\d+)?(?:\s*[+\-×÷＋－*/]\s*\d+(?:\.\d+)?)*\s*[=＝]\s*\d+(?:\.\d+)?/g)??[];return i.length===1&&((i[0].split(/[=＝]/)[0]??"").match(/[+\-×÷＋－*/]/g)??[]).length===1?"single_eq_box":"open_process_box"}function ke(e){if(!e.mediaSvg||!e.mediaSvg.trim().startsWith("<svg")||e.groupId||e.mediaSvg.includes("zh-scene-svg")||(e.stem||"").length>62||e.type==="matching"||e.type==="sorting"||e.type==="pinyin_word")return!1;if(e.subjectId===2&&e.grade<=2&&(/日字格|看图列|钟面|认钟表|立体图形/.test(e.stem||"")||ie(e))){if(e.type==="single"){const t=Array.isArray(e.options)?e.options:[];return t.length>0&&t.length<=4&&t.every(s=>String(s).length<=16)}return e.type==="fill"||e.type==="short_answer"}if(e.subjectId===3&&e.type==="single"&&!e.audioText){const t=Array.isArray(e.options)?e.options:[];return t.length>0&&t.length<=4&&t.every(s=>String(s).length<=22)}return!1}function ve(e,t,s,i,n=0){const a=rt(e),r=i?16:Math.min(22,Math.max(14,t||20)),c=Math.ceil(a*1.1/r),d=Math.max(i?6:8,Math.min(i?10:s==="ultra"?14:20,c+n));return{cols:r,rows:d,targetWords:a}}function Te(e){return String(e??"").replace(/\s*[·•\-—]\s*开源真题(?:短文|对话|阅读)?\s*#?\d*/g,"").replace(/\s*[（(][^）)]*开源真题[^）)]*[）)]/g,"").replace(/\s*[（(][1-6一二三四五六]年级[上下]册[）)]/g,"").trim()}function Ee(e,t,s,i,n,a,r=!1,c=0,o=!0,p=!1){const d=e.subjectId===3,m=i.density!=="relaxed"||r,M=i.density==="ultra"||r,g=Math.max(-2,Math.min(8,Math.trunc(Number(c||0)))),l=o?` <span class="q-score">（${s}分）</span>`:"",b=e.audioText&&!p?'<span class="q-tag">听力</span>':"",v=Be(e);if(v){const y=r||a<135?2:v.cols,$=N(v.prompt,d,{glueTrailingBracket:!1}),h=v.items.map(f=>`<div class="q-subgrid-cell">${N(f,d,{glueTrailingBracket:!1})}</div>`).join("");return`<div class="q-item ${i.density} ${r?"a5-item":""} q-item-subgrid" data-qid="${e.id}">
      <div class="q-stem"><span class="q-no">${t}.</span><div class="q-stem-body">${b}${$}${l}</div></div>
      <div class="q-subgrid cols-${y}">${h}</div>
    </div>`}let u=String(e.stem??"");e.type==="judge"?u=u.replace(/^判断下列说法是否正确[：:]\s*/,"").replace(/^判断[：:]\s*/,""):ie(e)&&(u=u.replace(/\s*□\s*[+\-○]\s*□\s*=\s*_*\s*$/,"").trim());const C=/（[\u3000\s]*）|\(\s*\)/.test(u),x=(e.type==="judge"&&i.judgeStyle==="bracket"||e.type==="single"||e.type==="multiple")&&!C,w=e.type==="fill"||e.type==="cloze"?be(e):"short",H=N(u,d,{blankTier:w,glueTrailingBracket:!0,appendChoiceBracket:x});let j=`<div class="q-item ${i.density} ${r?"a5-item":""}" data-qid="${e.id}">`;if(j+=`<div class="q-stem"><span class="q-no">${t}.</span><div class="q-stem-body">${b}${H}${l}</div></div>`,e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg")&&(j+=`<div class="q-svg">${e.mediaSvg}</div>`),e.type==="single"||e.type==="multiple"){const y=Array.isArray(e.options)?e.options:[];if(y.length>0){const $=Pe(y,d,a,n.optPt,i.optionLayout);j+=`<div class="q-options cols-${$}">`,y.forEach((h,f)=>{const k=String.fromCharCode(65+f),_=String(h).replace(/^[A-F][.、．\s]+/,"");j+=`<div class="q-opt"><span class="q-opt-lbl">${k}.</span><span class="q-opt-txt">${N(_,d,{glueTrailingBracket:!1})}</span></div>`}),j+="</div>"}}else if(e.type==="judge")i.judgeStyle==="options"&&(j+='<div class="q-options cols-2"><div class="q-opt"><span class="q-opt-lbl">A.</span><span class="q-opt-txt">正确（√）</span></div><div class="q-opt"><span class="q-opt-lbl">B.</span><span class="q-opt-txt">错误（×）</span></div></div>');else if(e.type==="pinyin_word"){const y=gt(e),$=n.tzgMm,h=Number(($*.5).toFixed(2));j+='<div class="q-pinyin-row">';for(const f of y){const k=Array.isArray(f.pinyin)?f.pinyin:[],_=Math.max(Array.isArray(f.chars)?f.chars.length:0,k.length,2),P=Array.from({length:_}).map((z,q)=>`<span class="py-char-col" style="width:${$}mm"><span class="py-fourline-box" style="width:${$}mm;height:${h}mm">${he(k[q]??"",{framed:!0,palette:"ink"})}</span>${ze($)}</span>`).join("");j+=`<div class="py-word-group">${P}</div>`}j+="</div>"}else if(e.type==="matching"){const y=e.options&&typeof e.options=="object"?e.options:null;if(y!=null&&y.left&&(y!=null&&y.right)){j+='<div class="q-matching">';const $=Math.max(y.left.length,y.right.length);for(let h=0;h<$;h+=1){const f=String.fromCharCode(65+h);j+=`<div class="match-row">
          <div class="match-left"><span class="match-idx">${h+1}.</span><span class="match-text">${N(y.left[h]??"",d,{glueTrailingBracket:!1})}</span><span class="match-dot"></span></div>
          <div class="match-gap"></div>
          <div class="match-right"><span class="match-dot"></span><span class="match-idx">${f}.</span><span class="match-text">${N(y.right[h]??"",d,{glueTrailingBracket:!1})}</span></div>
        </div>`}j+="</div>"}}else if(e.type==="sorting"){const y=Array.isArray(e.options)?e.options:[];y.length>0&&(j+=`<div class="q-sorting-pool">${y.map($=>`<span class="sort-chip">${N(String($),d,{glueTrailingBracket:!1})}</span>`).join("")}</div>`),d?j+=`<div class="q-en-writing single-line">${re(1,r)}</div>`:j+='<div class="q-write-line"></div>'}else if(e.type==="calculation")if(/竖式|脱式|简算|方程|解：|x/i.test(e.stem)||s>=3){const h=Math.max(12,(r?20:M?22:m?28:34)+g*7);j+=`<div class="q-work-area math-work" style="height:${h}mm"></div>`}else j+='<div class="q-write-line short"></div>';else if(e.type==="short_answer"){const y=Se(e),$=Me(e);if(y){const h=r||a<155?16:i.essayColumns,{cols:f,rows:k}=ve(e,h,i.density,r,g);j+=`<div class="q-essay-grid">${Array.from({length:k}).map((_,P)=>{const z=(P+1)*f,q=i.essayMark&&z%100===0?`<span class="essay-mark">${z}字</span>`:"";return`<div class="essay-row-wrap"><div class="essay-row" style="grid-template-columns:repeat(${f},1fr)">${Array.from({length:f}).map(()=>'<span class="essay-cell"></span>').join("")}</div>${q}</div>`}).join("")}</div>`}else if($)j+=`<div class="q-en-writing">${re(Math.max(3,Math.min(12,(r?4:m?5:6)+g)),r)}</div>`;else if(fe(e)){const h=Math.max(11,13+g*5);j+=`<div class="zh-edit-box"><div class="zh-edit-pad" style="height:${h}mm"></div><div class="zh-edit-tip">请在原句上方空白处用规范修改符号批改</div></div>`}else if(ie(e))j+='<div class="q-pic-eq-row"><span class="eq-box"></span><span class="eq-op">○</span><span class="eq-box"></span><span class="eq-eq">＝</span><span class="eq-box"></span></div>';else if(ce(e)){const h=ce(e),f=i.answerGuideLine?'<div class="q-answer-guide">答：_______________________________________。</div>':"";if(h==="single_eq_box"){const _=Math.max(18,(r?21:M?22:m?25:27)+g*7);j+=`<div class="q-low-word-box single-eq" style="min-height:${_}mm"><div class="q-box-eq-row"><span class="eq-box"></span><span class="eq-op">○</span><span class="eq-box"></span><span class="eq-eq">＝</span><span class="eq-box"></span><span class="eq-unit">（&emsp;）</span></div>${f}</div>`}else{const _=Math.max(18,(r?22:M?23:m?28:33)+g*7);j+=`<div class="q-low-word-box open-box" style="height:${_}mm">${f}</div>`}}else if(e.subjectId===1){const h=s>=6?3:2,f=Math.max(1,Math.min(8,h+g));j+=`<div class="q-ruled-pad">${Array.from({length:f}).map(()=>'<div class="q-ruled-line"></div>').join("")}</div>`}else{const f=Math.max(14,(r||M?22:m?28:34)+g*7),k=e.subjectId===2&&i.answerGuideLine?'<div class="q-answer-guide">答：_________________________________________。</div>':"";j+=`<div class="q-work-area math-word" style="height:${f}mm">${k}</div>`}}else if(e.type==="fill"||e.type==="cloze")if(ue(e)){const y=Math.max(1,Math.min(6,1+g));j+=`<div class="q-en-writing single-line">${re(y,r)}</div>`}else if(fe(e)){const y=Math.max(11,13+g*5);j+=`<div class="zh-edit-box"><div class="zh-edit-pad" style="height:${y}mm"></div><div class="zh-edit-tip">请在原句上方空白处用规范修改符号批改</div></div>`}else!e.stem.includes("___")&&!/（[\u3000\s]*）/.test(e.stem)&&!/[□○]/.test(e.stem)&&!/日字格/.test(e.stem)&&(j+='<div class="q-write-line"></div>');return g>0&&e.type!=="short_answer"&&!ue(e)&&!(e.type==="calculation"&&(/竖式|脱式|简算|方程|解：|x/i.test(e.stem)||s>=3))&&(j+=`<div class="q-extra-blank" style="height:${g*7}mm"></div>`),i.scratch==="below"&&(e.type==="calculation"||e.type==="short_answer")&&(j+='<div class="q-scratch-below">草稿演算区</div>'),j+="</div>",j}function Z(e,t){const s=t*.3528;let i=0;for(const n of e)i+=/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(n)?1:.56;return i*s}function Re(e,t,s,i,n,a=!1,r=0,c){var j;const o=c??(s.fitOnePageTighten?.93:1);let p=String(e.stem??"");e.type==="judge"&&(p=p.replace(/^判断下列说法是否正确[：:]\s*/,"").replace(/^判断[：:]\s*/,""));const d=/（[\u3000\s]*）|\(\s*\)/.test(p),m=(e.type==="judge"&&s.judgeStyle==="bracket"||e.type==="single"||e.type==="multiple")&&!d,M=K(p,e.subjectId===3);let g=Z(M,i.bodyPt);if(e.type==="fill"||e.type==="cloze"){const y=be(e),$=(y==="poem"?78:y==="long"?56:y==="medium"?36:20)*s.blankScale,h=M.match(/_{3,}/g)||[];for(const f of h)g+=Math.max(0,$-Z(f,i.bodyPt))}m&&(g+=13),e.audioText&&(g+=10),s.showScoreMode==="always"&&(g+=14);const l=Be(e);if(l){const y=a||n<135?2:l.cols,$=Math.ceil(l.items.length/y),h=i.bodyPt*.3528*i.lineHeight,f=(a?1.5:s.density==="ultra"?1.1:s.density==="compact"?1.6:2.4)*o,k=(h+2.4)*o;return Math.round((h+1.8+$*k+f)*10)/10}const b=Math.max(52,n-8.5),v=i.bodyPt*.3528*i.lineHeight,u=M.includes(`
`)?M.split(`
`).reduce((y,$)=>y+Math.max(1,Math.ceil((Z($,i.bodyPt)+2)/b)),0):Math.max(1,Math.ceil(g/b)),C=/\\frac\s*\{/.test(p),x=(a?1.5:s.density==="ultra"?1.1:s.density==="compact"?1.6:2.4)*o;let w=u*v+(C?2.6:0)+x;if(e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg")&&(e.mediaSvg.includes("zh-scene-svg")?w+=(a?40:s.density==="ultra"?46:s.density==="compact"?56:66)*o:w+=(a?26:s.density==="ultra"?28:s.density==="compact"?35:44)*o),e.type==="single"||e.type==="multiple"){const y=Array.isArray(e.options)?e.options:[];if(y.length>0){const $=Pe(y,e.subjectId===3,n,i.optPt,s.optionLayout),h=i.bodyPt*.3528*1.6,k=Math.max(26,(n-h-($-1)*3.2)/$),_=i.optPt*.3528*i.lineHeight,P=y.map(T=>{const F=K(String(T).replace(/^[A-F][.、．\s]+/,""),e.subjectId===3),I=Z(F,i.optPt)+6.5;return Math.max(1,Math.ceil(I/k))}),z=Math.ceil(y.length/$);let q=0;for(let T=0;T<z;T+=1){let F=1;for(let I=0;I<$;I+=1){const A=P[T*$+I];A&&A>F&&(F=A)}q+=F}w+=q*_+Math.max(0,z-1)*.8+1.5}}else if(e.type==="pinyin_word"){const y=e.options&&typeof e.options=="object"?e.options:null,$=Array.isArray(y==null?void 0:y.words)?y.words:[],h=Math.max(60,n-i.bodyPt*.3528*1.6-2);let f=1,k=0;for(const _ of $){const P=Math.max(Array.isArray(_.chars)?_.chars.length:0,Array.isArray(_.pinyin)?_.pinyin.length:0,2),z=P*i.tzgMm+Math.max(0,P-1)*.4;k>0&&k+4.8+z>h?(f+=1,k=z):k+=(k>0?4.8:0)+z}w+=f*(i.tzgMm+4.2)+Math.max(0,f-1)*1.85+1.8}else if(e.type==="matching"){const y=e.options&&typeof e.options=="object"?e.options:null,$=((j=y==null?void 0:y.left)==null?void 0:j.length)||4;w+=$*9.2*o+3.5}else if(e.type==="sorting")w+=e.subjectId===3?19:13.5;else if(e.type==="calculation"){const y=/竖式|脱式|简算|方程|解：|x/i.test(e.stem)||t>=3;w+=y?Math.max(12,(a?20:s.density==="ultra"?22:s.density==="compact"?28:34)+r*7)+2.2:9.2}else if(e.type==="short_answer"){const y=Se(e),$=Me(e);if(y){const h=a||n<155?16:s.essayColumns,{rows:f}=ve(e,h,s.density,a,r);w+=f*(i.essayCellMm+2.2)+2.2}else if($){const h=a?4:s.density!=="relaxed"?5:6,f=Math.max(3,Math.min(12,h+r));w+=f*(i.enFourLineMm+i.enFourLineGapMm+.25)+2.5}else if(fe(e))w+=Math.max(11,13+r*5)+7.5;else if(ie(e))w+=10.5+Math.max(0,r)*5;else if(ce(e)){const f=ce(e)==="single_eq_box"?a?21:s.density==="ultra"?22:s.density==="compact"?25:27:a?22:s.density==="ultra"?23:s.density==="compact"?28:33;w+=Math.max(18,f+r*7)+3.2}else if(e.subjectId===1){const h=t>=6?3:2;w+=Math.max(1,Math.min(8,h+r))*i.shortLineMm+2.4}else{const h=a||s.density==="ultra"?22:s.density==="compact"?28:34;w+=Math.max(14,h+r*7)+2.4}}else if(e.type==="fill"||e.type==="cloze")if(ue(e)){const y=Math.max(1,Math.min(6,1+r));w+=y*(i.enFourLineMm+i.enFourLineGapMm+.25)+2.5}else fe(e)?w+=Math.max(11,13+r*5)+7.5:!e.stem.includes("___")&&!/（[\u3000\s]*）/.test(e.stem)&&!/[□○]/.test(e.stem)&&!/日字格/.test(e.stem)&&(w+=9.2);else e.type==="judge"&&s.judgeStyle==="options"&&(w+=i.optPt*.3528*i.lineHeight+1.5);s.scratch==="below"&&(e.type==="calculation"||e.type==="short_answer")&&(w+=15.5);const H=Math.max(-2,Math.min(8,Math.trunc(Number(r||0))));return H>0&&e.type!=="short_answer"&&e.type!=="calculation"&&!ue(e)&&(w+=H*7.1),Math.round(w*10)/10}function vt(e,t,s,i,n=!1,a=!1,r,c=3){var d;const o=[],p=r??(t.fitOnePageTighten?.93:1);for(const m of e){const M=((d=m.entries[0])==null?void 0:d.score)??0,l=m.entries.length>1&&m.entries.every(k=>Math.abs(k.score-M)<.001)?M:null,v=t.judgeStyle==="bracket"&&m.entries.length>0&&m.entries.every(k=>k.question.type==="judge")?"对的打“√”，错的打“×”":"",u=t.showScoreMode==="always"?!0:t.showScoreMode==="none"?!1:l===null,C=/听录音|听力|听问句|听短文|听对话/.test(m.displayTitle),x=t.evaluationMode==="star_encourage"||t.evaluationMode==="grade_level"||t.showScoreMode==="none",w=[];x||(l!==null&&w.push(`每小题 ${l} 分`),w.push(`共 ${m.targetScore} 分`)),v&&w.push(v);const H=t.sectionScoreBox&&!x?`<span class="sec-score-box"><span>得分</span><i></i>${t.scoreTableReviewer?"<span>阅卷人</span><i></i>":""}</span>`:"",j=w.length>0?` <span class="sec-pts">（${w.join("，")}）</span>`:"",y=`<div class="sec-title-wrap">
      ${H}
      <h2 class="sec-title">${S(m.displayTitle)}${j}</h2>
    </div>`,$=Math.round((s.secTitlePt*.3528*1.45+4.4)*p*10)/10;o.push({html:y,estHeightMm:$,keepWithNext:!0,structured:{kind:"section",estHeightMm:$,sectionIdx:m.sectionIdx,title:m.title,displayTitle:m.displayTitle,targetScore:m.targetScore,itemCount:m.entries.length,uniformScore:l,ruleHint:v}});const h=new Set;let f=0;for(;f<m.entries.length;){const k=m.entries[f],_=k.question;if(_.group&&!h.has(_.group.id)){h.add(_.group.id);const z=_.group.kind==="dialogue_5choose5",q=Te(_.group.title),T=_.group.passage||"";let F=T,I="",A=0;if(z){const W=T.match(/\n*【备选句子[^】]*】\s*([\s\S]*)$/i);if(W){F=T.slice(0,W.index).trim();const G=W[1].split(/\n+/).map(D=>D.trim()).filter(Boolean);G.length>0&&(A=Math.ceil(G.length/2),I=`<div class="dlg-option-bank">${G.map(D=>`<div class="dlg-opt-line">${N(D,!0,{glueTrailingBracket:!1})}</div>`).join("")}</div>`)}else if(Array.isArray(_.options)&&_.options.length>0){const G=_.options.map((D,ne)=>{const J=String(D).replace(/^[A-F][.、．\s]+/,"");return`${String.fromCharCode(65+ne)}. ${J}`});A=Math.ceil(G.length/2),I=`<div class="dlg-option-bank">${G.map(D=>`<div class="dlg-opt-line">${N(D,!0,{glueTrailingBracket:!1})}</div>`).join("")}</div>`}}const E=Math.max(9.5,s.bodyPt-.5),Y=Math.max(60,i-6),U=F.split(/\n+/).filter(W=>W.trim().length>0),Q=U.reduce((W,G)=>{const D=_.subjectId===3?0:E*.3528*2,ne=Z(G.trim(),E)+D;return W+Math.max(1,Math.ceil(ne/Y))},0),O=Math.max(0,U.length-1)*.8,te=`<div class="group-box">
          <div class="group-title">${S(q)}</div>
          ${I}
          ${F?`<div class="group-passage">${Je(F,_.subjectId===3)}</div>`:""}
          ${_.group.mediaSvg&&_.group.mediaSvg.trim().startsWith("<svg")?`<div class="q-svg">${_.group.mediaSvg}</div>`:""}
        </div>`,R=(11.8+Math.max(1,Q)*(E*.3528*1.62)+O+(A>0?5.5+A*5.2:0)+(_.group.mediaSvg?42:0))*p;if(o.push({html:te,estHeightMm:Math.round(R*10)/10,keepWithNext:!0,structured:{kind:"group",estHeightMm:Math.round(R*10)/10,group:{..._.group,title:q,passage:F}}}),z){const W=_.group.id,G=[];for(;f<m.entries.length&&m.entries[f].question.groupId===W;)G.push(m.entries[f]),f+=1;const ne=`<div class="dlg-answer-strip"><div class="dlg-answer-tip">请将最恰当选项的字母代号填入对应括号内：</div><div class="dlg-slots-row">${G.map((J,at)=>`<span class="dlg-slot" data-qid="${J.question.id}"><b>(${at+1})</b> <span class="dlg-qno">第${J.no}题</span> <span class="q-choice-blank">（&emsp;&emsp;）</span></span>`).join("")}</div></div>`;o.push({html:ne,estHeightMm:19*p,structured:{kind:"dialogue_slots",estHeightMm:19*p,sectionIdx:m.sectionIdx,entries:G.map(J=>({no:J.no,score:J.score,question:J.question}))}});continue}}if(de(_,k.score,m.title,k.extraBlankLines)){const z=n||a?Math.min(3,t.oralColumns):t.oralColumns,q=!0,T=[];for(;f<m.entries.length&&de(m.entries[f].question,m.entries[f].score,m.title,m.entries[f].extraBlankLines);)T.push(m.entries[f]),f+=1;for(let F=0;F<T.length;F+=z){const I=T.slice(F,F+z),A=Math.max(32,(i-(z-1)*(n?4:5))/z),E=0,Y=I.map(R=>{const W=R.question.stem.replace(/^(?:直接写出得数|算一算|口算|计算下列各题)[：:]\s*/,""),G=W.includes("___");return`<div class="q-pack-cell no-item-no" data-qid="${R.question.id}"><span class="q-pack-body">${N(W,!1,{glueTrailingBracket:!1})}${G?"":'<span class="q-inline-ans"></span>'}</span></div>`}).join(""),U=s.bodyPt*.3528*s.lineHeight,Q=I.some(R=>/\\d?frac\s*\{/.test(Ue(R.question.stem))),O=Math.max(1,...I.map(R=>{const W=R.question.stem.replace(/^(?:直接写出得数|算一算|口算|计算下列各题)[：:]\s*/,"").replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g,"$1/$2").replace(/\$/g,""),G=W.includes("___")?10:18,D=Z(W.replace(/_{3,}/g,""),s.bodyPt)+G;return Math.max(1,Math.ceil(D/Math.max(24,A-E)))})),te=Math.round((U*O+(Q?6.2:0)+2)*p*10)/10;o.push({html:`<div class="q-pack-grid cols-${z}">${Y}</div>`,estHeightMm:te,structured:{kind:"pack_row",estHeightMm:te,sectionIdx:m.sectionIdx,cols:z,packKind:"oral",showItemScore:!1,hideItemNo:q,entries:I.map(R=>({no:R.no,score:R.score,extraBlankLines:R.extraBlankLines,question:R.question}))}})}continue}if(k.extraBlankLines===0&&Ae(_,k.score,m.title)){const z=n?2:Math.min(3,Math.max(2,t.verticalColumns)),q=[];for(;f<m.entries.length&&m.entries[f].extraBlankLines===0&&Ae(m.entries[f].question,m.entries[f].score,m.title);)q.push(m.entries[f]),f+=1;const T=n||t.density==="ultra"?24:t.density==="compact"?30:36,F=Math.max(40,(i-(z-1)*3.7)/z-2),I=s.bodyPt*.3528*s.lineHeight;for(let A=0;A<q.length;A+=z){const E=q.slice(A,A+z),Y=E.map(O=>`<div class="q-vert-cell" data-qid="${O.question.id}">
                  <div class="q-vert-stem"><span class="q-no">${O.no}.</span> ${N(O.question.stem,!1,{glueTrailingBracket:!1})}${u?` <span class="q-score">（${O.score}分）</span>`:""}</div>
                  <div class="q-work-area math-vert" style="height:${T}mm"></div>
                </div>`).join(""),U=E.reduce((O,te)=>{const R=Z(K(te.question.stem,!1),s.bodyPt)+7;return Math.max(O,Math.ceil(R/F))},1),Q=Math.round((T+U*I+3.2)*p*10)/10;o.push({html:`<div class="q-pack-grid cols-${z} vert-grid">${Y}</div>`,estHeightMm:Q,structured:{kind:"pack_row",estHeightMm:Q,sectionIdx:m.sectionIdx,cols:z,packKind:"vertical",showItemScore:u,entries:E.map(O=>({no:O.no,score:O.score,extraBlankLines:O.extraBlankLines,question:O.question}))}})}continue}if(!n&&!a&&i>=150&&k.extraBlankLines===0&&ke(_)&&f+1<m.entries.length&&m.entries[f+1].extraBlankLines===0&&ke(m.entries[f+1].question)){const z=[m.entries[f],m.entries[f+1]];f+=2;const q=Math.max(72,Math.floor((i-6)/2)-4),T=z.map(A=>`<div class="q-visual-card">${Ee(A.question,A.no,A.score,t,s,q,n,0,u,C)}</div>`).join(""),F=z.map(A=>{const E=Re(A.question,A.score,t,s,q,n,0,p);return Math.max(36,E-(t.density==="relaxed"?10:4))}),I=Math.round((Math.max(F[0],F[1])+4)*10)/10;o.push({html:`<div class="q-visual-grid cols-2">${T}</div>`,estHeightMm:I,structured:{kind:"pack_row",estHeightMm:I,sectionIdx:m.sectionIdx,cols:2,packKind:"visual_pair",showItemScore:u,entries:z.map(A=>({no:A.no,score:A.score,extraBlankLines:A.extraBlankLines,question:A.question}))}});continue}if(t.density!=="relaxed"&&k.extraBlankLines===0&&Ie(_)&&f+1<m.entries.length&&m.entries[f+1].extraBlankLines===0&&Ie(m.entries[f+1].question)){const z=[m.entries[f],m.entries[f+1]];f+=2;const q=z.map(E=>{const Y=E.question.type==="judge"?E.question.stem.replace(/^判断下列说法是否正确[：:]\s*/,"").replace(/^判断[：:]\s*/,""):E.question.stem,U=/（[\u3000\s]*）|\(\s*\)/.test(Y),Q=E.question.type==="judge"&&t.judgeStyle==="bracket"&&!U?'<span class="q-choice-blank">（&emsp;&emsp;）</span>':"";return`<div class="q-pack-cell" data-qid="${E.question.id}"><span class="q-no">${E.no}.</span> <span>${N(Y,E.question.subjectId===3,{blankTier:be(E.question)})}${Q}</span>${u?` <span class="q-score">（${E.score}分）</span>`:""}</div>`}).join(""),T=Math.max(45,(i-3.2)/2-2),F=s.bodyPt*.3528*s.lineHeight,I=z.reduce((E,Y)=>{const U=Z(K(Y.question.stem,Y.question.subjectId===3),s.bodyPt)+14;return Math.max(E,Math.ceil(U/T))},1),A=Math.round((I*F+2)*p*10)/10;o.push({html:`<div class="q-pack-grid cols-2 pair-grid">${q}</div>`,estHeightMm:A,structured:{kind:"pack_row",estHeightMm:A,sectionIdx:m.sectionIdx,cols:2,packKind:"pair",showItemScore:u,entries:z.map(E=>({no:E.no,score:E.score,extraBlankLines:E.extraBlankLines,question:E.question}))}});continue}const P=Re(_,k.score,t,s,i,n,k.extraBlankLines,p);o.push({html:Ee(_,k.no,k.score,t,s,i,n,k.extraBlankLines,u,C),estHeightMm:P,structured:{kind:"question",estHeightMm:P,sectionIdx:m.sectionIdx,no:k.no,score:k.score,showItemScore:u,extraBlankLines:k.extraBlankLines,question:_}}),f+=1}}return o}function et(e,t,s){let i=e[t].estHeightMm,n=t;for(;e[n].keepWithNext&&n+1<e.length;)n+=1,i+=e[n].estHeightMm;return Math.min(i,s*.92)}function le(e,t){const s=[];let i=[],n=0;for(let a=0;a<e.length;a+=1){const r=e[a],c=r.keepWithNext?et(e,a,t):r.estHeightMm;i.some(p=>!p.keepWithNext)&&n+c>t&&(s.push(i),i=[],n=0),i.push(r),n+=r.estHeightMm}return i.length>0&&s.push(i),s.length>0?s:[[]]}function yt(e,t,s){const i=e.reduce((g,l)=>g+l.estHeightMm,0),n=Math.max(85,s-i-6),a=[];let r=0,c=[],o=[],p="left",d=0;const m=()=>r===0?n:s,M=()=>{a.push({headerBlocks:r===0?e:[],leftBlocks:c,rightBlocks:o}),r+=1,c=[],o=[],p="left",d=0};for(let g=0;g<t.length;g+=1){const l=t[g],b=m(),v=l.keepWithNext?et(t,g,b):l.estHeightMm;(p==="left"?c:o).some(x=>!x.keepWithNext)&&d+v>b&&(p==="left"?(p="right",d=0):M()),p==="left"?c.push(l):o.push(l),d+=l.estHeightMm}return(c.length>0||o.length>0||a.length===0)&&M(),a}function $t(e,t,s,i,n=""){const a=i?`<div class="a5-footer">${n?`${S(n)} · `:""}第 ${t} 页 / 共 ${s} 页</div>`:"";return`<div class="a5-half">
    <div class="a5-body">${e}</div>
    ${a}
  </div>`}function Ge(){return'<div class="a5-half blank-half"><div class="a5-body"></div></div>'}function oe(e,t,s,i,n,a,r=!1){const c=e.length,o=e.map((g,l)=>$t(g.map(b=>b.html).join(""),l+1,c,a,t)),p=[];if(s==="booklet"){const g=o.slice();for(;g.length%4!==0;)g.push(Ge());const l=g.length,b=l/4;for(let u=0;u<b;u+=1){const C=g[l-1-2*u],x=g[2*u],w=g[2*u+1],H=g[l-2-2*u];p.push(`<div class="a4-2up-sheet front">
        <div class="a5-slot left">${C}</div>
        <div class="cut-guide"></div>
        <div class="a5-slot right">${x}</div>
      </div>`),p.push(`<div class="a4-2up-sheet back ${n==="long"?"flip-180":""}">
        <div class="a5-slot left">${w}</div>
        <div class="cut-guide"></div>
        <div class="a5-slot right">${H}</div>
      </div>`)}const v=i?Math.ceil(p.length/2):p.length;return{html:p.join(""),logicalCount:c,physicalSheets:v}}const d=o.slice();i&&d.length%2===1&&(d.length>1||r)&&d.push(Ge());for(let g=0;g<d.length;g+=1){const l=i&&g%2===1;p.push(`<div class="a4-2up-sheet ${l?"back":"front"} ${l&&n==="long"?"flip-180":""}">
      <div class="a5-slot left">${d[g]}</div>
      <div class="cut-guide"></div>
      <div class="a5-slot right">${d[g]}</div>
    </div>`)}const M=i?Math.ceil(p.length/2):p.length;return{html:p.join(""),logicalCount:c,physicalSheets:M}}function wt(e,t){const s=t.difficultyBuckets.map(a=>`<tr><td>${S(a.label)}</td><td>${a.count} 题</td><td>${a.score} 分</td><td>${a.percent}%</td></tr>`).join(""),i=t.unitCoverage.map(a=>`<tr><td>${S(a.unitTitle)}</td><td>第 ${a.questionNos.join("、")} 题</td><td>${a.count} 题</td><td>${a.score} 分</td></tr>`).join(""),n=t.typeBreakdown.map(a=>`<tr><td>${S(a.label)}</td><td>${a.count} 题</td><td>${a.score} 分</td><td>${a.percent}%</td></tr>`).join("");return[{html:`<div class="bp-sheet">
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
      </div>`,estHeightMm:140}]}function _e(e,t,s,i){var d,m,M,g,l,b;const n=[];if(s.includeAnswerSheet){const u=s.answerSheetTheme==="exam_red"?"as-card as-theme-red":"as-card",C=i<145,x=s.answerSheetBarcode?`<div class="as-exam-id-zone">
          <div class="as-barcode-box">
            <div class="as-barcode-title">贴条形码区</div>
            <div class="as-barcode-sub">（正面朝上，切勿贴出虚线方框）</div>
          </div>
          <div class="as-id-grid-box">
            <div class="as-id-grid-head">准考证号 / 学号填涂区</div>
            <div class="as-id-cols">
              ${Array.from({length:6}).map(()=>`<div class="as-id-col">
                    <div class="as-id-write"></div>
                    ${Array.from({length:10}).map(($,h)=>`<span class="as-id-num">[${h}]</span>`).join("")}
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
        ${x}
        <div class="as-notice">
          <span><b>答题规范：</b>1. 选择与判断题请用 2B 铅笔规范涂满对应方框；2. 填空与解答题请用黑色签字笔在对应边框内工整作答，超出答题框无效。</span>
          <span class="as-demo">正确填涂 <i class="as-fill-demo"></i></span>
        </div>
      </div>`,estHeightMm:s.answerSheetBarcode?58:29});const w=t.filter($=>$.question.type==="single"||$.question.type==="multiple"||$.question.type==="judge"),H=t.filter($=>$.question.type==="fill"||$.question.type==="cloze"||$.question.type==="pinyin_word"||we($.question,$.score,$.sectionTitle)),j=new Set(H.map($=>$.question.id)),y=t.filter($=>$.question.type!=="single"&&$.question.type!=="multiple"&&$.question.type!=="judge"&&!j.has($.question.id));if(w.length>0){const $=[];for(let k=0;k<w.length;k+=5){const P=w.slice(k,k+5).map(z=>{const q=z.question.type==="judge"?'<span class="as-b">[√]</span><span class="as-b">[×]</span>':'<span class="as-b">[A]</span><span class="as-b">[B]</span><span class="as-b">[C]</span><span class="as-b">[D]</span>';return`<div class="as-obj-row"><span class="as-qno">${z.no}</span><span class="as-bubbles">${q}</span></div>`}).join("");$.push(`<div class="as-obj-group">${P}</div>`)}const h=C?2:4,f=Math.ceil($.length/h);n.push({html:`<div class="${u} as-panel">
          <div class="as-panel-title">一、客观题填涂区（共 ${w.length} 小题）</div>
          <div class="as-obj-matrix cols-${h}">${$.join("")}</div>
        </div>`,estHeightMm:10+f*24})}if(H.length>0){const $=H.every(P=>we(P.question,P.score,P.sectionTitle)),h=C?$?2:1:$?4:2,f=H.map(P=>{var z;if(P.question.type==="pinyin_word"){const q=P.question.options&&typeof P.question.options=="object"?P.question.options:null,T=((z=q==null?void 0:q.words)==null?void 0:z.reduce((F,I)=>F+(Array.isArray(I.chars)?I.chars.length:2),0))||4;return`<div class="as-fill-row full"><span class="as-qno">${P.no}.</span>${Xe(Math.min(12,T),e.grade<=2?12:10)}</div>`}return P.no===0?`<div class="as-fill-row"><span class="as-fill-line"></span><span class="as-pts">(${P.score}分)</span></div>`:`<div class="as-fill-row"><span class="as-qno">${P.no}.</span><span class="as-fill-line"></span><span class="as-pts">(${P.score}分)</span></div>`}).join(""),k=H.filter(P=>P.question.type==="pinyin_word").length,_=H.length-k;n.push({html:`<div class="${u} as-panel">
          <div class="as-panel-title">${w.length>0?"二":"一"}、填空与直接作答区（共 ${H.length} 小题）</div>
          <div class="as-fill-grid cols-${h}">${f}</div>
        </div>`,estHeightMm:12+k*(e.grade<=2?15:13)+Math.ceil(_/h)*8.5})}if(y.length>0){const $=w.length>0&&H.length>0?"三":w.length>0||H.length>0?"二":"一";n.push({html:`<div class="${u} as-subj-header">${$}、计算、简答与表达作答区（请在对应题号边框内作答）</div>`,estHeightMm:8,keepWithNext:!0});for(const h of y){const f=h.question,k=Se(f,h.score),_=Me(f,h.score);if(k){const{cols:P,rows:z}=ve(f,C?16:s.essayColumns,s.density,C,0),q=Array.from({length:z}).map((T,F)=>{const I=(F+1)*P,A=s.essayMark&&I%100===0?`<span class="as-essay-mark">${I}字</span>`:"";return`<div class="as-essay-row" style="grid-template-columns:repeat(${P},1fr)">${Array.from({length:P}).map(()=>'<span class="as-essay-cell"></span>').join("")}${A}</div>`}).join("");n.push({html:`<div class="${u} as-subj-box">
              <div class="as-subj-bar"><span>第 ${h.no} 题 · 习作答题区（${h.score} 分）</span><span class="as-subj-hint">请在方格内工整书写</span></div>
              <div class="as-essay-grid">${q}</div>
            </div>`,estHeightMm:z*(C?6.8:8.4)+12})}else if(_){const P=C?5:7;n.push({html:`<div class="${u} as-subj-box">
              <div class="as-subj-bar"><span>第 ${h.no} 题 · 英语书面表达（${h.score} 分）</span><span class="as-subj-hint">四线三格规范书写</span></div>
              <div class="as-en-pad">${re(P,C)}</div>
            </div>`,estHeightMm:P*12.5+12})}else{const P=f.type==="calculation"?h.score>=5?30:22:h.score>=8?36:26,q=f.subjectId===1||f.subjectId===3?Array.from({length:Math.max(2,Math.floor(P/8.5))}).map(()=>'<div class="as-ruled-line"></div>').join(""):`<div class="as-math-pad" style="height:${P}mm"></div>`;n.push({html:`<div class="${u} as-subj-box">
              <div class="as-subj-bar"><span>第 ${h.no} 题（${h.score} 分）</span><span class="as-subj-hint">${f.subjectId===2?"请写出完整计算或解答步骤":"请在框内作答"}</span></div>
              <div class="as-subj-body">${q}</div>
            </div>`,estHeightMm:P+10})}}}}const a=s.includeBlueprintTable?wt(e,qe(e)):[],r=[];if(s.includeTeacherExplanation){r.push({html:`<header class="paper-header compact">
        <h1 class="paper-title">${S(e.title)} · 参考答案与教师讲解</h1>
        <div class="paper-sub">供教师批改讲评使用（含考点定位、分步讲解与易错提醒）</div>
      </header>`,estHeightMm:18});for(const v of t){const u=v.question,C=V(u.answer,{type:u.type,options:u.options}),x=u.explanation,w=(m=(d=u.rubric)==null?void 0:d.tiers)!=null&&m.length?`<div class="exp-rubric"><b>评分标准：</b>${u.rubric.tiers.map($=>`${S($.level)}(${S($.score)}): ${S($.criteria)}`).join(" ｜ ")}</div>`:"",H=v.no>0?`第 ${v.no} 题（${v.score}分）`:`直接写出得数 · 第 ${v.oralOrder??1} 题（${v.score}分）`,j=(((M=x==null?void 0:x.kpFocus)==null?void 0:M.length)??0)+(((g=x==null?void 0:x.steps)==null?void 0:g.length)??((l=u.solution)==null?void 0:l.length)??0)+(((b=x==null?void 0:x.pitfall)==null?void 0:b.length)??0)+C.length,y=12+Math.ceil(j/Math.max(24,Math.floor(i/3.1)))*4.2+(w?8:0);r.push({html:`<div class="exp-item">
          <div class="exp-head">
            <span class="exp-no">${H}</span>
            <span class="exp-ans">答案：${N(C,u.subjectId===3)}</span>
          </div>
          ${x!=null&&x.kpFocus?`<div class="exp-line kp">${N(x.kpFocus)}</div>`:""}
          ${x!=null&&x.steps?`<div class="exp-line">${N(x.steps)}</div>`:u.solution?`<div class="exp-line">${N(u.solution)}</div>`:""}
          ${x!=null&&x.pitfall?`<div class="exp-line pitfall">${N(x.pitfall)}</div>`:""}
          ${w}
        </div>`,estHeightMm:y})}}const c=[],o=t.filter(v=>{var u;return!!(v.question.audioText||(u=v.question.group)!=null&&u.audioScript)});if(s.includeListeningScript&&o.length>0){c.push({html:`<header class="paper-header compact">
        <h1 class="paper-title">${S(e.title)} · 英语听力原文</h1>
        <div class="paper-sub">提示：每小题读两遍，两遍间停顿 3 秒，题间停顿 5 秒</div>
      </header>`,estHeightMm:18});const v=new Set;for(const u of o){const C=u.question.group;C!=null&&C.audioScript?v.has(C.id)||(v.add(C.id),c.push({html:`<div class="listen-block"><div class="listen-head">【短文/对话听力 · ${S(Te(C.title))}（读两遍）】</div><p>${N(C.audioScript,!0)}</p></div>`,estHeightMm:14+Math.ceil(C.audioScript.length/36)*4.5})):u.question.audioText&&c.push({html:`<div class="listen-row"><b>第 ${u.no} 题：</b>${N(u.question.audioText,!0)}</div>`,estHeightMm:7+Math.ceil(u.question.audioText.length/40)*4.2})}}const p=[];return s.includeQuickAnswerCard&&t.length>0&&p.push({html:tt(e,t,i),estHeightMm:140}),{answerBlocks:n,quickAnswerBlocks:p,blueprintBlocks:a,explanationBlocks:r,listeningBlocks:c}}function tt(e,t,s=180){const i=t??xe(e,"standard").numbered,n=new Map;for(const c of i){const o=He(c.sectionTitle||"精选试题")||"精选试题",p=n.get(o)??[];p.push(c),n.set(o,p)}const a=s<140,r=[];for(const[c,o]of n.entries()){const p=Math.round(o.reduce((g,l)=>g+Number(l.score||0),0)*100)/100,d=o.filter(g=>g.no===0),m=o.filter(g=>g.no>0),M=[];if(d.length>0){const g=a?3:4,l=d.map(b=>{const v=V(b.question.answer,{type:b.question.type,options:b.question.options});return`<div class="qa-oral-cell"><b class="qa-val">${N(v,!1)}</b></div>`}).join("");M.push(`<div class="qa-oral-block">
        <div class="qa-oral-tip">直接写出得数（按行从左到右，共 ${d.length} 小题）：</div>
        <div class="qa-oral-grid cols-${g}">${l}</div>
      </div>`)}if(m.length>0){const g=m.every(b=>{const v=V(b.question.answer,{type:b.question.type,options:b.question.options});return(b.question.type==="single"||b.question.type==="multiple"||b.question.type==="judge")&&v.length<=8}),l=!g&&m.length>=3&&m.every(b=>{const v=V(b.question.answer,{type:b.question.type,options:b.question.options});return v.length>0&&v.length<=14&&!v.includes(`
`)});if(g||l){const b=g?a?4:5:a?2:4,v=m.map(u=>{const C=V(u.question.answer,{type:u.question.type,options:u.question.options}),x=u.question.type==="judge"?/正确|√/.test(C)?"√":"×":g?C.replace(/^([A-F])[.、．\s].*$/,"$1"):C;return`<div class="qa-obj-cell"><span class="qa-no">${u.no}.</span><b class="qa-val">${g?S(x):N(x,u.question.subjectId===3)}</b><em class="qa-pt">(${u.score})</em></div>`}).join("");M.push(`<div class="qa-obj-grid cols-${b}">${v}</div>`)}else{const b=m.map(v=>{const u=V(v.question.answer,{type:v.question.type,options:v.question.options}),C=u.length>140?`${u.slice(0,138)}…`:u;return`<div class="qa-row">
              <span class="qa-no">${v.no}.</span>
              <span class="qa-ans">${N(C,v.question.subjectId===3)}</span>
              <span class="qa-pt">${v.score}分</span>
            </div>`}).join("");M.push(`<div class="qa-row-list">${b}</div>`)}}r.push(`<div class="qa-sec">
      <div class="qa-sec-head"><span>${S(c)}</span><span>共 ${o.length} 题 · ${p} 分</span></div>
      ${M.join("")}
    </div>`)}return`<div class="qa-card">
    <div class="qa-head">
      <div class="qa-title">${S(e.title)} · 批改速查答案卡</div>
      <div class="qa-sub">教师红笔批改专用（单页紧凑版 · 共 ${i.length} 题 · 满分 ${e.totalScore} 分）</div>
    </div>
    ${r.join("")}
  </div>`}function kt(e,t,s,i=!1){var H;const n=e.kind==="lesson_worksheet"||!!((H=e.reviewMeta)!=null&&H.lessonTitle),r={none:"",circle:"○",triangle:"△",square:"□"}[s.stealthTierBadge]??"",c=r?`<span class="stealth-tier-mark" style="float:right;font-size:11pt;color:#64748b;font-weight:600;letter-spacing:1px">${r}</span>`:"",o=s.schoolName?`<div class="paper-school">${S(s.schoolName)}</div>`:"",p=s.handwritingScore>0?` · 卷面分 ${s.handwritingScore} 分`:"",d=s.bonusScore>0?` · 附加题 ${s.bonusScore} 分`:"",m=s.evaluationMode==="star_encourage"||s.evaluationMode==="grade_level",M=m?`建议用时 ${e.duration} 分钟 · 素养达成诊断`:n?`建议用时 ${e.duration} 分钟 · 满分 ${e.totalScore} 分${p}`:`满分 ${e.totalScore} 分 · 建议用时 ${e.duration} 分钟${p}${d}`,g=s.evaluationMode==="star_encourage"?'<span class="meta-field">成长点亮：☆☆☆☆☆</span>':s.evaluationMode==="grade_level"?'<span class="meta-field">综合等第：□优秀 &nbsp;□良好 &nbsp;□合格 &nbsp;□待加强</span>':n?'<span class="meta-field">日期：<span class="meta-line date-sm"></span>月<span class="meta-line date-sm"></span>日</span>':'<span class="meta-field">得分：<span class="meta-line score"></span></span>',l=s.infoLayout==="top"?`<div class="student-meta">
            <span class="meta-field">班级：<span class="meta-line cls"></span></span>
            <span class="meta-field">姓名：<span class="meta-line name"></span></span>
            ${g}
          </div>`:"",b=s.notice?`<div class="paper-notice">${S(s.notice).replace(/\n/g,"<br/>")}</div>`:"",v=[...t.map((j,y)=>`<th>${Ve[y]??y+1}</th>`),...s.handwritingScore>0?["<th>卷面</th>"]:[],...s.bonusScore>0?["<th>附加</th>"]:[],"<th>总分</th>"],u=t.length+(s.handwritingScore>0?1:0)+(s.bonusScore>0?1:0)+1,C=s.showScoreTable&&!m&&t.length>0?`<table class="score-table">
          <tr><th>题号</th>${v.join("")}</tr>
          <tr><td>得分</td>${Array.from({length:u}).map(()=>"<td>&nbsp;</td>").join("")}</tr>
          ${s.scoreTableReviewer?`<tr><td>阅卷人</td>${Array.from({length:u}).map(()=>"<td>&nbsp;</td>").join("")}</tr>`:""}
        </table>`:"";let x=i?19:s.density==="relaxed"?22:19;return s.schoolName&&(x+=5.5),s.infoLayout==="top"&&(x+=i?9:10),s.notice&&(x+=9.5),s.showScoreTable&&!m&&(x+=s.scoreTableReviewer?17:12),{html:`<header class="paper-header ${i?"a5-header":""} ${s.density!=="relaxed"?"compact":""}">
    ${c}${o}
    <h1 class="paper-title">${S(e.title)}</h1>
    <div class="paper-sub">${S(M)}</div>
    ${l}
    ${b}
    ${C}
  </header>`,estHeightMm:x}}function Le(e,t,s){if(s)return 168;const i=t.density==="ultra"?21:t.density==="compact"?24:28,n=e.twoCol?11:7;return Math.max(120,e.heightMm-i-n)}function Oe(e,t){if(e.length<2)return!1;const s=n=>n.reduce((a,r)=>a+r.estHeightMm,0),i=n=>n.some(a=>a.estHeightMm>=t*.58);for(let n=0;n<e.length;n+=1){const a=e[n],r=s(a);if(n===e.length-1){const o=a.filter(p=>!p.keepWithNext).length;if(!i(a)&&r<t*.26&&o<=2)return!0}else if(!i(a)&&r<t*.48)return!0}return!1}function st(e,t,s,i,n){const a=n?128:i.twoCol?(i.widthMm-(s.showBindingLine?52:38)-10)/2:i.widthMm-(s.showBindingLine?38:25),r=Le(i,s,n),c=kt(e,t,s,n),o=m=>{var u;const M=Qe(e.grade,s.typographyTier,s.density,s.fontScale,m,n),g=[],l=[];if(s.includeStudentPaper){if(g.push({html:c.html,estHeightMm:c.estHeightMm,structured:{kind:"header",estHeightMm:c.estHeightMm}}),(u=e.reviewMeta)!=null&&u.microDrill&&e.reviewMeta.microDrill.items.length>0){const C=e.reviewMeta.microDrill.kind==="zh_hanzi"?22:e.reviewMeta.microDrill.kind==="en_vocab"?25:17;g.push({html:ut(e.reviewMeta.microDrill,n,e.grade),estHeightMm:C,structured:{kind:"micro_drill",estHeightMm:C,drill:e.reviewMeta.microDrill}})}if(l.push(...vt(t,s,M,a,n,i.twoCol,m,e.grade)),s.bonusScore>0&&l.push({html:`<div class="bonus-box"><div class="bonus-head">附加拓展题（+${s.bonusScore} 分${n?"":"，不计入基础满分"}）</div><div class="bonus-body"></div></div>`,estHeightMm:n?26:30,structured:{kind:"bonus_box",estHeightMm:n?26:30,bonusScore:s.bonusScore}}),s.graphPaper!=="none"){const C=n?Math.min(s.graphPaperHeight,55):s.graphPaperHeight;l.push({html:bt(s.graphPaper,C),estHeightMm:C+(n?8:10),structured:{kind:"graph_paper",estHeightMm:C+(n?8:10),mode:s.graphPaper,heightMm:C}})}!n&&s.printRuler&&l.push({html:xt(),estHeightMm:16,structured:{kind:"print_ruler",estHeightMm:16}})}const b=s.includeStudentPaper&&i.twoCol?yt(g,l,r):[],v=s.includeStudentPaper&&!i.twoCol?le([...g,...l],r):[];return{tighten:m,typo:M,contentWidthMm:a,singleColCapH:r,headerPackBlocks:g,bodyPackBlocks:l,singlePages:v,twoColPages:b}},p=s.fitOnePageTighten?.93:1,d=o(p);if(s.includeStudentPaper&&!i.twoCol&&!s.fitOnePageTighten&&Oe(d.singlePages,r))for(const m of[.93,.89]){const M=o(m);if(M.singlePages.length<d.singlePages.length&&!Oe(M.singlePages,r))return M}return d}function it(e,t){const s=je(e,t),i=se[s.paperSize]??se.A4,{numbered:n,sectionsRender:a}=xe(e,s.sectionNaming),r=qe(e),c=s.paperSize==="A4_2UP_A5",o=st(e,a,s,i,c),{singleColCapH:p,headerPackBlocks:d,bodyPackBlocks:m}=o,g=[...d,...m].reduce((z,q)=>z+q.estHeightMm,0),l=i.twoCol?p*2:p,b=l>0?g/l:1,v=c?128:i.widthMm-28,u=Le({heightMm:i.heightMm,twoCol:!1},s,c),C=_e(e,n,s,v),x=[];let w=0;const H=z=>z.structured??{kind:"raw_html",estHeightMm:z.estHeightMm,html:z.html};s.includeStudentPaper&&(i.twoCol?(w=o.twoColPages.length,o.twoColPages.forEach(z=>{x.push({pageNo:x.length+1,totalPages:0,part:"student",partLabel:"学生试卷",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!0,isA5TwoUp:!1,headerBlocks:z.headerBlocks.map(H),blocks:z.leftBlocks.map(H),rightBlocks:z.rightBlocks.map(H)})})):(w=o.singlePages.length,o.singlePages.forEach((z,q)=>{const T=z.map(H);x.push({pageNo:x.length+1,totalPages:0,part:"student",partLabel:c?`学生卷 A5 · 第 ${q+1} 面`:"学生试卷",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!1,isA5TwoUp:c,a5RightPageNo:c?q+1:void 0,blocks:T,rightBlocks:c?T:void 0})})));const j=!s.fitOnePageTighten&&w>1&&b-Math.floor(b)>0&&b-Math.floor(b)<=.22;s.scratch==="page"&&s.includeStudentPaper&&x.push({pageNo:x.length+1,totalPages:0,part:"draft",partLabel:"演算草稿页",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!1,isA5TwoUp:c,blocks:[{kind:"raw_html",estHeightMm:160,html:`<div class="anti-bleed-page"><div class="draft-title">演算与草稿区</div><div class="draft-sub">${S(e.title)} · 专用演算纸</div></div>`}]});const y=(z,q,T)=>{if(z.length===0)return;const F=le(z,u);for(const I of F){const A=I.map(E=>E.html).join("");x.push({pageNo:x.length+1,totalPages:0,part:q,partLabel:T,widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!1,isA5TwoUp:c,blocks:[{kind:"raw_html",estHeightMm:u,html:A}],rawHtml:A})}};y(C.answerBlocks,"answer_sheet","独立标准答题卡"),y(C.quickAnswerBlocks,"quick_answer","批改速查答案卡"),y(C.blueprintBlocks,"blueprint","双向细目表"),y(C.explanationBlocks,"explanation","参考答案与教师讲解"),y(C.listeningBlocks,"listening","英语听力原文"),x.length===0&&x.push({pageNo:1,totalPages:1,part:"student",partLabel:"学生试卷",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:i.twoCol,isA5TwoUp:c,blocks:[]});const $=x.length;x.forEach((z,q)=>{z.pageNo=q+1,z.totalPages=$});const h=$,f=Math.max(1,s.duplex?Math.ceil(h/2):h),k=c&&s.a5Imposition==="copy2"?2:1,_=c?s.a5Imposition==="booklet"?`共 ${h} 页 A5 · ${s.duplex?"双面":"单面"}对折成册（用 ${f} 张 A4）`:`共 ${h} 页 A5 · ${s.duplex?"双面":"单面"}用 ${f} 张 A4（裁切得 2 份）`:`共 ${h} 页 · ${i.shortLabel}（${s.duplex?`双面 ${f} 张`:`单面 ${f} 张`}）`,P={paperSize:s.paperSize,logicalPages:h,physicalSheets:f,baselineA4Sheets:h,copiesPerRun:k,savedPercent:0,duplex:s.duplex,nearOverflow:j,overflowRatio:Math.round(b*100)/100,summaryText:_};return{paperSize:s.paperSize,widthMm:i.widthMm,heightMm:i.heightMm,twoCol:i.twoCol,isA5TwoUp:c,pages:x,stats:P,diagnostics:r}}function _t(e,t){return it(e,t).stats}const We=`
  ${pe}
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
  .q-visual-card { border: 0.5pt solid #e2ddd2; border-radius: 4px; padding: 2.5mm 3mm 2mm; background: #fff; min-width: 0; }
  .q-visual-card .q-item { margin-bottom: 0; }
  .q-visual-card .q-svg { margin: 2mm 0 1.5mm; }
  .q-visual-card .q-svg svg { max-height: 30mm; }
  .q-visual-card .q-options { padding-left: 0.8em; gap: 2px 6px; }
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
`,De=`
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
`;function St(e,t){const s=je(e,t),i=se[s.paperSize]??se.A4,{numbered:n,sectionsRender:a}=xe(e,s.sectionNaming),r=s.paperSize==="A4_2UP_A5",c=st(e,a,s,i,r),{typo:o,tighten:p}=c;if(r){const k=[],_=_e(e,n,s,128),P=[..._.explanationBlocks,..._.listeningBlocks],z=_.answerBlocks.length>0||_.quickAnswerBlocks.length>0||_.blueprintBlocks.length>0||P.length>0;if(s.includeStudentPaper){const T=oe(c.singlePages,"",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,z);k.push(T.html)}if(_.answerBlocks.length>0){const T=le(_.answerBlocks,172),F=_.quickAnswerBlocks.length>0||_.blueprintBlocks.length>0||P.length>0;k.push(oe(T,"标准答题卡",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,F).html)}if(_.quickAnswerBlocks.length>0){const T=_.blueprintBlocks.length>0||P.length>0;k.push(oe([_.quickAnswerBlocks],"批改速查答案卡",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,T).html)}if(_.blueprintBlocks.length>0&&k.push(oe([_.blueprintBlocks],"双向细目表",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,P.length>0).html),P.length>0){const T=le(P,172);k.push(oe(T,"教师参考与讲解",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,!1).html)}const q=`${(1.5*p).toFixed(2)}mm`;return`<!DOCTYPE html>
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
  .q-item { margin-bottom: ${q}; }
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
  ${We}
  ${De}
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
</html>`}const d=i.heightMm<280,m=s.infoLayout==="left"?d?"学校：________ &nbsp; 班级：______ &nbsp; 姓名：______ &nbsp; 学号：____ &nbsp; …… 密 … 封 … 线 … 内 … 不 … 要 … 答 … 题 ……":"学校：____________ &nbsp; 班级：_______ &nbsp; 姓名：________ &nbsp; 学号：_____ &nbsp;&nbsp; ……… 密 …… 封 …… 线 …… 内 …… 不 …… 要 …… 答 …… 题 ………":"……… 密 …… 封 …… 线 …… 内 …… 不 …… 要 …… 答 …… 题 ………",M=i.widthMm-28,g=Le({heightMm:i.heightMm,twoCol:!1},s,!1),l=_e(e,n,s,M),b=[];s.includeStudentPaper&&(i.twoCol?c.twoColPages.forEach((k,_)=>{const P=k.headerBlocks.map(T=>T.html).join(""),z=k.leftBlocks.map(T=>T.html).join(""),q=k.rightBlocks.map(T=>T.html).join("");b.push({htmlBody:`${P}<div class="explicit-cols-2"><div class="explicit-col left">${z}</div><div class="explicit-col right">${q}</div></div>`,isTwoCol:!0,showSeal:s.showBindingLine&&_===0,label:`${e.title}`})}):c.singlePages.forEach((k,_)=>{b.push({htmlBody:k.map(P=>P.html).join(""),isTwoCol:!1,showSeal:s.showBindingLine&&_===0,label:`${e.title}`})})),s.scratch==="page"&&s.includeStudentPaper&&b.push({htmlBody:`<div class="anti-bleed-page"><div class="draft-title">演算与草稿区</div><div class="draft-sub">${S(e.title)} · 专用演算纸</div></div>`,isTwoCol:!1,showSeal:!1,label:"演算草稿页"});const v=(k,_)=>{if(k.length===0)return;const P=le(k,g);for(const z of P)b.push({htmlBody:z.map(q=>q.html).join(""),isTwoCol:!1,showSeal:!1,label:_})};v(l.answerBlocks,`${e.title} · 答题卡`),v(l.quickAnswerBlocks,`${e.title} · 速查答案卡`),v(l.blueprintBlocks,`${e.title} · 双向细目表`),v(l.explanationBlocks,`${e.title} · 参考答案与讲解`),v(l.listeningBlocks,`${e.title} · 英语听力原文`),s.includeExamSignoffSheet&&b.push({htmlBody:`<div style="font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#1e293b">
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
      </div>`,isTwoCol:!1,showSeal:!1,label:`${e.title} · 命题三审备案表`});const u=s.schoolName?`<div class="school-watermark" aria-hidden="true"><span>${S(s.schoolName)}</span></div>`:"",C=b.length,x=b.map((k,_)=>{const P=k.showSeal?`<div class="seal-gutter"><span>${m}</span></div>`:"",z=s.pageNumber?`<footer class="sheet-page-foot">${S(k.label)} · 第 ${_+1} 页 / 共 ${C} 页</footer>`:"";return`<section class="print-sheet ${k.showSeal?"with-seal":""}">
        ${u}
        <div class="print-sheet-inner">
          ${P}
          <div class="sheet-main">${k.htmlBody}</div>
        </div>
        ${z}
      </section>`}).join(""),w=s.density==="ultra"?"7.5mm 10.5mm 6.5mm 10.5mm":s.density==="compact"?"8.5mm 12mm 7mm 12mm":"10.5mm 13.5mm 8mm 13.5mm",H=s.density==="ultra"?"26mm":s.density==="compact"?"33mm":"42mm",j=s.density==="ultra"?"44mm":s.density==="compact"?"54mm":"64mm",$=`${((s.density==="ultra"?3.5:s.density==="compact"?5.5:8.5)*p).toFixed(1)}px`,h=(i.heightMm-.8).toFixed(1),f=Math.max(150,i.heightMm-32);return`<!DOCTYPE html>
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
    min-height: ${h}mm;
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
  .seal-gutter { width: 12mm; flex: 0 0 12mm; max-height: ${f}mm; overflow: hidden; border-right: 1px dashed #991b1b; display: flex; align-items: center; justify-content: center; writing-mode: vertical-rl; text-orientation: mixed; font-size: ${d?"7.2pt":"7.8pt"}; color: #475569; letter-spacing: ${d?"0.4px":"0.8px"}; padding: 3mm 2mm 3mm 0; white-space: nowrap; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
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
  ${We}
  ${De}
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
${x}
</body>
</html>`}function me(e,t,s){return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${S(e)}</title>
<style>
  @page { size: 297mm 210mm; margin: 0; }
  ${pe}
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
</html>`}function ye(e,t,s){return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${S(e)}</title>
<style>
  @page { size: 210mm 297mm; margin: 0; }
  ${pe}
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; width: 210mm; min-height: 297mm; background: #fff; color: #1e293b; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ws-a4-sheet { width: 210mm; min-height: 297mm; padding: 12mm 14mm; background: #fff; }
  ${s}
</style>
</head>
<body><div class="ws-a4-sheet">${t}</div></body>
</html>`}function Ye(e,t,s,i){return Array.isArray(e)&&e.length>0?`<svg class="hz-vec-glyph" viewBox="0 0 1024 1024" aria-hidden="true"><g transform="translate(0, 900) scale(1, -1)">${e.map(a=>`<path d="${S(a)}" fill="${t}"/>`).join("")}</g></svg>`:`<span class="${i}">${S(s)}</span>`}function Mt(e){const t=!!e.a5TwoUp,s=e.gridType??"tian",i=s==="mi"||s==="huigong"||s==="pinyin-tian"?s:"tian",n=i==="pinyin-tian",a=t?8:9,r=Math.max(1,Math.min(a-1,e.traceCount??(t?2:3))),c=a-r,o=i==="mi"?"tzg-lg mzg":i==="huigong"?"tzg-lg hgg":"tzg-lg",p=(h,f=!1)=>`<span class="py-track">${he(h,{faint:f,framed:!0})}</span>`,d=e.mode==="copybook"?e.chars.slice(0,t?n?8:10:n?10:12).map(h=>{const f=h.radical?`${h.radical}部`:"",k=h.strokes?`${h.strokes}画`:"",_=[f,k].filter(Boolean).join("·"),P=Array.isArray(h.words)&&h.words.length>0?h.words.slice(0,2).join(" "):"",z=Ye(h.glyphPaths,"#b91c1c",h.char,"hz-big-txt"),q=Ye(h.glyphPaths,"#cbd5e1",h.char,"tzg-trace-lg"),T=F=>{const I=F==="trace"?`<span class="${o}">${q}</span>`:`<span class="${o}"></span>`;return n?`<span class="py-tian-cell">${p(F==="trace"?h.pinyin??"":"",F==="trace")}${I}</span>`:I};return`<div class="hz-row">
              <div class="hz-sample">
                <div class="hz-py">${he(h.pinyin??"",{framed:!1})}</div>
                <div class="hz-big">${z}</div>
                ${_?`<div class="hz-sub">${S(_)}</div>`:""}
                ${P?`<div class="hz-words">${S(P)}</div>`:""}
              </div>
              <div class="hz-boxes">
                ${Array.from({length:r}).map(()=>T("trace")).join("")}
                ${Array.from({length:c}).map(()=>T("empty")).join("")}
              </div>
            </div>`}).join(""):`<div class="dict-grid">${e.chars.slice(0,t?16:24).map(h=>{const f=h.word||h.char,k=Array.from(f),_=Math.max(2,k.length),P=(h.pinyin||"").trim(),z=P?P.split(/\s+/).filter(Boolean):[],q=Array.from({length:_}).map((T,F)=>{const I=z[F]??"";return`<div class="dict-char-col"><span class="dict-char-py">${he(I,{framed:!0})}</span><span class="${o}"></span></div>`}).join("");return`<div class="dict-item${_>=4?" is-long":""}">
              <div class="dict-chars">${q}</div>
            </div>`}).join("")}</div>`,m=e.subtitle?`<div class="ws-sub">${S(e.subtitle)}</div>`:"",M=t?n?"11.2mm":"12.0mm":n?"13.6mm":"14.8mm",g=t?"10.6mm":"13.2mm",l=t?"5.6mm":"6.8mm",b=t?"5.8mm":"7.2mm",v=t?"5.3mm":"6.6mm",u=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><line x1="50" y1="0" x2="50" y2="100" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/><line x1="0" y1="50" x2="100" y2="50" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/></svg>'),C=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><line x1="0" y1="0" x2="100" y2="100" stroke="#f5a5a5" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="100" y1="0" x2="0" y2="100" stroke="#f5a5a5" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="50" y1="0" x2="50" y2="100" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/><line x1="0" y1="50" x2="100" y2="50" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/></svg>'),x=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><line x1="50" y1="0" x2="50" y2="100" stroke="#e57373" stroke-width="1.4" stroke-dasharray="5,4"/><line x1="0" y1="50" x2="100" y2="50" stroke="#e57373" stroke-width="1.4" stroke-dasharray="5,4"/><rect x="24" y="20" width="52" height="60" fill="none" stroke="#d97777" stroke-width="1.4" stroke-dasharray="4,3"/></svg>'),w=`url("data:image/svg+xml,${u}") center / 100% 100% no-repeat`,H=`url("data:image/svg+xml,${C}") center / 100% 100% no-repeat`,j=`url("data:image/svg+xml,${x}") center / 100% 100% no-repeat`,y=`
    .ws-body { font-family: ${ee}, "Kaiti SC", "KaiTi", "STKaiti", "Noto Serif SC", serif; color: #1e293b; }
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
    .tzg-lg.mzg { background: ${H}; }
    .tzg-lg.hgg { background: ${j}; }
    .tzg-trace-lg { font-size: ${t?"9.0mm":"11.2mm"}; color: #cbd5e1; line-height: 1; }
    .dict-grid { display: grid; grid-template-columns: repeat(${t?2:3}, minmax(0, 1fr)); gap: ${t?"7px 8px":"13px 12px"}; }
    .dict-item { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; break-inside: avoid; padding: 2px 0; }
    .dict-chars { display: inline-flex; align-items: flex-end; justify-content: center; gap: ${t?"1.1mm":"1.6mm"}; }
    .dict-char-col { display: inline-flex; flex-direction: column; align-items: center; width: ${M}; flex: 0 0 auto; }
    .dict-char-py { display: block; width: ${M}; height: ${b}; line-height: 0; margin-bottom: -0.35mm; position: relative; z-index: 1; }
    .dict-item.is-long .dict-chars { gap: ${t?"0.8mm":"1.2mm"}; }
    .dict-item.is-long .dict-char-col { width: ${g}; }
    .dict-item.is-long .tzg-lg { width: ${g}; height: ${g}; }
    .dict-item.is-long .dict-char-py { width: ${g}; height: ${v}; }
  `,$=`<div class="ws-body">
    <h1>${S(e.title)}</h1>
    ${m}
    <div class="meta">班级：________ &nbsp; 姓名：________ &nbsp; 日期：__月__日 &nbsp; 评价：☆☆☆☆☆</div>
    ${d}
  </div>`;return t?me(e.title,$,y):ye(e.title,$,y)}function Ct(e){const t=!!e.a5TwoUp,s=e.words.slice(0,t?16:24),i=s.map((r,c)=>`<div class="en-row">
        <div class="en-cue">
          <b>${c+1}.</b>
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
  </div>`;return t?me(e.title,a,n):ye(e.title,a,n)}function zt(e){const s=e.replace(/=/g,"").trim().match(/^(\d+(?:\.\d+)?)\s*([+\-×÷])\s*(\d+(?:\.\d+)?)$/);if(!s)return'<div class="drill-work"></div>';const[,i,n,a]=s;if(n==="÷")return`<div class="drill-vert-area">
      <div class="ld-box">
        <div class="ld-quotient"></div>
        <div class="ld-row">
          <span class="ld-divisor">${S(a)}</span>
          <span class="ld-bracket">${S(i)}</span>
        </div>
        <div class="ld-scratch"></div>
      </div>
    </div>`;const[r,c=""]=i.split("."),[o,p=""]=a.split("."),d=i.includes(".")||a.includes("."),m=Math.max(r.length,o.length),M=Math.max(c.length,p.length),g=(v,u)=>{const C=" ".repeat(Math.max(0,m-v.length))+v;return d?`${C}.${u.padEnd(M," ")}`:C},l=g(r,c),b=g(o,p);return`<div class="drill-vert-area">
    <div class="vc-stack">
      <div class="vc-row"><span class="vc-op"></span><span class="vc-num">${S(l)}</span></div>
      <div class="vc-row"><span class="vc-op">${S(n)}</span><span class="vc-num">${S(b)}</span></div>
      <div class="vc-rule"></div>
      <div class="vc-ans-space"></div>
    </div>
  </div>`}function Pt(e,t="#2f5d4e"){const s=String(e??"").trim();return/^#[0-9a-fA-F]{3,8}$/.test(s)?s:t}function jt(e,t){return`<svg class="drill-scaffold-svg make10" viewBox="0 0 210 104" width="100%" aria-hidden="true">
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
  </svg>`}function Ht(e,t){return`<svg class="drill-scaffold-svg break10" viewBox="0 0 216 106" width="100%" aria-hidden="true">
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
  </svg>`}function qt(e,t){const s=e.blankPos==="top"?"":String(e.top),i=e.blankPos==="left"?"":String(e.left),n=e.blankPos==="right"?"":String(e.right);return`<svg class="drill-scaffold-svg split" viewBox="0 0 116 86" width="100%" aria-hidden="true">
    <rect x="40" y="4" width="36" height="26" rx="13" fill="${s?"#f8faf9":"#fff"}" stroke="${t}" stroke-width="${s?"1.2":"1.6"}"/>
    ${s?`<text x="58" y="22" text-anchor="middle" font-size="16" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${s}</text>`:""}
    <line x1="50" y1="30" x2="29" y2="52" stroke="${t}" stroke-width="1.25"/>
    <line x1="66" y1="30" x2="87" y2="52" stroke="${t}" stroke-width="1.25"/>
    <rect x="11" y="52" width="36" height="26" rx="4" fill="${i?"#f8faf9":"#fff"}" stroke="${t}" stroke-width="${i?"1.2":"1.6"}"/>
    ${i?`<text x="29" y="70" text-anchor="middle" font-size="16" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${i}</text>`:""}
    <rect x="69" y="52" width="36" height="26" rx="4" fill="${n?"#f8faf9":"#fff"}" stroke="${t}" stroke-width="${n?"1.2":"1.6"}"/>
    ${n?`<text x="87" y="70" text-anchor="middle" font-size="16" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${n}</text>`:""}
  </svg>`}function $e(e,t){var M,g;const{twoUp:s,accent:i,showFooterKey:n}=t,a=e.category==="vertical"||e.layoutStyle==="vertical",r=e.oralType==="make10"||e.oralType==="break10"||e.oralType==="split",c=e.items.map(l=>{var C,x,w;if(((C=l.visualMeta)==null?void 0:C.kind)==="make10")return`<div class="drill-cell scaffold-card">
          <span class="drill-badge">${l.index}</span>
          ${jt(l.visualMeta,i)}
        </div>`;if(((x=l.visualMeta)==null?void 0:x.kind)==="break10")return`<div class="drill-cell scaffold-card">
          <span class="drill-badge">${l.index}</span>
          ${Ht(l.visualMeta,i)}
        </div>`;if(((w=l.visualMeta)==null?void 0:w.kind)==="split")return`<div class="drill-cell split-card">
          <span class="drill-badge">${l.index}</span>
          ${qt(l.visualMeta,i)}
        </div>`;if(e.category==="equation")return`<div class="drill-cell equation">
          <div class="drill-head"><span class="drill-no">${l.index}.</span> <span class="drill-expr">${N(l.expression)}</span></div>
          <div class="drill-work"></div>
        </div>`;if(a&&/^[0-9.\s]+[+\-−×÷][0-9.\s]+=?$/.test(l.expression.trim()))return`<div class="drill-cell vertical">
          <div class="drill-head"><span class="drill-no">${l.index}.</span> <span class="drill-expr">${N(l.expression)}</span></div>
          ${zt(l.expression)}
        </div>`;const b=e.showItemNumbers!==!1,v=l.oralType==="compare"||l.oralType==="fill"||l.expression.includes("○")||l.expression.includes("( )"),u=N(l.expression.replace(/\(\s*\)/g,"（　　）"));return`<div class="drill-cell oral">
        ${b?`<span class="drill-no">${l.index}.</span>`:""}
        <span class="drill-expr">${u}</span>
        ${v?"":'<span class="drill-blank"></span>'}
      </div>`}).join(""),o=(M=e.className)!=null&&M.trim()?`<span class="meta-val">${S(e.className.trim())}</span>`:'<span class="meta-line"></span>',p=(g=e.studentName)!=null&&g.trim()?`<span class="meta-val">${S(e.studentName.trim())}</span>`:'<span class="meta-line"></span>',d=e.totalPages&&e.totalPages>1?`<span class="page-pill">第 ${e.pageNumber??1} / ${e.totalPages} 份</span>`:"",m=n&&!s?`<div class="key-box">
          <div class="key-title">参考答案（打印后可沿虚线裁开）</div>
          <div class="key-grid">${e.items.map(l=>`<span><b>${l.index}.</b> ${N(l.answer,!1,{glueTrailingBracket:!1})}</span>`).join("")}</div>
        </div>`:"";return`<div class="ws-body${r?" is-scaffold":""}">
    <div class="ws-head-row">
      <h1>${S(e.title)}</h1>
      ${d}
    </div>
    <div class="meta">
      <span>班级：${o}</span>
      <span>姓名：${p}</span>
      <span>日期：<span class="meta-line sm"></span></span>
      <span>限时：${e.estimatedMinutes} 分</span>
      <span>对题：___ / ${e.items.length}</span>
    </div>
    <div class="drill-grid">${c}</div>
    ${m}
  </div>`}function nt(e,t={}){const s=e.length>0?e:[],i=s[0];if(!i)return ye("口算练习单","<p>暂无题目</p>","");const n=!!t.a5TwoUp,a=n||t.orientation==="landscape",r=Pt(t.lineColor??i.lineColor,"#2f5d4e"),c=t.printPreset??"footer_answer_strip",o=i.category==="vertical"||i.layoutStyle==="vertical",p=i.oralType==="make10"||i.oralType==="break10",d=i.oralType==="split",m=i.cols??(p?2:d?4:3),M=n?Math.min(m,d?3:2):m,g=i.items.length,l=!o&&!p&&!d&&g>=60,b=!o&&!p&&!d&&g>=90,v=`
    .ws-body { font-family: ${ee}, "Noto Serif SC", "Songti SC", "SimSun", serif; color: #0f172a; }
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
      gap: ${p?n?"5px 7px":"5.5px 10px":d?n?"5px 7px":"8px 10px":o?n?"7px 9px":"10px 12px":b?"4px 10px":l?"6px 12px":n?"6px 10px":"10px 14px"};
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
    .drill-scaffold-svg { display: block; width: 100%; height: auto; max-height: ${p?n?"24mm":"27.2mm":n?"22mm":"27mm"}; }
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
  `;if(n&&s.length===1&&c!=="parent_answer_page"){const w=$e(i,{twoUp:!0,accent:r,showFooterKey:!1});return me(i.title,w,v)}const u=a?"297mm":"210mm",C=a?"210mm":"297mm",x=[];for(const w of s)if(n){const H=$e(w,{twoUp:!0,accent:r,showFooterKey:!1});x.push(`<div class="ws-page ws-2up-sheet">
        <div class="ws-half">${H}</div>
        <div class="ws-cut"></div>
        <div class="ws-half">${H}</div>
      </div>`)}else{const H=$e(w,{twoUp:!1,accent:r,showFooterKey:c==="footer_answer_strip"});x.push(`<div class="ws-page ws-a4-sheet">${H}</div>`)}if(c==="parent_answer_page"){const w=s.map((H,j)=>{const y=s.length>1?`第 ${j+1} 份参考答案（共 ${H.items.length} 题）`:`参考答案（共 ${H.items.length} 题）`,$=H.items.map(h=>`<span><b>${h.index}.</b> ${N(h.answer,!1,{glueTrailingBracket:!1})}</span>`).join("");return`<div class="ans-section"><div class="ans-section-head">${y}</div><div class="ans-grid-lg">${$}</div></div>`}).join("");x.push(`<div class="ws-page ws-a4-sheet">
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
  ${pe}
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; width: ${u}; background: #fff; color: #0f172a; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ws-page { width: ${u}; min-height: ${C}; background: #fff; page-break-after: always; break-after: page; }
  .ws-page:last-child { page-break-after: auto; break-after: auto; }
  .ws-a4-sheet { padding: ${a?"10mm 13mm":"11mm 13mm"}; }
  .ws-2up-sheet { position: relative; height: 210mm; display: grid; grid-template-columns: 148.5mm 148.5mm; overflow: hidden; }
  .ws-half { width: 148.5mm; height: 210mm; padding: 7.5mm 9mm; overflow: hidden; }
  .ws-cut { position: absolute; left: 148.5mm; top: 0; bottom: 0; border-left: 0.5pt dashed #cbd5e1; pointer-events: none; }
  ${v}
</style>
</head>
<body>${x.join("")}</body>
</html>`}function Bt(e,t=!0,s=!1){return nt([e],{printPreset:t?"footer_answer_strip":"student",a5TwoUp:s,lineColor:e.lineColor})}function Tt(e){const t=!!e.onlyAnnotatedOrStarred,s=!!e.includeExplanation,i=new Date().toLocaleDateString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit"}),n=e.items.filter(p=>!!(p.inkDataUrl||p.scratchDataUrl)).length,a=e.items.filter(p=>p.starred).length,r=t?e.items.filter(p=>p.starred||!!(p.inkDataUrl||p.scratchDataUrl)):e.items,c=r.length>0?r:e.items,o=c.map(p=>{var H,j,y,$;const d=p.question,m=d.subjectId===3,M=!!p.inkDataUrl,g=!!p.scratchDataUrl,l=M||g,b=V(d.answer,{type:d.type,options:d.options});let v="";if((d.type==="single"||d.type==="multiple")&&Array.isArray(d.options))v=`<div class="bh-opts">${d.options.map((f,k)=>{const _=String.fromCharCode(65+k),P=String(f).replace(/^[A-F][.、．\s]+/,"");return`<div class="bh-opt"><b>${_}.</b> ${N(P,m)}</div>`}).join("")}</div>`;else if(d.type==="matching"&&d.options&&typeof d.options=="object"){const h=d.options;h.left&&h.right&&(v=`<div class="bh-match">${h.left.map((k,_)=>{var P;return`<span>${_+1}.${S(k)} ↔ ${String.fromCharCode(65+_)}.${S(((P=h.right)==null?void 0:P[_])??"")}</span>`}).join(" ｜ ")}</div>`)}const u=`<div class="bh-stem-wrap ${M?"has-ink":""}">
        <div class="bh-stem-content">
          <div class="bh-stem-text"><span class="bh-no">${p.no}.</span> ${N(d.stem,m)} <span class="bh-score">(${p.score}分)</span></div>
          ${d.mediaSvg&&d.mediaSvg.trim().startsWith("<svg")?`<div class="bh-svg">${d.mediaSvg}</div>`:""}
          ${v}
        </div>
        ${M?`<img class="bh-ink-overlay" src="${p.inkDataUrl}" alt="教师红笔批注"/>`:""}
      </div>`,C=g?`<div class="bh-scratch-box">
            <div class="bh-scratch-label">教师演算板书</div>
            <img class="bh-scratch-img" src="${p.scratchDataUrl}" alt="教师演算草稿板"/>
          </div>`:"",x=[p.starred?'<span class="bh-badge star">重点错题</span>':"",l?'<span class="bh-badge ink">含课堂板书</span>':""].filter(Boolean).join(""),w=s&&((H=d.explanation)!=null&&H.steps||d.solution)?`<div class="bh-exp">
              ${(j=d.explanation)!=null&&j.kpFocus?`<div class="bh-exp-line"><b>${N(d.explanation.kpFocus)}</b></div>`:""}
              <div class="bh-exp-line">${N(((y=d.explanation)==null?void 0:y.steps)||d.solution||"",m)}</div>
              ${($=d.explanation)!=null&&$.pitfall?`<div class="bh-exp-line pitfall">${N(d.explanation.pitfall)}</div>`:""}
            </div>`:"";return`<article class="bh-card ${l?"annotated":"compact"}">
        ${x?`<div class="bh-card-badges">${x}</div>`:""}
        <div class="bh-body ${g?"split":""}">
          ${u}
          ${C}
        </div>
        <div class="bh-ans-bar"><b>参考答案：</b><span>${N(b,m)}</span></div>
        ${w}
      </article>`}).join("");return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${S(e.title)} · 课堂讲评板书单</title>
<style>
  @page { size: 210mm 297mm; margin: 11mm 12mm; }
  ${pe}
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; color: #1e293b; font-family: ${ee}, "Noto Serif SC", "Songti SC", "SimSun", serif; font-size: 9.8pt; line-height: 1.48; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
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
    <div class="bh-meta">${S(e.subtitle||"")} ${e.subtitle?"· ":""}讲评日期：${i} · 共 ${c.length} 题（含红笔/板书 ${n} 题 · 重点错题 ${a} 题）</div>
  </header>
  ${o}
</body>
</html>`}function Lt(e){try{const t=JSON.parse(e);if(Array.isArray(t))return t.map(s=>String(s).trim()).filter(Boolean)}catch{}return String(e??"").split(/\n+/).map(t=>t.trim()).filter(Boolean)}function Ft(e){const t=[],s=/([^，。？！；、]+)([，。？！；、]?)/g;let i;for(;(i=s.exec(e))!==null;){const n=i[1].trim();n&&t.push({text:n,punct:i[2]||""})}return t}function Nt(e){const t=!!e.a5TwoUp,s=e.poems.slice(0,t?3:6),i={hide_second:"看上句写下句",hide_first:"看下句写上句",hide_random:"交错挖空默写",full_blank:"整首规范默写"},n=[],a=s.map((p,d)=>{const m=Lt(p.lines),M=[],g=m.map((b,v)=>`<div class="poem-line">${Ft(b).map((x,w)=>(e.mode==="full_blank"?!0:e.mode==="hide_second"?w%2===1:e.mode==="hide_first"?w%2===0:(v+w)%2===1)?(M.push(x.text),`<span class="poem-blank" style="min-width:${Math.max(5,x.text.length+1.5)}em"></span><span class="poem-punct">${S(x.punct)}</span>`):`<span class="poem-txt">${S(x.text)}</span><span class="poem-punct">${S(x.punct)}</span>`).join("")}</div>`).join("");n.push(`<div class="key-item"><b>${d+1}. 《${S(p.title)}》：</b>${S(M.join(" / "))}</div>`);const l=[p.dynasty?`[${p.dynasty}]`:"",p.author].filter(Boolean).join(" ");return`<section class="poem-card">
        <div class="poem-head">
          <span class="poem-idx">${d+1}.</span>
          <strong class="poem-title">《${S(p.title)}》</strong>
          <span class="poem-author">${S(l)}</span>
        </div>
        <div class="poem-body">${g}</div>
      </section>`}).join(""),r=e.includeAnswerKey!==!1&&!t?`<div class="key-box">
          <div class="key-title">教师核对参考答案（打印后可沿虚线裁开）</div>
          ${n.join("")}
        </div>`:"",c=`
    .ws-body { font-family: ${ee}, "Noto Serif SC", "Songti SC", "KaiTi", serif; color: #1e293b; }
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
  </div>`;return t?me(e.title,o,c):ye(e.title,o,c)}function At(e){const t=e.stations.map(n=>`<div class="cv-station">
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
    .cv-card { font-family: ${ee}, "Kaiti SC", "KaiTi", "STKaiti", "Noto Serif SC", serif; color: #1e293b; border: 1.2pt solid #1f3a30; border-radius: 6px; padding: 10px 12px; background: #fff; }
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
  </div>`;return me(e.title,i,s)}const Rt=Object.freeze(Object.defineProperty({__proto__:null,PAPER_SIZE_SPEC:se,buildStructuredPrintModel:it,computeAutoOptionColumns:Pe,computeEssayGridLayout:ve,computePaperDiagnostics:qe,estimatePrintStats:_t,getPrintSceneDefaults:ht,inferBlankTier:be,isCompactVisualCardQuestion:ke,isPictureEquationQuestion:ie,isUnnumberedOralEntry:de,normalizeChineseTypography:Ce,normalizePrintOptions:je,parseMultiSubItemGrid:Be,renderCarnivalStampCardHtml:At,renderClassroomBoardHandoutHtml:Tt,renderEnglishWorksheetHtml:Ct,renderHanziWorksheetHtml:Mt,renderMathDrillBatchHtml:nt,renderMathDrillHtml:Bt,renderPaperPrintHtml:St,renderPassageHtml:Je,renderPoemWorksheetHtml:Nt,renderQuickAnswerCardHtml:tt,renderRichTextHtml:N,renderTianzigeSvg:ze,resolveGradeTypography:Qe,resolveLowGradeWordProblemBox:ce,resolveSectionDisplayTitle:Ze,sanitizeGroupTitle:Te,sanitizeSectionTitle:He},Symbol.toStringTag,{value:"Module"}));export{he as a,it as b,Je as c,N as d,gt as e,ce as f,be as g,Pe as h,ie as i,ve as j,ht as k,He as l,St as m,Qe as n,je as o,Be as p,de as q,ze as r,Te as s,Ze as t,Ce as u,qe as v,At as w,Rt as x};
