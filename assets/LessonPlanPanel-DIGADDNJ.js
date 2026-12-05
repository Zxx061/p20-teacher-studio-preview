import{P as _,A as W,F as U,a as K,T as C,b as j,B as F,W as q,c as D,d as G}from"./vendor-docx-BWn2YIiB.js";import{k as V,y as h,aT as b,aV as r,aZ as N,aU as H,aW as x,aX as $,a_ as S,r as E,f as M}from"./vendor-ui-CoOK9Z5c.js";import{_ as I}from"./index-B2cEsyTk.js";import"./vendor-static-store-Fi0aAjuU.js";function A(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function w(t){let l=A(t);return l=l.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>"),l=l.replace(/`([^`]+)`/g,'<span class="lp-code">$1</span>'),l}function R(t){const l=t.replace(/\r\n/g,`
`).split(`
`),e=[];let d=!1,a=[],s=!1,m=[];const c=()=>{s&&(e.push("</ul>"),s=!1)},g=()=>{if(!m.length)return;const[y,...n]=m;e.push('<table class="lp-table"><thead><tr>');for(const v of y)e.push(`<th>${w(v)}</th>`);e.push("</tr></thead><tbody>");for(const v of n){e.push("<tr>");for(const p of v)e.push(`<td>${w(p)}</td>`);e.push("</tr>")}e.push("</tbody></table>"),m=[]};for(const y of l){const n=y.trimEnd();if(n.startsWith("```")){c(),g(),d?(e.push(`<pre class="lp-board">${A(a.join(`
`))}</pre>`),d=!1):(d=!0,a=[]);continue}if(d){a.push(y);continue}if(n.trim().startsWith("|")&&n.trim().endsWith("|")){c();const v=n.trim().slice(1,-1).split("|").map(p=>p.trim());if(v.every(p=>/^:?-{2,}:?$/.test(p)))continue;m.push(v);continue}else g();if(!n.trim()){c();continue}/^-{3,}$/.test(n.trim())?(c(),e.push('<hr class="lp-hr" />')):n.startsWith("# ")?(c(),e.push(`<h1 class="lp-h1">${w(n.slice(2).trim())}</h1>`)):n.startsWith("## ")?(c(),e.push(`<h2 class="lp-h2">${w(n.slice(3).trim())}</h2>`)):n.startsWith("### ")?(c(),e.push(`<h3 class="lp-h3">${w(n.slice(4).trim())}</h3>`)):n.startsWith("#### ")?(c(),e.push(`<h4 class="lp-h4">${w(n.slice(5).trim())}</h4>`)):n.startsWith("> ")?(c(),e.push(`<blockquote class="lp-quote">${w(n.slice(2).trim())}</blockquote>`)):/^[-*]\s+/.test(n.trim())?(s||(e.push('<ul class="lp-list">'),s=!0),e.push(`<li>${w(n.trim().replace(/^[-*]\s+/,""))}</li>`)):(c(),e.push(`<p class="lp-p">${w(n.trim())}</p>`))}return c(),g(),e.join(`
`)}function Y(t,l,e){const d=l==="review"?t.reviewMd:t.detailBodyMd,a=l==="review"?"教学设计（教研送审标准版）":"课堂执教一体化详案",s=R(d);return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>${A(t.lessonTitle)} - ${a}</title>
<style>
@page { size: A4 portrait; margin: 22mm 20mm; }
* { box-sizing: border-box; color: #000000 !important; }
body {
  margin: 0;
  font-family: "FangSong", "STFangsong", "SimSun", "Songti SC", "Times New Roman", serif;
  font-size: 12pt;
  line-height: 1.75;
  background: #ffffff;
}
.lp-h1 {
  font-family: "SimHei", "Heiti SC", "Microsoft YaHei", sans-serif;
  font-size: 18pt;
  font-weight: 700;
  text-align: center;
  margin: 0 0 12pt;
  page-break-after: avoid;
}
.lp-h2 {
  font-family: "SimHei", "Heiti SC", sans-serif;
  font-size: 13.5pt;
  font-weight: 700;
  margin: 14pt 0 6pt;
  page-break-after: avoid;
}
.lp-h3 {
  font-family: "KaiTi", "STKaiti", serif;
  font-size: 12.5pt;
  font-weight: 700;
  margin: 10pt 0 4pt;
  page-break-after: avoid;
}
.lp-h4 {
  font-size: 12pt;
  font-weight: 700;
  margin: 6pt 0 2pt;
  page-break-after: avoid;
}
.lp-p { margin: 0 0 6pt; text-indent: 2em; text-align: justify; }
.lp-list { margin: 4pt 0 8pt 1.8em; padding: 0; }
.lp-list li { margin-bottom: 3pt; }
.lp-quote {
  margin: 6pt 0;
  padding: 6pt 10pt;
  border-left: 2pt solid #000000;
  background: #ffffff;
}
.lp-board {
  font-family: "KaiTi", "STKaiti", "FangSong", serif;
  font-size: 11.5pt;
  line-height: 1.6;
  padding: 10pt 14pt;
  border: 1pt solid #000000;
  white-space: pre-wrap;
  page-break-inside: avoid;
}
.lp-table {
  width: 100%;
  border-collapse: collapse;
  margin: 8pt 0 12pt;
  font-size: 10.5pt;
  line-height: 1.5;
}
.lp-table th, .lp-table td {
  border: 0.75pt solid #000000;
  padding: 5pt 6pt;
  vertical-align: top;
}
.lp-table th { font-weight: 700; text-align: center; }
.lp-table tr { page-break-inside: avoid; }
.lp-hr { border: none; border-top: 0.5pt solid #000000; margin: 10pt 0; }
.lp-code { font-family: "Times New Roman", serif; }
</style>
</head>
<body>
${s}
</body>
</html>`}const f="000000",k={ascii:"Times New Roman",eastAsia:"仿宋_GB2312",hAnsi:"Times New Roman"},P={ascii:"Times New Roman",eastAsia:"方正小标宋简体",hAnsi:"Times New Roman"},z={ascii:"Times New Roman",eastAsia:"黑体",hAnsi:"Times New Roman"},B={ascii:"Times New Roman",eastAsia:"楷体_GB2312",hAnsi:"Times New Roman"};function L(t,l,e=k,d=!1){return t.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map(s=>{const m=d||s.startsWith("**")&&s.endsWith("**"),c=s.startsWith("**")&&s.endsWith("**")?s.slice(2,-2):s;return new C({text:c.replace(/`([^`]+)`/g,"$1"),bold:m,size:l,color:f,font:e})})}function X(t){const l={style:F.SINGLE,size:6,color:f};return new j({width:{size:100,type:q.PERCENTAGE},borders:{top:l,bottom:l,left:l,right:l,insideHorizontal:l,insideVertical:l},rows:t.map((e,d)=>new D({cantSplit:!0,tableHeader:d===0,children:e.map(a=>new G({children:[new _({alignment:d===0?W.CENTER:W.LEFT,spacing:{before:60,after:60,line:320},children:L(a,21,k,d===0)})]}))}))})}async function Z(t,l,e){const a=(l==="review"?t.reviewMd:t.detailBodyMd).replace(/\r\n/g,`
`).split(`
`),s=[];let m=!1,c=[],g=[];const y=()=>{g.length>0&&(s.push(X(g)),g=[])};for(const p of a){const i=p.trimEnd();if(i.startsWith("```")){if(y(),!m)m=!0,c=[];else{const u={style:F.SINGLE,size:6,color:f};s.push(new _({spacing:{before:120,after:120,line:340},border:{top:u,bottom:u,left:u,right:u},children:c.flatMap((T,O)=>[new C({text:T,size:22,color:f,font:B}),...O<c.length-1?[new C({break:1})]:[]])})),m=!1}continue}if(m){c.push(p);continue}if(i.trim().startsWith("|")&&i.trim().endsWith("|")){const u=i.trim().slice(1,-1).split("|").map(T=>T.trim());if(u.every(T=>/^:?-{2,}:?$/.test(T)))continue;g.push(u);continue}else y();const o=i.trim();if(!(!o||/^-{3,}$/.test(o)))if(o.startsWith("# "))s.push(new _({alignment:W.CENTER,keepNext:!0,spacing:{before:120,after:200,line:420},children:L(o.slice(2).trim(),36,P,!0)}));else if(o.startsWith("## "))s.push(new _({keepNext:!0,spacing:{before:200,after:100,line:380},children:L(o.slice(3).trim(),28,z,!0)}));else if(o.startsWith("### "))s.push(new _({keepNext:!0,spacing:{before:140,after:60,line:360},children:L(o.slice(4).trim(),26,B,!0)}));else if(o.startsWith("#### "))s.push(new _({keepNext:!0,spacing:{before:100,after:40,line:360},children:L(o.slice(5).trim(),24,k,!0)}));else{const u=o.replace(/^[-*]\s+/,"• ").replace(/^>\s+/,"");s.push(new _({indent:{firstLine:480},spacing:{before:40,after:60,line:360},children:L(u,24,k,!1)}))}}y();const n=new U({styles:{default:{document:{run:{color:f,font:k,size:24}},title:{run:{color:f,font:P,size:44,bold:!0}},heading1:{run:{color:f,font:z,size:32,bold:!0}},heading2:{run:{color:f,font:z,size:30,bold:!0}},heading3:{run:{color:f,font:B,size:26,bold:!0}},heading4:{run:{color:f,font:k,size:24,bold:!0}},heading5:{run:{color:f,font:k,size:24,bold:!0}},heading6:{run:{color:f,font:k,size:24,bold:!0}},hyperlink:{run:{color:f}},caption:{run:{color:f}}}},sections:[{properties:{page:{margin:{top:1440,right:1440,bottom:1440,left:1440}}},children:s}]}),v=await K.toArrayBuffer(n);return new Uint8Array(v)}const J={class:"lp-panel","aria-label":"本课教学设计"},Q={key:0,class:"lp-empty"},ee={key:1,class:"lp-loading",role:"status"},te={class:"lp-toolbar"},se={class:"lp-segmented",role:"tablist","aria-label":"教案版本切换"},ne=["aria-selected"],ie=["aria-selected"],le={class:"lp-actions"},ae=["disabled"],oe=["disabled"],re={class:"lp-meta-bar"},pe={class:"lp-pill"},ce={class:"lp-pill"},de={key:0,class:"lp-pill lp-pill-verified"},ue=["innerHTML"],fe={key:0,class:"lp-appendix"},me=["innerHTML"],he={class:"lp-bridge-card","aria-label":"本课配套随堂评价"},be={class:"lp-bridge-header"},ge={class:"lp-bridge-time"},ye={key:0,class:"lp-pitfalls"},ve={class:"lp-bridge-actions"},we=["onClick"],ke=V({__name:"LessonPlanPanel",props:{plan:{},loading:{type:Boolean}},emits:["generate-homework","open-worksheet","print-html"],setup(t,{emit:l}){const e=t,d=l,a=E("review"),s=E(!1),m={daily_spiral:"每日螺旋复习纸",exit_ticket:"随堂小测出口票",exit_ticket_4up:"随堂小测出口票",ten_frame:"十格阵与数的分与合纸",place_value_daily:"每日一数位值探究纸",frayer_model:"四格词语探究纸",story_mountain:"阅读与写话支架纸",elkonin_boxes:"自然拼读音素切分纸",roll_and_play:"骰子闯关朗读纸"};function c(p){return m[p]||p}const g=M(()=>{if(!e.plan)return"";const p=a.value==="review"?e.plan.reviewMd:e.plan.detailBodyMd;return R(p)}),y=M(()=>{var p;return(p=e.plan)!=null&&p.detailAppendixMd?R(e.plan.detailAppendixMd):""});function n(){if(!e.plan)return;const p=Y(e.plan,a.value),i=a.value==="review"?"教研送审版":"执教详案";d("print-html",{html:p,title:`${e.plan.lessonTitle}_${i}`})}async function v(){if(!(!e.plan||s.value)){s.value=!0;try{const p=await Z(e.plan,a.value,{includeAppendix:!1}),i=new Blob([p],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"}),o=URL.createObjectURL(i),u=document.createElement("a"),T=a.value==="review"?"教学设计_教研送审版":"教学设计_执教详案";u.href=o,u.download=`${e.plan.lessonTitle}_${T}.docx`,u.click(),URL.revokeObjectURL(o)}finally{s.value=!1}}}return(p,i)=>(h(),b("section",J,[!t.plan&&!t.loading?(h(),b("div",Q,[...i[3]||(i[3]=[r("div",{class:"lp-empty-title"},"本课教学设计待补充",-1),r("p",{class:"lp-empty-desc"}," 当前册次或课次暂未录入配套教案，您仍可在「本课作业与组卷」中直接出题、排版与打印。 ",-1)])])):t.loading?(h(),b("div",ee," 正在加载本课教学设计… ")):t.plan?(h(),b(N,{key:2},[r("header",te,[r("div",se,[r("button",{type:"button",role:"tab",class:H(["lp-seg-btn",{active:a.value==="review"}]),"aria-selected":a.value==="review",onClick:i[0]||(i[0]=o=>a.value="review")}," 教研送审版 ",10,ne),r("button",{type:"button",role:"tab",class:H(["lp-seg-btn",{active:a.value==="detail"}]),"aria-selected":a.value==="detail",onClick:i[1]||(i[1]=o=>a.value="detail")}," 课堂执教详案 ",10,ie)]),r("div",le,[r("button",{type:"button",class:"lp-btn lp-btn-secondary",disabled:s.value,onClick:n}," 打印 A4 教案 ",8,ae),r("button",{type:"button",class:"lp-btn lp-btn-primary",disabled:s.value,onClick:v},x(s.value?"正在生成…":"导出纯黑 Word"),9,oe)])]),r("div",re,[r("span",pe,x(t.plan.lessonType),1),r("span",ce,x(t.plan.durationMin)+" 分钟",1),t.plan.humanConfirmed?(h(),b("span",de,"已课堂实课复核")):$("",!0)]),r("article",{class:"lp-paper",innerHTML:g.value},null,8,ue),a.value==="detail"&&t.plan.detailAppendixMd?(h(),b("details",fe,[i[4]||(i[4]=r("summary",{class:"lp-appendix-summary"}," 展开大屏课件分镜与动效参考（附录） ",-1)),r("div",{class:"lp-paper lp-paper-appendix",innerHTML:y.value},null,8,me)])):$("",!0),r("aside",he,[r("div",be,[i[5]||(i[5]=r("h3",{class:"lp-bridge-title"},"本课配套随堂评价",-1)),r("span",ge,"建议 "+x(t.plan.assessmentBridge.exitTicketMinutes)+" 分钟",1)]),t.plan.assessmentBridge.predictedPitfalls.length?(h(),b("div",ye,[i[6]||(i[6]=r("div",{class:"lp-sub-label"},"课堂易错提醒",-1)),r("ul",null,[(h(!0),b(N,null,S(t.plan.assessmentBridge.predictedPitfalls,(o,u)=>(h(),b("li",{key:u},x(o),1))),128))])])):$("",!0),r("div",ve,[r("button",{type:"button",class:"lp-btn lp-btn-primary",onClick:i[2]||(i[2]=o=>d("generate-homework",t.plan))}," 按本课教案生成随堂小练 "),(h(!0),b(N,null,S(t.plan.assessmentBridge.recommendedWorksheets,o=>(h(),b("button",{key:o,type:"button",class:"lp-btn lp-btn-secondary",onClick:u=>d("open-worksheet",{worksheetId:o,plan:t.plan})}," 打开推荐练习纸："+x(c(o)),9,we))),128))])])],64)):$("",!0)]))}}),$e=I(ke,[["__scopeId","data-v-64a00fee"]]);export{$e as default};
