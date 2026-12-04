const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./vendor-pdflib-CvVMLHc1.js","./vendor-static-store-FYdytG4m.js"])))=>i.map(i=>d[i]);
import{af as vt,ag as tt,P as ut,ah as wt,t as xt,ai as N,aj as R,k as D,E as yt,F as _t,n as $t,l as kt,z as zt,G as jt,A as St,ak as Tt,j as it,w as h,al as Ct,am as Mt,i as Ht}from"./index-Dx-Ffon7.js";function u(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function et(t){const s=t.trim();return`data:image/svg+xml;base64,${typeof Buffer<"u"?Buffer.from(s,"utf8").toString("base64"):btoa(unescape(encodeURIComponent(s)))}`}function st(t){return Array.from({length:t}).map(()=>`<table style="width:96%;margin:3pt 0 7pt 16pt;border-collapse:collapse;table-layout:fixed;">
        <tr><td style="height:2.8mm;border-top:0.6pt solid #64748b;border-bottom:0.5pt dashed #94a3b8;font-size:1pt;">&nbsp;</td></tr>
        <tr><td style="height:3.2mm;border-bottom:0.6pt dashed #dc2626;font-size:1pt;">&nbsp;</td></tr>
        <tr><td style="height:2.8mm;border-bottom:0.6pt solid #64748b;font-size:1pt;">&nbsp;</td></tr>
      </table>`).join("")}function At(t,s,i){const d=N(R(t,s),s),e=i==="poem"?"____________________________":i==="long"?"____________________":i==="medium"?"______________":"________";return u(d).replace(/（[\u3000\s]{0,10}）/g,"（　　）").replace(/(^|[\u4e00-\u9fff：:？?。\s])\(\s*\)(?=[。？！?.,，\s]|$)/g,"$1（　　）").replace(/_{3,}/g,e).replace(/\n/g,"<br/>")}function Et(t,s={}){var C;const i=vt(t,s),d=tt[i.paperSize]??tt.A4,e=ut(t.grade,i.typographyTier,i.density,i.fontScale,1,!1),o=t.kind==="lesson_worksheet"||!!((C=t.reviewMeta)!=null&&C.lessonTitle),r=new Map(t.items.map(M=>[M.questionId,M])),a=new Set;let m=0;const n=[],p=[],b=d.widthMm-32;t.sections.forEach((M,at)=>{var G,O,q,K,Q,V,Y;const H=M.questionIds.map($=>{const y=r.get($);return!y||a.has($)?null:(a.add($),m+=1,{no:m,item:y})}).filter($=>!!$);if(H.length===0)return;const nt=Math.round(H.reduce(($,y)=>$+Number(y.item.score||0),0)*100)/100,ot=wt(M.title,at,t.grade,i.sectionNaming,H.map($=>$.item.question)),U=((G=H[0])==null?void 0:G.item.score)??0,I=H.length>1&&H.every($=>Math.abs($.item.score-U)<.001)?U:null,lt=i.judgeStyle==="bracket"&&H.every($=>$.item.question.type==="judge"),dt=i.showScoreMode==="always"?!0:i.showScoreMode==="none"?!1:I===null,E=[];I!==null&&E.push(`每小题 ${I} 分`),E.push(`共 ${nt} 分`),lt&&E.push("对的打“√”，错的打“×”"),n.push(`<p style="margin:13pt 0 6pt;font-size:${e.secTitlePt}pt;font-weight:bold;background:#f3f4f6;padding:3.5pt 7pt;border-left:3pt solid #2f5d4e;page-break-after:avoid;">${u(ot)}<span style="font-weight:normal;font-size:${Math.max(9,e.bodyPt-1.5)}pt;color:#475569;">（${E.join("，")}）</span></p>`);const W=new Set;let B=0;for(;B<H.length;){const{no:$,item:y}=H[B],c=y.question,P=c.subjectId===3;if(c.group&&!W.has(c.group.id)){W.add(c.group.id);const f=xt(c.group.title),j=N(R(c.group.passage||"",P),P).split(/\n+/).map(k=>k.trim()).filter(Boolean).map(k=>`<p style="margin:2pt 0;text-indent:${P?"0":"2em"};line-height:1.6;">${u(k)}</p>`).join("");if(n.push(`<table style="width:100%;border-collapse:collapse;margin:5pt 0 7pt;border:0.75pt solid #94a3b8;background:#fafaf9;"><tr><td style="padding:6pt 9pt;font-size:${Math.max(9.5,e.bodyPt-.5)}pt;"><b>${u(f)}</b>${j}</td></tr></table>`),c.group.kind==="dialogue_5choose5"){const k=c.group.id,_=[];for(;B<H.length&&H[B].item.question.groupId===k;)_.push(H[B]),B+=1;const z=_.map((v,A)=>`<b>(${A+1})</b> 第${v.no}题（&emsp;&emsp;）`).join("&emsp;&emsp;");n.push(`<p style="margin:4pt 0 8pt 16pt;font-size:${e.bodyPt}pt;line-height:1.7;">请将最恰当选项的字母代号填入括号内：<br/>${z}</p>`);for(const v of _){const A=D(v.item.question.answer,{type:v.item.question.type,options:v.item.question.options}),L=((O=v.item.question.explanation)==null?void 0:O.steps)||v.item.question.solution||"";p.push(`<p style="margin:3pt 0;font-size:9.5pt;"><b>第 ${v.no} 题（${v.item.score}分）答案：</b>${u(A)}${L?`<br/><span style="color:#475569;">${u(L)}</span>`:""}</p>`)}continue}}let F=String(c.stem??"");c.type==="judge"&&(F=F.replace(/^判断下列说法是否正确[：:]\s*/,"").replace(/^判断[：:]\s*/,""));const Z=/（[\u3000\s]*）|\(\s*\)/.test(F),rt=(c.type==="judge"&&i.judgeStyle==="bracket"||c.type==="single"||c.type==="multiple")&&!Z,ct=c.type==="fill"||c.type==="cloze"?yt(c):"short",mt=At(F,P,ct),pt=rt?"（　　）":"",gt=dt?` <span style="color:#64748b;font-size:${Math.max(8.5,e.bodyPt-1.5)}pt;">（${y.score}分）</span>`:"";if(n.push(`<p style="margin:5pt 0 2.5pt 18pt;text-indent:-18pt;font-size:${e.bodyPt}pt;line-height:${e.lineHeight};"><b>${$}.</b> ${mt}${pt}${gt}</p>`),c.mediaSvg&&c.mediaSvg.trim().startsWith("<svg")&&n.push(`<p style="text-align:center;margin:4pt 0;"><img src="${et(c.mediaSvg)}" style="max-width:75%;max-height:42mm;" alt="题图"/></p>`),(c.type==="single"||c.type==="multiple")&&Array.isArray(c.options)){const f=c.options,j=_t(f,P,b,e.optPt,i.optionLayout),k=f.map((z,v)=>{const A=String.fromCharCode(65+v),L=N(R(String(z).replace(/^[A-F][.、．\s]+/,""),P),P);return`<b>${A}.</b> ${u(L)}`}),_=[];for(let z=0;z<k.length;z+=j){const v=k.slice(z,z+j).map(A=>`<td style="padding:2pt 10pt 2pt 14pt;text-indent:-14pt;font-size:${e.optPt}pt;border:none;vertical-align:top;">${A}</td>`).join("");_.push(`<tr>${v}</tr>`)}n.push(`<table style="width:96%;border:none;margin:0 0 5pt 18pt;border-collapse:collapse;">${_.join("")}</table>`)}else if(c.type==="pinyin_word"){const f=e.tzgMm,j=Math.round(f*.5*10)/10,_=$t(c).map(z=>{const v=Math.max(z.chars.length,z.pinyin.length,2),A=Array.from({length:v}).map((bt,X)=>{const ht=kt(z.pinyin[X]??"",{framed:!0});return`<td style="width:${f}mm;height:${j}mm;text-align:center;border:none;padding:0;"><img src="${et(ht)}" style="display:block;width:${f}mm;height:${j}mm;" alt="${u(z.pinyin[X]??"")}" /></td>`}).join(""),L=Array.from({length:v}).map(()=>`<td style="width:${f}mm;height:${f}mm;border:0.8pt solid #b91c1c;text-align:center;">&nbsp;</td>`).join("");return`<table style="display:inline-table;border-collapse:collapse;margin:0 6mm 4pt 0;"><tr>${A}</tr><tr>${L}</tr></table>`}).join("");n.push(`<div style="margin:3pt 0 6pt 18pt;">${_}</div>`)}else if(c.type==="matching"&&c.options&&typeof c.options=="object"){const f=c.options,j=Math.max(((q=f.left)==null?void 0:q.length)??0,((K=f.right)==null?void 0:K.length)??0),k=[];for(let _=0;_<j;_+=1){const z=u(R(((Q=f.left)==null?void 0:Q[_])??"",P)),v=u(R(((V=f.right)==null?void 0:V[_])??"",P));k.push(`<tr><td style="text-align:right;padding:4pt 6pt;border:none;width:38%;font-size:${e.bodyPt}pt;">${_+1}. ${z} &nbsp;●</td><td style="width:24%;border:none;">&nbsp;</td><td style="text-align:left;padding:4pt 6pt;border:none;width:38%;font-size:${e.bodyPt}pt;">●&nbsp; ${String.fromCharCode(65+_)}. ${v}</td></tr>`)}n.push(`<table style="width:94%;margin:4pt auto;border-collapse:collapse;border:none;">${k.join("")}</table>`)}else if(c.type==="sorting"){const f=Array.isArray(c.options)?c.options:[];f.length>0&&n.push(`<p style="margin:2pt 0 4pt 18pt;font-size:${e.optPt}pt;">${f.map(j=>`[ ${u(R(String(j),P))} ]`).join(" &nbsp; ")}</p>`),P?n.push(st(1)):n.push('<p style="margin:4pt 0 6pt 18pt;border-bottom:0.75pt solid #475569;">&nbsp;</p>')}else if(c.type==="short_answer"&&zt(c,y.score)){const{cols:f,rows:j}=jt(c,i.essayColumns,i.density,!1,y.extraBlankLines??0),k=e.essayCellMm,_=Array.from({length:j}).map((z,v)=>{const A=(v+1)*f,L=i.essayMark&&A%100===0?`<p style="margin:0;text-align:right;font-size:7pt;color:#475569;">▲ ${A}字</p>`:"";return`<table style="width:100%;border-collapse:collapse;table-layout:fixed;margin-bottom:1.5mm;"><tr>${Array.from({length:f}).map(()=>`<td style="height:${k}mm;border:0.5pt solid #475569;">&nbsp;</td>`).join("")}</tr></table>${L}`}).join("");n.push(`<div style="margin:5pt 0 8pt;">${_}</div>`)}else if(c.type==="short_answer"&&St(c,y.score)){const f=Math.max(4,Math.min(10,6+(y.extraBlankLines??0)));n.push(st(f))}else if(c.type==="short_answer"&&c.subjectId===1){const f=Math.max(2,(y.score>=6?3:2)+(y.extraBlankLines??0));n.push(Array.from({length:f}).map(()=>'<p style="margin:0 0 2pt 18pt;height:8.5mm;border-bottom:0.5pt dashed #94a3b8;">&nbsp;</p>').join(""))}else if(c.type==="calculation"||c.type==="short_answer"){const f=Math.max(-2,Math.min(8,Number(y.extraBlankLines??0))),j=Math.max(28,64+f*18),k=c.type==="short_answer"&&c.subjectId===2&&i.answerGuideLine?`<p style="margin:0 0 6pt 18pt;text-align:right;font-size:${Math.max(9.5,e.bodyPt-1)}pt;color:#475569;">答：_________________________________________。</p>`:"";n.push(`<p style="margin:2pt 0 ${j}pt;">&nbsp;</p>${k}`)}else if((c.type==="fill"||c.type==="cloze")&&!F.includes("___")&&!Z)n.push('<p style="margin:3pt 0 6pt 18pt;border-bottom:0.75pt solid #475569;">&nbsp;</p>');else if((y.extraBlankLines??0)>0){const f=Math.min(8,Number(y.extraBlankLines??0));n.push(`<p style="margin:2pt 0 ${f*14}pt;">&nbsp;</p>`)}const ft=D(c.answer,{type:c.type,options:c.options}),J=((Y=c.explanation)==null?void 0:Y.steps)||c.solution||"";p.push(`<p style="margin:3pt 0;font-size:9.5pt;"><b>第 ${$} 题（${y.score}分）答案：</b>${u(ft)}${J?`<br/><span style="color:#475569;">${u(J)}</span>`:""}</p>`),B+=1}});const g=Tt(t),x=i.includeBlueprintTable?`<br clear="all" style="page-break-before:always"/>
       <h2 style="text-align:center;font-size:13pt;">${u(t.title)} · 双向细目表</h2>
       <p style="text-align:center;font-size:9.5pt;color:#475569;">总题量 ${g.totalQuestions} 题 · 满分 ${g.totalScore} 分 · 预计难度系数 ${g.avgDifficulty.toFixed(2)}（${g.difficultyLabel}）</p>
       <table style="width:100%;border-collapse:collapse;font-size:9.5pt;margin-top:6pt;" border="1">
         <tr style="background:#f1f5f9;"><th>所属单元 / 考点</th><th>对应题号</th><th>题量</th><th>分值</th></tr>
         ${g.unitCoverage.map(M=>`<tr><td style="padding:3pt 6pt;">${u(M.unitTitle)}</td><td style="text-align:center;">第 ${M.questionNos.join("、")} 题</td><td style="text-align:center;">${M.count}</td><td style="text-align:center;">${M.score}</td></tr>`).join("")}
       </table>`:"",w=p.length>0?`<br clear="all" style="page-break-before:always"/>
         <h2 style="text-align:center;font-size:13pt;">${u(t.title)} · 参考答案与解析</h2>
         ${p.join("")}`:"",S=i.infoLayout!=="none"?o?'<p style="text-align:center;font-size:10.5pt;margin:10pt 0 12pt;padding-bottom:6pt;border-bottom:1.2pt solid #1e293b;">班级：________________ &emsp;&emsp; 姓名：__________________ &emsp;&emsp; 日期：_____月_____日</p>':'<p style="text-align:center;font-size:10.5pt;margin:10pt 0 12pt;padding-bottom:6pt;border-bottom:1.2pt solid #1e293b;">班级：________________ &emsp;&emsp; 姓名：__________________ &emsp;&emsp; 得分：____________</p>':'<hr style="border:none;border-top:1.2pt solid #1e293b;margin:8pt 0 10pt;"/>';return`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8"/>
<title>${u(t.title)}</title>
<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom></w:WordDocument></xml><![endif]-->
<style>
  @page Section1 { size: ${d.widthMm}mm ${d.heightMm}mm; margin: 14mm 16mm; }
  div.Section1 { page: Section1; }
  body { font-family: ${e.wordFontFamily}; color: #1a1d21; font-size: ${e.bodyPt}pt; line-height: ${e.lineHeight}; }
</style>
</head>
<body>
<div class="Section1">
  ${i.schoolName?`<p style="text-align:center;font-size:10.5pt;margin:0 0 3pt;">${u(i.schoolName)}</p>`:""}
  <h1 style="text-align:center;font-size:${e.titlePt}pt;margin:0 0 4pt;">${u(t.title)}</h1>
  <p style="text-align:center;font-size:9.5pt;color:#475569;margin:0 0 4pt;">满分 ${t.totalScore} 分 · 建议用时 ${t.duration} 分钟</p>
  ${S}
  ${i.notice?`<p style="font-size:9pt;color:#475569;border:0.5pt solid #cbd5e1;padding:4pt 7pt;">${u(i.notice).replace(/\n/g,"<br/>")}</p>`:""}
  ${n.join("")}
  ${x}
  ${w}
</div>
</body>
</html>`}function l(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function T(t,s,i="",d=!1){const e=d?"size: A4 landscape; margin: 0;":"size: A4 portrait; margin: 0;";return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>${l(t)}</title>
<style>
  @page { ${e} }
  ${Ct}
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: #fff;
    color: #1a2421;
    font-family: ${Mt}, "PingFang SC", "Noto Sans SC", "Microsoft YaHei", "Songti SC", serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .ws-page {
    width: ${d?"297mm":"210mm"};
    margin: 0 auto;
    padding: ${d?"11mm 13mm":"12mm 14mm"};
  }
  .ws-header {
    text-align: center;
    margin-bottom: 5mm;
    padding-bottom: 3mm;
    border-bottom: 1.5px solid #2f5d4e;
  }
  .ws-title {
    margin: 0;
    font-size: 16pt;
    font-weight: 800;
    letter-spacing: 0.04em;
    color: #162b24;
  }
  .ws-sub {
    margin: 2mm 0 0;
    font-size: 9.8pt;
    color: #4b5d56;
  }
  .ws-stu-bar {
    display: flex;
    justify-content: center;
    gap: 10mm;
    margin-top: 3mm;
    font-size: 10.5pt;
  }
  .ws-stu-line {
    display: inline-block;
    border-bottom: 1px solid #334155;
    min-width: 28mm;
    height: 1.1em;
    vertical-align: bottom;
  }
  .q-tail-nowrap { white-space: nowrap; }
  .q-choice-blank { display: inline-block; min-width: 12.5mm; text-align: center; white-space: nowrap; font-family: "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif; }
  .q-fill-underline { display: inline-block; min-width: 16mm; border-bottom: 0.85pt solid #1e293b; vertical-align: baseline; height: 1em; margin: 0 1.5mm; }
  .q-fill-underline.fill-medium { min-width: 24mm; }
  .q-fill-underline.fill-long { min-width: 36mm; }
  .q-fill-underline.fill-poem { min-width: 52mm; }
  .math-tall-frac { display: inline-block; padding: 2px 1px; line-height: 1.9; vertical-align: middle; }
  .page-break { break-before: page; page-break-before: always; }
  ${i}
</style>
</head>
<body>${s}</body>
</html>`}function It(t){const s=t.days.slice(0,4).map(o=>{const r=o.questions.map((a,m)=>{const n=a.subjectId===3,p=h(a.stem,n,{blankTier:"short"}),b=(a.type==="single"||a.type==="multiple")&&Array.isArray(a.options)&&a.options.length>0?`<div class="sp-opts">${a.options.map((x,w)=>`<span>${String.fromCharCode(65+w)}. ${h(String(x).replace(/^[A-F][.、．\s]+/,""),n)}</span>`).join("")}</div>`:"",g=a.type==="short_answer"||a.type==="calculation"?'<div class="sp-work"></div>':"";return`<div class="sp-q">
            <div class="sp-q-stem"><strong>${m+1}.</strong> ${p}</div>
            ${b}
            ${g}
          </div>`}).join("");return`<section class="sp-cell">
        <div class="sp-cell-head">
          <strong>${l(o.dayLabel)}</strong>
          <span>${l(o.focusHint)}</span>
          <span class="sp-date">月 日 · 评定：☆☆☆☆☆</span>
        </div>
        <div class="sp-cell-body">${r||'<p class="sp-empty">本栏可由教师手写补充 1–2 道课堂延伸题</p>'}</div>
      </section>`}).join(""),i=t.includeAnswerKey!==!1?`<div class="ws-page page-break">
          <div class="ws-header">
            <h1 class="ws-title">${l(t.title)} · 速查参考答案</h1>
            <p class="ws-sub">${l(t.volumeLabel)} · ${l(t.currentUnitTitle)}</p>
          </div>
          <div class="sp-ans-grid">
            ${t.days.slice(0,4).map(o=>`<div class="sp-ans-card">
                  <h3>${l(o.dayLabel)}</h3>
                  ${o.questions.map((r,a)=>`<div class="sp-ans-line"><b>${a+1}.</b> ${l(D(r.answer,{type:r.type,options:r.options})||"略")}</div>`).join("")}
                </div>`).join("")}
          </div>
        </div>`:"",d=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${l(t.title)}</h1>
      <p class="ws-sub">${l(t.volumeLabel)} · 当前进度：${l(t.currentUnitTitle)} · 60% 已学防遗忘 + 40% 新知巩固</p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
        <span>周次：<i class="ws-stu-line" style="min-width:16mm"></i></span>
      </div>
    </div>
    <div class="sp-grid">${s}</div>
  </div>${i}`;return T(t.title,d,`
    .sp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4.5mm; }
    .sp-cell { border: 1.2px solid #2f5d4e; border-radius: 3mm; padding: 3.5mm 4mm; min-height: 112mm; display: flex; flex-direction: column; break-inside: avoid; }
    .sp-cell-head { display: flex; align-items: baseline; justify-content: space-between; gap: 2mm; padding-bottom: 2mm; margin-bottom: 2.5mm; border-bottom: 1px dashed #94a3b8; font-size: 9.5pt; }
    .sp-cell-head strong { font-size: 11.5pt; color: #1f3a30; }
    .sp-cell-head span { color: #52675f; font-size: 8.5pt; }
    .sp-date { white-space: nowrap; }
    .sp-cell-body { display: flex; flex-direction: column; gap: 3.5mm; font-size: 10pt; line-height: 1.55; flex: 1; }
    .sp-q-stem { word-break: break-word; }
    .sp-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 1mm 3mm; margin-top: 1.2mm; padding-left: 4mm; font-size: 9.5pt; }
    .sp-work { height: 11mm; border-bottom: 1px dotted #cbd5e1; margin-top: 1mm; }
    .sp-ans-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; }
    .sp-ans-card { border: 1px solid #cbd5e1; border-radius: 2.5mm; padding: 3.5mm 4.5mm; }
    .sp-ans-card h3 { margin: 0 0 2mm; font-size: 11pt; color: #1f3a30; }
    .sp-ans-line { font-size: 10pt; line-height: 1.6; }
  `,!1)}function Nt(t){const s=(t.questions??[]).slice(0,2),i=o=>{const r=t.mode==="quiz"&&s.length>0?s.map((a,m)=>{const n=a.subjectId===3,p=(a.type==="single"||a.type==="multiple")&&Array.isArray(a.options)?`<div class="et-opts">${a.options.map((b,g)=>`<span>${String.fromCharCode(65+g)}. ${h(String(b).replace(/^[A-F][.、．\s]+/,""),n)}</span>`).join("")}</div>`:'<div class="et-ans-line"></div>';return`<div class="et-q">
                <div><b>${m+1}.</b> ${h(a.stem,n,{blankTier:"short"})}</div>
                ${p}
              </div>`}).join(""):`<div class="et-refl">
            <div class="et-refl-row"><span class="et-badge">3</span><div><strong>本节课我学会了哪几个要点？</strong><div class="et-line"></div><div class="et-line"></div></div></div>
            <div class="et-refl-row"><span class="et-badge">2</span><div><strong>我印象最深的例题或好词佳句：</strong><div class="et-line"></div></div></div>
            <div class="et-refl-row"><span class="et-badge">1</span><div><strong>我还有一点疑问的地方：</strong><div class="et-line"></div></div></div>
          </div>`;return`<article class="et-card">
      <div class="et-head">
        <div>
          <div class="et-title">${l(t.title)}</div>
          <div class="et-sub">${l(t.volumeLabel)}${t.topicPrompt?` · ${l(t.topicPrompt)}`:""}</div>
        </div>
        <span class="et-no">第 ${o} 联</span>
      </div>
      <div class="et-stu">姓名：<i class="et-stu-line"></i>&emsp;学号：<i class="et-stu-line sm"></i></div>
      <div class="et-body">${r}</div>
      <div class="et-foot">
        <span>自我掌握度打勾：</span>
        <span>[&ensp;] 完全掌握</span>
        <span>[&ensp;] 基本明白</span>
        <span>[&ensp;] 需再辅导</span>
      </div>
    </article>`},d=`<div class="ws-page et-sheet">
    ${[1,2,3,4].map(o=>i(o)).join("")}
  </div>`;return T(t.title,d,`
    .et-sheet { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 0; height: 292mm; }
    .et-card { border: 1px dashed #64748b; padding: 5mm 5.5mm; display: flex; flex-direction: column; justify-content: space-between; break-inside: avoid; }
    .et-head { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1.5px solid #2f5d4e; padding-bottom: 2mm; }
    .et-title { font-size: 12pt; font-weight: 800; color: #162b24; }
    .et-sub { font-size: 8.5pt; color: #52675f; margin-top: 0.8mm; }
    .et-no { font-size: 8pt; padding: 1px 6px; border-radius: 99px; border: 1px solid #94a3b8; color: #475569; white-space: nowrap; }
    .et-stu { font-size: 9.5pt; margin: 2.5mm 0 2mm; }
    .et-stu-line { display: inline-block; border-bottom: 1px solid #334155; width: 22mm; }
    .et-stu-line.sm { width: 12mm; }
    .et-body { flex: 1; font-size: 9.8pt; line-height: 1.55; display: flex; flex-direction: column; gap: 3mm; }
    .et-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 1mm 3mm; margin-top: 1.5mm; padding-left: 3mm; font-size: 9.2pt; }
    .et-ans-line { height: 14mm; border-bottom: 1px dotted #94a3b8; }
    .et-refl { display: flex; flex-direction: column; gap: 4mm; }
    .et-refl-row { display: flex; gap: 2.5mm; align-items: flex-start; }
    .et-refl-row > div { flex: 1; }
    .et-badge { width: 5.5mm; height: 5.5mm; border-radius: 50%; border: 1.4px solid #2f5d4e; color: #2f5d4e; font-weight: 800; font-size: 9.5pt; display: inline-flex; align-items: center; justify-content: center; flex: none; margin-top: 0.5mm; }
    .et-line { height: 7.5mm; border-bottom: 1px solid #cbd5e1; }
    .et-foot { border-top: 1px dashed #cbd5e1; padding-top: 2mm; font-size: 8.5pt; color: #475569; display: flex; justify-content: space-between; }
  `,!1)}function Pt(t,s,i){const d=i?2:1,e=13,o=8,r=d*(e*5)+(d-1)*o+4,a=e*2+4,m=[];let n=0;for(let p=0;p<d;p+=1){const b=2+p*(e*5+o);m.push(`<rect x="${b}" y="2" width="${e*5}" height="${e*2}" fill="#fff" stroke="#1f3a30" stroke-width="1.3"/>`);for(let g=0;g<2;g+=1)for(let x=0;x<5;x+=1){const w=b+x*e,S=2+g*e;x>0&&m.push(`<line x1="${w}" y1="2" x2="${w}" y2="${2+e*2}" stroke="#64748b" stroke-width="0.7"/>`),g===1&&x===0&&m.push(`<line x1="${b}" y1="${S}" x2="${b+e*5}" y2="${S}" stroke="#64748b" stroke-width="0.7"/>`),n<t?m.push(`<circle cx="${w+e/2}" cy="${S+e/2}" r="4.3" fill="#2f5d4e"/>`):n<t+s&&m.push(`<circle cx="${w+e/2}" cy="${S+e/2}" r="4.3" fill="#fff" stroke="#b8643f" stroke-width="1.6"/>`),n+=1}}return`<svg width="${r}" height="${a}" viewBox="0 0 ${r} ${a}" xmlns="http://www.w3.org/2000/svg">${m.join("")}</svg>`}function Lt(t,s,i){return`<svg width="78" height="54" viewBox="0 0 78 54" xmlns="http://www.w3.org/2000/svg">
    <line x1="39" y1="22" x2="20" y2="36" stroke="#334155" stroke-width="1.3"/>
    <line x1="39" y1="22" x2="58" y2="36" stroke="#334155" stroke-width="1.3"/>
    <circle cx="39" cy="13" r="11" fill="#fff" stroke="#2f5d4e" stroke-width="1.5"/>
    <circle cx="18" cy="41" r="10.5" fill="#fff" stroke="#475569" stroke-width="1.3"/>
    <circle cx="60" cy="41" r="10.5" fill="#fff" stroke="#475569" stroke-width="1.3"/>
    <text x="39" y="17" text-anchor="middle" font-size="11" font-weight="700" fill="#1f3a30">${l(t)}</text>
    <text x="18" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1f3a30">${l(s)}</text>
    <text x="60" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1f3a30">${l(i)}</text>
  </svg>`}function Ut(t){const s=t.maxSum===20,i=t.problems.slice(0,8).map((o,r)=>{const a=o.mode==="add"?"":String(o.a),m=o.mode==="add"?String(o.a):String(o.b),n=o.mode==="add"?String(o.b):"",p=o.mode==="add"?`${o.a} + ${o.b} = <span class="tf-box"></span>`:`${o.a} - ${o.b} = <span class="tf-box"></span>`,b=Pt(o.mode==="add"?o.a:o.a-o.b,(o.mode==="add",o.b),s);return`<div class="tf-card">
        <div class="tf-idx">${r+1}</div>
        <div class="tf-top">
          <div class="tf-frame">${b}</div>
          <div class="tf-bond">${Lt(a,m,n)}</div>
        </div>
        <div class="tf-eq">${p}</div>
      </div>`}).join(""),d=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${l(t.title)}</h1>
      <p class="ws-sub">${l(t.volumeLabel)} · 看十格阵、填分与合、写算式（实心圆表示第一部分，空心圆表示第二部分）</p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
        <span>用时：<i class="ws-stu-line" style="min-width:16mm"></i>分</span>
      </div>
    </div>
    <div class="tf-grid">${i}</div>
  </div>`;return T(t.title,d,`
    .tf-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4.5mm; }
    .tf-card { position: relative; border: 1.2px solid #cbd5e1; border-radius: 3mm; padding: 4mm 4.5mm; break-inside: avoid; display: flex; flex-direction: column; gap: 3.5mm; }
    .tf-idx { position: absolute; top: 2.5mm; left: 3mm; font-size: 9pt; font-weight: 800; color: #2f5d4e; }
    .tf-top { display: flex; align-items: center; justify-content: space-between; gap: 2mm; padding-top: 2mm; }
    .tf-eq { text-align: center; font-size: 13.5pt; font-weight: 700; letter-spacing: 0.06em; padding-top: 1.5mm; border-top: 1px dashed #e2e8f0; }
    .tf-box { display: inline-block; width: 12mm; height: 7.5mm; border: 1.2px solid #334155; border-radius: 1.5mm; vertical-align: middle; margin-left: 1mm; }
  `,!1)}function Wt(t){const s=Math.max(1,Math.trunc(t.targetNumber)),i=t.grade<=1?["十位","个位"]:t.grade===2?["百位","十位","个位"]:["千位","百位","十位","个位"],d=s>=10?10:1,e=s>=100?100:10,o=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${l(t.title)}</h1>
      <p class="ws-sub">${l(t.volumeLabel)} · 课前 3 分钟数感热身 · 今日聚焦数字：<strong>${s}</strong></p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
        <span>日期：<i class="ws-stu-line" style="min-width:20mm"></i></span>
      </div>
    </div>

    <div class="pv-hero">
      <span>今日之数</span>
      <strong>${s}</strong>
      <small>请用 6 种方式全面认识它</small>
    </div>

    <div class="pv-grid">
      <section class="pv-box">
        <h3>1. 画一画：位值小方块 / 计数器珠子</h3>
        <table class="pv-table">
          <tr>${i.map(a=>`<th>${a}</th>`).join("")}</tr>
          <tr>${i.map(()=>'<td class="pv-draw"></td>').join("")}</tr>
        </table>
      </section>

      <section class="pv-box">
        <h3>2. 读一读、写一写（文字与展开式）</h3>
        <div class="pv-line">读作：<i class="pv-ul"></i></div>
        <div class="pv-line">数的组成：<i class="pv-ul"></i></div>
        <div class="pv-line">展开式：${s} = <i class="pv-ul"></i></div>
      </section>

      <section class="pv-box">
        <h3>3. 找邻居：加减推演十字格</h3>
        <div class="pv-cross">
          <div></div><div class="pv-c-cell">少 ${d}：______</div><div></div>
          <div class="pv-c-cell">前一个：____</div><div class="pv-c-cell center">${s}</div><div class="pv-c-cell">后一个：____</div>
          <div></div><div class="pv-c-cell">多 ${d}：______</div><div></div>
        </div>
      </section>

      <section class="pv-box">
        <h3>4. 数轴定位（标出 ${s} 的大致位置）</h3>
        <div class="pv-axis">
          <div class="pv-axis-line"></div>
          <div class="pv-axis-ticks">
            <span>${Math.max(0,Math.floor(s/e)*e)}</span>
            <span>${Math.max(0,Math.floor(s/e)*e)+e/2}</span>
            <span>${Math.max(0,Math.floor(s/e)*e)+e}</span>
          </div>
        </div>
        <div class="pv-line" style="margin-top:4mm">奇偶性判断：[&ensp;] 单数（奇数）&emsp;&emsp;[&ensp;] 双数（偶数）</div>
      </section>

      <section class="pv-box">
        <h3>5. 变式算式（用不同算式凑出 ${s}）</h3>
        <div class="pv-line">加法：_________ + _________ = ${s}</div>
        <div class="pv-line">减法：_________ - _________ = ${s}</div>
        <div class="pv-line">巧算：_____________________ = ${s}</div>
      </section>

      <section class="pv-box">
        <h3>6. 生活中的 ${s}（编一道一句话应用题）</h3>
        <div class="pv-writing-line"></div>
        <div class="pv-writing-line"></div>
        <div class="pv-writing-line"></div>
      </section>
    </div>
  </div>`;return T(t.title,o,`
    .pv-hero { display: flex; align-items: center; justify-content: center; gap: 6mm; padding: 3mm 5mm; margin-bottom: 4.5mm; border: 1.5px solid #2f5d4e; border-radius: 3mm; background: #f8faf8; }
    .pv-hero strong { font-size: 24pt; color: #1f3a30; letter-spacing: 0.08em; }
    .pv-hero small { font-size: 9.5pt; color: #52675f; }
    .pv-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4.5mm; }
    .pv-box { border: 1.2px solid #94a3b8; border-radius: 3mm; padding: 3.5mm 4.5mm; min-height: 60mm; break-inside: avoid; }
    .pv-box h3 { margin: 0 0 3mm; font-size: 10.5pt; color: #1f3a30; border-left: 3px solid #2f5d4e; padding-left: 2.5mm; }
    .pv-table { width: 100%; border-collapse: collapse; }
    .pv-table th, .pv-table td { border: 1px solid #64748b; text-align: center; font-size: 9.5pt; padding: 1.5mm; }
    .pv-table th { background: #f1f5f9; }
    .pv-draw { height: 34mm; }
    .pv-line { font-size: 10pt; line-height: 2.2; }
    .pv-ul { display: inline-block; border-bottom: 1px solid #334155; min-width: 44mm; }
    .pv-cross { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5mm; margin-top: 2mm; }
    .pv-c-cell { border: 1px solid #94a3b8; border-radius: 1.5mm; padding: 3mm 1.5mm; text-align: center; font-size: 9pt; }
    .pv-c-cell.center { background: #2f5d4e; color: #fff; font-weight: 800; font-size: 12pt; border-color: #2f5d4e; }
    .pv-axis { margin-top: 8mm; }
    .pv-axis-line { height: 2px; background: #1f3a30; position: relative; }
    .pv-axis-ticks { display: flex; justify-content: space-between; font-size: 9.5pt; margin-top: 2mm; font-weight: 700; }
    .pv-writing-line { height: 11mm; border-bottom: 1px dashed #94a3b8; }
  `,!1)}function Gt(t){const s=t.perPage===4?4:2,d=t.words.slice(0,s).map(r=>{const a=Array.from(r.word).slice(0,4).map(m=>it(s===4?9.5:12,m,!1)).join("");return`<article class="fr-card ${s===4?"is-compact":""}">
        <div class="fr-grid">
          <div class="fr-cell">
            <div class="fr-label">① 拼音与词语释义</div>
            <div class="fr-pinyin">${l(r.pinyin||"（请注音）")}</div>
            <div class="fr-line"></div>
            <div class="fr-line"></div>
          </div>
          <div class="fr-cell">
            <div class="fr-label">② 近义词 / 反义词 / 搭词</div>
            <div class="fr-sub-line">近义词：________________</div>
            <div class="fr-sub-line">反义词：________________</div>
          </div>
          <div class="fr-cell">
            <div class="fr-label">③ 我会用它造句</div>
            <div class="fr-line"></div>
            <div class="fr-line"></div>
          </div>
          <div class="fr-cell">
            <div class="fr-label">④ 易错字形提醒 / 情景小画</div>
            <div class="fr-sketch"></div>
          </div>
        </div>
        <div class="fr-center">
          <div class="fr-tian-row">${a}</div>
        </div>
      </article>`}).join(""),e=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${l(t.title)}</h1>
      <p class="ws-sub">${l(t.volumeLabel)}${t.lessonTitle?` · ${l(t.lessonTitle)}`:""} · 四维吃透重点词语</p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
      </div>
    </div>
    <div class="fr-list ${s===4?"cols-2":""}">${d}</div>
  </div>`;return T(t.title,e,`
    .fr-list { display: flex; flex-direction: column; gap: 6mm; }
    .fr-list.cols-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 4.5mm; }
    .fr-card { position: relative; border: 1.5px solid #2f5d4e; border-radius: 3mm; overflow: hidden; break-inside: avoid; }
    .fr-grid { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; min-height: 106mm; }
    .fr-card.is-compact .fr-grid { min-height: 104mm; }
    .fr-cell { border: 0.7px solid #cbd5e1; padding: 3.5mm 4.5mm; display: flex; flex-direction: column; gap: 2mm; }
    .fr-cell:nth-child(1), .fr-cell:nth-child(2) { padding-bottom: 10mm; }
    .fr-cell:nth-child(3), .fr-cell:nth-child(4) { padding-top: 10mm; }
    .fr-label { font-size: 9.5pt; font-weight: 800; color: #2f5d4e; }
    .fr-pinyin { font-size: 11pt; color: #475569; letter-spacing: 0.08em; }
    .fr-line { height: 9mm; border-bottom: 1px dashed #cbd5e1; }
    .fr-sub-line { font-size: 9.2pt; line-height: 2.2; color: #334155; }
    .fr-sketch { flex: 1; border: 1px dotted #cbd5e1; border-radius: 2mm; min-height: 24mm; }
    .fr-center { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: #fff; border: 1.8px solid #2f5d4e; border-radius: 3mm; padding: 2mm 3mm; box-shadow: 0 1px 4px rgba(0,0,0,0.08); }
    .fr-tian-row { display: flex; align-items: center; gap: 1.5mm; }
  `,!1)}function Ot(t){let s;t.kind==="five_finger"?s=`<div class="sc-fingers">
      ${[{no:"大拇指",name:"人物（谁）",tip:"故事里主要出现了哪些人物或小动物？"},{no:"食指",name:"时间与地点",tip:"事情发生在什么时候、什么地方？"},{no:"中指",name:"起因（开头）",tip:"最开始发生了什么问题或愿望？"},{no:"无名指",name:"经过（重点）",tip:"主人公先做了什么？接着又遇到了什么？"},{no:"小拇指",name:"结果与收获",tip:"最后问题怎么解决的？我明白了什么道理？"}].map((o,r)=>`<div class="sc-f-row">
            <div class="sc-f-badge"><b>${r+1}</b><span>${o.no}</span></div>
            <div class="sc-f-body">
              <div class="sc-f-title">${o.name}<small>（${o.tip}）</small></div>
              <div class="sc-write-line"></div>
              <div class="sc-write-line"></div>
            </div>
          </div>`).join("")}
    </div>`:t.kind==="story_mountain"?s=`<div class="sc-mountain-svg">
      <svg width="100%" viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg">
        <polyline points="20,185 160,145 340,32 520,145 660,185" fill="none" stroke="#2f5d4e" stroke-width="3"/>
        <circle cx="90" cy="165" r="8" fill="#2f5d4e"/>
        <circle cx="230" cy="100" r="8" fill="#2f5d4e"/>
        <circle cx="340" cy="32" r="10" fill="#b8643f"/>
        <circle cx="460" cy="108" r="8" fill="#2f5d4e"/>
        <circle cx="595" cy="168" r="8" fill="#2f5d4e"/>
        <text x="90" y="198" text-anchor="middle" font-size="13" font-weight="700" fill="#1f3a30">1. 起因</text>
        <text x="200" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#1f3a30">2. 发展</text>
        <text x="340" y="18" text-anchor="middle" font-size="14" font-weight="800" fill="#b8643f">3. 高潮（最紧张/精彩）</text>
        <text x="485" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#1f3a30">4. 转折</text>
        <text x="595" y="198" text-anchor="middle" font-size="13" font-weight="700" fill="#1f3a30">5. 结局</text>
      </svg>
    </div>
    <div class="sc-m-grid">
      <div class="sc-m-box"><h4>1. 故事起因（背景与人物）</h4><div class="sc-write-line"></div><div class="sc-write-line"></div></div>
      <div class="sc-m-box"><h4>2. 情节发展（遇到困难/变化）</h4><div class="sc-write-line"></div><div class="sc-write-line"></div></div>
      <div class="sc-m-box is-peak"><h4>3. 故事高潮（关键动作、语言与心理）</h4><div class="sc-write-line"></div><div class="sc-write-line"></div><div class="sc-write-line"></div></div>
      <div class="sc-m-box"><h4>4. 事情转折（如何解决）</h4><div class="sc-write-line"></div><div class="sc-write-line"></div></div>
      <div class="sc-m-box"><h4>5. 结局与主题感悟</h4><div class="sc-write-line"></div><div class="sc-write-line"></div></div>
    </div>`:s=`<div class="sc-burger">
      <div class="sc-b-layer is-bun"><strong>开头点题（中心句）</strong><div class="sc-write-line"></div></div>
      <div class="sc-b-layer"><strong>细节一（看到了什么 / 怎么做的）</strong><div class="sc-write-line"></div></div>
      <div class="sc-b-layer"><strong>细节二（动作、对话或心理变化）</strong><div class="sc-write-line"></div></div>
      <div class="sc-b-layer"><strong>细节三（精彩画面或好词佳句）</strong><div class="sc-write-line"></div></div>
      <div class="sc-b-layer is-bun"><strong>结尾收束（我的感受或收获）</strong><div class="sc-write-line"></div></div>
    </div>
    <div class="sc-draft-title">小试牛刀：把上面的构思连成一段通顺的话</div>
    ${t.grade<=2?`<div class="sc-tian-grid">${Array.from({length:36}).map(()=>it(13,"",!1)).join("")}</div>`:`<table class="sc-essay-tbl">${Array.from({length:8}).map(()=>`<tr>${Array.from({length:20}).map(()=>"<td></td>").join("")}</tr>`).join("")}</table>`}`;const i=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${l(t.title)}</h1>
      <p class="ws-sub">${l(t.volumeLabel)}${t.lessonTitle?` · 对应课文/习作：${l(t.lessonTitle)}`:""}</p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
        <span>课题：<i class="ws-stu-line" style="min-width:40mm"></i></span>
      </div>
    </div>
    ${s}
  </div>`;return T(t.title,i,`
    .sc-fingers { display: flex; flex-direction: column; gap: 4.5mm; }
    .sc-f-row { display: flex; gap: 3.5mm; border: 1.2px solid #94a3b8; border-radius: 3mm; padding: 3.5mm 4mm; }
    .sc-f-badge { width: 16mm; background: #2f5d4e; color: #fff; border-radius: 2.5mm; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1mm; flex: none; }
    .sc-f-badge b { font-size: 14pt; }
    .sc-f-badge span { font-size: 8.5pt; }
    .sc-f-body { flex: 1; }
    .sc-f-title { font-size: 10.5pt; font-weight: 800; color: #1f3a30; margin-bottom: 1.5mm; }
    .sc-f-title small { font-weight: 400; color: #52675f; font-size: 9pt; }
    .sc-write-line { height: 9.5mm; border-bottom: 1px dashed #94a3b8; }
    .sc-mountain-svg { margin: 2mm 0 4mm; padding: 2mm; border: 1px solid #e2e8f0; border-radius: 3mm; background: #fcfdfb; }
    .sc-m-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3.5mm; }
    .sc-m-box { border: 1.2px solid #94a3b8; border-radius: 2.5mm; padding: 3mm 4mm; }
    .sc-m-box.is-peak { grid-column: 1 / -1; border-color: #b8643f; background: #fffaf7; }
    .sc-m-box h4 { margin: 0 0 1.5mm; font-size: 10pt; color: #1f3a30; }
    .sc-burger { display: flex; flex-direction: column; gap: 2.5mm; margin-bottom: 4mm; }
    .sc-b-layer { border: 1.2px solid #94a3b8; border-radius: 2.5mm; padding: 2.2mm 4mm; }
    .sc-b-layer.is-bun { border-color: #2f5d4e; border-radius: 6mm; background: #f8faf8; }
    .sc-b-layer strong { font-size: 9.8pt; color: #1f3a30; }
    .sc-draft-title { font-size: 10pt; font-weight: 700; color: #2f5d4e; margin: 2mm 0; }
    .sc-tian-grid { display: flex; flex-wrap: wrap; gap: 1.5mm; }
    .sc-essay-tbl { width: 100%; border-collapse: collapse; table-layout: fixed; }
    .sc-essay-tbl td { border: 0.7px solid #94a3b8; height: 8.6mm; }
  `,!1)}function qt(t){const s=t.entries.slice(0,10).map((e,o)=>{const r=Math.max(1,Math.min(6,e.phonemes.length||3)),a=Array.from({length:r}).map((m,n)=>{const p=t.hideLetters?"":e.phonemes[n]??"";return`<div class="ek-box"><span class="ek-ph">${l(p)}</span><span class="ek-dot"></span></div>`}).join("");return`<div class="ek-row">
        <div class="ek-meta">
          <span class="ek-no">${o+1}.</span>
          <strong class="ek-zh">${l(e.meaning)}</strong>
          ${e.phonetic&&e.phonetic!=="-"?`<span class="ek-ipa">${l(e.phonetic)}</span>`:""}
        </div>
        <div class="ek-boxes">${a}</div>
        <div class="ek-fourline">
          <div class="fl-top"></div>
          <div class="fl-mid"></div>
          <div class="fl-bot"></div>
        </div>
      </div>`}).join(""),i=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${l(t.title)}</h1>
      <p class="ws-sub">${l(t.unitLabel)} · 听音点圆点切分音素，再在右侧四线三格规范拼写整词</p>
      <div class="ws-stu-bar">
        <span>Class：<i class="ws-stu-line"></i></span>
        <span>Name：<i class="ws-stu-line"></i></span>
      </div>
    </div>
    <div class="ek-list">${s}</div>
  </div>`;return T(t.title,i,`
    .ek-list { display: flex; flex-direction: column; gap: 3.5mm; }
    .ek-row { display: grid; grid-template-columns: 44mm 64mm 1fr; align-items: center; gap: 4mm; padding: 2.5mm 3mm; border: 1px solid #cbd5e1; border-radius: 2.5mm; break-inside: avoid; }
    .ek-meta { display: flex; flex-direction: column; gap: 0.6mm; }
    .ek-no { font-size: 8.5pt; color: #64748b; }
    .ek-zh { font-size: 10.5pt; color: #162b24; }
    .ek-ipa { font-size: 8.5pt; color: #475569; font-family: "Times New Roman", serif; }
    .ek-boxes { display: flex; align-items: center; gap: 1.5mm; }
    .ek-box { width: 10.5mm; height: 12mm; border: 1.4px solid #2f5d4e; border-radius: 1.5mm; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 1mm 0; }
    .ek-ph { font-size: 11pt; font-weight: 700; color: #94a3b8; font-family: "Arial", sans-serif; }
    .ek-dot { width: 2.4mm; height: 2.4mm; border-radius: 50%; border: 1px solid #2f5d4e; }
    .ek-fourline { width: 100%; }
    .fl-top { height: 3mm; border-top: 0.7px solid #64748b; border-bottom: 0.6px dashed #94a3b8; }
    .fl-mid { height: 3.5mm; border-bottom: 0.7px dashed #dc2626; }
    .fl-bot { height: 3mm; border-bottom: 0.7px solid #64748b; }
  `,!1)}function Bt(t){const s={1:[[16,16]],2:[[9,9],[23,23]],3:[[9,9],[16,16],[23,23]],4:[[9,9],[23,9],[9,23],[23,23]],5:[[9,9],[23,9],[16,16],[9,23],[23,23]],6:[[9,8],[23,8],[9,16],[23,16],[9,24],[23,24]]};return`<svg width="28" height="28" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="28" height="28" rx="6" fill="#fff" stroke="#1f3a30" stroke-width="2"/>
    ${(s[t]??s[1]).map(([d,e])=>`<circle cx="${d}" cy="${e}" r="2.7" fill="#1f3a30"/>`).join("")}
  </svg>`}function Kt(t){const s=t.rows.slice(0,6).map(e=>`<tr>
        <td class="rr-die">${Bt(e.die)}</td>
        ${e.cells.slice(0,5).map(o=>`<td class="rr-cell"><div class="rr-txt">${h(o,!1)}</div><div class="rr-chk">○ ○ ○</div></td>`).join("")}
      </tr>`).join(""),i=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${l(t.title)}</h1>
      <p class="ws-sub">${l(t.subtitle)} · ${l(t.ruleHint)}</p>
      <div class="ws-stu-bar">
        <span>玩家 A：<i class="ws-stu-line"></i></span>
        <span>玩家 B：<i class="ws-stu-line"></i></span>
        <span>胜方：<i class="ws-stu-line" style="min-width:20mm"></i></span>
      </div>
    </div>
    <table class="rr-table">${s}</table>
    <div class="rr-foot">玩法：同桌轮流掷骰子，读出或算出对应点数行内尚未涂黑的任意 1 格，答对打勾涂满圆圈，先连成一整行或完成 15 格者获胜！</div>
  </div>`;return T(t.title,i,`
    .rr-table { width: 100%; border-collapse: collapse; table-layout: fixed; }
    .rr-table td { border: 1.3px solid #2f5d4e; text-align: center; vertical-align: middle; height: 24mm; padding: 2mm; }
    .rr-die { width: 18mm; background: #f8faf8; }
    .rr-txt { font-size: 13pt; font-weight: 700; color: #162b24; word-break: break-word; }
    .rr-chk { margin-top: 2mm; font-size: 8.5pt; color: #94a3b8; letter-spacing: 2px; }
    .rr-foot { margin-top: 4mm; font-size: 9.5pt; color: #475569; text-align: center; }
  `,!0)}function Rt(t,s){const i=t.subjectId===3,d=h(t.stem,i,{blankTier:"short"}),e=t.mediaSvg?`<div class="wk-svg">${t.mediaSvg}</div>`:"",o=(t.type==="single"||t.type==="multiple")&&Array.isArray(t.options)&&t.options.length>0?`<div class="wk-opts">${t.options.map((a,m)=>`<span><strong>${String.fromCharCode(65+m)}.</strong> ${h(String(a).replace(/^[A-F][.、．\s]+/,""),i)}</span>`).join("")}</div>`:t.type==="judge"?'<div class="wk-judge">（&emsp;&emsp;）</div>':"",r=t.type==="short_answer"?'<div class="wk-work-box"></div>':"";return`<div class="wk-item">
    <div class="wk-stem"><strong>${s}.</strong> ${d}</div>
    ${e}
    ${o}
    ${r}
  </div>`}function Qt(t){const i=[{badge:"○",heading:"○ 巩固起步",sub:"紧扣本课核心双基，扎实过关",items:t.basic},{badge:"△",heading:"△ 能力进阶",sub:"灵活变式应用，举一反三",items:t.intermediate},{badge:"□",heading:"□ 思维探索",sub:"综合情境建模，启发高阶思考",items:t.challenge}].filter(a=>a.items.length>0),d=i.map(a=>{const m=a.items.map((n,p)=>Rt(n,p+1)).join("");return`<section class="tp-tier">
        <div class="tp-tier-head">
          <span class="tp-badge">${a.badge}</span>
          <strong>${l(a.heading.replace(/^[○△□]\s*/,""))}</strong>
          <span class="tp-tier-sub">${l(a.sub)}</span>
        </div>
        <div class="tp-tier-body">${m}</div>
      </section>`}).join("");let e="";if(t.includeAnswerKey!==!1){const a=i.map(m=>{const n=m.items.map((p,b)=>`<span><strong>${b+1}.</strong> ${h(D(p.answer,p),p.subjectId===3)}</span>`).join("");return`<div class="tp-ans-sec"><div class="tp-ans-h">${l(m.heading)}</div><div class="tp-ans-grid">${n}</div></div>`}).join("");e=`<div class="ws-page page-break">
      <div class="ws-header">
        <h1 class="ws-title">${l(t.title)} · 教师参考答案</h1>
        <p class="ws-sub">${l(t.volumeLabel)} · ${l(t.unitTitle)}</p>
      </div>
      ${a}
    </div>`}const o=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${l(t.title)}</h1>
      <p class="ws-sub">${l(t.volumeLabel)} · ${l(t.unitTitle)} · 隐性分层 ○ / △ / □ 一纸随堂巩固</p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
        <span>自评：☆ ☆ ☆ ☆ ☆</span>
      </div>
    </div>
    ${d}
  </div>${e}`;return T(t.title,o,`
    .tp-tier { margin-bottom: 4.5mm; border: 1.1px solid #cbd5e1; border-radius: 3mm; padding: 3mm 4mm; break-inside: avoid; }
    .tp-tier-head { display: flex; align-items: center; gap: 2.5mm; padding-bottom: 2mm; margin-bottom: 2.5mm; border-bottom: 1px dashed #cbd5e1; }
    .tp-badge { width: 6.5mm; height: 6.5mm; border-radius: 50%; border: 1.4px solid #2f5d4e; color: #2f5d4e; font-weight: 800; font-size: 11pt; display: inline-flex; align-items: center; justify-content: center; }
    .tp-tier-head strong { font-size: 11.5pt; color: #162b24; }
    .tp-tier-sub { font-size: 9pt; color: #64748b; margin-left: auto; }
    .tp-tier-body { display: flex; flex-direction: column; gap: 2.6mm; }
    .wk-item { font-size: 10.5pt; line-height: 1.55; }
    .wk-svg { margin: 2mm 0; max-width: 72mm; }
    .wk-svg svg { max-width: 100%; height: auto; display: block; }
    .wk-opts { display: flex; flex-wrap: wrap; gap: 1.5mm 6mm; margin-top: 1.2mm; padding-left: 4mm; font-size: 10pt; }
    .wk-judge { float: right; font-size: 10pt; color: #475569; }
    .wk-work-box { height: 15mm; margin-top: 1.8mm; border: 0.8px dashed #cbd5e1; border-radius: 2mm; }
    .tp-ans-sec { margin-bottom: 4mm; padding: 3mm; border: 1px solid #e2e8f0; border-radius: 2.5mm; }
    .tp-ans-h { font-size: 10.5pt; font-weight: 700; color: #1f3a30; margin-bottom: 2mm; }
    .tp-ans-grid { display: flex; flex-wrap: wrap; gap: 2mm 6mm; font-size: 9.8pt; line-height: 1.5; }
  `,!1)}function Vt(t){const s=t.questions.slice(0,12),i=[];for(let r=0;r<s.length;r+=6)i.push(s.slice(r,r+6));i.length===0&&i.push([]);const d=i.map((r,a)=>{const m=r.map((n,p)=>{const b=a*6+p+1,g=n.subjectId===3,x=h(n.stem,g,{blankTier:"short"}),w=n.mediaSvg?`<div class="tc-svg">${n.mediaSvg}</div>`:"",S=(n.type==="single"||n.type==="multiple")&&Array.isArray(n.options)&&n.options.length>0?`<div class="tc-opts">${n.options.map((C,M)=>`<span><strong>${String.fromCharCode(65+M)}.</strong> ${h(String(C).replace(/^[A-F][.、．\s]+/,""),g)}</span>`).join("")}</div>`:"";return`<article class="tc-card">
            <div class="tc-card-top">
              <span class="tc-no">任务卡 #${String(b).padStart(2,"0")}</span>
              <span class="tc-unit">${l(t.unitTitle.slice(0,14))}</span>
            </div>
            <div class="tc-stem">${x}</div>
            ${w}
            ${S}
            <div class="tc-ans-line">我的解答：<i class="tc-blank"></i></div>
          </article>`}).join("");return`<div class="ws-page${a>0?" page-break":""}">
        <div class="tc-banner">
          <strong>${l(t.title)}</strong>
          <span>${l(t.volumeLabel)} · 沿虚线裁开即可用于小组轮换 / 抽卡闯关（第 ${a+1} 页）</span>
        </div>
        <div class="tc-grid">${m}</div>
      </div>`}).join("");let e="";if(t.includeAnswerKey!==!1&&s.length>0){const r=s.map((a,m)=>`<div class="tc-key-item"><strong>#${String(m+1).padStart(2,"0")}</strong> ${h(D(a.answer,a),a.subjectId===3)}</div>`).join("");e=`<div class="ws-page page-break">
      <div class="ws-header">
        <h1 class="ws-title">${l(t.title)} · 裁剪答案核对卡</h1>
        <p class="ws-sub">可打印后贴于任务卡背面或作为小组长自查卡</p>
      </div>
      <div class="tc-key-grid">${r}</div>
    </div>`}return T(t.title,d+e,`
    .tc-banner { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 2.5mm; margin-bottom: 3.5mm; border-bottom: 1.2px solid #2f5d4e; font-size: 9.5pt; color: #475569; }
    .tc-banner strong { font-size: 13pt; color: #162b24; }
    .tc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3.5mm; }
    .tc-card { border: 1.2px dashed #64748b; border-radius: 3mm; padding: 3.5mm 4mm; min-height: 82mm; display: flex; flex-direction: column; justify-content: space-between; background: #fff; break-inside: avoid; }
    .tc-card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2mm; padding-bottom: 1.5mm; border-bottom: 1px solid #e2e8f0; }
    .tc-no { background: #2f5d4e; color: #fff; font-weight: 800; font-size: 9pt; padding: 0.8mm 2.5mm; border-radius: 999px; }
    .tc-unit { font-size: 8.5pt; color: #64748b; }
    .tc-stem { font-size: 10.5pt; line-height: 1.5; color: #1a2421; flex: 1; }
    .tc-svg { margin: 1.5mm auto; max-width: 58mm; max-height: 30mm; overflow: hidden; }
    .tc-svg svg { max-width: 100%; max-height: 30mm; height: auto; display: block; margin: 0 auto; }
    .tc-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 1mm 3mm; margin-top: 1.8mm; font-size: 9.5pt; }
    .tc-ans-line { margin-top: 2.5mm; font-size: 9.2pt; color: #475569; display: flex; align-items: flex-end; gap: 2mm; }
    .tc-blank { flex: 1; border-bottom: 0.9px solid #334155; height: 4.5mm; }
    .tc-key-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; }
    .tc-key-item { border: 1px dashed #94a3b8; border-radius: 2mm; padding: 2.5mm 3mm; font-size: 9.8pt; line-height: 1.45; }
    .tc-key-item strong { color: #2f5d4e; margin-right: 1.5mm; }
  `,!1)}function Yt(t,s,i){const d=s.replace(/^第\d+单元[·.\s]*/,"").slice(0,14)||"本单元核心内容";return t===1?[{tag:"字词积累",title:"生字小老师",detail:`挑出「${d}」中最易写错的 4 个生字，标出关键笔画并各组 2 个词。`},{tag:"朗读表达",title:"有声朗读秀",detail:"挑选本课最喜欢的一个自然段，读给家人听并请家人写一句鼓励评语。"},{tag:"图文创意",title:"课文配插画",detail:`为「${d}」画一幅迷你配图，并在图下配 1–2 句课文原句或感悟。`},{tag:"句式仿写",title:"妙句小模仿",detail:"找出一句精彩的比喻/拟人或排比句，照样子写 2 个生活新句子。"},{tag:"核心任务",title:"单元知识过关卡",detail:`准确默写或口述「${d}」核心字词与重点句子（中心起步格）。`,isCenter:!0},{tag:"思维整理",title:"人物/事件脉络",detail:"用“起因→经过→结果”三步把本单元故事讲给同伴或家长听。"},{tag:"生活联结",title:"生活中的语文",detail:"在街牌、包装盒或课外书里寻找 3 个本单元学过的词语并摘抄。"},{tag:"提问探究",title:"我是小考官",detail:`围绕「${d}」自己编出 2 道选择题或判断题，明天考考同桌。`},{tag:"阅读延伸",title:"好书微推荐",detail:"读一篇与本单元主题相关的课外短文，记录 1 个好词和 1 句收获。"}]:t===2?[{tag:"口算提速",title:"2 分钟速算打卡",detail:i<=2?"完成 10 道本单元口算题并和家长口头核对。":"完成 12 道本单元口算或估算题，记录用时与全对次数。"},{tag:"动手操作",title:"生活量一量/摆一摆",detail:`找身边实物动手操作，用图画记录与「${d}」有关的数学发现。`},{tag:"画图说理",title:"一图讲清一道题",detail:"挑 1 道易错应用题，画出示意图或线段图并给家人讲清每一步算理。"},{tag:"错题门诊",title:"寻找错题小陷阱",detail:"从近期作业挑 1 道错题，红笔圈出错因并重新做对一遍。"},{tag:"核心任务",title:"单元核心例题演练",detail:`独立完成「${d}」的 3 道核心基础题并工整验算（中心起步格）。`,isCenter:!0},{tag:"创编题目",title:"小小命题员",detail:`结合超市购物或校园活动，编 1 道与「${d}」有关的数学题并附答案。`},{tag:"规律观察",title:"数字/图形侦探",detail:"把本单元的一组算式或图形排成一排，写出你发现的 1 条规律。"},{tag:"口头表达",title:"1 分钟数学微讲堂",detail:`用“先算……再算……所以……”向家人讲明白「${d}」的方法。`},{tag:"思维拓展",title:"一题多解挑战",detail:"选 1 道综合题，尝试用两种不同的计算或思考方法得出同样答案。"}]:[{tag:"词汇认读",title:"Word Flashcard",detail:`大声朗读「${d}」全部核心单词 3 遍，并用手指指读拼写。`},{tag:"书写规范",title:"四线三格书法家",detail:"在四线三格中工整抄写 5 个核心单词和 1 个单元主打句型。"},{tag:"情景配音",title:"Dialogue Actor",detail:"分角色朗读课本对话 2 遍，注意问句升调与礼貌停顿。"},{tag:"图文词卡",title:"Draw & Label",detail:`画 3 样与「${d}」相关的物品或场景，并用英文准确标注名称。`},{tag:"核心任务",title:"Key Sentences Check",detail:`流畅说出并默写「${d}」2 组核心问答句（中心起步格）。`,isCenter:!0},{tag:"自然拼读",title:"Phonics Hunter",detail:"找出 4 个含有本单元字母组合发音的单词，划出相同发音部分。"},{tag:"家庭采访",title:"Mini Interview",detail:"用本单元核心问句采访一位家人，并记录下对方的英文回答。"},{tag:"趣味创编",title:"Mini Chant",detail:"把本单元 4 个新词编成一句有节奏的英文小歌谣并拍手读出来。"},{tag:"自我挑战",title:"3-Sentence Story",detail:`围绕「${d}」用英文写出或说出 3 句连贯的自我介绍或小短文。`}]}function Zt(t){const i=t.cells.slice(0,9).map((o,r)=>`<div class="cb-cell${o.isCenter||r===4?" is-center":""}">
        <div class="cb-top">
          <span class="cb-tag">${l(o.tag)}</span>
          <span class="cb-chk">□ 已完成</span>
        </div>
        <div class="cb-title">${l(o.title)}</div>
        <div class="cb-detail">${l(o.detail)}</div>
        <div class="cb-sign">日期：____月____日&emsp;星级：☆☆☆</div>
      </div>`).join(""),d=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${l(t.title)}</h1>
      <p class="ws-sub">${l(t.volumeLabel)} · ${l(t.unitTitle)} · 从中心起步格出发，横/竖/斜连成三格即达成弹性作业目标</p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
        <span>家长确认：<i class="ws-stu-line" style="min-width:22mm"></i></span>
      </div>
    </div>
    <div class="cb-grid">${i}</div>
    <div class="cb-foot">弹性自主说明：请先完成正中央「核心起步格」，再任选同一直线上的另外 2 格完成并在右上角打勾；学有余力欢迎挑战更多格子！</div>
  </div>`;return T(t.title,d,`
    .cb-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3.5mm; margin-top: 2mm; }
    .cb-cell { border: 1.3px solid #2f5d4e; border-radius: 3mm; padding: 3.5mm; min-height: 68mm; display: flex; flex-direction: column; justify-content: space-between; background: #fff; break-inside: avoid; }
    .cb-cell.is-center { background: #fbf6e8; border: 2px solid #b88628; }
    .cb-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2mm; }
    .cb-tag { font-size: 8.5pt; font-weight: 700; color: #2f5d4e; background: #ebf3ef; padding: 0.6mm 2mm; border-radius: 999px; }
    .cb-cell.is-center .cb-tag { background: #c99a3b; color: #fff; }
    .cb-chk { font-size: 8.5pt; color: #64748b; }
    .cb-title { font-size: 11.5pt; font-weight: 800; color: #162b24; margin-bottom: 1.5mm; }
    .cb-detail { font-size: 9.6pt; line-height: 1.55; color: #334155; flex: 1; }
    .cb-sign { margin-top: 2.5mm; padding-top: 1.5mm; border-top: 0.7px dashed #cbd5e1; font-size: 8.4pt; color: #64748b; }
    .cb-foot { margin-top: 4mm; text-align: center; font-size: 9.4pt; color: #475569; background: #f8faf8; padding: 2.2mm 3mm; border-radius: 2mm; border: 1px solid #d5e2dc; }
  `,!1)}function Jt(t){const s=o=>{const r=t.steps.slice(0,4).map((n,p)=>`<li><span class="ac-num">${p+1}</span><span>${h(n,!1)}</span></li>`).join(""),a=t.examples.slice(0,o?2:3).map(n=>`<div class="ac-ex">
          <div class="ac-ex-q">${h(n.prompt,!1)}</div>
          <div class="ac-ex-a">${h(n.detail,!1)}</div>
        </div>`).join(""),m=t.pitfalls.slice(0,3).map(n=>`<li>${h(n,!1)}</li>`).join("");return`<section class="ac-card${o?" is-a5":""}">
      <div class="ac-head">
        <div class="ac-kicker">${l(t.volumeLabel)} · 知识锚图</div>
        <h2 class="ac-title">${l(t.title)}</h2>
        <div class="ac-unit">${l(t.unitTitle)}</div>
      </div>
      <div class="ac-rule-box">
        <div class="ac-sec-label">核心口诀 / 规律</div>
        <div class="ac-rule-txt">${h(t.keyRule,!1)}</div>
      </div>
      <div class="ac-box">
        <div class="ac-sec-label">解题 / 运用步骤</div>
        <ol class="ac-steps">${r}</ol>
      </div>
      <div class="ac-box">
        <div class="ac-sec-label">课堂典例示范</div>
        <div class="ac-ex-list">${a}</div>
      </div>
      <div class="ac-pit-box">
        <div class="ac-sec-label">易错避坑提醒</div>
        <ul class="ac-pits">${m}</ul>
      </div>
    </section>`},i=t.mode==="notebook_a5_2up",d=i?`<div class="ws-page"><div class="ac-2up">${s(!0)}<div class="ac-cut"><span>沿虚线裁切 · 粘贴至课堂笔记本</span></div>${s(!0)}</div></div>`:`<div class="ws-page">${s(!1)}</div>`;return T(t.title,d,`
    .ac-2up { display: grid; grid-template-columns: 1fr 9mm 1fr; align-items: stretch; gap: 0; min-height: 184mm; }
    .ac-cut { position: relative; display: flex; align-items: center; justify-content: center; }
    .ac-cut::before { content: ""; position: absolute; top: 0; bottom: 0; left: 50%; border-left: 1.2px dashed #64748b; }
    .ac-cut span { position: relative; writing-mode: vertical-rl; font-size: 8.2pt; color: #64748b; background: #fff; padding: 2.5mm 0.8mm; letter-spacing: 0.12em; }
    .ac-card { border: 2px solid #1f3a30; border-radius: 4mm; padding: 6mm; display: flex; flex-direction: column; gap: 4.5mm; background: #fffdf8; min-height: 266mm; }
    .ac-card.is-a5 { padding: 4mm; gap: 2.8mm; min-height: 184mm; border-width: 1.5px; }
    .ac-head { text-align: center; padding-bottom: 3mm; border-bottom: 1.8px solid #c99a3b; }
    .ac-kicker { font-size: 9.5pt; font-weight: 700; color: #2f5d4e; letter-spacing: 0.08em; }
    .ac-title { margin: 1.5mm 0 1mm; font-size: 20pt; color: #162b24; }
    .ac-card.is-a5 .ac-title { font-size: 13.5pt; }
    .ac-unit { font-size: 10.5pt; color: #5b6e66; }
    .ac-card.is-a5 .ac-unit { font-size: 8.8pt; }
    .ac-sec-label { font-size: 10pt; font-weight: 800; color: #2f5d4e; margin-bottom: 1.8mm; letter-spacing: 0.04em; }
    .ac-card.is-a5 .ac-sec-label { font-size: 8.8pt; margin-bottom: 1mm; }
    .ac-rule-box { background: #ebf3ef; border-left: 4px solid #2f5d4e; border-radius: 2mm; padding: 3.5mm 4mm; }
    .ac-card.is-a5 .ac-rule-box { padding: 2.2mm 3mm; }
    .ac-rule-txt { font-size: 13pt; font-weight: 700; line-height: 1.6; color: #162b24; }
    .ac-card.is-a5 .ac-rule-txt { font-size: 9.8pt; line-height: 1.45; }
    .ac-box { border: 1px solid #d5cab5; border-radius: 2.5mm; padding: 3.5mm 4mm; background: #fff; }
    .ac-card.is-a5 .ac-box { padding: 2.2mm 3mm; }
    .ac-steps { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2.2mm; }
    .ac-steps li { display: flex; align-items: flex-start; gap: 2.5mm; font-size: 11.2pt; line-height: 1.55; }
    .ac-card.is-a5 .ac-steps li { font-size: 9pt; line-height: 1.42; gap: 1.8mm; }
    .ac-num { flex: none; width: 5.5mm; height: 5.5mm; border-radius: 50%; background: #2f5d4e; color: #fff; font-weight: 800; font-size: 9pt; display: inline-flex; align-items: center; justify-content: center; margin-top: 0.5mm; }
    .ac-card.is-a5 .ac-num { width: 4.5mm; height: 4.5mm; font-size: 8pt; }
    .ac-ex-list { display: flex; flex-direction: column; gap: 2.5mm; }
    .ac-ex { padding: 2mm 2.8mm; background: #faf7f0; border-radius: 2mm; border: 0.8px solid #e4dac7; }
    .ac-ex-q { font-size: 10.8pt; font-weight: 700; color: #162b24; }
    .ac-ex-a { font-size: 10pt; color: #2f5d4e; margin-top: 1mm; }
    .ac-card.is-a5 .ac-ex-q { font-size: 8.8pt; }
    .ac-card.is-a5 .ac-ex-a { font-size: 8.4pt; }
    .ac-pit-box { background: #fff7ed; border: 1px solid #f0c99a; border-radius: 2.5mm; padding: 3mm 4mm; margin-top: auto; }
    .ac-card.is-a5 .ac-pit-box { padding: 2mm 3mm; }
    .ac-pit-box .ac-sec-label { color: #9a3412; }
    .ac-pits { margin: 0; padding-left: 5mm; font-size: 10.5pt; line-height: 1.55; color: #7c2d12; }
    .ac-card.is-a5 .ac-pits { font-size: 8.6pt; line-height: 1.4; }
  `,i)}function Xt(t){const s=()=>{const e=t.askPrompts.slice(0,3).map((o,r)=>`<div class="pm-qa">
          <div class="pm-q"><strong>提问 ${r+1}：</strong>${h(o.question,!1)}</div>
          <div class="pm-a">核对要点：${h(o.checkHint,!1)}</div>
        </div>`).join("");return`<article class="pm-card">
      <div class="pm-head">
        <span class="pm-badge">家校伴学 · 5 分钟</span>
        <h2>${l(t.title)}</h2>
        <div class="pm-sub">${l(t.volumeLabel)} · ${l(t.unitTitle)}</div>
      </div>
      <div class="pm-block">
        <div class="pm-label">一、本课学习目标（家长一看就懂）</div>
        <p class="pm-p">${l(t.goalSummary)}</p>
      </div>
      <div class="pm-block">
        <div class="pm-label">二、居家 3 句口头抽查话术</div>
        ${e}
      </div>
      <div class="pm-warn">
        <strong>三、最容易出错的小提醒：</strong>${l(t.pitfallTip)}
      </div>
      <div class="pm-block">
        <div class="pm-label">四、2 分钟亲子小互动</div>
        <p class="pm-p">${l(t.homeActivity)}</p>
      </div>
      <div class="pm-sign">
        <span>学生姓名：________</span>
        <span>伴学评价：□ 很熟练 □ 需再练</span>
        <span>家长签字：________</span>
      </div>
    </article>`},i=`<div class="ws-page">
    <div class="pm-wrap">
      ${s()}
      <div class="pm-cut"><span>沿虚线一裁两份 · 每生一张夹入联系本</span></div>
      ${s()}
    </div>
  </div>`;return T(t.title,i,`
    .pm-wrap { display: flex; flex-direction: column; gap: 0; }
    .pm-card { border: 1.4px solid #2f5d4e; border-radius: 3.5mm; padding: 4.5mm 5.5mm; background: #fffdf9; min-height: 126mm; display: flex; flex-direction: column; justify-content: space-between; break-inside: avoid; }
    .pm-cut { height: 10mm; display: flex; align-items: center; justify-content: center; position: relative; }
    .pm-cut::before { content: ""; position: absolute; left: 0; right: 0; top: 50%; border-top: 1.2px dashed #64748b; }
    .pm-cut span { position: relative; background: #fff; padding: 0 3mm; font-size: 8.5pt; color: #64748b; }
    .pm-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2mm; padding-bottom: 2mm; border-bottom: 1.2px solid #d5cab5; }
    .pm-badge { background: #2f5d4e; color: #fff; font-size: 8.5pt; font-weight: 700; padding: 0.6mm 2.2mm; border-radius: 999px; }
    .pm-head h2 { margin: 0; font-size: 12.5pt; color: #162b24; }
    .pm-sub { margin-left: auto; font-size: 8.8pt; color: #64748b; }
    .pm-block { margin-top: 2.2mm; }
    .pm-label { font-size: 9.5pt; font-weight: 800; color: #1f3a30; margin-bottom: 1mm; }
    .pm-p { margin: 0; font-size: 9.4pt; line-height: 1.5; color: #334155; }
    .pm-qa { padding: 1.5mm 2.5mm; background: #f8faf8; border-left: 2.5px solid #2f5d4e; margin-bottom: 1.5mm; border-radius: 1.5mm; }
    .pm-q { font-size: 9.4pt; color: #162b24; }
    .pm-a { font-size: 8.8pt; color: #475569; margin-top: 0.6mm; }
    .pm-warn { margin-top: 2mm; padding: 2mm 3mm; background: #fff7ed; border: 0.9px solid #f0c99a; border-radius: 2mm; font-size: 9pt; color: #9a3412; line-height: 1.45; }
    .pm-sign { margin-top: 2.5mm; padding-top: 2mm; border-top: 0.9px dashed #cbd5e1; display: flex; justify-content: space-between; font-size: 9pt; color: #334155; }
  `,!1)}function Ft(t){const s=new Set,i=[];for(const n of t){const p=String(n.have??"").trim(),b=String(n.ask??"").trim();if(!p||!b)continue;const g=p.toLowerCase();s.has(g)||(s.add(g),i.push({have:p,ask:b}))}if(i.length<2)return{cards:[],isClosedLoop:!1};const d=i.length,e=i.map((n,p)=>{const b=i[(p+1)%d];return{cardNo:p+1,haveText:n.have,askText:b.ask,nextHaveText:b.have}}),o=new Set,r=new Map;e.forEach((n,p)=>r.set(n.haveText.toLowerCase(),p));let a=0;for(let n=0;n<d&&!o.has(a);n+=1){o.add(a);const p=r.get(e[a].nextHaveText.toLowerCase());if(p===void 0)break;a=p}const m=o.size===d&&a===0;return{cards:e,isClosedLoop:m}}function te(t){const{cards:s}=Ft(t.pairs),i=[];for(let r=0;r<s.length;r+=8)i.push(s.slice(r,r+8));i.length===0&&i.push([]);const d=i.map((r,a)=>{const m=r.map(n=>`<article class="rc-card">
            <div class="rc-top">
              <span class="rc-id">接龙卡 #${String(n.cardNo).padStart(2,"0")}</span>
              <span class="rc-total">共 ${s.length} 张闭环</span>
            </div>
            <div class="rc-have">
              <div class="rc-lbl">我有：</div>
              <div class="rc-val">${h(n.haveText,!1)}</div>
            </div>
            <div class="rc-ask">
              <div class="rc-lbl">谁有：</div>
              <div class="rc-val-ask">${h(n.askText,!1)}</div>
            </div>
          </article>`).join("");return`<div class="ws-page${a>0?" page-break":""}">
        <div class="rc-banner">
          <strong>${l(t.title)}</strong>
          <span>${l(t.volumeLabel)} · ${l(t.unitTitle)} · 沿虚线裁开全班发牌（第 ${a+1}/${i.length} 页）</span>
        </div>
        <div class="rc-grid">${m}</div>
      </div>`}).join("");let e="";if(t.includeMasterOrder!==!1&&s.length>0){const r=s.map(a=>`<tr>
          <td>#${String(a.cardNo).padStart(2,"0")}</td>
          <td>${h(a.haveText,!1)}</td>
          <td>${h(a.askText,!1)}</td>
          <td>→ #${String(a.cardNo%s.length+1).padStart(2,"0")}（${h(a.nextHaveText,!1)}）</td>
        </tr>`).join("");e=`<div class="ws-page page-break">
      <div class="ws-header">
        <h1 class="ws-title">${l(t.title)} · 教师接龙顺序总控表</h1>
        <p class="ws-sub">任意一张卡牌均可作为起点，完整接龙一圈共 ${s.length} 步后精准回到起牌同学</p>
      </div>
      <table class="rc-master">
        <thead><tr><th style="width:14%">卡号</th><th style="width:26%">我有（答案）</th><th style="width:32%">谁有（提问线索）</th><th style="width:28%">下一位接棒</th></tr></thead>
        <tbody>${r}</tbody>
      </table>
    </div>`}return T(t.title,d+e,`
    .rc-banner { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 2.5mm; margin-bottom: 3mm; border-bottom: 1.2px solid #2f5d4e; font-size: 9.2pt; color: #475569; }
    .rc-banner strong { font-size: 12.5pt; color: #162b24; }
    .rc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; }
    .rc-card { border: 1.2px dashed #475569; border-radius: 3mm; padding: 3.2mm 4mm; min-height: 61mm; display: flex; flex-direction: column; justify-content: space-between; background: #fff; break-inside: avoid; }
    .rc-top { display: flex; justify-content: space-between; font-size: 8.4pt; color: #64748b; padding-bottom: 1.2mm; border-bottom: 0.8px solid #e2e8f0; }
    .rc-id { font-weight: 800; color: #2f5d4e; }
    .rc-have { background: #ebf3ef; border-radius: 2mm; padding: 2mm 3mm; text-align: center; }
    .rc-ask { background: #fbf6e8; border-radius: 2mm; padding: 2mm 3mm; text-align: center; border: 0.8px solid #e5d2a7; }
    .rc-lbl { font-size: 8.5pt; font-weight: 700; color: #475569; margin-bottom: 0.8mm; }
    .rc-val { font-size: 13pt; font-weight: 800; color: #162b24; }
    .rc-val-ask { font-size: 10.5pt; font-weight: 700; color: #7c4a12; }
    .rc-master { width: 100%; border-collapse: collapse; font-size: 9.2pt; }
    .rc-master th, .rc-master td { border: 0.9px solid #cbd5e1; padding: 1.8mm 2.5mm; text-align: left; }
    .rc-master th { background: #ebf3ef; color: #162b24; font-weight: 700; }
  `,!1)}async function ee(t,s){const i=s.trim();if(!i)return t instanceof Uint8Array?t:new Uint8Array(t);const{PDFDocument:d,rgb:e,degrees:o}=await Ht(async()=>{const{PDFDocument:g,rgb:x,degrees:w}=await import("./vendor-pdflib-CvVMLHc1.js");return{PDFDocument:g,rgb:x,degrees:w}},__vite__mapDeps([0,1]),import.meta.url),r=await d.load(t),a=document.createElement("canvas");a.width=760,a.height=180;const m=a.getContext("2d");if(!m)return r.save();m.clearRect(0,0,a.width,a.height),m.font='600 44px "PingFang SC", "Microsoft YaHei", sans-serif',m.fillStyle="rgba(47, 93, 78, 0.14)",m.textAlign="center",m.textBaseline="middle",m.fillText(i,a.width/2,a.height/2);const n=a.toDataURL("image/png"),p=Uint8Array.from(atob(n.split(",")[1]??""),g=>g.charCodeAt(0)),b=await r.embedPng(p);for(const g of r.getPages()){const{width:x,height:w}=g.getSize(),S=Math.min(x*.72,360),C=S/a.width*a.height;g.drawImage(b,{x:(x-S)/2,y:(w-C)/2,width:S,height:C,rotate:o(24),opacity:.85}),g.drawText("",{x:0,y:0,size:1,color:e(.2,.3,.25)})}return r.save()}async function se(t){if(typeof window>"u"||typeof document>"u")return null;const s=t.trim();if(!s.startsWith("<svg"))return null;const i=s.includes("xmlns=")?s:s.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"'),d=new Blob([i],{type:"image/svg+xml;charset=utf-8"}),e=URL.createObjectURL(d);try{const o=await new Promise((w,S)=>{const C=new Image;C.onload=()=>w(C),C.onerror=()=>S(new Error("svg load failed")),C.src=e}),r=Math.max(80,Math.min(720,Math.round(o.naturalWidth||320))),a=Math.max(60,Math.min(540,Math.round(o.naturalHeight||200))),m=2,n=document.createElement("canvas");n.width=r*m,n.height=a*m;const p=n.getContext("2d");if(!p)return null;p.fillStyle="#ffffff",p.fillRect(0,0,n.width,n.height),p.scale(m,m),p.drawImage(o,0,0,r,a);const g=n.toDataURL("image/png").split(",")[1]??"";return{bytes:Uint8Array.from(atob(g),w=>w.charCodeAt(0)),widthPx:r,heightPx:a}}catch{return null}finally{URL.revokeObjectURL(e)}}export{se as a,Et as b,Ut as c,Wt as d,Gt as e,Ot as f,qt as g,Kt as h,It as i,Qt as j,Vt as k,Zt as l,Yt as m,Jt as n,Xt as o,Ft as p,te as q,Nt as r,ee as s};
