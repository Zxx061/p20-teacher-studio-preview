import{G as B,H as L}from"./index-W-RPlHsV.js";import"./vendor-ui-DS0oZ4vE.js";import"./vendor-static-store-Fi0aAjuU.js";function k(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function j(t,e="#2f5d4e"){const n=String(t??"").trim();return/^#[0-9a-fA-F]{3,8}$/.test(n)?n:e}function H(t){let e=t>>>0;return()=>{e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function b(t,e,n){return n<=e?e:Math.floor(t()*(n-e+1))+e}function C(t,e){const n=t.slice();for(let i=n.length-1;i>0;i-=1){const r=Math.floor(e()*(i+1)),d=n[i];n[i]=n[r],n[r]=d}return n}function _(t,e,n,i,r,d){const p=r!=null&&r.trim()?`<span class="m-val">${k(r.trim())}</span>`:'<span class="m-line"></span>',f=i!=null&&i.trim()?`<span class="m-val">${k(i.trim())}</span>`:'<span class="m-line"></span>';return`<div class="sp-header" style="border-bottom-color:${n}">
    <div class="sp-title-row">
      <h1>${k(t)}</h1>
      ${d?`<span class="sp-pill" style="color:${n};border-color:${n}">${k(d)}</span>`:""}
    </div>
    ${e?`<div class="sp-sub">${k(e)}</div>`:""}
    <div class="sp-meta">
      <span>班级：${p}</span>
      <span>姓名：${f}</span>
      <span>日期：<span class="m-line sm"></span></span>
      <span>评价：☆☆☆☆☆</span>
    </div>
  </div>`}function M(t,e,n,i=!1){const r=i?"297mm":"210mm",d=i?"210mm":"297mm";return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${k(t)}</title>
<style>
  @page { size: ${r} ${d}; margin: 0; }
  ${B}
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    width: ${r};
    background: #fff;
    color: #162420;
    font-family: ${L}, "Noto Serif SC", "Songti SC", "PingFang SC", "Microsoft YaHei", serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .ws-page {
    width: ${r};
    min-height: ${d};
    padding: ${i?"10mm 12mm":"11mm 13mm"};
    background: #fff;
    page-break-after: always;
    break-after: page;
  }
  .ws-page:last-child { page-break-after: auto; break-after: auto; }
  .sp-header {
    text-align: center;
    padding-bottom: 4.5mm;
    margin-bottom: 5.5mm;
    border-bottom: 1.4pt solid #2f5d4e;
  }
  .sp-title-row { display: flex; align-items: center; justify-content: center; gap: 8px; }
  .sp-header h1 { margin: 0; font-size: 15.5pt; font-weight: 800; letter-spacing: 0.04em; color: #162420; }
  .sp-pill { font-family: "PingFang SC", sans-serif; font-size: 8.2pt; font-weight: 700; border: 0.8pt solid; border-radius: 99px; padding: 1px 8px; }
  .sp-sub { margin-top: 2mm; font-size: 9pt; color: #52675f; font-family: "PingFang SC", sans-serif; }
  .sp-meta {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 4px 15px;
    margin-top: 2.6mm;
    font-size: 9.5pt;
    color: #334155;
    font-family: "PingFang SC", sans-serif;
  }
  .m-line { display: inline-block; min-width: 22mm; border-bottom: 0.75pt solid #475569; height: 1em; vertical-align: bottom; }
  .m-line.sm { min-width: 17mm; }
  .m-val { font-weight: 700; color: #0f172a; padding: 0 5px; border-bottom: 0.75pt solid #2f5d4e; }
  .ans-block { margin-bottom: 6mm; padding: 3.5mm 4.5mm; border: 0.75pt solid #cbd5e1; border-radius: 3mm; break-inside: avoid; }
  .ans-block h3 { margin: 0 0 2.5mm; font-size: 10.5pt; font-family: "PingFang SC", sans-serif; }
  .ans-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2mm 4mm; font-size: 9.4pt; line-height: 1.5; }
  ${n}
</style>
</head>
<body>${e.map(p=>`<div class="ws-page">${p}</div>`).join("")}</body>
</html>`}function D(t){const e=H(t.seed),n=Math.max(1,Math.min(6,t.grade||3)),i=t.topic==="mix"?n<=2?["length","time","money"]:n===3?["length","mass","time","money"]:["length","mass","time","area","money"]:[t.topic],r=new Set,d=[];let p=0;for(;d.length<t.count&&p<t.count*30;){p+=1;const f=i[b(e,0,i.length-1)];let h,a;if(f==="length"){const l=b(e,1,n>=3?6:4);if(l===1){const s=b(e,1,9);h=`${s} 米 ＝（　　　）厘米`,a=`${s*100}`}else if(l===2){const s=b(e,2,15);h=`${s} 分米 ＝（　　　）厘米`,a=`${s*10}`}else if(l===3){const s=b(e,1,9);h=`${s*100} 厘米 ＝（　　　）米`,a=`${s}`}else if(l===4){const s=b(e,1,6),c=b(e,5,95);h=`${s} 米 ${c} 厘米 ＝（　　　）厘米`,a=`${s*100+c}`}else if(l===5){const s=b(e,1,9);h=`${s} 千米 ＝（　　　）米`,a=`${s*1e3}`}else{const s=b(e,2,18);h=`${s} 厘米 ＝（　　　）毫米`,a=`${s*10}`}}else if(f==="mass"){const l=b(e,1,n>=3?4:2);if(l===1){const s=b(e,1,9);h=`${s} 千克 ＝（　　　）克`,a=`${s*1e3}`}else if(l===2){const s=b(e,1,9);h=`${s*1e3} 克 ＝（　　　）千克`,a=`${s}`}else if(l===3){const s=b(e,1,8);h=`${s} 吨 ＝（　　　）千克`,a=`${s*1e3}`}else{const s=b(e,1,5),c=b(e,1,9)*100;h=`${s} 千克 ${c} 克 ＝（　　　）克`,a=`${s*1e3+c}`}}else if(f==="time"){const l=b(e,1,n>=3?5:3);if(l===1){const s=b(e,1,5);h=`${s} 时 ＝（　　　）分`,a=`${s*60}`}else if(l===2){const s=b(e,1,4);h=`${s*60} 分 ＝（　　　）时`,a=`${s}`}else if(l===3){const s=b(e,1,3),c=b(e,1,5)*10;h=`${s} 时 ${c} 分 ＝（　　　）分`,a=`${s*60+c}`}else if(l===4){const s=b(e,1,6);h=`${s} 分 ＝（　　　）秒`,a=`${s*60}`}else{const s=b(e,2,7);h=`${s} 日 ＝（　　　）时`,a=`${s*24}`}}else if(f==="area"){const l=b(e,1,4);if(l===1){const s=b(e,1,12);h=`${s} 平方米 ＝（　　　）平方分米`,a=`${s*100}`}else if(l===2){const s=b(e,1,12);h=`${s} 平方分米 ＝（　　　）平方厘米`,a=`${s*100}`}else if(l===3){const s=b(e,2,9);h=`${s*100} 平方分米 ＝（　　　）平方米`,a=`${s}`}else{const s=b(e,1,8);h=`${s} 公顷 ＝（　　　）平方米`,a=`${s*1e4}`}}else{const l=b(e,1,4);if(l===1){const s=b(e,1,9);h=`${s} 元 ＝（　　　）角`,a=`${s*10}`}else if(l===2){const s=b(e,1,9),c=b(e,1,9);h=`${s} 元 ${c} 角 ＝（　　　）角`,a=`${s*10+c}`}else if(l===3){const s=b(e,2,9);h=`${s} 角 ＝（　　　）分`,a=`${s*10}`}else{const s=b(e,1,8),c=b(e,1,9);h=`${s*10+c} 角 ＝（　）元（　）角`,a=`${s} 元 ${c} 角`}}r.has(h)||(r.add(h),d.push({index:d.length+1,prompt:h,answer:a}))}return d}function z(t){var g;const e=j(t.lineColor),n=t.topic??"mix",i={length:"长度单位换算",mass:"质量单位换算",time:"时间单位换算",area:"面积单位换算",money:"人民币单位换算",mix:"常用单位换算综合"},r=((g=t.title)==null?void 0:g.trim())||`小学数学 · ${i[n]}练习纸`,d=Math.min(60,Math.max(8,Math.trunc(t.count??24))),p=Math.min(3,Math.max(1,Math.trunc(t.cols??2))),f=Math.min(10,Math.max(1,Math.trunc(t.batchPages??1))),h=t.seed??Date.now(),a=t.grade??3,l=[],s=[];for(let x=0;x<f;x+=1){const $=D({topic:n,grade:a,count:d,seed:h+x*7919});l.push($);const o=$.map(m=>`<div class="uc-item"><span class="uc-no" style="color:${e}">${m.index}.</span><span class="uc-expr">${k(m.prompt)}</span></div>`).join("");s.push(`${_(r,`共 ${$.length} 题 · 请看清单位进率认真填写`,e,t.studentName,t.className,f>1?`第 ${x+1}/${f} 份`:void 0)}
       <div class="uc-grid" style="grid-template-columns:repeat(${p},minmax(0,1fr))">${o}</div>`)}if(t.printPreset==="parent_answer_page"){const x=l.map(($,o)=>`<div class="ans-block"><h3 style="color:${e}">${f>1?`第 ${o+1} 份参考答案`:"参考答案"}</h3><div class="ans-grid">${$.map(m=>`<span><b>${m.index}.</b> ${k(m.answer)}</span>`).join("")}</div></div>`).join("");s.push(`${_(`${r} · 参考答案`,"仅供教师批改 / 家长核对使用",e)}${x}`)}return{html:M(r,s,`
    .uc-grid { display: grid; gap: 5mm 7mm; margin-top: 2mm; }
    .uc-item { display: flex; align-items: baseline; gap: 5px; font-size: ${p===3?"10.2pt":"11.8pt"}; line-height: 1.75; border-bottom: 0.4pt dotted #e2e8f0; padding-bottom: 2mm; }
    .uc-no { font-weight: 700; font-size: 9.5pt; flex: 0 0 auto; }
  `),title:r}}const P=["零","一","二","三","四","五","六","七","八","九"];function G(t,e){const n=t*e,i=`${P[t]}${P[e]}`;if(n<10)return`${i}得${P[n]}`;const r=Math.floor(n/10),d=n%10,p=r===1?"十":`${P[r]}十`;return`${i}${p}${d===0?"":P[d]}`}function O(t){var $;const e=j(t.lineColor),n=Math.min(9,Math.max(5,Math.trunc(t.maxNum??9))),i=t.mulMode??"table",r=t.mulStyle??"triangle",d=t.showAnswer!==!1,p=(($=t.title)==null?void 0:$.trim())||(i==="table"?`${n}×${n} 乘法口诀表`:`${n} 以内表内乘法填空练习纸`),f=[];if(i==="table"){if(r==="triangle"){const m=[];for(let y=1;y<=n;y+=1){const v=[];for(let u=1;u<=y;u+=1){const w=d?`${u*y}`:"___",S=d?G(u,y):`${P[u]}${P[y]}（　）`;v.push(`<td class="mt-cell" style="border-color:${e}66"><div class="mt-eq">${u}×${y}=${w}</div><div class="mt-cn" style="color:${e}">${S}</div></td>`)}m.push(`<tr>${v.join("")}</tr>`)}f.push(`${_(p,d?"熟读背诵 · 建议每日晨读两遍":"乘法口诀默写表 · 请填全得数与口诀",e,t.studentName,t.className)}
         <table class="mt-table"><tbody>${m.join("")}</tbody></table>`)}else{const m=["×",...Array.from({length:n},(v,u)=>String(u+1))].map(v=>`<th style="background:${e}18;color:${e};border-color:${e}66">${v}</th>`).join(""),y=Array.from({length:n},(v,u)=>{const w=u+1,S=Array.from({length:n},(N,F)=>{const A=F+1;return`<td style="border-color:${e}55">${d?w*A:""}</td>`}).join("");return`<tr><th style="background:${e}18;color:${e};border-color:${e}66">${w}</th>${S}</tr>`}).join("");f.push(`${_(p,d?"完整乘积网格表 · 观察行列规律":"乘法网格填表挑战",e,t.studentName,t.className)}
         <table class="mg-table"><thead><tr>${m}</tr></thead><tbody>${y}</tbody></table>`)}return{html:M(p,f,`
      .mt-table { width: 100%; border-collapse: separate; border-spacing: 3px; margin-top: 4mm; }
      .mt-cell { border: 0.8pt solid; border-radius: 3px; padding: 3mm 1.5mm; text-align: center; background: #fff; }
      .mt-eq { font-size: 10.5pt; font-weight: 700; color: #0f172a; }
      .mt-cn { font-size: 8.5pt; margin-top: 1.2mm; font-family: "PingFang SC", sans-serif; }
      .mg-table { width: 100%; border-collapse: collapse; margin-top: 6mm; table-layout: fixed; }
      .mg-table th, .mg-table td { border: 0.9pt solid; height: 15mm; text-align: center; font-size: 13pt; font-weight: 700; }
    `,r==="triangle"&&n>=8),title:p}}const h=H(t.seed??Date.now()),a=Math.min(80,Math.max(12,Math.trunc(t.count??36))),l=[],s=[];for(let o=1;o<=n;o+=1)for(let m=1;m<=n;m+=1)s.push([o,m]);const c=C(s,h);for(let o=0;o<a;o+=1){const[m,y]=c[o%c.length],v=o%4;v===0?l.push({index:o+1,expr:`${m} × ${y} = （　　）`,ans:String(m*y)}):v===1?l.push({index:o+1,expr:`${m} × （　　） = ${m*y}`,ans:String(y)}):v===2?l.push({index:o+1,expr:`（　　） × ${y} = ${m*y}`,ans:String(m)}):l.push({index:o+1,expr:`${m*y} ÷ ${m} = （　　）`,ans:String(y)})}const g=l.map(o=>`<div class="mp-cell"><span class="mp-no" style="color:${e}">${o.index}.</span><span>${k(o.expr)}</span></div>`).join("");return f.push(`${_(p,`共 ${l.length} 题 · 含顺向求积、逆向填因数与口诀求商`,e,t.studentName,t.className)}
     <div class="mp-grid">${g}</div>`),(t.printPreset==="parent_answer_page"||d)&&f.push(`${_(`${p} · 参考答案`,"核对答案页",e)}
       <div class="ans-block"><div class="ans-grid">${l.map(o=>`<span><b>${o.index}.</b> ${k(o.ans)}</span>`).join("")}</div></div>`),{html:M(p,f,`
    .mp-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5mm 8mm; margin-top: 3mm; }
    .mp-cell { display: flex; align-items: baseline; gap: 5px; font-size: 11.5pt; padding-bottom: 1.5mm; border-bottom: 0.4pt dotted #e2e8f0; }
    .mp-no { font-weight: 700; font-size: 9.2pt; }
  `,!1),title:p}}function R(t){return t===4?[2,2]:t===6?[2,3]:[3,3]}function K(t,e,n=2){const[i,r]=R(e),d=t.slice();let p=0;function f(a,l){const s=Math.floor(a/e),c=a%e;for(let $=0;$<e;$+=1)if(d[s*e+$]===l||d[$*e+c]===l)return!1;const g=Math.floor(s/i)*i,x=Math.floor(c/r)*r;for(let $=0;$<i;$+=1)for(let o=0;o<r;o+=1)if(d[(g+$)*e+(x+o)]===l)return!1;return!0}function h(){if(p>=n)return;let a=-1,l=null;for(let s=0;s<d.length;s+=1){if(d[s]!==0)continue;const c=[];for(let g=1;g<=e;g+=1)f(s,g)&&c.push(g);if(c.length===0)return;if((!l||c.length<l.length)&&(l=c,a=s,c.length===1))break}if(a===-1){p+=1;return}for(const s of l)if(d[a]=s,h(),d[a]=0,p>=n)return}return h(),p}function Y(t,e,n){const i=H(n),[r,d]=R(t),p=C(Array.from({length:t},(o,m)=>m+1),i),f=C(Array.from({length:t/r},(o,m)=>m),i),h=[];for(const o of f){const m=C(Array.from({length:r},(y,v)=>o*r+v),i);h.push(...m)}const a=C(Array.from({length:t/d},(o,m)=>m),i),l=[];for(const o of a){const m=C(Array.from({length:d},(y,v)=>o*d+v),i);l.push(...m)}const s=new Array(t*t);for(let o=0;o<t;o+=1)for(let m=0;m<t;m+=1){const y=h[o],v=l[m],u=(d*(y%r)+Math.floor(y/r)+v)%t;s[o*t+m]=p[u]}const c=t===4?e==="easy"?6:e==="medium"?8:10:t===6?e==="easy"?14:e==="medium"?18:22:e==="easy"?34:e==="medium"?44:51,g=s.slice(),x=C(Array.from({length:t*t},(o,m)=>m),i);let $=0;for(const o of x){if($>=c)break;const m=g[o];g[o]=0,K(g,t,2)===1?$+=1:g[o]=m}return{size:t,boxRows:r,boxCols:d,puzzle:g,solution:s}}function I(t,e,n,i,r,d){const p=[];for(let f=0;f<e;f+=1){const h=[];for(let a=0;a<e;a+=1){const l=t[f*e+a],s=["sd-cell"];f%n===0&&s.push("bt"),a%i===0&&s.push("bl"),f===e-1&&s.push("bb"),a===e-1&&s.push("br"),h.push(`<td class="${s.join(" ")}" style="border-color:${r}66">${l||""}</td>`)}p.push(`<tr>${h.join("")}</tr>`)}return`<table class="sd-table sz-${e}${d?" compact":""}" style="--sd-accent:${r}"><tbody>${p.join("")}</tbody></table>`}function E(t){var x;const e=j(t.lineColor),n=t.sudokuSize===4||t.sudokuSize===6?t.sudokuSize:9,i=t.difficulty??"medium",r=i==="easy"?"简单":i==="hard"?"较难":"适中",p=Math.min(n===9?2:n===6?4:6,Math.max(1,Math.trunc(t.count??(n===9?2:4)))),f=((x=t.title)==null?void 0:x.trim())||`${n}×${n} 数独思维练习纸（${r}）`,h=t.seed??Date.now(),a=Array.from({length:p},($,o)=>Y(n,i,h+o*3571)),l=n===9?1:2,s=a.map(($,o)=>`<div class="sd-card">
        <div class="sd-card-title" style="color:${e}">第 ${o+1} 题（${n}×${n} · ${r}）</div>
        ${I($.puzzle,$.size,$.boxRows,$.boxCols,e,p>=4)}
      </div>`).join(""),c=[`${_(f,`规则：每行、每列及每个粗线宫内均填入 1–${n}，不重复`,e,t.studentName,t.className)}
     <div class="sd-wrap" style="grid-template-columns:repeat(${l},minmax(0,1fr))">${s}</div>`];if(t.printPreset==="parent_answer_page"||t.showAnswer){const $=a.map((o,m)=>`<div class="sd-card">
          <div class="sd-card-title" style="color:${e}">第 ${m+1} 题参考答案</div>
          ${I(o.solution,o.size,o.boxRows,o.boxCols,e,!0)}
        </div>`).join("");c.push(`${_(`${f} · 参考答案`,"唯一解标准答案核对页",e)}
       <div class="sd-wrap" style="grid-template-columns:repeat(2,minmax(0,1fr))">${$}</div>`)}return{html:M(f,c,`
    .sd-wrap { display: grid; gap: 7mm 10mm; justify-items: center; align-items: start; margin-top: 2mm; }
    .sd-card { display: flex; flex-direction: column; align-items: center; break-inside: avoid; }
    .sd-card-title { font-family: "PingFang SC", sans-serif; font-size: 9.8pt; font-weight: 700; margin-bottom: 2.5mm; }
    .sd-table { border-collapse: collapse; background: #fff; }
    .sd-cell { text-align: center; font-weight: 700; border: 0.6pt solid #94a3b8; color: #0f172a; }
    .sd-table.sz-4 .sd-cell { width: 15mm; height: 15mm; font-size: 16pt; }
    .sd-table.sz-4.compact .sd-cell { width: 12.5mm; height: 12.5mm; font-size: 14pt; }
    .sd-table.sz-6 .sd-cell { width: 12mm; height: 12mm; font-size: 14pt; }
    .sd-table.sz-6.compact .sd-cell { width: 10.5mm; height: 10.5mm; font-size: 12pt; }
    .sd-table.sz-9 .sd-cell { width: 11.2mm; height: 11.2mm; font-size: 13pt; }
    .sd-table.sz-9.compact .sd-cell { width: 8.5mm; height: 8.5mm; font-size: 10.5pt; }
    .sd-cell.bt { border-top: 1.8pt solid var(--sd-accent) !important; }
    .sd-cell.bl { border-left: 1.8pt solid var(--sd-accent) !important; }
    .sd-cell.bb { border-bottom: 1.8pt solid var(--sd-accent) !important; }
    .sd-cell.br { border-right: 1.8pt solid var(--sd-accent) !important; }
  `,!1),title:f}}function q(t){var x,$;const e=j(t.lineColor),n=t.pack??"0-9",i=t.gridType??"ri",r=Math.min(10,Math.max(0,Math.trunc(t.traceCount??5))),d=t.inkShade??"light",p=d==="dark"?"#94a3b8":d==="medium"?"#b8c4ce":"#d2dae2";let f;n==="custom"&&((x=t.customText)!=null&&x.trim())?f=t.customText.trim().split(/[\s,，、;；]+/).filter(Boolean).slice(0,24):n==="1-20"?f=Array.from({length:20},(o,m)=>String(m+1)):n==="1-50"?f=Array.from({length:15},(o,m)=>String((m+1)*3)).concat(["50"]):n==="1-100"?f=["10","20","30","40","50","60","70","80","90","100"]:f=["0","1","2","3","4","5","6","7","8","9"];const h=(($=t.title)==null?void 0:$.trim())||`规范数字描红字帖（${n==="custom"?"自定义":n}）`,a=i==="ri"?12:10,l=(o,m)=>{const y=i==="ri",v=i==="tian",u=m==="sample"?"#162420":p,w=y?68:100,S=100,N=y?`<line x1="2" y1="50" x2="66" y2="50" stroke="${e}66" stroke-width="1.3" stroke-dasharray="4,3"/>`:v?`<line x1="50" y1="2" x2="50" y2="98" stroke="${e}66" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="2" y1="50" x2="98" y2="50" stroke="${e}66" stroke-width="1.3" stroke-dasharray="5,4"/>`:"",F=o.length>=3?34:o.length===2?44:60,A=m==="blank"?"":`<text x="${w/2}" y="70" text-anchor="middle" font-size="${F}" font-weight="600" fill="${u}" font-family="'Kaiti SC','STKaiti','KaiTi','Noto Serif SC',serif">${k(o)}</text>`;return`<svg class="ns-cell ${i}" viewBox="0 0 ${w} ${S}" aria-hidden="true"><rect x="1.5" y="1.5" width="${w-3}" height="${S-3}" fill="#fff" stroke="${e}" stroke-width="2.2"/>${N}${A}</svg>`},s=12,c=[];for(let o=0;o<f.length;o+=s){const y=f.slice(o,o+s).map(v=>{const u=[];for(let w=0;w<a;w+=1){const S=w===0?"sample":w<=r?"trace":"blank";u.push(l(v,S))}return`<div class="ns-row">${u.join("")}</div>`}).join("");c.push(`${_(h,`标准${i==="ri"?"日字格":i==="tian"?"田字格":"方格"} · 每行 1 范字 + ${r} 描红 + 空白临写`,e,t.studentName,t.className)}
       <div class="ns-sheet">${y}</div>`)}return{html:M(h,c,`
    .ns-sheet { display: flex; flex-direction: column; gap: 3.4mm; margin-top: 2mm; }
    .ns-row { display: flex; gap: 1.8mm; justify-content: center; }
    .ns-cell { display: block; height: 16.5mm; width: auto; flex: 0 0 auto; }
  `,!1),title:h}}function Q(t,e,n,i,r=!1){const h=[];for(let s=0;s<60;s+=1){const c=s%5===0;if(r&&!c)continue;const g=(s*6-90)*Math.PI/180,x=c?45:52-3.5,$=51;h.push(`<line x1="${(60+x*Math.cos(g)).toFixed(2)}" y1="${(60+x*Math.sin(g)).toFixed(2)}" x2="${(60+$*Math.cos(g)).toFixed(2)}" y2="${(60+$*Math.sin(g)).toFixed(2)}" stroke="${c?"#1e293b":"#94a3b8"}" stroke-width="${c?"1.8":"0.8"}"/>`)}const a=[];for(let s=1;s<=12;s+=1){const c=(s*30-90)*Math.PI/180,g=52-14.5;a.push(`<text x="${(60+g*Math.cos(c)).toFixed(2)}" y="${(60+g*Math.sin(c)+3.6).toFixed(2)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" font-family="'PingFang SC',sans-serif">${s}</text>`)}let l=`<circle cx="60" cy="60" r="2.6" fill="${i}"/>`;if(n){const s=(e*6-90)*Math.PI/180,c=((t%12+e/60)*30-90)*Math.PI/180,g=60+25*Math.cos(c),x=60+25*Math.sin(c),$=60+36*Math.cos(s),o=60+36*Math.sin(s);l=`
      <line x1="60" y1="60" x2="${$.toFixed(2)}" y2="${o.toFixed(2)}" stroke="${i}" stroke-width="2.1" stroke-linecap="round"/>
      <line x1="60" y1="60" x2="${g.toFixed(2)}" y2="${x.toFixed(2)}" stroke="#162420" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="60" cy="60" r="3.1" fill="#162420"/>
    `}return`<svg class="clk-svg" viewBox="0 0 120 120" aria-hidden="true">
    <circle cx="60" cy="60" r="52" fill="#fff" stroke="${i}" stroke-width="2.4"/>
    ${h.join("")}
    ${a.join("")}
    ${l}
  </svg>`}function U(t){var v;const e=j(t.lineColor),n=Number(t.grade)===1,i=t.clockPrecision??(n?"half":"five_min"),r=n&&i!=="hour"?"half":i,d=r==="hour"||r==="half",p=t.clockTask??"read",f=[6,9,12,16].includes(Number(t.count))?Number(t.count):12,h=f===16?4:3,a=H(t.seed??Date.now()),l=r==="hour"?"整点专项":r==="half"?"整点与半点":r==="one_min"?"精确到分":"5 分钟刻度",s=p==="read"?"看表盘写时间":p==="draw"?"按时间画指针":"读写画综合",c=((v=t.title)==null?void 0:v.trim())||`认识钟表练习卷 · ${l}（${s}）`,g=[],x=new Set;let $=0;for(;g.length<f&&$<400;){$+=1;const u=b(a,1,12),w=r==="hour"?0:r==="half"?a()<.5?0:30:r==="five_min"?b(a,0,11)*5:b(a,0,59),S=`${u}:${w}`;if(x.has(S))continue;x.add(S);const N=p==="mix"?g.length%2===0?"read":"draw":p,F=String(w).padStart(2,"0"),A=w===0?`${u}时（${u}:00）`:w===30?`${u}时半（${u}:30）`:`${u}时${w}分（${u}:${F}）`;g.push({index:g.length+1,hour:u,minute:w,mode:N,answer:A})}const o=g.map(u=>{const w=String(u.minute).padStart(2,"0"),S=u.minute===0?`${u.hour} 时`:u.minute===30?`${u.hour} 时半`:`${u.hour} 时 ${u.minute} 分`,N=u.mode==="read"?r==="hour"?'<div class="clk-prompt">____ 时<br/><span class="clk-digi">____ : 00</span></div>':r==="half"?'<div class="clk-prompt">________<br/><span class="clk-digi">____ : ____</span></div>':'<div class="clk-prompt">____ 时 ____ 分<br/><span class="clk-digi">____ : ____</span></div>':d?`<div class="clk-prompt draw" style="color:${e}">请画出：<b>${S}</b>（${u.hour}:${w}）<br/><span class="clk-hint">短粗时针 · 长细分针</span></div>`:`<div class="clk-prompt draw" style="color:${e}">请画出：<b>${u.hour}:${w}</b><br/><span class="clk-hint">短粗时针 · 长细分针</span></div>`;return`<div class="clk-card" style="border-color:${e}44">
        <span class="clk-no" style="color:${e}">${u.index}.</span>
        ${Q(u.hour,u.minute,u.mode==="read",e,d)}
        ${N}
      </div>`}).join(""),m=[`${_(c,`共 ${g.length} 题 · ${s}`,e,t.studentName,t.className)}
     <div class="clk-grid" style="grid-template-columns:repeat(${h},minmax(0,1fr))">${o}</div>`];return t.printPreset==="parent_answer_page"&&m.push(`${_(`${c} · 参考答案`,"含标准时间读法与电子表格式",e)}
       <div class="ans-block"><div class="ans-grid">${g.map(u=>`<span><b>${u.index}.</b> ${k(u.answer)}</span>`).join("")}</div></div>`),{html:M(c,m,`
    .clk-grid { display: grid; gap: ${f===16?"4mm 4mm":"5.5mm 6mm"}; margin-top: 2mm; }
    .clk-card { position: relative; border: 0.75pt solid; border-radius: 3mm; padding: ${f===16?"2.5mm 2mm":"3.5mm 3mm"}; display: flex; flex-direction: column; align-items: center; gap: 2mm; break-inside: avoid; }
    .clk-no { position: absolute; top: 2.5mm; left: 3mm; font-family: "PingFang SC", sans-serif; font-size: 9pt; font-weight: 700; }
    .clk-svg { width: ${f===16?"31mm":f===12?"36mm":"42mm"}; height: auto; display: block; }
    .clk-prompt { text-align: center; font-size: ${f===16?"8.6pt":"9.5pt"}; line-height: 1.55; color: #334155; font-family: "PingFang SC", sans-serif; }
    .clk-digi { font-weight: 700; letter-spacing: 0.06em; }
    .clk-hint { font-size: 7.8pt; color: #64748b; }
  `,!1),title:c}}const W=["b","p","m","f","d","t","n","l","g","k","h","j","q","x","zh","ch","sh","r","z","c","s","y","w"],J=["a","o","e","i","u","ü","ai","ei","ui","ao","ou","iu","ie","üe","er","an","en","in","un","ün","ang","eng","ing","ong"],V=["zhi","chi","shi","ri","zi","ci","si","yi","wu","yu","ye","yue","yuan","yin","yun","ying"];function X(t,e,n){const i=t?`<text x="14" y="42" font-size="25" font-weight="600" fill="#162420" font-family="'PingFang SC','Noto Sans SC',sans-serif">${k(t)}</text>
       <text x="150" y="42" font-size="25" font-weight="500" fill="#cbd5e1" font-family="'PingFang SC','Noto Sans SC',sans-serif">${k(t)}</text>
       <text x="290" y="42" font-size="25" font-weight="500" fill="#cbd5e1" font-family="'PingFang SC','Noto Sans SC',sans-serif">${k(t)}</text>`:"";return`<svg class="py-row-svg" style="height:${n}mm" viewBox="0 0 700 60" preserveAspectRatio="none" aria-hidden="true">
    <line x1="0" y1="6" x2="700" y2="6" stroke="${e}" stroke-width="1.2"/>
    <line x1="0" y1="22" x2="700" y2="22" stroke="${e}" stroke-width="0.9" stroke-dasharray="5,4"/>
    <line x1="0" y1="38" x2="700" y2="38" stroke="${e}" stroke-width="0.9" stroke-dasharray="5,4"/>
    <line x1="0" y1="54" x2="700" y2="54" stroke="${e}" stroke-width="1.2"/>
    ${i}
  </svg>`}function Z(t){var x,$;const e=j(t.lineColor),n=t.pinyinMode??"chart_plus_practice",i=t.chartType??"all",r=t.lineSize??"md",d=r==="lg"?16:r==="sm"?11.5:13.5,p=Math.min(18,Math.max(6,Math.trunc(t.rows??12))),f=((x=t.title)==null?void 0:x.trim())||(n==="blank"?"汉语拼音标准四线三格练习纸":n==="syllables"?"汉语拼音音节范写练习纸":"汉语拼音字母总表与四线格练习");let h="";if(n==="chart_plus_practice"){const o=[];(i==="all"||i==="initials")&&o.push({label:"声母（23个）",items:W}),(i==="all"||i==="finals")&&o.push({label:"韵母（24个）",items:J}),i==="all"&&o.push({label:"整体认读音节（16个）",items:V}),h=`<div class="py-chart" style="border-color:${e}55">${o.map(m=>`<div class="py-group">
          <div class="py-group-lbl" style="color:${e}">${m.label}</div>
          <div class="py-chips">${m.items.map(y=>`<span class="py-chip" style="border-color:${e}44">${y}</span>`).join("")}</div>
        </div>`).join("")}</div>`}const a=n==="syllables"?((($=t.syllables)==null?void 0:$.trim())||`bā bá bǎ bà
pō pó pǒ pò
mā má mǎ mà
dà jiā hǎo
xiǎo xué shēng`).split(/\n+/).map(o=>o.trim()).filter(Boolean):[],l=n==="chart_plus_practice"?Math.min(p,8):p,s=Array.from({length:l},(o,m)=>{const y=a[m]??"";return X(y,e,d)}).join(""),c=[`${_(f,"标准四线三格 · 上格占顶、中格饱满、下格留尾",e,t.studentName,t.className)}
     ${h}
     <div class="py-lines">${s}</div>`];return{html:M(f,c,`
    .py-chart { border: 0.9pt solid; border-radius: 3mm; padding: 3.5mm 4.5mm; margin-bottom: 5mm; background: #fbfdfb; }
    .py-group + .py-group { margin-top: 3mm; padding-top: 2.5mm; border-top: 0.5pt dashed #cbd5e1; }
    .py-group-lbl { font-family: "PingFang SC", sans-serif; font-size: 9.2pt; font-weight: 700; margin-bottom: 2mm; }
    .py-chips { display: flex; flex-wrap: wrap; gap: 1.8mm; }
    .py-chip { display: inline-flex; align-items: center; justify-content: center; min-width: 11mm; padding: 1mm 2mm; border: 0.6pt solid; border-radius: 2mm; font-family: "PingFang SC", sans-serif; font-size: 11pt; font-weight: 600; background: #fff; }
    .py-lines { display: flex; flex-direction: column; gap: 3.2mm; }
    .py-row-svg { display: block; width: 100%; }
  `,!1),title:f}}function T(t,e,n){const i=[];if(t){i.push(`<text x="12" y="42" font-size="25" font-weight="600" fill="#162420" font-family="'Georgia','Times New Roman',serif">${k(t)}</text>`);const r=Math.max(115,Math.min(240,t.length*16+34));for(let d=1;d<=e;d+=1){const p=12+d*r;if(p>640)break;i.push(`<text x="${p}" y="42" font-size="25" font-weight="500" fill="#cbd5e1" font-family="'Georgia','Times New Roman',serif">${k(t)}</text>`)}}return`<svg class="en-row-svg" viewBox="0 0 700 60" preserveAspectRatio="none" aria-hidden="true">
    <line x1="0" y1="6" x2="700" y2="6" stroke="${n}" stroke-width="1.15"/>
    <line x1="0" y1="22" x2="700" y2="22" stroke="${n}" stroke-width="0.9" stroke-dasharray="5,4"/>
    <line x1="0" y1="38" x2="700" y2="38" stroke="#d9534f" stroke-width="1.1"/>
    <line x1="0" y1="54" x2="700" y2="54" stroke="${n}" stroke-width="1.15"/>
    ${i.join("")}
  </svg>`}function tt(t){var f,h;const e=j(t.lineColor),n=t.enMode??"alphabet",i=Math.min(4,Math.max(0,Math.trunc(t.enTraceCount??2))),r=((f=t.title)==null?void 0:f.trim())||(n==="alphabet"?"26 个英文字母标准四线三格描红表":"英语单词与句子四线三格抄写纸"),d=[];if(n==="alphabet"){const a=Array.from({length:26},(c,g)=>`${String.fromCharCode(65+g)} ${String.fromCharCode(97+g)}`),s=Array.from({length:13},(c,g)=>`${a[g*2]}     ${a[g*2+1]}`).map(c=>T(c,2,e)).join("");d.push(`${_(r,"标准英语四线三格（红线为第三基线）· 每组首写示范 + 淡灰描红 + 临摹",e,t.studentName,t.className)}
       <div class="en-lines">${s}</div>`)}else{const a=(((h=t.enText)==null?void 0:h.trim())||`Good morning!
How are you?
apple  banana  orange
I like reading books.
Thank you very much!`).split(/\n+/).map(c=>c.trim()).filter(Boolean),l=Math.max(12,a.length),s=Array.from({length:l},(c,g)=>T(a[g]??"",i,e)).join("");d.push(`${_(r,"自定义英语四线三格临摹纸 · 规范占格与倾斜度训练",e,t.studentName,t.className)}
       <div class="en-lines">${s}</div>`)}return{html:M(r,d,`
    .en-lines { display: flex; flex-direction: column; gap: 3.2mm; margin-top: 2mm; }
    .en-row-svg { display: block; width: 100%; height: 14.5mm; }
  `,!1),title:r}}function ot(t){switch(t.tool){case"unit_convert":return z(t);case"multiplication":return O(t);case"sudoku":return E(t);case"number_sheet":return q(t);case"clock_sheet":return U(t);case"pinyin_sheet":return Z(t);case"english_alphabet_copy":return tt(t);default:return z({...t})}}export{K as countSudokuSolutions,Y as generateUniqueSudoku,D as generateUnitConvertQuestions,Q as renderClockFaceSvg,ot as renderSpecialtyWorksheetHtml};
