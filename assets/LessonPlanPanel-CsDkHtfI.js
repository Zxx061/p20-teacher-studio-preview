import{P as x,A as W,F as j,a as U,T as H,b as K,B as F,W as q,c as D,d as G}from"./vendor-docx-BWn2YIiB.js";import{k as V,y as b,aT as g,aV as o,b0 as B,aU as A,aW as _,aX as $,b1 as S,r as E,f as M}from"./vendor-ui-DaEfgJuX.js";import{_ as I}from"./index-C7V6eG8H.js";import"./vendor-static-store-Fi0aAjuU.js";function R(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function y(s){let n=R(s);return n=n.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>"),n=n.replace(/`([^`]+)`/g,'<span class="lp-code">$1</span>'),n}function C(s,n){const p=!!(n!=null&&n.omitHr),c=s.replace(/\r\n/g,`
`).split(`
`),t=[];let i=!1,h=[],f=!1,m=[];const d=()=>{f&&(t.push("</ul>"),f=!1)},k=()=>{if(!m.length)return;const[v,...a]=m;t.push('<table class="lp-table"><thead><tr>');for(const e of v)t.push(`<th>${y(e)}</th>`);t.push("</tr></thead><tbody>");for(const e of a){t.push("<tr>");for(const l of e)t.push(`<td>${y(l)}</td>`);t.push("</tr>")}t.push("</tbody></table>"),m=[]};for(const v of c){const a=v.trimEnd();if(a.startsWith("```")){d(),k(),i?(t.push(`<pre class="lp-board">${R(h.join(`
`))}</pre>`),i=!1):(i=!0,h=[]);continue}if(i){h.push(v);continue}if(a.trim().startsWith("|")&&a.trim().endsWith("|")){d();const l=a.trim().slice(1,-1).split("|").map(r=>r.trim());if(l.every(r=>/^:?-{2,}:?$/.test(r)))continue;m.push(l);continue}else k();const e=a.replace(/^[\s\u3000]+/,"").trim();if(!e){d();continue}/^-{3,}$/.test(e)?(d(),p||t.push('<hr class="lp-hr" />')):e.startsWith("# ")?(d(),t.push(`<h1 class="lp-h1">${y(e.slice(2).trim())}</h1>`)):e.startsWith("## ")?(d(),t.push(`<h2 class="lp-h2">${y(e.slice(3).trim())}</h2>`)):e.startsWith("### ")?(d(),t.push(`<h3 class="lp-h3">${y(e.slice(4).trim())}</h3>`)):e.startsWith("#### ")?(d(),t.push(`<h4 class="lp-h4">${y(e.slice(5).trim())}</h4>`)):e.startsWith("> ")?(d(),t.push(`<blockquote class="lp-quote">${y(e.slice(2).trim())}</blockquote>`)):/^[-*]\s+/.test(e)?(f||(t.push('<ul class="lp-list">'),f=!0),t.push(`<li>${y(e.replace(/^[-*]\s+/,""))}</li>`)):(d(),t.push(`<p class="lp-p">${y(e)}</p>`))}return d(),k(),t.join(`
`)}function Y(s,n,p){const c=n==="review"?s.reviewMd:s.detailBodyMd,t=n==="review"?"教学设计（教研送审标准版）":"课堂执教一体化详案",i=C(c,{omitHr:!0});return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>${R(s.lessonTitle)} - ${t}</title>
<style>
@page { size: A4 portrait; margin: 0; }
* { box-sizing: border-box; color: #000000 !important; }
html, body {
  margin: 0;
  padding: 0;
  background: #ffffff;
  font-family: "FangSong", "STFangsong", "SimSun", "Songti SC", "Times New Roman", serif;
  font-size: 11.5pt;
  line-height: 1.72;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
.lp-print-shell {
  width: 100%;
  border-collapse: collapse;
  border: 0;
}
.lp-print-shell > thead { display: table-header-group; }
.lp-print-shell > tfoot { display: table-footer-group; }
.lp-page-top-spacer { height: 18mm; padding: 0; border: 0; }
.lp-page-bottom-spacer { height: 16mm; padding: 0; border: 0; }
.lp-print-body {
  padding: 0 18mm;
  border: 0;
  vertical-align: top;
}
.lp-h1 {
  font-family: "SimHei", "Heiti SC", "Microsoft YaHei", sans-serif;
  font-size: 17pt;
  font-weight: 700;
  text-align: center;
  margin: 0 0 12pt;
  padding-bottom: 6pt;
  border-bottom: 1pt solid #000000;
  page-break-after: avoid;
  break-after: avoid;
}
.lp-h2 {
  font-family: "SimHei", "Heiti SC", sans-serif;
  font-size: 13pt;
  font-weight: 700;
  margin: 13pt 0 5pt;
  page-break-after: avoid;
  break-after: avoid;
}
.lp-h3 {
  font-family: "KaiTi", "STKaiti", serif;
  font-size: 12pt;
  font-weight: 700;
  margin: 9pt 0 4pt;
  page-break-after: avoid;
  break-after: avoid;
}
.lp-h4 {
  font-size: 11.5pt;
  font-weight: 700;
  margin: 6pt 0 2pt;
  page-break-after: avoid;
  break-after: avoid;
}
.lp-p {
  margin: 0 0 5pt;
  text-indent: 2em;
  text-align: justify;
  orphans: 2;
  widows: 2;
}
.lp-list {
  margin: 4pt 0 7pt 1.8em;
  padding: 0;
}
.lp-list li {
  margin-bottom: 3pt;
  text-align: justify;
}
.lp-quote {
  margin: 6pt 0;
  padding: 4pt 10pt;
  border-left: 1.5pt solid #000000;
  background: #ffffff;
}
.lp-board {
  font-family: "KaiTi", "STKaiti", "FangSong", serif;
  font-size: 11pt;
  line-height: 1.55;
  margin: 6pt 0 10pt;
  padding: 9pt 14pt;
  border: 0.9pt solid #000000;
  white-space: pre-wrap;
  word-break: break-word;
  page-break-inside: avoid;
  break-inside: avoid;
}
.lp-table {
  width: 100%;
  border-collapse: collapse;
  margin: 7pt 0 10pt;
  font-size: 10pt;
  line-height: 1.48;
}
.lp-table thead { display: table-header-group; }
.lp-table th, .lp-table td {
  border: 0.6pt solid #000000;
  padding: 4pt 6pt;
  vertical-align: top;
  word-break: break-word;
}
.lp-table th {
  font-weight: 700;
  text-align: center;
  background: #ffffff;
}
.lp-table tr {
  page-break-inside: avoid;
  break-inside: avoid;
}
.lp-code {
  font-family: "Times New Roman", serif;
}
</style>
</head>
<body>
<table class="lp-print-shell">
  <thead><tr><td class="lp-page-top-spacer"></td></tr></thead>
  <tbody><tr><td class="lp-print-body">${i}</td></tr></tbody>
  <tfoot><tr><td class="lp-page-bottom-spacer"></td></tr></tfoot>
</table>
</body>
</html>`}const u="000000",w={ascii:"Times New Roman",eastAsia:"仿宋_GB2312",hAnsi:"Times New Roman"},P={ascii:"Times New Roman",eastAsia:"方正小标宋简体",hAnsi:"Times New Roman"},N={ascii:"Times New Roman",eastAsia:"黑体",hAnsi:"Times New Roman"},z={ascii:"Times New Roman",eastAsia:"楷体_GB2312",hAnsi:"Times New Roman"};function L(s,n,p=w,c=!1){return s.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map(i=>{const h=c||i.startsWith("**")&&i.endsWith("**"),f=i.startsWith("**")&&i.endsWith("**")?i.slice(2,-2):i;return new H({text:f.replace(/`([^`]+)`/g,"$1"),bold:h,size:n,color:u,font:p})})}function X(s){const n={style:F.SINGLE,size:6,color:u};return new K({width:{size:100,type:q.PERCENTAGE},borders:{top:n,bottom:n,left:n,right:n,insideHorizontal:n,insideVertical:n},rows:s.map((p,c)=>new D({cantSplit:!0,tableHeader:c===0,children:p.map(t=>new G({children:[new x({alignment:c===0?W.CENTER:W.LEFT,spacing:{before:60,after:60,line:320},children:L(t,21,w,c===0)})]}))}))})}async function J(s,n,p){const t=(n==="review"?s.reviewMd:s.detailBodyMd).replace(/\r\n/g,`
`).split(`
`),i=[];let h=!1,f=[],m=[];const d=()=>{m.length>0&&(i.push(X(m)),m=[])};for(const a of t){const e=a.trimEnd();if(e.startsWith("```")){if(d(),!h)h=!0,f=[];else{const r={style:F.SINGLE,size:6,color:u};i.push(new x({spacing:{before:120,after:120,line:340},border:{top:r,bottom:r,left:r,right:r},children:f.flatMap((T,O)=>[new H({text:T,size:22,color:u,font:z}),...O<f.length-1?[new H({break:1})]:[]])})),h=!1}continue}if(h){f.push(a);continue}if(e.trim().startsWith("|")&&e.trim().endsWith("|")){const r=e.trim().slice(1,-1).split("|").map(T=>T.trim());if(r.every(T=>/^:?-{2,}:?$/.test(T)))continue;m.push(r);continue}else d();const l=e.trim();if(!(!l||/^-{3,}$/.test(l)))if(l.startsWith("# "))i.push(new x({alignment:W.CENTER,keepNext:!0,spacing:{before:120,after:200,line:420},children:L(l.slice(2).trim(),36,P,!0)}));else if(l.startsWith("## "))i.push(new x({keepNext:!0,spacing:{before:200,after:100,line:380},children:L(l.slice(3).trim(),28,N,!0)}));else if(l.startsWith("### "))i.push(new x({keepNext:!0,spacing:{before:140,after:60,line:360},children:L(l.slice(4).trim(),26,z,!0)}));else if(l.startsWith("#### "))i.push(new x({keepNext:!0,spacing:{before:100,after:40,line:360},children:L(l.slice(5).trim(),24,w,!0)}));else{const r=l.replace(/^[-*]\s+/,"• ").replace(/^>\s+/,"");i.push(new x({indent:{firstLine:480},spacing:{before:40,after:60,line:360},children:L(r,24,w,!1)}))}}d();const k=new j({styles:{default:{document:{run:{color:u,font:w,size:24}},title:{run:{color:u,font:P,size:44,bold:!0}},heading1:{run:{color:u,font:N,size:32,bold:!0}},heading2:{run:{color:u,font:N,size:30,bold:!0}},heading3:{run:{color:u,font:z,size:26,bold:!0}},heading4:{run:{color:u,font:w,size:24,bold:!0}},heading5:{run:{color:u,font:w,size:24,bold:!0}},heading6:{run:{color:u,font:w,size:24,bold:!0}},hyperlink:{run:{color:u}},caption:{run:{color:u}}}},sections:[{properties:{page:{margin:{top:1440,right:1440,bottom:1440,left:1440}}},children:i}]}),v=await U.toArrayBuffer(k);return new Uint8Array(v)}const Q={class:"lp-panel","aria-label":"本课教学设计"},Z={key:0,class:"lp-empty"},ee={key:1,class:"lp-loading",role:"status"},te={class:"lp-toolbar"},se={class:"lp-segmented",role:"tablist","aria-label":"教案版本切换"},ie=["aria-selected"],le=["aria-selected"],ne={class:"lp-actions"},ae=["disabled"],oe=["disabled"],re={class:"lp-meta-bar"},pe={class:"lp-pill"},de={class:"lp-pill"},ce={key:0,class:"lp-pill lp-pill-verified"},ue=["innerHTML"],fe={key:0,class:"lp-appendix"},he=["innerHTML"],me={class:"lp-bridge-card","aria-label":"本课配套随堂评价"},be={class:"lp-bridge-header"},ge={class:"lp-bridge-time"},ye={key:0,class:"lp-pitfalls"},ve={class:"lp-bridge-actions"},we=["onClick"],ke=V({__name:"LessonPlanPanel",props:{plan:{},loading:{type:Boolean}},emits:["generate-homework","open-worksheet","print-html"],setup(s,{emit:n}){const p=s,c=n,t=E("review"),i=E(!1),h={daily_spiral:"每日螺旋复习纸",exit_ticket:"随堂小测出口票",exit_ticket_4up:"随堂小测出口票",ten_frame:"十格阵与数的分与合纸",place_value_daily:"每日一数位值探究纸",frayer_model:"四格词语探究纸",story_mountain:"阅读与写话支架纸",elkonin_boxes:"自然拼读音素切分纸",roll_and_play:"骰子闯关朗读纸"};function f(a){return h[a]||a}const m=M(()=>{if(!p.plan)return"";const a=t.value==="review"?p.plan.reviewMd:p.plan.detailBodyMd;return C(a)}),d=M(()=>{var a;return(a=p.plan)!=null&&a.detailAppendixMd?C(p.plan.detailAppendixMd):""});function k(){if(!p.plan)return;const a=Y(p.plan,t.value),e=t.value==="review"?"教研送审版":"执教详案";c("print-html",{html:a,title:`${p.plan.lessonTitle}_${e}`})}async function v(){if(!(!p.plan||i.value)){i.value=!0;try{const a=await J(p.plan,t.value,{includeAppendix:!1}),e=new Blob([a],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"}),l=URL.createObjectURL(e),r=document.createElement("a"),T=t.value==="review"?"教学设计_教研送审版":"教学设计_执教详案";r.href=l,r.download=`${p.plan.lessonTitle}_${T}.docx`,r.click(),URL.revokeObjectURL(l)}finally{i.value=!1}}}return(a,e)=>(b(),g("section",Q,[!s.plan&&!s.loading?(b(),g("div",Z,[...e[3]||(e[3]=[o("div",{class:"lp-empty-title"},"本课教学设计待补充",-1),o("p",{class:"lp-empty-desc"}," 当前册次或课次暂未录入配套教案，您仍可在「本课作业与组卷」中直接出题、排版与打印。 ",-1)])])):s.loading?(b(),g("div",ee," 正在加载本课教学设计… ")):s.plan?(b(),g(B,{key:2},[o("header",te,[o("div",se,[o("button",{type:"button",role:"tab",class:A(["lp-seg-btn",{active:t.value==="review"}]),"aria-selected":t.value==="review",onClick:e[0]||(e[0]=l=>t.value="review")}," 教研送审版 ",10,ie),o("button",{type:"button",role:"tab",class:A(["lp-seg-btn",{active:t.value==="detail"}]),"aria-selected":t.value==="detail",onClick:e[1]||(e[1]=l=>t.value="detail")}," 课堂执教详案 ",10,le)]),o("div",ne,[o("button",{type:"button",class:"lp-btn lp-btn-secondary",disabled:i.value,onClick:k}," 打印 A4 教案 ",8,ae),o("button",{type:"button",class:"lp-btn lp-btn-primary",disabled:i.value,onClick:v},_(i.value?"正在生成…":"导出纯黑 Word"),9,oe)])]),o("div",re,[o("span",pe,_(s.plan.lessonType),1),o("span",de,_(s.plan.durationMin)+" 分钟",1),s.plan.humanConfirmed?(b(),g("span",ce,"已课堂实课复核")):$("",!0)]),o("article",{class:"lp-paper",innerHTML:m.value},null,8,ue),t.value==="detail"&&s.plan.detailAppendixMd?(b(),g("details",fe,[e[4]||(e[4]=o("summary",{class:"lp-appendix-summary"}," 展开大屏课件分镜与动效参考（附录） ",-1)),o("div",{class:"lp-paper lp-paper-appendix",innerHTML:d.value},null,8,he)])):$("",!0),o("aside",me,[o("div",be,[e[5]||(e[5]=o("h3",{class:"lp-bridge-title"},"本课配套随堂评价",-1)),o("span",ge,"建议 "+_(s.plan.assessmentBridge.exitTicketMinutes)+" 分钟",1)]),s.plan.assessmentBridge.predictedPitfalls.length?(b(),g("div",ye,[e[6]||(e[6]=o("div",{class:"lp-sub-label"},"课堂易错提醒",-1)),o("ul",null,[(b(!0),g(B,null,S(s.plan.assessmentBridge.predictedPitfalls,(l,r)=>(b(),g("li",{key:r},_(l),1))),128))])])):$("",!0),o("div",ve,[o("button",{type:"button",class:"lp-btn lp-btn-primary",onClick:e[2]||(e[2]=l=>c("generate-homework",s.plan))}," 按本课教案生成随堂小练 "),(b(!0),g(B,null,S(s.plan.assessmentBridge.recommendedWorksheets,l=>(b(),g("button",{key:l,type:"button",class:"lp-btn lp-btn-secondary",onClick:r=>c("open-worksheet",{worksheetId:l,plan:s.plan})}," 打开推荐练习纸："+_(f(l)),9,we))),128))])])],64)):$("",!0)]))}}),$e=I(ke,[["__scopeId","data-v-95454114"]]);export{$e as default};
