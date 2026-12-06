import{k as ae,w as U,y as w,aT as k,aV as o,b0 as K,aU as V,aX as z,aW as R,b6 as ie,b7 as oe,b1 as q,r as B,f as F}from"./vendor-ui-CSXsUT1N.js";import{H as X,U as re,R as Z,T as J,u as de,I as ce,D as G,_ as pe}from"./index-BR7BbFnz.js";import{P as L,T as E,A as O,F as ue,a as fe,b as me,c as he,B as Q,W as be,d as ve,e as ge}from"./vendor-docx-ejCQf6VM.js";import"./vendor-static-store-Fi0aAjuU.js";function P(l){return l.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function M(l){let r=P(l);return r=r.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>"),r=r.replace(/`([^`]+)`/g,'<span class="lp-code">$1</span>'),r}function I(l,r){const e=!!(r!=null&&r.omitHr),u=l.replace(/\r\n/g,`
`).split(`
`),n=[];let t=!1,v=[],x=!1,c=[];const a=()=>{x&&(n.push("</ul>"),x=!1)},f=()=>{if(!c.length)return;const[y,...h]=c;n.push('<table class="lp-table"><thead><tr>');for(const d of y)n.push(`<th>${M(d)}</th>`);n.push("</tr></thead><tbody>");for(const d of h){n.push("<tr>");for(const g of d)n.push(`<td>${M(g)}</td>`);n.push("</tr>")}n.push("</tbody></table>"),c=[]};for(const y of u){const h=y.trimEnd();if(h.startsWith("```")){a(),f(),t?(n.push(`<pre class="lp-board">${P(v.join(`
`))}</pre>`),t=!1):(t=!0,v=[]);continue}if(t){v.push(y);continue}if(h.trim().startsWith("|")&&h.trim().endsWith("|")){a();const g=h.trim().slice(1,-1).split("|").map(S=>S.trim());if(g.every(S=>/^:?-{2,}:?$/.test(S)))continue;c.push(g);continue}else f();const d=h.replace(/^[\s\u3000]+/,"").trim();if(!d){a();continue}/^-{3,}$/.test(d)?(a(),e||n.push('<hr class="lp-hr" />')):d.startsWith("# ")?(a(),n.push(`<h1 class="lp-h1">${M(d.slice(2).trim())}</h1>`)):d.startsWith("## ")?(a(),n.push(`<h2 class="lp-h2">${M(d.slice(3).trim())}</h2>`)):d.startsWith("### ")?(a(),n.push(`<h3 class="lp-h3">${M(d.slice(4).trim())}</h3>`)):d.startsWith("#### ")?(a(),n.push(`<h4 class="lp-h4">${M(d.slice(5).trim())}</h4>`)):d.startsWith("> ")?(a(),n.push(`<blockquote class="lp-quote">${M(d.slice(2).trim())}</blockquote>`)):/^[-*]\s+/.test(d)?(x||(n.push('<ul class="lp-list">'),x=!0),n.push(`<li>${M(d.replace(/^[-*]\s+/,""))}</li>`)):(a(),n.push(`<p class="lp-p">${M(d)}</p>`))}return a(),f(),n.join(`
`)}function ye(l,r,e){let u=r==="review"?l.reviewMd:l.detailBodyMd;if(e!=null&&e.includeReflection){const c=(e.prepNotes||"").trim(),a=(e.reflection||"").trim();if(c||a){const f=["","## 备课批注与课后反思"];c&&f.push("","### 备课批注","",c),a&&f.push("","### 课后反思","",a),u=`${u}
${f.join(`
`)}`}}const n=r==="review"?"教学设计（教研送审标准版）":"课堂执教一体化详案",t=X({docType:"lesson",docRef:l.lessonKey,...e==null?void 0:e.traceContext}),v=re(I(u,{omitHr:!0}),t.zeroWidth,{everyBlocks:3,maxInsertions:16}),x=Z(t.shortCode);return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="author" content="${P(J())}" />
<meta name="lkw-trace" content="${t.metaToken}" />
<title>${P(l.lessonTitle)} - ${n} - 乐课未来</title>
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
.lp-page-bottom-spacer {
  height: 16mm;
  padding: 0 18mm 5.5mm;
  border: 0;
  vertical-align: bottom;
  text-align: center;
}
.lp-brand-foot {
  font-family: "FangSong", "STFangsong", "SimSun", serif;
  font-size: 7.5pt;
  letter-spacing: 0.06em;
  line-height: 1.2;
}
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
  <tbody><tr><td class="lp-print-body">${v}</td></tr></tbody>
  <tfoot><tr><td class="lp-page-bottom-spacer"><div class="lp-brand-foot">${P(x)}</div></td></tr></tfoot>
</table>
</body>
</html>`}const b="000000",C={ascii:"Times New Roman",eastAsia:"仿宋_GB2312",hAnsi:"Times New Roman"},Y={ascii:"Times New Roman",eastAsia:"方正小标宋简体",hAnsi:"Times New Roman"},D={ascii:"Times New Roman",eastAsia:"黑体",hAnsi:"Times New Roman"},j={ascii:"Times New Roman",eastAsia:"楷体_GB2312",hAnsi:"Times New Roman"};function A(l,r,e=C,u=!1){return l.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map(t=>{const v=u||t.startsWith("**")&&t.endsWith("**"),x=t.startsWith("**")&&t.endsWith("**")?t.slice(2,-2):t;return new E({text:x.replace(/`([^`]+)`/g,"$1"),bold:v,size:r,color:b,font:e})})}function we(l){const r={style:Q.SINGLE,size:6,color:b};return new he({width:{size:100,type:be.PERCENTAGE},borders:{top:r,bottom:r,left:r,right:r,insideHorizontal:r,insideVertical:r},rows:l.map((e,u)=>new ve({cantSplit:!0,tableHeader:u===0,children:e.map(n=>new ge({children:[new L({alignment:u===0?O.CENTER:O.LEFT,spacing:{before:60,after:60,line:320},children:A(n,21,C,u===0)})]}))}))})}async function ke(l,r,e){let u=r==="review"?l.reviewMd:l.detailBodyMd;if(e!=null&&e.includeReflection){const N=(e.prepNotes||"").trim(),p=(e.reflection||"").trim();if(N||p){const m=["","## 备课批注与课后反思"];N&&m.push("","### 备课批注","",N),p&&m.push("","### 课后反思","",p),u=`${u}
${m.join(`
`)}`}}const n=r==="review"?"教学设计（教研送审标准版）":"课堂执教一体化详案",t=X({docType:"lesson",docRef:l.lessonKey,...e==null?void 0:e.traceContext}),v=Z(t.shortCode),x=u.replace(/\r\n/g,`
`).split(`
`),c=[];let a=!1,f=[],y=[],h=0;const d=()=>{y.length>0&&(c.push(we(y)),y=[])};for(const N of x){const p=N.trimEnd();if(p.startsWith("```")){if(d(),!a)a=!0,f=[];else{const _={style:Q.SINGLE,size:6,color:b};c.push(new L({spacing:{before:120,after:120,line:340},border:{top:_,bottom:_,left:_,right:_},children:f.flatMap(($,W)=>[new E({text:$,size:22,color:b,font:j}),...W<f.length-1?[new E({break:1})]:[]])})),a=!1}continue}if(a){f.push(N);continue}if(p.trim().startsWith("|")&&p.trim().endsWith("|")){const _=p.trim().slice(1,-1).split("|").map($=>$.trim());if(_.every($=>/^:?-{2,}:?$/.test($)))continue;y.push(_);continue}else d();const m=p.trim();if(!(!m||/^-{3,}$/.test(m)))if(m.startsWith("# "))c.push(new L({alignment:O.CENTER,keepNext:!0,spacing:{before:120,after:200,line:420},children:[...A(m.slice(2).trim(),36,Y,!0),new E({text:t.zeroWidth,size:24,color:b,font:C})]}));else if(m.startsWith("## "))c.push(new L({keepNext:!0,spacing:{before:200,after:100,line:380},children:A(m.slice(3).trim(),28,D,!0)}));else if(m.startsWith("### "))c.push(new L({keepNext:!0,spacing:{before:140,after:60,line:360},children:A(m.slice(4).trim(),26,j,!0)}));else if(m.startsWith("#### "))c.push(new L({keepNext:!0,spacing:{before:100,after:40,line:360},children:A(m.slice(5).trim(),24,C,!0)}));else{const _=m.replace(/^[-*]\s+/,"• ").replace(/^>\s+/,""),$=h%3===0&&h<48;h+=1;const W=A(_,24,C,!1);$&&W.push(new E({text:t.zeroWidth,size:24,color:b,font:C})),c.push(new L({indent:{firstLine:480},spacing:{before:40,after:60,line:360},children:W}))}}d();const g=new ue({creator:J(),title:`${l.lessonTitle} - ${n}`,description:`${l.volumeCode} · ${l.lessonTitle} · 乐课未来教研印制 · ${t.metaToken}`,styles:{default:{document:{run:{color:b,font:C,size:24}},title:{run:{color:b,font:Y,size:44,bold:!0}},heading1:{run:{color:b,font:D,size:32,bold:!0}},heading2:{run:{color:b,font:D,size:30,bold:!0}},heading3:{run:{color:b,font:j,size:26,bold:!0}},heading4:{run:{color:b,font:C,size:24,bold:!0}},heading5:{run:{color:b,font:C,size:24,bold:!0}},heading6:{run:{color:b,font:C,size:24,bold:!0}},hyperlink:{run:{color:b}},caption:{run:{color:b}}}},sections:[{properties:{page:{margin:{top:1440,right:1440,bottom:1440,left:1440}}},footers:{default:new fe({children:[new L({alignment:O.CENTER,children:[new E({text:v,size:16,color:b,font:C})]})]})},children:c}]}),S=await me.toArrayBuffer(g);return new Uint8Array(S)}const Te={class:"lp-panel","aria-label":"本课教学设计"},xe={key:0,class:"lp-empty"},_e={key:1,class:"lp-loading",role:"status"},Ce={class:"lp-toolbar"},$e={class:"lp-segmented",role:"tablist","aria-label":"教案版本切换"},Be=["aria-selected"],Me=["aria-selected"],Ne={class:"lp-actions"},ze=["disabled"],Re=["disabled"],Le=["disabled"],Se={class:"lp-meta-bar"},We={class:"lp-pill"},He={class:"lp-pill"},Ee={key:0,class:"lp-pill lp-pill-verified"},Ae={key:1,class:"lp-pill lp-pill-custom"},Pe={key:0,class:"lp-editor-box"},Fe={class:"lp-editor-head"},Oe={class:"lp-sub-label"},Ke={class:"lp-editor-btns"},De=["disabled"],je=["innerHTML"],Ie={key:2,class:"lp-appendix"},Ue=["innerHTML"],Ve={class:"lp-bridge-card","aria-label":"本课配套随堂评价"},qe={class:"lp-bridge-header"},Ge={class:"lp-bridge-time"},Ye={key:0,class:"lp-pitfalls"},Xe={class:"lp-bridge-actions"},Ze=["onClick"],Je=ae({__name:"LessonPlanPanel",props:{plan:{},loading:{type:Boolean}},emits:["generate-homework","open-worksheet","print-html"],setup(l,{emit:r}){const e=l,u=r,n=de(),t=B("review"),v=B(!1),x=!ce,c=B(null),a=B(!1),f=B(""),y=B(""),h=B(""),d=B(!0),g=B(!1),S={daily_spiral:"每日螺旋复习纸",exit_ticket:"随堂小测出口票",exit_ticket_4up:"随堂小测出口票",ten_frame:"十格阵与数的分与合纸",place_value_daily:"每日一数位值探究纸",frayer_model:"四格词语探究纸",story_mountain:"阅读与写话支架纸",elkonin_boxes:"自然拼读音素切分纸",roll_and_play:"骰子闯关朗读纸"};function N(s){return S[s]||s}const p=F(()=>{if(!e.plan)return null;const s=c.value;return s?{...e.plan,reviewMd:s.reviewMd??e.plan.reviewMd,detailBodyMd:s.detailBodyMd??e.plan.detailBodyMd}:e.plan}),m=F(()=>{const s=c.value;return s?!!(s.reviewMd!==null||s.detailBodyMd!==null||s.prepNotes.trim()||s.reflection.trim()):!1});async function _(s){a.value=!1;{c.value=null,y.value="",h.value="";return}}U(()=>{var s;return(s=e.plan)==null?void 0:s.lessonKey},s=>{_()},{immediate:!0}),U(t,()=>{a.value&&p.value&&(f.value=t.value==="review"?p.value.reviewMd:p.value.detailBodyMd)});async function $(){var s;if(!(!e.plan||g.value)){g.value=!0;try{const i=await G.saveLessonPlanCustom({lessonKey:e.plan.lessonKey,volumeCode:e.plan.volumeCode,unitCode:e.plan.unitCode,reviewMd:t.value==="review"?f.value:void 0,detailBodyMd:t.value==="detail"?f.value:void 0,prepNotes:y.value,reflection:h.value,expectedVersion:(s=c.value)==null?void 0:s.version});i&&(c.value=i),a.value=!1,n.notify("本班定制教案已保存","success")}catch(i){n.notify(i instanceof Error?i.message:"保存本班教案失败","error")}finally{g.value=!1}}}async function W(){if(!(!e.plan||g.value)){g.value=!0;try{await G.deleteLessonPlanCustom(e.plan.lessonKey),c.value=null,y.value="",h.value="",a.value=!1,n.notify("已恢复为标准原版教案","info")}catch(s){n.notify(s instanceof Error?s.message:"恢复原版失败","error")}finally{g.value=!1}}}const ee=F(()=>{if(!p.value)return"";const s=t.value==="review"?p.value.reviewMd:p.value.detailBodyMd;return I(s)}),te=F(()=>{var s;return(s=e.plan)!=null&&s.detailAppendixMd?I(e.plan.detailAppendixMd):""});function le(){if(!p.value)return;const s=ye(p.value,t.value,{includeReflection:d.value,prepNotes:y.value,reflection:h.value}),i=t.value==="review"?"教研送审版":"执教详案";u("print-html",{html:s,title:`${p.value.lessonTitle}_${i}`})}async function se(){if(!(!p.value||v.value)){v.value=!0;try{const s=await ke(p.value,t.value,{includeAppendix:!1,includeReflection:d.value,prepNotes:y.value,reflection:h.value}),i=new Blob([s],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"}),T=URL.createObjectURL(i),H=document.createElement("a"),ne=t.value==="review"?"教学设计_教研送审版":"教学设计_执教详案";H.href=T,H.download=`${p.value.lessonTitle}_${ne}.docx`,H.click(),URL.revokeObjectURL(T)}finally{v.value=!1}}}return(s,i)=>(w(),k("section",Te,[!l.plan&&!l.loading?(w(),k("div",xe,[...i[8]||(i[8]=[o("div",{class:"lp-empty-title"},"本课教学设计待补充",-1),o("p",{class:"lp-empty-desc"}," 当前册次或课次暂未录入配套教案，您仍可在「本课作业与组卷」中直接出题、排版与打印。 ",-1)])])):l.loading?(w(),k("div",_e," 正在加载本课教学设计… ")):l.plan?(w(),k(K,{key:2},[o("header",Ce,[o("div",$e,[o("button",{type:"button",role:"tab",class:V(["lp-seg-btn",{active:t.value==="review"}]),"aria-selected":t.value==="review",onClick:i[0]||(i[0]=T=>t.value="review")}," 教研送审版 ",10,Be),o("button",{type:"button",role:"tab",class:V(["lp-seg-btn",{active:t.value==="detail"}]),"aria-selected":t.value==="detail",onClick:i[1]||(i[1]=T=>t.value="detail")}," 课堂执教详案 ",10,Me)]),o("div",Ne,[z("",!0),m.value&&x?(w(),k("button",{key:1,type:"button",class:"lp-btn lp-btn-secondary",disabled:g.value,onClick:W}," 恢复原版 ",8,ze)):z("",!0),o("button",{type:"button",class:"lp-btn lp-btn-secondary",disabled:v.value,onClick:le}," 打印 A4 教案 ",8,Re),o("button",{type:"button",class:"lp-btn lp-btn-primary",disabled:v.value,onClick:se},R(v.value?"正在生成…":"导出纯黑 Word"),9,Le)])]),o("div",Se,[o("span",We,R(l.plan.lessonType),1),o("span",He,R(l.plan.durationMin)+" 分钟",1),l.plan.humanConfirmed?(w(),k("span",Ee,"已课堂实课复核")):z("",!0),m.value?(w(),k("span",Ae,"已按本班微调")):z("",!0)]),a.value?(w(),k("div",Pe,[o("div",Fe,[o("span",Oe," 正在编辑："+R(t.value==="review"?"教研送审版":"课堂执教详案")+"（支持标题、列表与表格语法） ",1),o("div",Ke,[o("button",{type:"button",class:"lp-btn lp-btn-secondary",onClick:i[2]||(i[2]=T=>a.value=!1)},"取消"),o("button",{type:"button",class:"lp-btn lp-btn-primary",disabled:g.value,onClick:$},R(g.value?"保存中…":"保存本班修改"),9,De)])]),ie(o("textarea",{"onUpdate:modelValue":i[3]||(i[3]=T=>f.value=T),class:"lp-editor-textarea",rows:"18","aria-label":"编辑本班教案正文"},null,512),[[oe,f.value]])])):(w(),k("article",{key:1,class:"lp-paper",innerHTML:ee.value},null,8,je)),!a.value&&t.value==="detail"&&l.plan.detailAppendixMd?(w(),k("details",Ie,[i[9]||(i[9]=o("summary",{class:"lp-appendix-summary"}," 展开大屏课件分镜与动效参考（附录） ",-1)),o("div",{class:"lp-paper lp-paper-appendix",innerHTML:te.value},null,8,Ue)])):z("",!0),z("",!0),o("aside",Ve,[o("div",qe,[i[14]||(i[14]=o("h3",{class:"lp-bridge-title"},"本课配套随堂评价",-1)),o("span",Ge,"建议 "+R(l.plan.assessmentBridge.exitTicketMinutes)+" 分钟",1)]),l.plan.assessmentBridge.predictedPitfalls.length?(w(),k("div",Ye,[i[15]||(i[15]=o("div",{class:"lp-sub-label"},"课堂易错提醒",-1)),o("ul",null,[(w(!0),k(K,null,q(l.plan.assessmentBridge.predictedPitfalls,(T,H)=>(w(),k("li",{key:H},R(T),1))),128))])])):z("",!0),o("div",Xe,[o("button",{type:"button",class:"lp-btn lp-btn-primary",onClick:i[7]||(i[7]=T=>u("generate-homework",l.plan))}," 按本课教案生成随堂小练 "),(w(!0),k(K,null,q(l.plan.assessmentBridge.recommendedWorksheets,T=>(w(),k("button",{key:T,type:"button",class:"lp-btn lp-btn-secondary",onClick:H=>u("open-worksheet",{worksheetId:T,plan:l.plan})}," 打开推荐练习纸："+R(N(T)),9,Ze))),128))])])],64)):z("",!0)]))}}),st=pe(Je,[["__scopeId","data-v-d786fe93"]]);export{st as default};
