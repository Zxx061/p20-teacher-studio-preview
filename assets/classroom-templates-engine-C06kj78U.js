import{N as R,O as H}from"./index-BR7BbFnz.js";import"./vendor-ui-CSXsUT1N.js";import"./vendor-static-store-Fi0aAjuU.js";const F={gold:{primary:"#9e6b1d",secondary:"#d4a13f",softBg:"#fdfaf2",border:"#c99a3b",label:"暖金经典"},jade:{primary:"#1f4d3f",secondary:"#2f6f5b",softBg:"#f4faf7",border:"#2f5d4e",label:"叶绿清雅"},crimson:{primary:"#9f2323",secondary:"#d14338",softBg:"#fff8f6",border:"#c83b32",label:"丹红喜庆"},sky:{primary:"#1e4e79",secondary:"#3a7ca5",softBg:"#f4f9fd",border:"#326b96",label:"晴空蔚蓝"},ink:{primary:"#1e293b",secondary:"#475569",softBg:"#f8fafc",border:"#334155",label:"墨韵素雅"}};function d(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function z(t,e){const s=F[t??"jade"]??F.jade;if(e&&/^#[0-9a-fA-F]{3,8}$/.test(e.trim())){const o=e.trim();return{...s,primary:o,border:o}}return s}function I(t){let e=t>>>0;return()=>{e|=0,e=e+1831565813|0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function B(t){return t!=null&&t.trim()?t.split(/[\n,，、;；]+/).map(e=>e.trim()).filter(Boolean):[]}function C(t,e,s,o){const f=o?"297mm":"210mm",l=o?"210mm":"297mm";return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${d(t)}</title>
<style>
  @page { size: ${f} ${l}; margin: 0; }
  ${R}
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    width: ${f};
    background: #fff;
    color: #162420;
    font-family: ${H}, "Noto Serif SC", "Songti SC", "PingFang SC", "Microsoft YaHei", serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .ws-page {
    width: ${f};
    height: ${l};
    padding: ${o?"10mm 13mm":"11mm 13mm"};
    background: #fff;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
  }
  .ws-page:last-child { page-break-after: auto; break-after: auto; }
  ${s}
</style>
</head>
<body>${e.map(h=>`<div class="ws-page">${h}</div>`).join("")}</body>
</html>`}function T(t){var v,m,b,w,S,r,i,g;const e=z(t.theme??"gold",t.lineColor),s=t.orientation!=="portrait",o=((v=t.title)==null?void 0:v.trim())||"荣誉证书",f=((m=t.awardTitle)==null?void 0:m.trim())||"学习之星",l=((b=t.reason)==null?void 0:b.trim())||"在本学期课堂学习与实践活动中，勤奋钻研、积极思考、表现优异，特发此状，以资鼓励！",h=((w=t.school)==null?void 0:w.trim())||"阳光实验小学",u=((S=t.className)==null?void 0:S.trim())||"",c=((r=t.dateText)==null?void 0:r.trim())||(()=>{const a=new Date;return`${a.getFullYear()} 年 ${a.getMonth()+1} 月 ${a.getDate()} 日`})(),n=[];if((i=t.batchRecipients)!=null&&i.trim())for(const a of t.batchRecipients.split(/\n+/)){const k=a.trim();if(!k)continue;const[_,j]=k.split(/[,，\t]+/).map(M=>M.trim());_&&n.push({name:_,award:j||f})}n.length===0&&n.push({name:((g=t.recipientName)==null?void 0:g.trim())||"林小语",award:f});const p=a=>`<svg class="cert-corner c-${a}" viewBox="0 0 60 60" width="44" height="44" aria-hidden="true">
      <g transform="rotate(${a} 30 30)">
        <path d="M 4 4 L 54 4 L 54 10 L 10 10 L 10 54 L 4 54 Z" fill="${e.border}" opacity="0.9"/>
        <path d="M 14 14 L 42 14 M 14 14 L 14 42" stroke="${e.secondary}" stroke-width="2" fill="none"/>
        <circle cx="22" cy="22" r="3" fill="${e.secondary}"/>
      </g>
    </svg>`,P=`<svg class="cert-emblem" viewBox="0 0 90 90" width="66" height="66" aria-hidden="true">
    <circle cx="45" cy="45" r="34" fill="${e.softBg}" stroke="${e.border}" stroke-width="2.6"/>
    <circle cx="45" cy="45" r="28" fill="none" stroke="${e.secondary}" stroke-width="1.2" stroke-dasharray="3,2"/>
    <polygon points="45,21 51,37 68,37 54,47 59,63 45,53 31,63 36,47 22,37 39,37" fill="${e.border}"/>
  </svg>`,x=n.map(a=>{const k=u?`${d(u)} `:"";return`<div class="cert-frame" style="background:${e.softBg};border-color:${e.border}">
      <div class="cert-inner" style="border-color:${e.secondary}">
        ${p(0)}${p(90)}${p(180)}${p(270)}
        <div class="cert-top">
          ${P}
          <h1 class="cert-heading" style="color:${e.primary}">${d(o)}</h1>
          <div class="cert-sub-ribbon" style="background:${e.primary}">HONOR CERTIFICATE</div>
        </div>
        <div class="cert-body">
          <div class="cert-salute">
            <span class="cert-name" style="border-bottom-color:${e.border}">${k}${d(a.name)}</span>
            <span>同学：</span>
          </div>
          <p class="cert-reason">${d(l)}</p>
          <div class="cert-award-box" style="border-color:${e.border};color:${e.primary}">
            荣获「<strong>${d(a.award)}</strong>」称号
          </div>
        </div>
        <div class="cert-footer">
          <div class="cert-sign-col">
            <div class="cert-school">${d(h)}</div>
            <div class="cert-date">${d(c)}</div>
          </div>
        </div>
      </div>
    </div>`}),$=`
    .cert-frame { width: 100%; height: 100%; border: 3.5pt solid; padding: 4.5mm; border-radius: 3mm; }
    .cert-inner { position: relative; width: 100%; height: 100%; border: 1.2pt solid; padding: ${s?"10mm 18mm":"16mm 14mm"}; display: flex; flex-direction: column; justify-content: space-between; background: #fffefb; }
    .cert-corner { position: absolute; pointer-events: none; }
    .c-0 { top: 4mm; left: 4mm; }
    .c-90 { top: 4mm; right: 4mm; }
    .c-180 { bottom: 4mm; right: 4mm; }
    .c-270 { bottom: 4mm; left: 4mm; }
    .cert-top { text-align: center; }
    .cert-emblem { display: block; margin: 0 auto 2mm; }
    .cert-heading { margin: 0; font-size: ${s?"32pt":"28pt"}; font-weight: 800; letter-spacing: 0.28em; text-indent: 0.28em; }
    .cert-sub-ribbon { display: inline-block; margin-top: 2.5mm; padding: 1mm 6mm; border-radius: 99px; color: #fff; font-family: "PingFang SC", sans-serif; font-size: 8.5pt; font-weight: 700; letter-spacing: 0.22em; }
    .cert-body { margin: auto 0; padding: 4mm 4mm; }
    .cert-salute { font-size: ${s?"17pt":"16pt"}; font-weight: 700; color: #162420; margin-bottom: 5mm; }
    .cert-name { display: inline-block; min-width: 48mm; text-align: center; border-bottom: 1.4pt solid; padding: 0 6mm 1mm; margin-right: 3mm; font-size: ${s?"21pt":"19pt"}; }
    .cert-reason { margin: 0; font-size: ${s?"13.8pt":"13.4pt"}; line-height: 2.05; text-indent: 2em; color: #1f2937; }
    .cert-award-box { margin: 7mm auto 0; width: fit-content; padding: 2.8mm 10mm; border: 1.4pt dashed; border-radius: 2.5mm; font-size: ${s?"16.5pt":"15pt"}; background: #fffdf7; letter-spacing: 0.08em; }
    .cert-footer { display: flex; justify-content: flex-end; padding-right: 6mm; }
    .cert-sign-col { text-align: center; min-width: 58mm; }
    .cert-school { font-size: 14pt; font-weight: 700; color: #162420; letter-spacing: 0.1em; }
    .cert-date { margin-top: 2.5mm; font-size: 12pt; color: #475569; }
  `,y=n.length>1?`${o}（批量 ${n.length} 人）`:`${o}_${n[0].name}`;return{html:C(y,x,$,s),title:y,landscape:s}}const O=[["语文","数学","语文","数学","语文","阅读"],["数学","语文","英语","语文","数学","实践"],["英语","体育","数学","道德法治","英语","美术"],["科学","音乐","美术","体育","科学","体育"],["语文","劳动","科学","英语","班会","自习"],["体育","阅读","音乐","美术","综合实践","自习"],["社团","社团","托管","托管","阅读","自习"]],D=["08:10–08:50","09:00–09:40","10:05–10:45","10:55–11:35","14:00–14:40","14:50–15:30","15:40–16:20","16:30–17:10"];function Y(t){var x,$,y,v;const e=z(t.theme??"jade",t.lineColor),s=t.days===6?6:5,o=Math.min(8,Math.max(4,Math.trunc(t.periods??6))),f=t.fillMode??"blank",l=t.showTimeAndLunch!==!1,h=((x=t.title)==null?void 0:x.trim())||`${($=t.className)!=null&&$.trim()?`${t.className.trim()} `:""}班级课程表`,u=["星期一","星期二","星期三","星期四","星期五","星期六"].slice(0,s),c=(t.customCourses??"").split(/\n+/).map(m=>m.split(/[,，\t|]+/).map(b=>b.trim())),n=[];for(let m=0;m<o;m+=1){l&&m===4&&n.push(`<tr class="sch-lunch"><td colspan="${s+(l?2:1)}" style="background:${e.softBg};color:${e.primary}">午　休　与　午　读　时　间（11:35 – 14:00）</td></tr>`);const b=Array.from({length:s},(S,r)=>{var g,a;let i="";return f==="sample"?i=((g=O[m])==null?void 0:g[r])??"":f==="custom"&&(i=((a=c[m])==null?void 0:a[r])??""),`<td>${d(i)}</td>`}).join(""),w=l?`<td class="sch-time">${D[m]??""}</td>`:"";n.push(`<tr><td class="sch-no" style="color:${e.primary}">第 ${m+1} 节</td>${w}${b}</tr>`)}const p=`<div class="sch-wrap">
    <div class="sch-head" style="border-bottom-color:${e.border}">
      <h1 style="color:${e.primary}">${d(h)}</h1>
      <div class="sch-meta">
        <span>学校：${(y=t.school)!=null&&y.trim()?d(t.school.trim()):"____________"}</span>
        <span>班级：${(v=t.className)!=null&&v.trim()?d(t.className.trim()):"________"}</span>
        <span>姓名：____________</span>
        <span>学期：____ 年 第 __ 学期</span>
      </div>
    </div>
    <table class="sch-table" style="--sch-border:${e.border}">
      <thead>
        <tr style="background:${e.primary};color:#fff">
          <th style="width:12%">节次</th>
          ${l?'<th style="width:15%">时间</th>':""}
          ${u.map(m=>`<th>${m}</th>`).join("")}
        </tr>
      </thead>
      <tbody>${n.join("")}</tbody>
    </table>
    <div class="sch-foot">温馨提示：每日睡前对照课程表整理书包，带齐课本、作业本与文具。</div>
  </div>`;return{html:C(h,[p],`
    .sch-wrap { height: 100%; display: flex; flex-direction: column; }
    .sch-head { text-align: center; padding-bottom: 3.5mm; margin-bottom: 4.5mm; border-bottom: 1.6pt solid; }
    .sch-head h1 { margin: 0; font-size: 20pt; font-weight: 800; letter-spacing: 0.1em; }
    .sch-meta { margin-top: 2.5mm; display: flex; justify-content: center; gap: 14mm; font-family: "PingFang SC", sans-serif; font-size: 10pt; color: #334155; }
    .sch-table { width: 100%; flex: 1; border-collapse: collapse; table-layout: fixed; }
    .sch-table th, .sch-table td { border: 1pt solid var(--sch-border); text-align: center; vertical-align: middle; font-size: 13pt; }
    .sch-table th { height: 12mm; font-family: "PingFang SC", sans-serif; font-size: 11.5pt; font-weight: 700; }
    .sch-no { font-weight: 700; font-family: "PingFang SC", sans-serif; font-size: 11pt !important; background: #fbfdfb; }
    .sch-time { font-family: "PingFang SC", sans-serif; font-size: 9.5pt !important; color: #475569; }
    .sch-lunch td { height: 10mm; font-family: "PingFang SC", sans-serif; font-size: 10.5pt !important; font-weight: 700; letter-spacing: 0.16em; }
    .sch-foot { margin-top: 3.5mm; text-align: right; font-family: "PingFang SC", sans-serif; font-size: 9pt; color: #64748b; }
  `,!0),title:h,landscape:!0}}function K(t){var b,w,S;const e=z(t.theme??"jade",t.lineColor),s=Math.min(8,Math.max(3,Math.trunc(t.rows??5))),o=Math.min(10,Math.max(4,Math.trunc(t.cols??6))),f=t.aislePattern??"pairs",l=t.podiumPosition??"top",h=t.showNumber!==!1,u=((b=t.title)==null?void 0:b.trim())||`${(w=t.className)!=null&&w.trim()?`${t.className.trim()} `:""}班级座位表`;let c=B(t.namesText);if(t.shuffleSeed&&t.shuffleSeed>0&&c.length>1){const r=I(t.shuffleSeed);c=c.slice();for(let i=c.length-1;i>0;i-=1){const g=Math.floor(r()*(i+1)),a=c[i];c[i]=c[g],c[g]=a}}const n=new Set;if(f==="pairs")for(let r=1;r<o-1;r+=2)n.add(r);else if(f==="triples")for(let r=2;r<o-1;r+=3)n.add(r);else f==="wide_center"&&n.add(Math.floor(o/2)-1);const p=[];for(let r=0;r<o;r+=1)p.push("minmax(0, 1fr)"),n.has(r)&&p.push("6mm");const P=Array.from({length:s},(r,i)=>i),x=l==="bottom"?P.slice().reverse():P,$=[];for(const r of x)for(let i=0;i<o;i+=1){const g=r*o+i,a=c[g]??"";$.push(`<div class="seat-card" style="border-color:${e.border};background:${a?e.softBg:"#fff"}">
        ${h?`<span class="seat-num" style="color:${e.primary}">${g+1}</span>`:""}
        <div class="seat-name">${a?d(a):""}</div>
      </div>`),n.has(i)&&$.push(`<div class="seat-aisle">${r===x[Math.floor(s/2)]?"过道":""}</div>`)}const y=`<div class="podium-bar" style="background:${e.primary}">讲　　台　·　黑　板（${l==="bottom"?"教师讲台视角":"教室俯视视角"}）</div>`,v=`<div class="st-wrap">
    <div class="st-head">
      <h1 style="color:${e.primary}">${d(u)}</h1>
      <div class="st-meta">
        <span>学校：${(S=t.school)!=null&&S.trim()?d(t.school.trim()):"____________"}</span>
        <span>班主任：________</span>
        <span>规格：${s} 排 × ${o} 列（共 ${s*o} 座）</span>
      </div>
    </div>
    ${l==="top"?y:""}
    <div class="seat-grid" style="grid-template-columns:${p.join(" ")};grid-template-rows:repeat(${s},minmax(0,1fr))">${$.join("")}</div>
    ${l==="bottom"?y:""}
  </div>`,m=`
    .st-wrap { height: 100%; display: flex; flex-direction: column; gap: 4mm; }
    .st-head { text-align: center; }
    .st-head h1 { margin: 0; font-size: 19pt; font-weight: 800; letter-spacing: 0.08em; }
    .st-meta { margin-top: 2mm; display: flex; justify-content: center; gap: 12mm; font-family: "PingFang SC", sans-serif; font-size: 9.8pt; color: #475569; }
    .podium-bar { text-align: center; color: #fff; font-family: "PingFang SC", sans-serif; font-size: 11pt; font-weight: 700; padding: 2.5mm 0; border-radius: 2.5mm; letter-spacing: 0.2em; width: 58%; margin: 0 auto; }
    .seat-grid { flex: 1; display: grid; gap: 3.5mm 2.5mm; align-items: stretch; }
    .seat-card { position: relative; border: 1.1pt solid; border-radius: 2.5mm; display: flex; align-items: center; justify-content: center; padding: 2mm; }
    .seat-num { position: absolute; top: 1.5mm; left: 2.2mm; font-family: "PingFang SC", sans-serif; font-size: 8pt; font-weight: 700; opacity: 0.75; }
    .seat-name { font-size: ${o>=8?"12pt":"14.5pt"}; font-weight: 700; color: #0f172a; text-align: center; word-break: keep-all; }
    .seat-aisle { display: flex; align-items: center; justify-content: center; writing-mode: vertical-rl; font-family: "PingFang SC", sans-serif; font-size: 8pt; color: #94a3b8; letter-spacing: 0.3em; }
  `;return{html:C(u,[v],m,!0),title:u,landscape:!0}}function Q(t){var m,b,w,S;const e=z(t.theme??"jade",t.lineColor),s=t.tagMode??"tent",o=t.showNumber!==!1,f=t.tagSize??"md",l=((m=t.className)==null?void 0:m.trim())||"三(1)班",h=((b=t.school)==null?void 0:b.trim())||"",u=B(t.namesText),c=u.length>0?u:["张明轩","李思语","王浩宇","陈若涵","刘子墨","赵梓萱","孙沐辰","周雨桐"];if(s==="tent"){const i=[],g=f==="lg"?42:f==="sm"?30:36;for(let _=0;_<c.length;_+=2){const M=c.slice(_,_+2).map((A,L)=>{const E=_+L+1,N=`<div class="tent-face" style="border-color:${e.border};background:${e.softBg}">
            <div class="tent-band" style="background:${e.primary}">${d(h?`${h} · ${l}`:l)}${o?` · ${String(E).padStart(2,"0")}号`:""}</div>
            <div class="tent-name" style="font-size:${g}pt;color:${e.primary}">${d(A)}</div>
          </div>`;return`<div class="tent-card">
            <div class="tent-top-mirror">${N}</div>
            <div class="tent-fold"><span>沿此虚线对折立于课桌</span></div>
            <div class="tent-bottom">${N}</div>
          </div>`}).join("");i.push(`<div class="tent-page">${M}</div>`)}const a=`
      .tent-page { height: 100%; display: flex; flex-direction: column; justify-content: space-between; gap: 6mm; }
      .tent-card { flex: 1; display: flex; flex-direction: column; border: 0.7pt dashed #94a3b8; border-radius: 2mm; overflow: hidden; }
      .tent-top-mirror { flex: 1; transform: rotate(180deg); display: flex; }
      .tent-bottom { flex: 1; display: flex; }
      .tent-fold { height: 0; border-top: 1pt dashed #64748b; position: relative; }
      .tent-fold span { position: absolute; left: 50%; top: -2.4mm; transform: translateX(-50%); background: #fff; padding: 0 3mm; font-family: "PingFang SC", sans-serif; font-size: 7.5pt; color: #64748b; }
      .tent-face { flex: 1; margin: 3mm; border: 1.8pt solid; border-radius: 3mm; display: flex; flex-direction: column; overflow: hidden; }
      .tent-band { color: #fff; text-align: center; padding: 1.6mm 0; font-family: "PingFang SC", sans-serif; font-size: 10pt; font-weight: 700; letter-spacing: 0.12em; }
      .tent-name { flex: 1; display: flex; align-items: center; justify-content: center; font-weight: 800; letter-spacing: 0.16em; text-indent: 0.16em; }
    `,k=((w=t.title)==null?void 0:w.trim())||`${l} 对折立式桌签（共 ${c.length} 人）`;return{html:C(k,i,a,!1),title:k,landscape:!1}}const n=t.tagCols===2||t.tagCols===4?t.tagCols:3,p=n===2?6:n===4?8:7,P=n*p,x=f==="lg"?22:f==="sm"?15:18,$=[];for(let r=0;r<c.length;r+=P){const g=c.slice(r,r+P).map((a,k)=>{const _=r+k+1;return`<div class="flat-card" style="border-color:${e.border};background:${e.softBg}">
          <div class="flat-top" style="color:${e.primary}">${d(l)}${o?` · ${String(_).padStart(2,"0")}`:""}</div>
          <div class="flat-name" style="font-size:${x}pt">${d(a)}</div>
        </div>`}).join("");$.push(`<div class="flat-grid" style="grid-template-columns:repeat(${n},minmax(0,1fr));grid-template-rows:repeat(${p},minmax(0,1fr))">${g}</div>`)}const y=`
    .flat-grid { height: 100%; display: grid; gap: 3.5mm; }
    .flat-card { border: 1.3pt solid; border-radius: 3mm; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2.5mm; }
    .flat-top { font-family: "PingFang SC", sans-serif; font-size: 8.5pt; font-weight: 700; opacity: 0.85; margin-bottom: 1.5mm; }
    .flat-name { font-weight: 800; color: #0f172a; letter-spacing: 0.1em; }
  `,v=((S=t.title)==null?void 0:S.trim())||`${l} 姓名贴（共 ${c.length} 人）`;return{html:C(v,$,y,!1),title:v,landscape:!1}}function U(t){switch(t.tool){case"cert":return T(t);case"schedule":return Y(t);case"seating":return K(t);case"name_tag":return Q(t);default:return T({...t})}}export{U as renderClassroomTemplateHtml};
