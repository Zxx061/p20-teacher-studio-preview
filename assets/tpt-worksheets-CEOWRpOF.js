import{N as k,O as _,f as x}from"./index-BR7BbFnz.js";import{renderRichTextHtml as p,renderTianzigeSvg as w}from"./print-html-DMlWgTCo.js";import"./vendor-ui-CSXsUT1N.js";import"./vendor-static-store-Fi0aAjuU.js";import"./vendor-katex-DNQxR4sp.js";import"./pinyin-four-line-C20Am-Yr.js";function t(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function v(e,i,d="",n=!1){const l=n?"size: A4 landscape; margin: 0;":"size: A4 portrait; margin: 0;";return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>${t(e)}</title>
<style>
  @page { ${l} }
  ${k}
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: #fff;
    color: #1a2421;
    font-family: ${_}, "PingFang SC", "Noto Sans SC", "Microsoft YaHei", "Songti SC", serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .ws-page {
    width: ${n?"297mm":"210mm"};
    margin: 0 auto;
    padding: ${n?"11mm 13mm":"12mm 14mm"};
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
  ${d}
</style>
</head>
<body>${i}</body>
</html>`}function F(e){const i=e.days.slice(0,4).map(s=>{const o=s.questions.map((a,m)=>{const r=a.subjectId===3,c=p(a.stem,r,{blankTier:"short"}),f=(a.type==="single"||a.type==="multiple")&&Array.isArray(a.options)&&a.options.length>0?`<div class="sp-opts">${a.options.map((b,h)=>`<span>${String.fromCharCode(65+h)}. ${p(String(b).replace(/^[A-F][.、．\s]+/,""),r)}</span>`).join("")}</div>`:"",g=a.type==="short_answer"||a.type==="calculation"?'<div class="sp-work"></div>':"";return`<div class="sp-q">
            <div class="sp-q-stem"><strong>${m+1}.</strong> ${c}</div>
            ${f}
            ${g}
          </div>`}).join("");return`<section class="sp-cell">
        <div class="sp-cell-head">
          <strong>${t(s.dayLabel)}</strong>
          <span>${t(s.focusHint)}</span>
          <span class="sp-date">月 日 · 评定：☆☆☆☆☆</span>
        </div>
        <div class="sp-cell-body">${o||'<p class="sp-empty">本栏可由教师手写补充 1–2 道课堂延伸题</p>'}</div>
      </section>`}).join(""),d=e.includeAnswerKey!==!1?`<div class="ws-page page-break">
          <div class="ws-header">
            <h1 class="ws-title">${t(e.title)} · 速查参考答案</h1>
            <p class="ws-sub">${t(e.volumeLabel)} · ${t(e.currentUnitTitle)}</p>
          </div>
          <div class="sp-ans-grid">
            ${e.days.slice(0,4).map(s=>`<div class="sp-ans-card">
                  <h3>${t(s.dayLabel)}</h3>
                  ${s.questions.map((o,a)=>`<div class="sp-ans-line"><b>${a+1}.</b> ${t(x(o.answer,{type:o.type,options:o.options})||"略")}</div>`).join("")}
                </div>`).join("")}
          </div>
        </div>`:"",n=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${t(e.title)}</h1>
      <p class="ws-sub">${t(e.volumeLabel)} · 当前进度：${t(e.currentUnitTitle)} · 60% 已学防遗忘 + 40% 新知巩固</p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
        <span>周次：<i class="ws-stu-line" style="min-width:16mm"></i></span>
      </div>
    </div>
    <div class="sp-grid">${i}</div>
  </div>${d}`;return v(e.title,n,`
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
  `,!1)}function N(e){const i=(e.questions??[]).slice(0,2),d=s=>{const o=e.mode==="quiz"&&i.length>0?i.map((a,m)=>{const r=a.subjectId===3,c=(a.type==="single"||a.type==="multiple")&&Array.isArray(a.options)?`<div class="et-opts">${a.options.map((f,g)=>`<span>${String.fromCharCode(65+g)}. ${p(String(f).replace(/^[A-F][.、．\s]+/,""),r)}</span>`).join("")}</div>`:'<div class="et-ans-line"></div>';return`<div class="et-q">
                <div><b>${m+1}.</b> ${p(a.stem,r,{blankTier:"short"})}</div>
                ${c}
              </div>`}).join(""):`<div class="et-refl">
            <div class="et-refl-row"><span class="et-badge">3</span><div><strong>本节课我学会了哪几个要点？</strong><div class="et-line"></div><div class="et-line"></div></div></div>
            <div class="et-refl-row"><span class="et-badge">2</span><div><strong>我印象最深的例题或好词佳句：</strong><div class="et-line"></div></div></div>
            <div class="et-refl-row"><span class="et-badge">1</span><div><strong>我还有一点疑问的地方：</strong><div class="et-line"></div></div></div>
          </div>`;return`<article class="et-card">
      <div class="et-head">
        <div>
          <div class="et-title">${t(e.title)}</div>
          <div class="et-sub">${t(e.volumeLabel)}${e.topicPrompt?` · ${t(e.topicPrompt)}`:""}</div>
        </div>
        <span class="et-no">第 ${s} 联</span>
      </div>
      <div class="et-stu">姓名：<i class="et-stu-line"></i>&emsp;学号：<i class="et-stu-line sm"></i></div>
      <div class="et-body">${o}</div>
      <div class="et-foot">
        <span>自我掌握度打勾：</span>
        <span>[&ensp;] 完全掌握</span>
        <span>[&ensp;] 基本明白</span>
        <span>[&ensp;] 需再辅导</span>
      </div>
    </article>`},n=`<div class="ws-page et-sheet">
    ${[1,2,3,4].map(s=>d(s)).join("")}
  </div>`;return v(e.title,n,`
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
  `,!1)}function z(e,i,d){const n=d?2:1,l=13,s=8,o=n*(l*5)+(n-1)*s+4,a=l*2+4,m=[];let r=0;for(let c=0;c<n;c+=1){const f=2+c*(l*5+s);m.push(`<rect x="${f}" y="2" width="${l*5}" height="${l*2}" fill="#fff" stroke="#1f3a30" stroke-width="1.3"/>`);for(let g=0;g<2;g+=1)for(let b=0;b<5;b+=1){const h=f+b*l,u=2+g*l;b>0&&m.push(`<line x1="${h}" y1="2" x2="${h}" y2="${2+l*2}" stroke="#64748b" stroke-width="0.7"/>`),g===1&&b===0&&m.push(`<line x1="${f}" y1="${u}" x2="${f+l*5}" y2="${u}" stroke="#64748b" stroke-width="0.7"/>`),r<e?m.push(`<circle cx="${h+l/2}" cy="${u+l/2}" r="4.3" fill="#2f5d4e"/>`):r<e+i&&m.push(`<circle cx="${h+l/2}" cy="${u+l/2}" r="4.3" fill="#fff" stroke="#b8643f" stroke-width="1.6"/>`),r+=1}}return`<svg width="${o}" height="${a}" viewBox="0 0 ${o} ${a}" xmlns="http://www.w3.org/2000/svg">${m.join("")}</svg>`}function j(e,i,d){return`<svg width="78" height="54" viewBox="0 0 78 54" xmlns="http://www.w3.org/2000/svg">
    <line x1="39" y1="22" x2="20" y2="36" stroke="#334155" stroke-width="1.3"/>
    <line x1="39" y1="22" x2="58" y2="36" stroke="#334155" stroke-width="1.3"/>
    <circle cx="39" cy="13" r="11" fill="#fff" stroke="#2f5d4e" stroke-width="1.5"/>
    <circle cx="18" cy="41" r="10.5" fill="#fff" stroke="#475569" stroke-width="1.3"/>
    <circle cx="60" cy="41" r="10.5" fill="#fff" stroke="#475569" stroke-width="1.3"/>
    <text x="39" y="17" text-anchor="middle" font-size="11" font-weight="700" fill="#1f3a30">${t(e)}</text>
    <text x="18" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1f3a30">${t(i)}</text>
    <text x="60" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1f3a30">${t(d)}</text>
  </svg>`}function B(e){const i=e.maxSum===20,d=e.problems.slice(0,8).map((s,o)=>{const a=s.mode==="add"?"":String(s.a),m=s.mode==="add"?String(s.a):String(s.b),r=s.mode==="add"?String(s.b):"",c=s.mode==="add"?`${s.a} + ${s.b} = <span class="tf-box"></span>`:`${s.a} - ${s.b} = <span class="tf-box"></span>`,f=z(s.mode==="add"?s.a:s.a-s.b,(s.mode==="add",s.b),i);return`<div class="tf-card">
        <div class="tf-idx">${o+1}</div>
        <div class="tf-top">
          <div class="tf-frame">${f}</div>
          <div class="tf-bond">${j(a,m,r)}</div>
        </div>
        <div class="tf-eq">${c}</div>
      </div>`}).join(""),n=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${t(e.title)}</h1>
      <p class="ws-sub">${t(e.volumeLabel)} · 看十格阵、填分与合、写算式（实心圆表示第一部分，空心圆表示第二部分）</p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
        <span>用时：<i class="ws-stu-line" style="min-width:16mm"></i>分</span>
      </div>
    </div>
    <div class="tf-grid">${d}</div>
  </div>`;return v(e.title,n,`
    .tf-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4.5mm; }
    .tf-card { position: relative; border: 1.2px solid #cbd5e1; border-radius: 3mm; padding: 4mm 4.5mm; break-inside: avoid; display: flex; flex-direction: column; gap: 3.5mm; }
    .tf-idx { position: absolute; top: 2.5mm; left: 3mm; font-size: 9pt; font-weight: 800; color: #2f5d4e; }
    .tf-top { display: flex; align-items: center; justify-content: space-between; gap: 2mm; padding-top: 2mm; }
    .tf-eq { text-align: center; font-size: 13.5pt; font-weight: 700; letter-spacing: 0.06em; padding-top: 1.5mm; border-top: 1px dashed #e2e8f0; }
    .tf-box { display: inline-block; width: 12mm; height: 7.5mm; border: 1.2px solid #334155; border-radius: 1.5mm; vertical-align: middle; margin-left: 1mm; }
  `,!1)}function E(e){const i=Math.max(1,Math.trunc(e.targetNumber)),d=e.grade<=1?["十位","个位"]:e.grade===2?["百位","十位","个位"]:["千位","百位","十位","个位"],n=i>=10?10:1,l=i>=100?100:10,s=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${t(e.title)}</h1>
      <p class="ws-sub">${t(e.volumeLabel)} · 课前 3 分钟数感热身 · 今日聚焦数字：<strong>${i}</strong></p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
        <span>日期：<i class="ws-stu-line" style="min-width:20mm"></i></span>
      </div>
    </div>

    <div class="pv-hero">
      <span>今日之数</span>
      <strong>${i}</strong>
      <small>请用 6 种方式全面认识它</small>
    </div>

    <div class="pv-grid">
      <section class="pv-box">
        <h3>1. 画一画：位值小方块 / 计数器珠子</h3>
        <table class="pv-table">
          <tr>${d.map(a=>`<th>${a}</th>`).join("")}</tr>
          <tr>${d.map(()=>'<td class="pv-draw"></td>').join("")}</tr>
        </table>
      </section>

      <section class="pv-box">
        <h3>2. 读一读、写一写（文字与展开式）</h3>
        <div class="pv-line">读作：<i class="pv-ul"></i></div>
        <div class="pv-line">数的组成：<i class="pv-ul"></i></div>
        <div class="pv-line">展开式：${i} = <i class="pv-ul"></i></div>
      </section>

      <section class="pv-box">
        <h3>3. 找邻居：加减推演十字格</h3>
        <div class="pv-cross">
          <div></div><div class="pv-c-cell">少 ${n}：______</div><div></div>
          <div class="pv-c-cell">前一个：____</div><div class="pv-c-cell center">${i}</div><div class="pv-c-cell">后一个：____</div>
          <div></div><div class="pv-c-cell">多 ${n}：______</div><div></div>
        </div>
      </section>

      <section class="pv-box">
        <h3>4. 数轴定位（标出 ${i} 的大致位置）</h3>
        <div class="pv-axis">
          <div class="pv-axis-line"></div>
          <div class="pv-axis-ticks">
            <span>${Math.max(0,Math.floor(i/l)*l)}</span>
            <span>${Math.max(0,Math.floor(i/l)*l)+l/2}</span>
            <span>${Math.max(0,Math.floor(i/l)*l)+l}</span>
          </div>
        </div>
        <div class="pv-line" style="margin-top:4mm">奇偶性判断：[&ensp;] 单数（奇数）&emsp;&emsp;[&ensp;] 双数（偶数）</div>
      </section>

      <section class="pv-box">
        <h3>5. 变式算式（用不同算式凑出 ${i}）</h3>
        <div class="pv-line">加法：_________ + _________ = ${i}</div>
        <div class="pv-line">减法：_________ - _________ = ${i}</div>
        <div class="pv-line">巧算：_____________________ = ${i}</div>
      </section>

      <section class="pv-box">
        <h3>6. 生活中的 ${i}（编一道一句话应用题）</h3>
        <div class="pv-writing-line"></div>
        <div class="pv-writing-line"></div>
        <div class="pv-writing-line"></div>
      </section>
    </div>
  </div>`;return v(e.title,s,`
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
  `,!1)}function I(e){const i=e.perPage===4?4:2,n=e.words.slice(0,i).map(o=>{const a=Array.from(o.word).slice(0,4).map(m=>w(i===4?9.5:12,m,!1)).join("");return`<article class="fr-card ${i===4?"is-compact":""}">
        <div class="fr-grid">
          <div class="fr-cell">
            <div class="fr-label">① 拼音与词语释义</div>
            <div class="fr-pinyin">${t(o.pinyin||"（请注音）")}</div>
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
      </article>`}).join(""),l=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${t(e.title)}</h1>
      <p class="ws-sub">${t(e.volumeLabel)}${e.lessonTitle?` · ${t(e.lessonTitle)}`:""} · 四维吃透重点词语</p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
      </div>
    </div>
    <div class="fr-list ${i===4?"cols-2":""}">${n}</div>
  </div>`;return v(e.title,l,`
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
  `,!1)}function D(e){let i;e.kind==="five_finger"?i=`<div class="sc-fingers">
      ${[{no:"大拇指",name:"人物（谁）",tip:"故事里主要出现了哪些人物或小动物？"},{no:"食指",name:"时间与地点",tip:"事情发生在什么时候、什么地方？"},{no:"中指",name:"起因（开头）",tip:"最开始发生了什么问题或愿望？"},{no:"无名指",name:"经过（重点）",tip:"主人公先做了什么？接着又遇到了什么？"},{no:"小拇指",name:"结果与收获",tip:"最后问题怎么解决的？我明白了什么道理？"}].map((s,o)=>`<div class="sc-f-row">
            <div class="sc-f-badge"><b>${o+1}</b><span>${s.no}</span></div>
            <div class="sc-f-body">
              <div class="sc-f-title">${s.name}<small>（${s.tip}）</small></div>
              <div class="sc-write-line"></div>
              <div class="sc-write-line"></div>
            </div>
          </div>`).join("")}
    </div>`:e.kind==="story_mountain"?i=`<div class="sc-mountain-svg">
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
    </div>`:i=`<div class="sc-burger">
      <div class="sc-b-layer is-bun"><strong>开头点题（中心句）</strong><div class="sc-write-line"></div></div>
      <div class="sc-b-layer"><strong>细节一（看到了什么 / 怎么做的）</strong><div class="sc-write-line"></div></div>
      <div class="sc-b-layer"><strong>细节二（动作、对话或心理变化）</strong><div class="sc-write-line"></div></div>
      <div class="sc-b-layer"><strong>细节三（精彩画面或好词佳句）</strong><div class="sc-write-line"></div></div>
      <div class="sc-b-layer is-bun"><strong>结尾收束（我的感受或收获）</strong><div class="sc-write-line"></div></div>
    </div>
    <div class="sc-draft-title">小试牛刀：把上面的构思连成一段通顺的话</div>
    ${e.grade<=2?`<div class="sc-tian-grid">${Array.from({length:36}).map(()=>w(13,"",!1)).join("")}</div>`:`<table class="sc-essay-tbl">${Array.from({length:8}).map(()=>`<tr>${Array.from({length:20}).map(()=>"<td></td>").join("")}</tr>`).join("")}</table>`}`;const d=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${t(e.title)}</h1>
      <p class="ws-sub">${t(e.volumeLabel)}${e.lessonTitle?` · 对应课文/习作：${t(e.lessonTitle)}`:""}</p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
        <span>课题：<i class="ws-stu-line" style="min-width:40mm"></i></span>
      </div>
    </div>
    ${i}
  </div>`;return v(e.title,d,`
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
  `,!1)}function K(e){const i=e.entries.slice(0,10).map((l,s)=>{const o=Math.max(1,Math.min(6,l.phonemes.length||3)),a=Array.from({length:o}).map((m,r)=>{const c=e.hideLetters?"":l.phonemes[r]??"";return`<div class="ek-box"><span class="ek-ph">${t(c)}</span><span class="ek-dot"></span></div>`}).join("");return`<div class="ek-row">
        <div class="ek-meta">
          <span class="ek-no">${s+1}.</span>
          <strong class="ek-zh">${t(l.meaning)}</strong>
          ${l.phonetic&&l.phonetic!=="-"?`<span class="ek-ipa">${t(l.phonetic)}</span>`:""}
        </div>
        <div class="ek-boxes">${a}</div>
        <div class="ek-fourline">
          <div class="fl-top"></div>
          <div class="fl-mid"></div>
          <div class="fl-bot"></div>
        </div>
      </div>`}).join(""),d=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${t(e.title)}</h1>
      <p class="ws-sub">${t(e.unitLabel)} · 听音点圆点切分音素，再在右侧四线三格规范拼写整词</p>
      <div class="ws-stu-bar">
        <span>Class：<i class="ws-stu-line"></i></span>
        <span>Name：<i class="ws-stu-line"></i></span>
      </div>
    </div>
    <div class="ek-list">${i}</div>
  </div>`;return v(e.title,d,`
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
  `,!1)}function S(e){const i={1:[[16,16]],2:[[9,9],[23,23]],3:[[9,9],[16,16],[23,23]],4:[[9,9],[23,9],[9,23],[23,23]],5:[[9,9],[23,9],[16,16],[9,23],[23,23]],6:[[9,8],[23,8],[9,16],[23,16],[9,24],[23,24]]};return`<svg width="28" height="28" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="28" height="28" rx="6" fill="#fff" stroke="#1f3a30" stroke-width="2"/>
    ${(i[e]??i[1]).map(([n,l])=>`<circle cx="${n}" cy="${l}" r="2.7" fill="#1f3a30"/>`).join("")}
  </svg>`}function G(e){const i=e.rows.slice(0,6).map(l=>`<tr>
        <td class="rr-die">${S(l.die)}</td>
        ${l.cells.slice(0,5).map(s=>`<td class="rr-cell"><div class="rr-txt">${p(s,!1)}</div><div class="rr-chk">○ ○ ○</div></td>`).join("")}
      </tr>`).join(""),d=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${t(e.title)}</h1>
      <p class="ws-sub">${t(e.subtitle)} · ${t(e.ruleHint)}</p>
      <div class="ws-stu-bar">
        <span>玩家 A：<i class="ws-stu-line"></i></span>
        <span>玩家 B：<i class="ws-stu-line"></i></span>
        <span>胜方：<i class="ws-stu-line" style="min-width:20mm"></i></span>
      </div>
    </div>
    <table class="rr-table">${i}</table>
    <div class="rr-foot">玩法：同桌轮流掷骰子，读出或算出对应点数行内尚未涂黑的任意 1 格，答对打勾涂满圆圈，先连成一整行或完成 15 格者获胜！</div>
  </div>`;return v(e.title,d,`
    .rr-table { width: 100%; border-collapse: collapse; table-layout: fixed; }
    .rr-table td { border: 1.3px solid #2f5d4e; text-align: center; vertical-align: middle; height: 24mm; padding: 2mm; }
    .rr-die { width: 18mm; background: #f8faf8; }
    .rr-txt { font-size: 13pt; font-weight: 700; color: #162b24; word-break: break-word; }
    .rr-chk { margin-top: 2mm; font-size: 8.5pt; color: #94a3b8; letter-spacing: 2px; }
    .rr-foot { margin-top: 4mm; font-size: 9.5pt; color: #475569; text-align: center; }
  `,!0)}function H(e,i){const d=e.subjectId===3,n=p(e.stem,d,{blankTier:"short"}),l=e.mediaSvg?`<div class="wk-svg">${e.mediaSvg}</div>`:"",s=(e.type==="single"||e.type==="multiple")&&Array.isArray(e.options)&&e.options.length>0?`<div class="wk-opts">${e.options.map((a,m)=>`<span><strong>${String.fromCharCode(65+m)}.</strong> ${p(String(a).replace(/^[A-F][.、．\s]+/,""),d)}</span>`).join("")}</div>`:e.type==="judge"?'<div class="wk-judge">（&emsp;&emsp;）</div>':"",o=e.type==="short_answer"?'<div class="wk-work-box"></div>':"";return`<div class="wk-item">
    <div class="wk-stem"><strong>${i}.</strong> ${n}</div>
    ${l}
    ${s}
    ${o}
  </div>`}function O(e){const d=[{badge:"○",heading:"○ 巩固起步",sub:"紧扣本课核心双基，扎实过关",items:e.basic},{badge:"△",heading:"△ 能力进阶",sub:"灵活变式应用，举一反三",items:e.intermediate},{badge:"□",heading:"□ 思维探索",sub:"综合情境建模，启发高阶思考",items:e.challenge}].filter(a=>a.items.length>0),n=d.map(a=>{const m=a.items.map((r,c)=>H(r,c+1)).join("");return`<section class="tp-tier">
        <div class="tp-tier-head">
          <span class="tp-badge">${a.badge}</span>
          <strong>${t(a.heading.replace(/^[○△□]\s*/,""))}</strong>
          <span class="tp-tier-sub">${t(a.sub)}</span>
        </div>
        <div class="tp-tier-body">${m}</div>
      </section>`}).join("");let l="";if(e.includeAnswerKey!==!1){const a=d.map(m=>{const r=m.items.map((c,f)=>`<span><strong>${f+1}.</strong> ${p(x(c.answer,c),c.subjectId===3)}</span>`).join("");return`<div class="tp-ans-sec"><div class="tp-ans-h">${t(m.heading)}</div><div class="tp-ans-grid">${r}</div></div>`}).join("");l=`<div class="ws-page page-break">
      <div class="ws-header">
        <h1 class="ws-title">${t(e.title)} · 教师参考答案</h1>
        <p class="ws-sub">${t(e.volumeLabel)} · ${t(e.unitTitle)}</p>
      </div>
      ${a}
    </div>`}const s=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${t(e.title)}</h1>
      <p class="ws-sub">${t(e.volumeLabel)} · ${t(e.unitTitle)} · 隐性分层 ○ / △ / □ 一纸随堂巩固</p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
        <span>自评：☆ ☆ ☆ ☆ ☆</span>
      </div>
    </div>
    ${n}
  </div>${l}`;return v(e.title,s,`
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
  `,!1)}function W(e){const i=e.questions.slice(0,12),d=[];for(let o=0;o<i.length;o+=6)d.push(i.slice(o,o+6));d.length===0&&d.push([]);const n=d.map((o,a)=>{const m=o.map((r,c)=>{const f=a*6+c+1,g=r.subjectId===3,b=p(r.stem,g,{blankTier:"short"}),h=r.mediaSvg?`<div class="tc-svg">${r.mediaSvg}</div>`:"",u=(r.type==="single"||r.type==="multiple")&&Array.isArray(r.options)&&r.options.length>0?`<div class="tc-opts">${r.options.map(($,y)=>`<span><strong>${String.fromCharCode(65+y)}.</strong> ${p(String($).replace(/^[A-F][.、．\s]+/,""),g)}</span>`).join("")}</div>`:"";return`<article class="tc-card">
            <div class="tc-card-top">
              <span class="tc-no">任务卡 #${String(f).padStart(2,"0")}</span>
              <span class="tc-unit">${t(e.unitTitle.slice(0,14))}</span>
            </div>
            <div class="tc-stem">${b}</div>
            ${h}
            ${u}
            <div class="tc-ans-line">我的解答：<i class="tc-blank"></i></div>
          </article>`}).join("");return`<div class="ws-page${a>0?" page-break":""}">
        <div class="tc-banner">
          <strong>${t(e.title)}</strong>
          <span>${t(e.volumeLabel)} · 沿虚线裁开即可用于小组轮换 / 抽卡闯关（第 ${a+1} 页）</span>
        </div>
        <div class="tc-grid">${m}</div>
      </div>`}).join("");let l="";if(e.includeAnswerKey!==!1&&i.length>0){const o=i.map((a,m)=>`<div class="tc-key-item"><strong>#${String(m+1).padStart(2,"0")}</strong> ${p(x(a.answer,a),a.subjectId===3)}</div>`).join("");l=`<div class="ws-page page-break">
      <div class="ws-header">
        <h1 class="ws-title">${t(e.title)} · 裁剪答案核对卡</h1>
        <p class="ws-sub">可打印后贴于任务卡背面或作为小组长自查卡</p>
      </div>
      <div class="tc-key-grid">${o}</div>
    </div>`}return v(e.title,n+l,`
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
  `,!1)}function Q(e,i,d){const n=i.replace(/^第\d+单元[·.\s]*/,"").slice(0,14)||"本单元核心内容";return e===1?[{tag:"字词积累",title:"生字小老师",detail:`挑出「${n}」中最易写错的 4 个生字，标出关键笔画并各组 2 个词。`},{tag:"朗读表达",title:"有声朗读秀",detail:"挑选本课最喜欢的一个自然段，读给家人听并请家人写一句鼓励评语。"},{tag:"图文创意",title:"课文配插画",detail:`为「${n}」画一幅迷你配图，并在图下配 1–2 句课文原句或感悟。`},{tag:"句式仿写",title:"妙句小模仿",detail:"找出一句精彩的比喻/拟人或排比句，照样子写 2 个生活新句子。"},{tag:"核心任务",title:"单元知识过关卡",detail:`准确默写或口述「${n}」核心字词与重点句子（中心起步格）。`,isCenter:!0},{tag:"思维整理",title:"人物/事件脉络",detail:"用“起因→经过→结果”三步把本单元故事讲给同伴或家长听。"},{tag:"生活联结",title:"生活中的语文",detail:"在街牌、包装盒或课外书里寻找 3 个本单元学过的词语并摘抄。"},{tag:"提问探究",title:"我是小考官",detail:`围绕「${n}」自己编出 2 道选择题或判断题，明天考考同桌。`},{tag:"阅读延伸",title:"好书微推荐",detail:"读一篇与本单元主题相关的课外短文，记录 1 个好词和 1 句收获。"}]:e===2?[{tag:"口算提速",title:"2 分钟速算打卡",detail:d<=2?"完成 10 道本单元口算题并和家长口头核对。":"完成 12 道本单元口算或估算题，记录用时与全对次数。"},{tag:"动手操作",title:"生活量一量/摆一摆",detail:`找身边实物动手操作，用图画记录与「${n}」有关的数学发现。`},{tag:"画图说理",title:"一图讲清一道题",detail:"挑 1 道易错应用题，画出示意图或线段图并给家人讲清每一步算理。"},{tag:"错题门诊",title:"寻找错题小陷阱",detail:"从近期作业挑 1 道错题，红笔圈出错因并重新做对一遍。"},{tag:"核心任务",title:"单元核心例题演练",detail:`独立完成「${n}」的 3 道核心基础题并工整验算（中心起步格）。`,isCenter:!0},{tag:"创编题目",title:"小小命题员",detail:`结合超市购物或校园活动，编 1 道与「${n}」有关的数学题并附答案。`},{tag:"规律观察",title:"数字/图形侦探",detail:"把本单元的一组算式或图形排成一排，写出你发现的 1 条规律。"},{tag:"口头表达",title:"1 分钟数学微讲堂",detail:`用“先算……再算……所以……”向家人讲明白「${n}」的方法。`},{tag:"思维拓展",title:"一题多解挑战",detail:"选 1 道综合题，尝试用两种不同的计算或思考方法得出同样答案。"}]:[{tag:"词汇认读",title:"Word Flashcard",detail:`大声朗读「${n}」全部核心单词 3 遍，并用手指指读拼写。`},{tag:"书写规范",title:"四线三格书法家",detail:"在四线三格中工整抄写 5 个核心单词和 1 个单元主打句型。"},{tag:"情景配音",title:"Dialogue Actor",detail:"分角色朗读课本对话 2 遍，注意问句升调与礼貌停顿。"},{tag:"图文词卡",title:"Draw & Label",detail:`画 3 样与「${n}」相关的物品或场景，并用英文准确标注名称。`},{tag:"核心任务",title:"Key Sentences Check",detail:`流畅说出并默写「${n}」2 组核心问答句（中心起步格）。`,isCenter:!0},{tag:"自然拼读",title:"Phonics Hunter",detail:"找出 4 个含有本单元字母组合发音的单词，划出相同发音部分。"},{tag:"家庭采访",title:"Mini Interview",detail:"用本单元核心问句采访一位家人，并记录下对方的英文回答。"},{tag:"趣味创编",title:"Mini Chant",detail:"把本单元 4 个新词编成一句有节奏的英文小歌谣并拍手读出来。"},{tag:"自我挑战",title:"3-Sentence Story",detail:`围绕「${n}」用英文写出或说出 3 句连贯的自我介绍或小短文。`}]}function U(e){const d=e.cells.slice(0,9).map((s,o)=>`<div class="cb-cell${s.isCenter||o===4?" is-center":""}">
        <div class="cb-top">
          <span class="cb-tag">${t(s.tag)}</span>
          <span class="cb-chk">□ 已完成</span>
        </div>
        <div class="cb-title">${t(s.title)}</div>
        <div class="cb-detail">${t(s.detail)}</div>
        <div class="cb-sign">日期：____月____日&emsp;星级：☆☆☆</div>
      </div>`).join(""),n=`<div class="ws-page">
    <div class="ws-header">
      <h1 class="ws-title">${t(e.title)}</h1>
      <p class="ws-sub">${t(e.volumeLabel)} · ${t(e.unitTitle)} · 从中心起步格出发，横/竖/斜连成三格即达成弹性作业目标</p>
      <div class="ws-stu-bar">
        <span>班级：<i class="ws-stu-line"></i></span>
        <span>姓名：<i class="ws-stu-line"></i></span>
        <span>家长确认：<i class="ws-stu-line" style="min-width:22mm"></i></span>
      </div>
    </div>
    <div class="cb-grid">${d}</div>
    <div class="cb-foot">弹性自主说明：请先完成正中央「核心起步格」，再任选同一直线上的另外 2 格完成并在右上角打勾；学有余力欢迎挑战更多格子！</div>
  </div>`;return v(e.title,n,`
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
  `,!1)}function Y(e){const i=s=>{const o=e.steps.slice(0,4).map((r,c)=>`<li><span class="ac-num">${c+1}</span><span>${p(r,!1)}</span></li>`).join(""),a=e.examples.slice(0,s?2:3).map(r=>`<div class="ac-ex">
          <div class="ac-ex-q">${p(r.prompt,!1)}</div>
          <div class="ac-ex-a">${p(r.detail,!1)}</div>
        </div>`).join(""),m=e.pitfalls.slice(0,3).map(r=>`<li>${p(r,!1)}</li>`).join("");return`<section class="ac-card${s?" is-a5":""}">
      <div class="ac-head">
        <div class="ac-kicker">${t(e.volumeLabel)} · 知识锚图</div>
        <h2 class="ac-title">${t(e.title)}</h2>
        <div class="ac-unit">${t(e.unitTitle)}</div>
      </div>
      <div class="ac-rule-box">
        <div class="ac-sec-label">核心口诀 / 规律</div>
        <div class="ac-rule-txt">${p(e.keyRule,!1)}</div>
      </div>
      <div class="ac-box">
        <div class="ac-sec-label">解题 / 运用步骤</div>
        <ol class="ac-steps">${o}</ol>
      </div>
      <div class="ac-box">
        <div class="ac-sec-label">课堂典例示范</div>
        <div class="ac-ex-list">${a}</div>
      </div>
      <div class="ac-pit-box">
        <div class="ac-sec-label">易错避坑提醒</div>
        <ul class="ac-pits">${m}</ul>
      </div>
    </section>`},d=e.mode==="notebook_a5_2up",n=d?`<div class="ws-page"><div class="ac-2up">${i(!0)}<div class="ac-cut"><span>沿虚线裁切 · 粘贴至课堂笔记本</span></div>${i(!0)}</div></div>`:`<div class="ws-page">${i(!1)}</div>`;return v(e.title,n,`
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
  `,d)}function V(e){const i=()=>{const l=e.askPrompts.slice(0,3).map((s,o)=>`<div class="pm-qa">
          <div class="pm-q"><strong>提问 ${o+1}：</strong>${p(s.question,!1)}</div>
          <div class="pm-a">核对要点：${p(s.checkHint,!1)}</div>
        </div>`).join("");return`<article class="pm-card">
      <div class="pm-head">
        <span class="pm-badge">家校伴学 · 5 分钟</span>
        <h2>${t(e.title)}</h2>
        <div class="pm-sub">${t(e.volumeLabel)} · ${t(e.unitTitle)}</div>
      </div>
      <div class="pm-block">
        <div class="pm-label">一、本课学习目标（家长一看就懂）</div>
        <p class="pm-p">${t(e.goalSummary)}</p>
      </div>
      <div class="pm-block">
        <div class="pm-label">二、居家 3 句口头抽查话术</div>
        ${l}
      </div>
      <div class="pm-warn">
        <strong>三、最容易出错的小提醒：</strong>${t(e.pitfallTip)}
      </div>
      <div class="pm-block">
        <div class="pm-label">四、2 分钟亲子小互动</div>
        <p class="pm-p">${t(e.homeActivity)}</p>
      </div>
      <div class="pm-sign">
        <span>学生姓名：________</span>
        <span>伴学评价：□ 很熟练 □ 需再练</span>
        <span>家长签字：________</span>
      </div>
    </article>`},d=`<div class="ws-page">
    <div class="pm-wrap">
      ${i()}
      <div class="pm-cut"><span>沿虚线一裁两份 · 每生一张夹入联系本</span></div>
      ${i()}
    </div>
  </div>`;return v(e.title,d,`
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
  `,!1)}function C(e){const i=new Set,d=[];for(const r of e){const c=String(r.have??"").trim(),f=String(r.ask??"").trim();if(!c||!f)continue;const g=c.toLowerCase();i.has(g)||(i.add(g),d.push({have:c,ask:f}))}if(d.length<2)return{cards:[],isClosedLoop:!1};const n=d.length,l=d.map((r,c)=>{const f=d[(c+1)%n];return{cardNo:c+1,haveText:r.have,askText:f.ask,nextHaveText:f.have}}),s=new Set,o=new Map;l.forEach((r,c)=>o.set(r.haveText.toLowerCase(),c));let a=0;for(let r=0;r<n&&!s.has(a);r+=1){s.add(a);const c=o.get(l[a].nextHaveText.toLowerCase());if(c===void 0)break;a=c}const m=s.size===n&&a===0;return{cards:l,isClosedLoop:m}}function J(e){const{cards:i}=C(e.pairs),d=[];for(let o=0;o<i.length;o+=8)d.push(i.slice(o,o+8));d.length===0&&d.push([]);const n=d.map((o,a)=>{const m=o.map(r=>`<article class="rc-card">
            <div class="rc-top">
              <span class="rc-id">接龙卡 #${String(r.cardNo).padStart(2,"0")}</span>
              <span class="rc-total">共 ${i.length} 张闭环</span>
            </div>
            <div class="rc-have">
              <div class="rc-lbl">我有：</div>
              <div class="rc-val">${p(r.haveText,!1)}</div>
            </div>
            <div class="rc-ask">
              <div class="rc-lbl">谁有：</div>
              <div class="rc-val-ask">${p(r.askText,!1)}</div>
            </div>
          </article>`).join("");return`<div class="ws-page${a>0?" page-break":""}">
        <div class="rc-banner">
          <strong>${t(e.title)}</strong>
          <span>${t(e.volumeLabel)} · ${t(e.unitTitle)} · 沿虚线裁开全班发牌（第 ${a+1}/${d.length} 页）</span>
        </div>
        <div class="rc-grid">${m}</div>
      </div>`}).join("");let l="";if(e.includeMasterOrder!==!1&&i.length>0){const o=i.map(a=>`<tr>
          <td>#${String(a.cardNo).padStart(2,"0")}</td>
          <td>${p(a.haveText,!1)}</td>
          <td>${p(a.askText,!1)}</td>
          <td>→ #${String(a.cardNo%i.length+1).padStart(2,"0")}（${p(a.nextHaveText,!1)}）</td>
        </tr>`).join("");l=`<div class="ws-page page-break">
      <div class="ws-header">
        <h1 class="ws-title">${t(e.title)} · 教师接龙顺序总控表</h1>
        <p class="ws-sub">任意一张卡牌均可作为起点，完整接龙一圈共 ${i.length} 步后精准回到起牌同学</p>
      </div>
      <table class="rc-master">
        <thead><tr><th style="width:14%">卡号</th><th style="width:26%">我有（答案）</th><th style="width:32%">谁有（提问线索）</th><th style="width:28%">下一位接棒</th></tr></thead>
        <tbody>${o}</tbody>
      </table>
    </div>`}return v(e.title,n+l,`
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
  `,!1)}export{C as buildCyclicRelayDeck,Q as buildDefaultChoiceBoardCells,I as renderChineseFrayerVocabHtml,D as renderChineseReadingWritingScaffoldHtml,U as renderChoiceBoard3x3Html,J as renderClassRelayCardsHtml,Y as renderClassroomAnchorChartHtml,W as renderCutoutTaskCardsHtml,K as renderEnglishElkoninPhonicsHtml,N as renderExitTicketHtml,V as renderParentMiniGuideHtml,E as renderPlaceValueDailyMatHtml,G as renderRollAndReadMatHtml,F as renderSpiralReviewWorksheetHtml,B as renderTenFrameNumberBondHtml,O as renderTieredLessonPackHtml};
