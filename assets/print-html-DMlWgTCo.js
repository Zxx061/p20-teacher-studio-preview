import{k as Xe}from"./vendor-katex-DNQxR4sp.js";import{P as ne,F as Y,M as et,Q as tt,f as Z,L as Ie,N as oe,O as J,H as st,R as it,T as at,U as Ae,V as Ee,W as nt,n as ke,o as _e,p as ce,q as de}from"./index-BR7BbFnz.js";import{r as re,e as ot}from"./pinyin-four-line-C20Am-Yr.js";import"./vendor-ui-CSXsUT1N.js";import"./vendor-static-store-Fi0aAjuU.js";function w(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function lt(e,t="standard",s="relaxed",i=1,a=1,n=!1){const c=Math.max(1,Math.min(6,Math.trunc(Number(e||3)))),p=c<=2,l=c===3||c===4;let m=p?13.5:l?12:11,g=p?1.82:l?1.72:1.64;t==="gb_large"?(m=p?15.5:l?13.8:12,g=p?1.9:l?1.8:1.72):t==="compact_save"&&(m=p?11.5:l?10.8:10.2,g=p?1.62:l?1.54:1.48);const o=s==="ultra"?.89:s==="compact"?.94:1,S=n?.82:1,_=Math.round(m*o*i*a*S*100)/100,r=Math.round(g*(s==="ultra"?.9:s==="compact"?.95:1)*a*100)/100,f=Math.round(Math.max(13.2,Math.min(22,_*1.32))*10)/10,k=Math.round(Math.min(20,Math.max(13,_*1.42))*10)/10,b=Math.round((_+.5)*10)/10,M=Math.round(Math.max(9.2,_-.3)*10)/10,u=p?`${J}, "Kaiti SC", "STKaiti", "KaiTi", "Noto Serif SC", "Songti SC", "SimSun", serif`:`${J}, "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif`,H=p?"KaiTi, STKaiti, SimSun, serif":"SimSun, Songti SC, serif",q=n?p?10.5:8.8:p?t==="gb_large"?14.2:13.2:10.8,j=Math.round(q*3.78),N=n?6.6:8.2,$=Math.round(N*3.55);return{bodyPt:_,canvasPx:f,titlePt:k,secTitlePt:b,optPt:M,lineHeight:r,fontFamily:u,wordFontFamily:H,tzgMm:q,tzgPx:j,essayCellMm:N,essayCellPx:$,enFourLineMm:n?8.2:9.5,enFourLineGapMm:n?2.6:3.6,shortLineMm:n?7.2:8.5,gradeBandLabel:p?"一二年级楷体大字":l?"三四年级舒展字号":"五六年级出版宋体"}}function Re(e,t=!1){let s=String(e??"").replace(/🎧\s*/g,"");return t||(s=s.replace(/"([^"\n]*[\u4e00-\u9fffāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ][^"\n]*)"/g,"“$1”"),s=s.replace(/([\u4e00-\u9fff]),(?=[\u4e00-\u9fff“「《])/g,"$1，"),s=s.replace(/([\u4e00-\u9fff）])\.(\s*$)/g,"$1。$2")),s}function I(e,t=!1,s={}){let i=Re(Ee(Y(String(e??""),t),t),t);s.appendChoiceBracket&&!/（[\u3000\s]*）|\(\s*\)/.test(i)&&(i=`${i.trimEnd()}（　　）`);const a=s.blankTier==="poem"?"q-fill-underline fill-poem":s.blankTier==="long"?"q-fill-underline fill-long":s.blankTier==="medium"?"q-fill-underline fill-medium":"q-fill-underline",n=p=>{let l=w(p).replace(/&lt;u&gt;([a-zA-Z-]{1,6})&lt;\/u&gt;/g,'<u class="phonics-u">$1</u>').replace(/（[\u3000\s]{0,10}）/g,'<span class="q-choice-blank">（&emsp;&emsp;）</span>').replace(/(^|[\u4e00-\u9fff：:？?。\s])\(\s*\)(?=[。？！?.,，\s]|$)/g,'$1<span class="q-choice-blank">（&emsp;&emsp;）</span>').replace(/？\s*(<span class="q-choice-blank">)/g,"？$1").replace(/_{3,}/g,`<span class="${a}"></span>`).replace(/(<span class="q-fill-underline[^"]*"><\/span>)\s*([。？！，、；：.?!,])/g,'<span class="q-tail-nowrap">$1$2</span>').replace(/□/g,'<span class="q-hollow-box" aria-label="方框"></span>').replace(/○/g,'<span class="q-compare-circle" aria-label="圆圈"></span>').replace(/\n/g,"<br/>");return s.glueTrailingBracket!==!1&&(l=l.replace(/([\u4e00-\u9fffA-Za-z0-9？?！!：:。.,]{1,2})\s*(<span class="q-choice-blank">[^<]+<\/span>[。？！?]?)\s*$/u,'<span class="q-tail-nowrap">$1$2</span>')),l=l.replace(/？/g,'<span class="cjk-qmark">？</span>'),l};return i.includes("$")?i.split(/(\$[^$]+\$)/g).map(p=>{if(p.startsWith("$")&&p.endsWith("$")&&p.length>2){const l=nt(p.slice(1,-1).trim()).replace(/\\frac(?=\s*\{)/g,"\\dfrac");try{const m=/\\(?:d|t)?frac\b/.test(l),g=Xe.renderToString(l,{throwOnError:!1,displayMode:!1,output:"mathml"});return m?`<span class="math-tall-frac">${g}</span>`:g}catch{return w(l)}}return n(p)}).join(""):n(i)}function rt(e,t=!1){const i=Re(Y(String(e??""),t),t).split(/\n+/).map(n=>n.trim()).filter(Boolean);if(i.length===0)return"";const a=t?"gp-para en":"gp-para zh";return i.map(n=>`<p class="${a}">${I(n,t,{glueTrailingBracket:!1})}</p>`).join("")}function Ge(e,t="",s=!1){const i=s?`${Math.round(e)}px`:`${e}mm`,a=t?`<text x="50" y="76" text-anchor="middle" font-size="68" fill="#cbd5e1" font-family="KaiTi, STKaiti, Kaiti SC, serif">${w(t)}</text>`:"";return`<span class="tzg-svg-box" style="display:inline-flex;flex:0 0 auto;vertical-align:middle;width:${i};height:${i}"><svg viewBox="0 0 100 100" width="100%" height="100%" style="display:block;width:100%;height:100%" xmlns="http://www.w3.org/2000/svg"><rect x="1.5" y="1.5" width="97" height="97" fill="#fff" stroke="#334155" stroke-width="2.6"/><line x1="50" y1="2" x2="50" y2="98" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="6,5"/><line x1="2" y1="50" x2="98" y2="50" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="6,5"/>${a}</svg></span>`}function Se(e){if(/补全诗句|默写|写出下句|写出上句/.test(e.stem||""))return"poem";const s=Z(e.answer,{type:e.type,options:e.options}).replace(/\s+/g,"").length;return s>=11?"poem":s>=7?"long":s>=4?"medium":"short"}function pe(e,t,s,i,a="auto"){if(a==="row4")return 4;if(a==="grid2")return 2;if(a==="col1"||e.length===0)return 1;const n=i*.3528,c=Math.max(...e.map(l=>{const m=Y(String(l).replace(/^[A-F][.、．\s]+/,""),t);let g=0;for(const o of m)g+=/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(o)?1.02:.56;return g*n+9.5})),p=Math.max(80,s-8);return e.length===4&&c*4+12<=p?4:c*2+8<=p?2:1}function Tt(e,t){return e==="exam"?{scenePreset:"exam",paperSize:"A3_2COL",density:"compact",typographyTier:"standard",showBindingLine:!0,infoLayout:"left",showHeaderMeta:!0,showScoreTable:!0,scoreTableReviewer:!0,sectionScoreBox:!0,showScoreMode:"smart",answerGuideLine:!0,answerSheetBarcode:!0,handwritingScore:(t==null?void 0:t.subjectId)===1?3:0,pageNumber:!0,notice:`1. 答题前请将学校、班级、姓名和学号填写在左侧密封线内。
2. 请保持卷面整洁，字迹工整，按题号规范作答。`}:e==="practice"?{scenePreset:"practice",paperSize:"A4",density:"compact",typographyTier:"standard",showBindingLine:!1,infoLayout:"top",showHeaderMeta:!0,showScoreTable:!1,scoreTableReviewer:!1,sectionScoreBox:!1,showScoreMode:"smart",answerGuideLine:!0,answerSheetBarcode:!1,handwritingScore:0,pageNumber:!0,notice:""}:{scenePreset:"unit",paperSize:"A4",density:"relaxed",typographyTier:"standard",showBindingLine:!1,infoLayout:"top",showHeaderMeta:!0,showScoreTable:!1,scoreTableReviewer:!1,sectionScoreBox:!1,showScoreMode:"smart",answerGuideLine:!0,answerSheetBarcode:!1,handwritingScore:0,pageNumber:!0,notice:""}}function Oe(e,t){const s=t.scenePreset==="practice"||t.scenePreset==="unit"||t.scenePreset==="exam"?t.scenePreset:e.kind==="lesson_worksheet"?"practice":"unit",i=t.paperSize&&ne[t.paperSize]?t.paperSize:s==="exam"?"A3_2COL":"A4",a=t.typographyTier==="gb_large"||t.typographyTier==="standard"||t.typographyTier==="compact_save"?t.typographyTier:"standard",n=t.density==="relaxed"||t.density==="compact"||t.density==="ultra"?t.density:t.compactMode===!0||s==="practice"||a==="compact_save"?"compact":"relaxed",c=t.exportBundle==="student_only"||t.exportBundle==="student_and_sheet"||t.exportBundle==="teacher_only"||t.exportBundle==="full"||t.exportBundle==="custom"?t.exportBundle:t.includeStudentPaper===!1&&t.includeTeacherExplanation?"teacher_only":t.includeAnswerSheet||t.includeQuickAnswerCard||t.includeTeacherExplanation||t.includeListeningScript?"custom":"student_only";let p=t.includeStudentPaper??!0,l=t.includeAnswerSheet??!1,m=!!t.includeQuickAnswerCard,g=t.includeTeacherExplanation??!1,o=t.includeListeningScript??!1;t.exportBundle==="student_only"?(p=!0,l=!1,m=!1,g=!1,o=!1):t.exportBundle==="student_and_sheet"?(p=!0,l=!0,g=t.includeTeacherExplanation??!1,o=t.includeListeningScript??!1):t.exportBundle==="teacher_only"?(p=!1,l=!1,g=!0,o=t.includeListeningScript??!0):t.exportBundle==="full"&&(p=!0,l=t.includeAnswerSheet??!0,g=t.includeTeacherExplanation??!0,o=t.includeListeningScript??!0);const S=t.showBindingLine??s==="exam",_=t.infoLayout==="top"||t.infoLayout==="left"||t.infoLayout==="none"?t.infoLayout:t.showHeaderMeta===!1?"none":S?"left":"top",r=Number(t.fontScale??1),f=r<=.92?.9:r>=1.08?1.1:1,k=t.oralColumns===4||t.oralColumns===5?t.oralColumns:3,b=t.verticalColumns===2||t.verticalColumns===4?t.verticalColumns:2,M=t.blankScale===.8||t.blankScale===1.3?t.blankScale:1,u=t.handwritingScore===3||t.handwritingScore===5||t.handwritingScore===10?t.handwritingScore:0,H=t.bonusScore===5||t.bonusScore===10||t.bonusScore===20?t.bonusScore:0,q=t.showScoreMode==="smart"||t.showScoreMode==="always"||t.showScoreMode==="none"?t.showScoreMode:t.showScore===!1?"none":"smart",j=t.evaluationMode==="star_encourage"||t.evaluationMode==="grade_level"||t.evaluationMode==="score_points"?t.evaluationMode:"auto",N=t.stealthTierBadge==="circle"||t.stealthTierBadge==="triangle"||t.stealthTierBadge==="square"?t.stealthTierBadge:"none",$=j==="star_encourage"||j==="grade_level"?"none":q;return{scenePreset:s,paperSize:i,exportBundle:c,density:n,typographyTier:a,fontScale:f,duplex:t.duplex??i==="A4_2UP_A5",duplexFlip:t.duplexFlip==="long"?"long":"short",a5Imposition:t.a5Imposition==="booklet"?"booklet":"copy2",optionLayout:t.optionLayout==="row4"||t.optionLayout==="grid2"||t.optionLayout==="col1"?t.optionLayout:"auto",answerSheetTheme:t.answerSheetTheme==="exam_red"?"exam_red":"classic_black",answerSheetBarcode:t.answerSheetBarcode??s==="exam",showBindingLine:S,schoolName:String(t.schoolName??"").trim(),infoLayout:_,notice:String(t.notice??"").trim(),sectionNaming:t.sectionNaming==="standard"||t.sectionNaming==="primary"?t.sectionNaming:"auto",judgeStyle:t.judgeStyle==="options"?"options":"bracket",oralColumns:k,verticalColumns:b,blankScale:M,showScore:$!=="none",showScoreMode:$,evaluationMode:j,stealthTierBadge:N,includeExamSignoffSheet:!!t.includeExamSignoffSheet,answerGuideLine:t.answerGuideLine??!0,includeStudentPaper:p,includeAnswerSheet:l,includeQuickAnswerCard:m,includeTeacherExplanation:g,includeListeningScript:o,includeBlueprintTable:!!t.includeBlueprintTable,fitOnePageTighten:!!t.fitOnePageTighten,showHeaderMeta:_!=="none",showScoreTable:t.showScoreTable??s==="exam",scoreTableReviewer:t.scoreTableReviewer??s==="exam",sectionScoreBox:t.sectionScoreBox??s==="exam",handwritingScore:u,bonusScore:H,scratch:t.scratch==="below"||t.scratch==="page"?t.scratch:"none",graphPaper:t.graphPaper==="grid"||t.graphPaper==="dot"?t.graphPaper:"none",graphPaperHeight:Math.min(120,Math.max(40,Number(t.graphPaperHeight??65))),essayColumns:Math.min(24,Math.max(14,Number(t.essayColumns??20))),essayMark:t.essayMark??!0,pageNumber:t.pageNumber??!0,printRuler:!!t.printRuler}}const ct={calculation:"算一算",single:"选一选",multiple:"选一选",judge:"判一判",fill:"填一填",cloze:"填一填",matching:"连一连",sorting:"排一排",pinyin_word:"看拼音，写词语",short_answer:"想一想，做一做"},We=["一","二","三","四","五","六","七","八","九","十"];function De(e){return String(e??"").replace(/\s*[（(][^）)]*(?:SVG|矢量图|四档评分|按四档评分)[^）)]*[）)]/gi,"").replace(/\s*[（(](?:必做|选做|套题|五选五套题)[）)]/g,"").replace(/\s*[（(]套题[，,]\s*读两遍[）)]/g,"（读两遍）").trim()}function dt(e,t,s,i,a){const n=De(e);if(/基础过关|能力提升|思维拓展|数一数|比一比|画一画|分一分|认一认|看图列式|直接写出得数|解决问题|口算|听录音|听问句|听对话|听短文|听力|Listen/i.test(n)||!(i==="primary"||i==="auto"&&s<=2)||a.length===0)return n;const p=a[0].type;if(!a.every(S=>S.type===p))return n;const m=ct[p];if(!m)return n;const g=n.match(/^([一二三四五六七八九十]+[、.．]\s*)/);return`${g?g[1]:`${We[t]??t+1}、`}${m}`}function ue(e,t="auto"){const s=new Map(e.items.map(l=>[l.questionId,l])),i=[],a=[],n=new Set;let c=1;e.sections.forEach((l,m)=>{const g=[];let o=0,S=0;for(const _ of l.questionIds){const r=s.get(_);if(!r||n.has(_))continue;n.add(_);const f=Math.max(-2,Math.min(8,Math.trunc(Number(r.extraBlankLines??0)||0))),k=he(r.question,r.score,l.title,f),b={no:k?0:c++,oralOrder:k?++S:void 0,sectionIdx:m,sectionTitle:l.title,score:r.score,extraBlankLines:f,question:r.question};g.push(b),i.push(b),o+=r.score}g.length>0&&a.push({sectionIdx:m,title:l.title,displayTitle:dt(l.title,m,e.grade,t,g.map(_=>_.question)),targetScore:Math.round(o*100)/100,entries:g})});const p=e.items.filter(l=>!n.has(l.questionId));if(p.length>0){const l=a.length;let m=0;const g=p.map(o=>{const S=Math.max(-2,Math.min(8,Math.trunc(Number(o.extraBlankLines??0)||0))),_=he(o.question,o.score,"补充试题",S),r={no:_?0:c++,oralOrder:_?++m:void 0,sectionIdx:l,sectionTitle:"补充试题",score:o.score,extraBlankLines:S,question:o.question};return i.push(r),r});a.push({sectionIdx:l,title:"补充试题",displayTitle:"补充试题",targetScore:Math.round(g.reduce((o,S)=>o+S.score,0)*100)/100,entries:g})}return{numbered:i,sectionsRender:a}}function Ue(e){const{numbered:t}=ue(e,"standard"),s=t.length,i=Math.round(t.reduce((r,f)=>r+Number(f.score||0),0)*100)/100;let a=0;const n={basic:{count:0,score:0},medium:{count:0,score:0},challenge:{count:0,score:0}},c=new Map,p=new Map,l=new Map([["recall",0],["understand",0],["apply",0],["explore",0]]);for(const r of t){const f=Math.min(5,Math.max(1,Number(r.question.difficulty||2)));a+=f*(r.score||1),f<=2?(n.basic.count+=1,n.basic.score+=r.score):f===3?(n.medium.count+=1,n.medium.score+=r.score):(n.challenge.count+=1,n.challenge.score+=r.score);const k=c.get(r.question.type)??{count:0,score:0};k.count+=1,k.score+=r.score,c.set(r.question.type,k);const b=r.question.unitCode||"GENERAL",M=r.question.unitTitle||r.question.knowledgeName||"本册综合",u=p.get(b)??{unitTitle:M,count:0,score:0,questionNos:[]};u.count+=1,u.score+=r.score,u.questionNos.push(r.no),p.set(b,u);const H=r.question.cognitiveLevel??"understand";l.set(H,(l.get(H)??0)+1)}const m=i>0?a/i:2,g=Math.max(.55,Math.min(.95,Math.round((1.06-m*.1)*100)/100)),o=g>=.85?"基础友好":g>=.76?"难度均衡":g>=.68?"适度拔高":"综合挑战",S=(r,f)=>f>0?Math.round(r/f*100):0,_={recall:"识记再现",understand:"理解辨析",apply:"综合应用",explore:"探究拓展"};return{totalQuestions:s,totalScore:i,avgDifficulty:g,difficultyLabel:o,difficultyBuckets:[{level:"basic",label:"基础题",count:n.basic.count,score:Math.round(n.basic.score*10)/10,percent:S(n.basic.count,s)},{level:"medium",label:"中等题",count:n.medium.count,score:Math.round(n.medium.score*10)/10,percent:S(n.medium.count,s)},{level:"challenge",label:"拔高题",count:n.challenge.count,score:Math.round(n.challenge.score*10)/10,percent:S(n.challenge.count,s)}],typeBreakdown:Array.from(c.entries()).map(([r,f])=>({type:r,label:tt[r]??r,count:f.count,score:Math.round(f.score*10)/10,percent:S(f.score,i)})),unitCoverage:Array.from(p.entries()).map(([r,f])=>({unitCode:r,unitTitle:f.unitTitle,count:f.count,score:Math.round(f.score*10)/10,questionNos:f.questionNos})).sort((r,f)=>f.score-r.score),cognitiveBreakdown:["recall","understand","apply","explore"].map(r=>({level:r,label:_[r],count:l.get(r)??0,percent:S(l.get(r)??0,s)}))}}function Ye(e,t=10.5,s){const i=[];for(let a=0;a<e;a+=1)i.push(Ge(t,(s==null?void 0:s[a])??"",!1));return`<span class="tzg-group" style="display:inline-flex;flex-wrap:wrap;gap:3px;align-items:center">${i.join("")}</span>`}function ie(e=3,t=!1,s){return Array.from({length:e}).map((i,a)=>{const n=s!=null&&s[a]?`<em class="en-trace-inline">${w(s[a])}</em>`:"";return`<div class="en-four-line ${t?"sm":""}"><span></span><span></span><span></span><span></span>${n}</div>`}).join("")}function pt(e,t=!1,s=3){if(e.kind==="zh_hanzi"){const a=t?8.8:s<=2?12.2:10.2,n=e.items.slice(0,t?4:6).map(c=>`<div class="md-hz-item">
          <div class="md-hz-lead">
            ${c.secondary?`<div class="md-hz-py">${w(c.secondary)}</div>`:""}
            <div class="md-hz-char">${w(c.primary)}</div>
          </div>
          <div class="md-hz-boxes">${Ye(t?2:3,a,[c.primary])}</div>
        </div>`).join("");return`<div class="micro-drill-box">
      <div class="micro-drill-head"><span>${w(e.title)}</span><span class="micro-drill-sub">先描红 1 格，再工整临写</span></div>
      <div class="md-hz-grid">${n}</div>
    </div>`}if(e.kind==="math_oral"){const a=e.items.slice(0,t?6:8).map(n=>`<div class="md-math-cell">${I(n.primary)} <span class="md-math-line"></span></div>`).join("");return`<div class="micro-drill-box">
      <div class="micro-drill-head"><span>${w(e.title)}</span><span class="micro-drill-sub">限时 2 分钟 · 直接写出得数</span></div>
      <div class="md-math-grid ${t?"cols-3":"cols-4"}">${a}</div>
    </div>`}const i=e.items.slice(0,t?4:6).map(a=>`<div class="md-en-item">
        <div class="md-en-cue"><b>${w(a.primary)}</b><span>${w(a.secondary??"")}</span></div>
        ${ie(1,!0,[a.primary])}
      </div>`).join("");return`<div class="micro-drill-box">
    <div class="micro-drill-head"><span>${w(e.title)}</span><span class="micro-drill-sub">在四线三格内规范抄写</span></div>
    <div class="md-en-grid">${i}</div>
  </div>`}function mt(e,t){const s=e==="grid"?5:10,i=e==="grid"?"作图与方格纸（每格 5mm）":"作图与点子图（点距 1cm）",a=`gp_${e}_${t}`,n=e==="grid"?`<path d="M ${s} 0 L 0 0 0 ${s}" fill="none" stroke="#94a3b8" stroke-width="0.22"/>`:`<circle cx="${s/2}" cy="${s/2}" r="0.6" fill="#64748b"/>`;return`<div class="graph-paper-box">
    <div class="graph-paper-title">${i}</div>
    <svg width="100%" height="${t}mm" viewBox="0 0 180 ${t}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="${a}" width="${s}" height="${s}" patternUnits="userSpaceOnUse">${n}</pattern>
      </defs>
      <rect x="0.2" y="0.2" width="179.6" height="${t-.4}" fill="url(#${a})" stroke="#475569" stroke-width="0.4"/>
    </svg>
  </div>`}function gt(){const e=[];for(let t=0;t<=100;t+=1){const s=t%10===0?5.2:t%5===0?3.5:2.1;e.push(`<line x1="${t+2}" y1="0" x2="${t+2}" y2="${s}" stroke="#334155" stroke-width="${t%10===0?.35:.2}"/>`),t%10===0&&e.push(`<text x="${t+2}" y="8.2" font-size="2.6" text-anchor="middle" fill="#334155">${t/10}</text>`)}return`<div class="print-ruler-box">
    <span class="ruler-label">打印比例校准尺（10 cm）：</span>
    <svg width="104mm" height="10mm" viewBox="0 0 104 10" xmlns="http://www.w3.org/2000/svg">
      <line x1="2" y1="0" x2="102" y2="0" stroke="#334155" stroke-width="0.4"/>
      ${e.join("")}
    </svg>
  </div>`}function ye(e,t,s=""){if(e.type!=="calculation"||e.groupId||e.mediaSvg)return!1;const i=/直接写出得数|口算/.test(s)&&!/竖式|脱式|递等式|解方程|简算|简便计算/.test(s);if(/竖式|脱式|递等式|解方程|简算|简便计算/.test(s)||!i&&t>=4||Ie(e))return!1;const a=Y(e.stem).replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g,"$1/$2").replace(/\\times\b/g,"×").replace(/\\div\b/g,"÷").replace(/\\cdot\b/g,"·").replace(/\\[a-zA-Z]+/g,"").replace(/\$/g,"").trim();return/竖式|脱式|递等式|简算|解方程|方程|看图|[a-z]/i.test(a)||!/[+\-×÷]/.test(a)?!1:a.length<=32}function Ce(e,t=0,s=""){if(e.type!=="calculation"||e.groupId||e.mediaSvg||e.grade===1&&e.semester===1||/直接写出得数|口算/.test(s)&&!/竖式|脱式|递等式|解方程|解比例|简算|简便计算/.test(s)||Ie(e))return!1;const i=Y(e.stem);return/竖式|脱式|递等式|解方程|解比例|简算|简便计算|列竖式|计算下面/.test(i)||/(?:^|\s)\d*\.?\d*x\s*[+\-×÷=:]|[:=]\s*x\b/i.test(i)?!0:t>=4&&/[+\-×÷=]/.test(i)}function Pe(e,t=""){let s=String(e??"").trim();const i=String(t??"");return/解比例|解方程|方程|比例/.test(i)||/^(?:解比例|解方程)[：:\s]/.test(s)?s=s.replace(/^(?:解比例|解方程)[：:\s]*/,"").replace(/[，,]\s*求\s*x\s*=\s*_+\s*$/i,"").trim():/竖式|脱式|递等式|简算|简便|计算|算一算/.test(i)&&(s=s.replace(/^(?:用竖式计算|列竖式计算|竖式计算|脱式计算|递等式计算|简便计算|简算|计算下列各题|计算下面各题|计算小数乘法|计算分数乘法|计算)[：:\s]*/,"").replace(/^运用[^：:]{2,14}简便计算[：:\s]*/,"").trim()),s||e}function me(e,t=""){var p;let s=String(e.stem??"");const i=String(t??""),a=/听录音|听力|听问句|听短文|听对话|Listen/i.test(i),n=e.groupId!==null&&e.groupId!==void 0,c=/阅读|短文|完形|对话|听短文|听对话/.test(i);if(e.type==="judge"){if(s=s.replace(/^判断下列说法是否正确[：:]\s*/,"").replace(/^判断[：:]\s*/,""),e.subjectId===3&&e.audioText&&a){const l=s.replace(/^听录音[，,]?\s*判断(?:下面|下列)?(?:句子|对话|内容)?(?:内容)?(?:是否与(?:所听)?内容相符|正[（(]?T[）)]?误[（(]?F[）)]?|对[（(]?√[）)]?错[（(]?×[）)]?)[。：:]?\s*(?:（每小题读[一两]遍）|\(每小题读[一两]遍\)|（读[一两]遍）)?\s*/i,"").trim();l&&(s=l)}}else X(e)&&(s=s.replace(/\s*□\s*[+\-○]\s*□\s*=\s*_*\s*$/,"").trim());if(e.subjectId===3){if(n||c){const l=s.replace(/^(?:阅读(?:短文|对话)?[，,]?\s*(?:选择(?:最?佳|正确)?答案|回答问题|判断下列句子正[（(]?T[）)]?误[（(]?F[）)]?)|听(?:短文|对话)[，,]?\s*(?:选择(?:最?佳|正确)?答案|回答问题|判断正误))[：:\s]*/i,"").trim();l&&(s=l)}if(s=s.replace(/^Choose the best answer[^:：]*[:：]\s*/i,"").trim(),e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg")){const l=s.replace(/^(?:看图[，,]\s*)?Look at the picture\.\s*/i,"").trim();l&&(s=l)}if(a&&(e.audioText&&e.audioText.trim())&&!((p=e.mediaSvg)!=null&&p.trim().startsWith("<svg"))&&(e.type==="single"||e.type==="multiple")&&/^(?:听录音(?:中的问句)?[，,]?\s*(?:根据所听内容)?(?:选出(?:你听到的|与所听内容相符的|最恰当的)?(?:单词|词组|短语|句子|图片|字母|答语|应答语|选项|一项|内容|正确答语|正确答案)(?:[或、/与](?:单词|词组|短语|句子|图片|字母|答语|应答语|选项|一项))?|选择正确的?(?:单词|词组|短语|句子|图片|字母|答语|一项)(?:[或、/与](?:单词|词组|短语|句子|图片|字母|答语|一项))?)[。.]?(?:（每小题读[一两]遍）|\(每小题读[一两]遍\)|（读[一两]遍）)?[。.]?\s*)$/.test(s.trim()))return{stem:"",isStemlessChoice:!0}}return{stem:s,isStemlessChoice:!1}}function He(e){return e.groupId||e.mediaSvg||e.type!=="judge"&&e.type!=="fill"?!1:Y(e.stem,e.subjectId===3).length<=24}function ee(e){const t=String(e||"").match(/viewBox\s*=\s*["']\s*[-\d.]+\s+[-\d.]+\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s*["']/i);if(!t)return null;const s=Number(t[1]),i=Number(t[2]);return Number.isFinite(s)&&Number.isFinite(i)&&s>0&&i>0?{w:s,h:i}:null}function ge(e){if(!e||!e.trim().startsWith("<svg"))return!1;if(e.includes('data-p20-composite="1"')||e.includes("data-p20-composite='1'"))return!0;const t=ee(e);return!!(t&&t.w>=560&&t.w/t.h>=2.6)}function Ke(e){if(e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg")||e.type!=="fill"&&e.type!=="calculation")return null;const t=String(e.stem??"").split(/\r?\n/).map(p=>p.trim()).filter(Boolean);if(t.length<4||t.length>13)return null;const s=t[0],i=t.slice(1);if(!/[○□]|填上|直接写出|口算|算一算|单位换算|在横线上填|填一填|读写|换算|写出下面|给下面的字组词|按要求写词语|补全下列词语|词语积累|近义词|反义词|填上合适的量词|形近字组词/.test(s)||!i.every(p=>p.length<=34&&(p.includes("○")||p.includes("□")||p.includes("___")||/（[\u3000\s]{0,8}）/.test(p)||/[+\-×÷=]/.test(p))))return null;const n=Math.max(...i.map(p=>p.length)),c=i.length===4||n>20?2:3;return{prompt:s,items:i,cols:c}}function X(e){if(e.subjectId!==2||e.grade>2)return!1;const t=e.stem||"";return!!(e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg"))&&(/看图列(?:式|减法算式|加法算式)/.test(t)||/□\s*[+\-○]\s*□\s*=/.test(t))}function he(e,t,s="",i=0){return i===0&&ye(e,t,s)}function fe(e){if(e.subjectId!==2||e.grade>2||e.type!=="short_answer"||X(e))return null;const t=String(e.stem??"");if(/看图说一说|观察填数|猜数小挑战|推理并写清过程|够不够|说明理由|至少需要|最多|分别写出|相邻的两个数|各是多少|先[\s\S]{1,16}再|最后/.test(t)||/米/.test(t)&&/厘米|分米/.test(t))return"open_process_box";let s="";if(typeof e.answer=="string")try{const a=JSON.parse(e.answer);s=a&&typeof a=="object"&&"reference"in a?String(a.reference??""):e.answer}catch{s=e.answer}else e.answer&&typeof e.answer=="object"&&"reference"in e.answer?s=String(e.answer.reference??""):e.answer!=null&&(s=String(e.answer));if(/……|\.\.\.|余/.test(s))return"open_process_box";const i=s.match(/\d+(?:\.\d+)?\s*[+\-×÷＋－*/]\s*\d+(?:\.\d+)?(?:\s*[+\-×÷＋－*/]\s*\d+(?:\.\d+)?)*\s*[=＝]\s*\d+(?:\.\d+)?/g)??[];return i.length===1&&((i[0].split(/[=＝]/)[0]??"").match(/[+\-×÷＋－*/]/g)??[]).length===1?"single_eq_box":"open_process_box"}function we(e){if(!e.mediaSvg||!e.mediaSvg.trim().startsWith("<svg")||e.groupId||e.mediaSvg.includes("zh-scene-svg")||ge(e.mediaSvg))return!1;const t=e.subjectId===3?String(e.stem||"").replace(/^(?:看图[，,]\s*)?Look at the picture\.\s*/i,"").trim():String(e.stem||""),s=e.subjectId===3?130:e.subjectId===1?64:74;if(t.length>s||e.type==="matching"||e.type==="sorting"||e.type==="pinyin_word")return!1;const i=ee(e.mediaSvg);if(i&&i.w>420)return!1;if(e.subjectId===2){if(e.type==="single"){const a=Array.isArray(e.options)?e.options:[];if(a.length===0||a.length>4||!a.every(n=>String(n).length<=18))return!1}else if(e.type==="short_answer"){if(!X(e))return!1}else if(e.type!=="fill")return!1;if(e.grade<=2){if(/日字格|看图写数|数一数|看图列|分与合|分一分|钟面|认钟表|立体图形|数线|跳|尺子|刻度|测量|计数器|小棒|积木|分类|三阶推理|找图形|平面图形|圆点|点阵|平均装|每盘放/.test(t)||X(e))return!0}else if(/看图求|看图测量|看图折叠|看图填空|通分模型|看图算|示意图|用量角器|周期规律|三阶推理|平移|对称|比例尺|天平|圆柱|长方体|正方体|周长|面积|角度|体积|表面积|钟面/.test(t)&&(!i||i.w<=380&&i.h<=220))return!0}if(e.subjectId===1){if(i&&(i.w>280||i.h>160))return!1;if(e.type==="single"){const a=Array.isArray(e.options)?e.options:[];return a.length>0&&a.length<=4&&a.every(n=>String(n).length<=16)}return e.type==="fill"||e.type==="judge"}if(e.subjectId===3&&e.type==="single"&&!e.audioText){if(i&&(i.w>300||i.h>180))return!1;const a=Array.isArray(e.options)?e.options:[];return a.length>0&&a.length<=4&&a.every(n=>String(n).length<=28)}return!1}function xe(e){if(!we(e)||X(e)||(e.subjectId===3?String(e.stem||"").replace(/^(?:看图[，,]\s*)?Look at the picture\.\s*/i,"").trim():String(e.stem||"")).length>(e.subjectId===3?56:38))return!1;const s=ee(e.mediaSvg||"");return!(s&&s.w>(e.subjectId===3?220:290)||e.type==="single"&&!(Array.isArray(e.options)?e.options:[]).every(a=>String(a).length<=(e.subjectId===3?14:12)))}function Me(e,t,s,i,a=0){const n=et(e),c=i?16:Math.min(22,Math.max(14,t||20)),p=Math.ceil(n*1.1/c),g=Math.max(i?6:8,Math.min(i?10:s==="ultra"?14:20,p+a));return{cols:c,rows:g,targetWords:n}}function Qe(e){return String(e??"").replace(/\s*[·•\-—]\s*开源真题(?:短文|对话|阅读)?\s*#?\d*/g,"").replace(/\s*[（(][^）)]*开源真题[^）)]*[）)]/g,"").replace(/\s*[（(][1-6一二三四五六]年级[上下]册[）)]/g,"").trim()}function Be(e,t,s,i,a,n,c=!1,p=0,l=!0,m=!1,g=""){const o=e.subjectId===3,S=i.density!=="relaxed"||c,_=i.density==="ultra"||c,r=Math.max(-2,Math.min(8,Math.trunc(Number(p||0)))),f=l?` <span class="q-score">（${s}分）</span>`:"",k=e.audioText&&!m?'<span class="q-tag">听力</span>':"",b=Ke(e);if(b){const d=c||n<135?2:b.cols,h=I(b.prompt,o,{glueTrailingBracket:!1}),x=b.items.map(y=>`<div class="q-subgrid-cell">${I(y,o,{glueTrailingBracket:!1})}</div>`).join("");return`<div class="q-item ${i.density} ${c?"a5-item":""} q-item-subgrid" data-qid="${e.id}">
      <div class="q-stem"><span class="q-no">${t}.</span><div class="q-stem-body">${k}${h}${f}</div></div>
      <div class="q-subgrid cols-${d}">${x}</div>
    </div>`}const M=me(e,g||(m?"听力":"")),u=M.stem,H=/（[\u3000\s]*）|\(\s*\)/.test(u),q=(e.type==="judge"&&i.judgeStyle==="bracket"||e.type==="single"||e.type==="multiple")&&!H&&!M.isStemlessChoice;if(M.isStemlessChoice&&(e.type==="single"||e.type==="multiple")&&Array.isArray(e.options)&&e.options.length>0){const d=e.options,h=pe(d,o,Math.max(40,n-8),a.optPt,i.optionLayout),x=d.map((y,C)=>{const v=String.fromCharCode(65+C),z=String(y).replace(/^[A-F][.、．\s]+/,"");return`<div class="q-opt"><span class="q-opt-lbl">${v}.</span><span class="q-opt-txt">${I(z,o,{glueTrailingBracket:!1})}</span></div>`}).join("");return`<div class="q-item ${i.density} ${c?"a5-item":""} is-stemless-choice" data-qid="${e.id}">
      <div class="q-stemless-row"><span class="q-no">${t}.</span><div class="q-options cols-${h}">${x}</div>${f}</div>
    </div>`}const j=e.type==="fill"||e.type==="cloze"?Se(e):"short",N=I(u,o,{blankTier:j,glueTrailingBracket:!0,appendChoiceBracket:q});let $=`<div class="q-item ${i.density} ${c?"a5-item":""}" data-qid="${e.id}">`;if($+=`<div class="q-stem"><span class="q-no">${t}.</span><div class="q-stem-body">${k}${N}${f}</div></div>`,e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg")){const d=ge(e.mediaSvg)?"q-svg is-composite":"q-svg";$+=`<div class="${d}">${e.mediaSvg}</div>`}if(e.type==="single"||e.type==="multiple"){const d=Array.isArray(e.options)?e.options:[];if(d.length>0){const h=pe(d,o,n,a.optPt,i.optionLayout);$+=`<div class="q-options cols-${h}">`,d.forEach((x,y)=>{const C=String.fromCharCode(65+y),v=String(x).replace(/^[A-F][.、．\s]+/,"");$+=`<div class="q-opt"><span class="q-opt-lbl">${C}.</span><span class="q-opt-txt">${I(v,o,{glueTrailingBracket:!1})}</span></div>`}),$+="</div>"}}else if(e.type==="judge")i.judgeStyle==="options"&&($+='<div class="q-options cols-2"><div class="q-opt"><span class="q-opt-lbl">A.</span><span class="q-opt-txt">正确（√）</span></div><div class="q-opt"><span class="q-opt-lbl">B.</span><span class="q-opt-txt">错误（×）</span></div></div>');else if(e.type==="pinyin_word"){const d=ot(e),h=a.tzgMm,x=Number((h*.5).toFixed(2));$+='<div class="q-pinyin-row">';for(const y of d){const C=Array.isArray(y.pinyin)?y.pinyin:[],v=Math.max(Array.isArray(y.chars)?y.chars.length:0,C.length,2),z=Array.from({length:v}).map((P,B)=>`<span class="py-char-col" style="width:${h}mm"><span class="py-fourline-box" style="width:${h}mm;height:${x}mm">${re(C[B]??"",{framed:!0,palette:"ink"})}</span>${Ge(h)}</span>`).join("");$+=`<div class="py-word-group">${z}</div>`}$+="</div>"}else if(e.type==="matching"){const d=e.options&&typeof e.options=="object"?e.options:null;if(d!=null&&d.left&&(d!=null&&d.right)){$+='<div class="q-matching">';const h=Math.max(d.left.length,d.right.length);for(let x=0;x<h;x+=1){const y=String.fromCharCode(65+x);$+=`<div class="match-row">
          <div class="match-left"><span class="match-idx">${x+1}.</span><span class="match-text">${I(d.left[x]??"",o,{glueTrailingBracket:!1})}</span><span class="match-dot"></span></div>
          <div class="match-gap"></div>
          <div class="match-right"><span class="match-dot"></span><span class="match-idx">${y}.</span><span class="match-text">${I(d.right[x]??"",o,{glueTrailingBracket:!1})}</span></div>
        </div>`}$+="</div>"}}else if(e.type==="sorting"){const d=Array.isArray(e.options)?e.options:[];d.length>0&&($+=`<div class="q-sorting-pool">${d.map(h=>`<span class="sort-chip">${I(String(h),o,{glueTrailingBracket:!1})}</span>`).join("")}</div>`),o?$+=`<div class="q-en-writing single-line">${ie(1,c)}</div>`:$+='<div class="q-write-line"></div>'}else if(e.type==="calculation")if(/竖式|脱式|简算|方程|解：|x/i.test(e.stem)||s>=3){const x=Math.max(12,(c?20:_?22:S?28:34)+r*7);$+=`<div class="q-work-area math-work" style="height:${x}mm"></div>`}else $+='<div class="q-write-line short"></div>';else if(e.type==="short_answer"){const d=ke(e),h=_e(e);if(d){const x=c||n<155?16:i.essayColumns,{cols:y,rows:C}=Me(e,x,i.density,c,r);$+=`<div class="q-essay-grid">${Array.from({length:C}).map((v,z)=>{const P=(z+1)*y,B=i.essayMark&&P%100===0?`<span class="essay-mark">${P}字</span>`:"";return`<div class="essay-row-wrap"><div class="essay-row" style="grid-template-columns:repeat(${y},1fr)">${Array.from({length:y}).map(()=>'<span class="essay-cell"></span>').join("")}</div>${B}</div>`}).join("")}</div>`}else if(h)$+=`<div class="q-en-writing">${ie(Math.max(3,Math.min(12,(c?4:S?5:6)+r)),c)}</div>`;else if(ce(e)){const x=Math.max(11,13+r*5);$+=`<div class="zh-edit-box"><div class="zh-edit-pad" style="height:${x}mm"></div><div class="zh-edit-tip">请在原句上方空白处用规范修改符号批改</div></div>`}else if(X(e))$+='<div class="q-pic-eq-row"><span class="eq-box"></span><span class="eq-op">○</span><span class="eq-box"></span><span class="eq-eq">＝</span><span class="eq-box"></span></div>';else if(fe(e)){const x=fe(e),y=i.answerGuideLine?'<div class="q-answer-guide">答：_______________________________________。</div>':"";if(x==="single_eq_box"){const v=Math.max(18,(c?21:_?22:S?25:27)+r*7);$+=`<div class="q-low-word-box single-eq" style="min-height:${v}mm"><div class="q-box-eq-row"><span class="eq-box"></span><span class="eq-op">○</span><span class="eq-box"></span><span class="eq-eq">＝</span><span class="eq-box"></span><span class="eq-unit">（&emsp;）</span></div>${y}</div>`}else{const v=Math.max(18,(c?22:_?23:S?28:33)+r*7);$+=`<div class="q-low-word-box open-box" style="height:${v}mm">${y}</div>`}}else if(e.subjectId===1){const x=s>=6?3:2,y=Math.max(1,Math.min(8,x+r));$+=`<div class="q-ruled-pad">${Array.from({length:y}).map(()=>'<div class="q-ruled-line"></div>').join("")}</div>`}else{const y=Math.max(14,(c||_?22:S?28:34)+r*7),C=e.subjectId===2&&i.answerGuideLine?'<div class="q-answer-guide">答：_________________________________________。</div>':"";$+=`<div class="q-work-area math-word" style="height:${y}mm">${C}</div>`}}else if(e.type==="fill"||e.type==="cloze")if(de(e)){const d=Math.max(1,Math.min(6,1+r));$+=`<div class="q-en-writing single-line">${ie(d,c)}</div>`}else if(ce(e)){const d=Math.max(11,13+r*5);$+=`<div class="zh-edit-box"><div class="zh-edit-pad" style="height:${d}mm"></div><div class="zh-edit-tip">请在原句上方空白处用规范修改符号批改</div></div>`}else!e.stem.includes("___")&&!/（[\u3000\s]*）/.test(e.stem)&&!/[□○]/.test(e.stem)&&!/日字格/.test(e.stem)&&!ge(e.mediaSvg)&&($+='<div class="q-write-line"></div>');return r>0&&e.type!=="short_answer"&&!de(e)&&!(e.type==="calculation"&&(/竖式|脱式|简算|方程|解：|x/i.test(e.stem)||s>=3))&&($+=`<div class="q-extra-blank" style="height:${r*7}mm"></div>`),i.scratch==="below"&&(e.type==="calculation"||e.type==="short_answer")&&($+='<div class="q-scratch-below">草稿演算区</div>'),$+="</div>",$}function Q(e,t){const s=t*.3528;let i=0;for(const a of e)i+=/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(a)?1:.56;return i*s}function je(e,t,s,i,a,n=!1,c=0,p,l=""){var $;const m=p??(s.fitOnePageTighten?.93:1),g=me(e,l),o=g.stem,S=/（[\u3000\s]*）|\(\s*\)/.test(o),_=(e.type==="judge"&&s.judgeStyle==="bracket"||e.type==="single"||e.type==="multiple")&&!S&&!g.isStemlessChoice,r=Y(o,e.subjectId===3);let f=Q(r,i.bodyPt);if(e.type==="fill"||e.type==="cloze"){const d=Se(e),h=(d==="poem"?78:d==="long"?56:d==="medium"?36:20)*s.blankScale,x=r.match(/_{3,}/g)||[];for(const y of x)f+=Math.max(0,h-Q(y,i.bodyPt))}_&&(f+=13),e.audioText&&!/听录音|听力|听问句|听短文|听对话|Listen/i.test(l)&&(f+=10),s.showScoreMode==="always"&&(f+=14);const k=Ke(e);if(k){const d=n||a<135?2:k.cols,h=Math.ceil(k.items.length/d),x=i.bodyPt*.3528*i.lineHeight,y=(n?1.5:s.density==="ultra"?1.1:s.density==="compact"?1.6:2.4)*m,C=(x+2.4)*m;return Math.round((x+1.8+h*C+y)*10)/10}const b=(n?1.5:s.density==="ultra"?1.1:s.density==="compact"?1.6:2.4)*m;if(g.isStemlessChoice&&(e.type==="single"||e.type==="multiple")){const d=Array.isArray(e.options)?e.options:[];if(d.length>0){const h=Math.max(40,a-8),x=pe(d,e.subjectId===3,h,i.optPt,s.optionLayout),C=Math.max(24,(h-(x-1)*3.2)/x),v=i.optPt*.3528*i.lineHeight,z=d.map(L=>{const T=Y(String(L).replace(/^[A-F][.、．\s]+/,""),e.subjectId===3);return Math.max(1,Math.ceil((Q(T,i.optPt)+6.5)/C))}),P=Math.ceil(d.length/x);let B=0;for(let L=0;L<P;L+=1){let T=1;for(let F=0;F<x;F+=1){const A=z[L*x+F];A&&A>T&&(T=A)}B+=T}return Math.round((B*v+Math.max(0,P-1)*.8+b)*10)/10}}const M=Math.max(52,a-8.5),u=i.bodyPt*.3528*i.lineHeight,H=r.includes(`
`)?r.split(`
`).reduce((d,h)=>d+Math.max(1,Math.ceil((Q(h,i.bodyPt)+2)/M)),0):Math.max(1,Math.ceil(f/M)),q=/\\frac\s*\{/.test(o);let j=H*u+(q?2.6:0)+b;if(e.mediaSvg&&e.mediaSvg.trim().startsWith("<svg"))if(e.mediaSvg.includes("zh-scene-svg"))j+=(n?40:s.density==="ultra"?46:s.density==="compact"?56:66)*m;else if(ge(e.mediaSvg)){const h=ee(e.mediaSvg),x=n?32:s.density==="ultra"?36:s.density==="compact"?42:48,y=h?Math.min(x,Math.max(24,a*h.h/h.w+3)):x;j+=y*m}else{const h=ee(e.mediaSvg),x=n?26:s.density==="ultra"?28:s.density==="compact"?35:44,y=h?Math.min(x,Math.max(18,h.h*.2646+4)):x;j+=y*m}if(e.type==="single"||e.type==="multiple"){const d=Array.isArray(e.options)?e.options:[];if(d.length>0){const h=pe(d,e.subjectId===3,a,i.optPt,s.optionLayout),x=i.bodyPt*.3528*1.6,C=Math.max(26,(a-x-(h-1)*3.2)/h),v=i.optPt*.3528*i.lineHeight,z=d.map(L=>{const T=Y(String(L).replace(/^[A-F][.、．\s]+/,""),e.subjectId===3),F=Q(T,i.optPt)+6.5;return Math.max(1,Math.ceil(F/C))}),P=Math.ceil(d.length/h);let B=0;for(let L=0;L<P;L+=1){let T=1;for(let F=0;F<h;F+=1){const A=z[L*h+F];A&&A>T&&(T=A)}B+=T}j+=B*v+Math.max(0,P-1)*.8+1.5}}else if(e.type==="pinyin_word"){const d=e.options&&typeof e.options=="object"?e.options:null,h=Array.isArray(d==null?void 0:d.words)?d.words:[],x=Math.max(60,a-i.bodyPt*.3528*1.6-2);let y=1,C=0;for(const z of h){const P=Math.max(Array.isArray(z.chars)?z.chars.length:0,Array.isArray(z.pinyin)?z.pinyin.length:0,2),B=P*i.tzgMm+Math.max(0,P-1)*.4;C>0&&C+4.8+B>x?(y+=1,C=B):C+=(C>0?4.8:0)+B}const v=Number((i.tzgMm*.5).toFixed(2));j+=y*(i.tzgMm+v+.8)+Math.max(0,y-1)*1.85+2}else if(e.type==="matching"){const d=e.options&&typeof e.options=="object"?e.options:null,h=(($=d==null?void 0:d.left)==null?void 0:$.length)||4;j+=h*9.2*m+3.5}else if(e.type==="sorting")j+=e.subjectId===3?19:13.5;else if(e.type==="calculation"){const d=/竖式|脱式|简算|方程|解：|x/i.test(e.stem)||t>=3;j+=d?Math.max(12,(n?20:s.density==="ultra"?22:s.density==="compact"?28:34)+c*7)+2.2:9.2}else if(e.type==="short_answer"){const d=ke(e),h=_e(e);if(d){const x=n||a<155?16:s.essayColumns,{rows:y}=Me(e,x,s.density,n,c);j+=y*(i.essayCellMm+2.2)+2.2}else if(h){const x=n?4:s.density!=="relaxed"?5:6,y=Math.max(3,Math.min(12,x+c));j+=y*(i.enFourLineMm+i.enFourLineGapMm+.25)+2.5}else if(ce(e))j+=Math.max(11,13+c*5)+7.5;else if(X(e))j+=10.5+Math.max(0,c)*5;else if(fe(e)){const y=fe(e)==="single_eq_box"?n?21:s.density==="ultra"?22:s.density==="compact"?25:27:n?22:s.density==="ultra"?23:s.density==="compact"?28:33;j+=Math.max(18,y+c*7)+3.2}else if(e.subjectId===1){const x=t>=6?3:2;j+=Math.max(1,Math.min(8,x+c))*i.shortLineMm+2.4}else{const x=n||s.density==="ultra"?22:s.density==="compact"?28:34;j+=Math.max(14,x+c*7)+2.4}}else if(e.type==="fill"||e.type==="cloze")if(de(e)){const d=Math.max(1,Math.min(6,1+c));j+=d*(i.enFourLineMm+i.enFourLineGapMm+.25)+2.5}else ce(e)?j+=Math.max(11,13+c*5)+7.5:!e.stem.includes("___")&&!/（[\u3000\s]*）/.test(e.stem)&&!/[□○]/.test(e.stem)&&!/日字格/.test(e.stem)&&(j+=9.2);else e.type==="judge"&&s.judgeStyle==="options"&&(j+=i.optPt*.3528*i.lineHeight+1.5);s.scratch==="below"&&(e.type==="calculation"||e.type==="short_answer")&&(j+=15.5);const N=Math.max(-2,Math.min(8,Math.trunc(Number(c||0))));return N>0&&e.type!=="short_answer"&&e.type!=="calculation"&&!de(e)&&(j+=N*7.1),Math.round(j*10)/10}function ht(e,t,s,i,a=!1,n=!1,c,p=3){var g;const l=[],m=c??(t.fitOnePageTighten?.93:1);for(const o of e){const S=((g=o.entries[0])==null?void 0:g.score)??0,r=o.entries.length>1&&o.entries.every(x=>Math.abs(x.score-S)<.001)?S:null,k=t.judgeStyle==="bracket"&&o.entries.length>0&&o.entries.every(x=>x.question.type==="judge")?"对的打“√”，错的打“×”":"",b=t.showScoreMode==="always"?!0:t.showScoreMode==="none"?!1:r===null,M=/听录音|听力|听问句|听短文|听对话/.test(o.displayTitle),u=t.evaluationMode==="star_encourage"||t.evaluationMode==="grade_level"||t.showScoreMode==="none",H=[];u||(r!==null&&H.push(`每小题 ${r} 分`),H.push(`共 ${o.targetScore} 分`)),k&&H.push(k);const q=t.sectionScoreBox&&!u?`<span class="sec-score-box"><span>得分</span><i></i>${t.scoreTableReviewer?"<span>阅卷人</span><i></i>":""}</span>`:"",j=H.length>0?` <span class="sec-pts">（${H.join("，")}）</span>`:"",N=`<div class="sec-title-wrap">
      ${q}
      <h2 class="sec-title">${w(o.displayTitle)}${j}</h2>
    </div>`,$=Math.round((s.secTitlePt*.3528*1.45+4.4)*m*10)/10;l.push({html:N,estHeightMm:$,keepWithNext:!0,structured:{kind:"section",estHeightMm:$,sectionIdx:o.sectionIdx,title:o.title,displayTitle:o.displayTitle,targetScore:o.targetScore,itemCount:o.entries.length,uniformScore:r,ruleHint:k}});const d=new Set;let h=0;for(;h<o.entries.length;){const x=o.entries[h],y=x.question;if(y.group&&!d.has(y.group.id)){d.add(y.group.id);const v=y.group.kind==="dialogue_5choose5",z=Qe(y.group.title),P=y.group.passage||"";let B=P,L="",T=0;if(v){const E=P.match(/\n*【备选句子[^】]*】\s*([\s\S]*)$/i);if(E){B=P.slice(0,E.index).trim();const G=E[1].split(/\n+/).map(U=>U.trim()).filter(Boolean);G.length>0&&(T=Math.ceil(G.length/2),L=`<div class="dlg-option-bank">${G.map(U=>`<div class="dlg-opt-line">${I(U,!0,{glueTrailingBracket:!1})}</div>`).join("")}</div>`)}else if(Array.isArray(y.options)&&y.options.length>0){const G=y.options.map((U,te)=>{const V=String(U).replace(/^[A-F][.、．\s]+/,"");return`${String.fromCharCode(65+te)}. ${V}`});T=Math.ceil(G.length/2),L=`<div class="dlg-option-bank">${G.map(U=>`<div class="dlg-opt-line">${I(U,!0,{glueTrailingBracket:!1})}</div>`).join("")}</div>`}}const F=Math.max(9.5,s.bodyPt-.5),A=Math.max(60,i-6),D=B.split(/\n+/).filter(E=>E.trim().length>0),W=D.reduce((E,G)=>{const U=y.subjectId===3?0:F*.3528*2,te=Q(G.trim(),F)+U;return E+Math.max(1,Math.ceil(te/A))},0),R=Math.max(0,D.length-1)*.8,K=`<div class="group-box">
          <div class="group-title">${w(z)}</div>
          ${L}
          ${B?`<div class="group-passage">${rt(B,y.subjectId===3)}</div>`:""}
          ${y.group.mediaSvg&&y.group.mediaSvg.trim().startsWith("<svg")?`<div class="q-svg">${y.group.mediaSvg}</div>`:""}
        </div>`,O=(11.8+Math.max(1,W)*(F*.3528*1.62)+R+(T>0?5.5+T*5.2:0)+(y.group.mediaSvg?42:0))*m;if(l.push({html:K,estHeightMm:Math.round(O*10)/10,keepWithNext:!0,structured:{kind:"group",estHeightMm:Math.round(O*10)/10,group:{...y.group,title:z,passage:B}}}),v){const E=y.group.id,G=[];for(;h<o.entries.length&&o.entries[h].question.groupId===E;)G.push(o.entries[h]),h+=1;const te=`<div class="dlg-answer-strip"><div class="dlg-answer-tip">请将最恰当选项的字母代号填入对应括号内：</div><div class="dlg-slots-row">${G.map((V,Je)=>`<span class="dlg-slot" data-qid="${V.question.id}"><b>(${Je+1})</b> <span class="dlg-qno">第${V.no}题</span> <span class="q-choice-blank">（&emsp;&emsp;）</span></span>`).join("")}</div></div>`;l.push({html:te,estHeightMm:19*m,structured:{kind:"dialogue_slots",estHeightMm:19*m,sectionIdx:o.sectionIdx,entries:G.map(V=>({no:V.no,score:V.score,question:V.question}))}});continue}}if(he(y,x.score,o.title,x.extraBlankLines)){const v=a||n?Math.min(3,t.oralColumns):t.oralColumns,z=!0,P=[];for(;h<o.entries.length&&he(o.entries[h].question,o.entries[h].score,o.title,o.entries[h].extraBlankLines);)P.push(o.entries[h]),h+=1;for(let B=0;B<P.length;B+=v){const L=P.slice(B,B+v),T=Math.max(32,(i-(v-1)*(a?4:5))/v),F=0,A=L.map(O=>{const E=O.question.stem.replace(/^(?:直接写出得数|算一算|口算|计算下列各题)[：:]\s*/,""),G=E.includes("___");return`<div class="q-pack-cell no-item-no" data-qid="${O.question.id}"><span class="q-pack-body">${I(E,!1,{glueTrailingBracket:!1})}${G?"":'<span class="q-inline-ans"></span>'}</span></div>`}).join(""),D=s.bodyPt*.3528*s.lineHeight,W=L.some(O=>/\\d?frac\s*\{/.test(Ee(O.question.stem))),R=Math.max(1,...L.map(O=>{const E=O.question.stem.replace(/^(?:直接写出得数|算一算|口算|计算下列各题)[：:]\s*/,"").replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g,"$1/$2").replace(/\$/g,""),G=E.includes("___")?10:18,U=Q(E.replace(/_{3,}/g,""),s.bodyPt)+G;return Math.max(1,Math.ceil(U/Math.max(24,T-F)))})),K=Math.round((D*R+(W?6.2:0)+2)*m*10)/10;l.push({html:`<div class="q-pack-grid cols-${v}">${A}</div>`,estHeightMm:K,structured:{kind:"pack_row",estHeightMm:K,sectionIdx:o.sectionIdx,cols:v,packKind:"oral",showItemScore:!1,hideItemNo:z,entries:L.map(O=>({no:O.no,score:O.score,extraBlankLines:O.extraBlankLines,question:O.question}))}})}continue}if(x.extraBlankLines===0&&Ce(y,x.score,o.title)){const v=a?2:Math.min(3,Math.max(2,t.verticalColumns)),z=[];for(;h<o.entries.length&&o.entries[h].extraBlankLines===0&&Ce(o.entries[h].question,o.entries[h].score,o.title);)z.push(o.entries[h]),h+=1;const P=a||t.density==="ultra"?24:t.density==="compact"?30:36,B=Math.max(40,(i-(v-1)*3.7)/v-2),L=s.bodyPt*.3528*s.lineHeight;for(let T=0;T<z.length;T+=v){const F=z.slice(T,T+v),A=F.map(R=>{const K=Pe(R.question.stem,o.title);return`<div class="q-vert-cell" data-qid="${R.question.id}">
                  <div class="q-vert-stem"><span class="q-no">${R.no}.</span> ${I(K,!1,{glueTrailingBracket:!1})}${b?` <span class="q-score">（${R.score}分）</span>`:""}</div>
                  <div class="q-work-area math-vert" style="height:${P}mm"></div>
                </div>`}).join(""),D=F.reduce((R,K)=>{const O=Pe(K.question.stem,o.title),E=Q(Y(O,!1),s.bodyPt)+7;return Math.max(R,Math.ceil(E/B))},1),W=Math.round((P+D*L+3.2)*m*10)/10;l.push({html:`<div class="q-pack-grid cols-${v} vert-grid">${A}</div>`,estHeightMm:W,structured:{kind:"pack_row",estHeightMm:W,sectionIdx:o.sectionIdx,cols:v,packKind:"vertical",showItemScore:b,entries:F.map(R=>({no:R.no,score:R.score,extraBlankLines:R.extraBlankLines,question:R.question}))}})}continue}if(!a&&!n&&i>=150&&x.extraBlankLines===0&&we(y)&&h+1<o.entries.length&&o.entries[h+1].extraBlankLines===0&&we(o.entries[h+1].question)){const v=i>=165&&h+2<o.entries.length&&o.entries[h+2].extraBlankLines===0&&xe(y)&&xe(o.entries[h+1].question)&&xe(o.entries[h+2].question),z=v?3:2,P=v?[o.entries[h],o.entries[h+1],o.entries[h+2]]:[o.entries[h],o.entries[h+1]];h+=z;const B=Math.max(48,Math.floor((i-(z-1)*(z===3?3:4))/z)-4),L=P.map(A=>`<div class="q-visual-card">${Be(A.question,A.no,A.score,t,s,B,a,0,b,M,o.displayTitle)}</div>`).join(""),T=P.map(A=>{const D=je(A.question,A.score,t,s,B,a,0,m,o.displayTitle),W=ee(A.question.mediaSvg||""),R=a?26:t.density==="ultra"?28:t.density==="compact"?35:44,K=(W?Math.min(R,Math.max(18,W.h*.2646+4)):R)*m,E=Math.max(0,K-(z===3?23:27)),G=z===3?4.2:5;return Math.max(z===3?36:40,D-E+G)}),F=Math.round((Math.max(...T)+3.2)*10)/10;l.push({html:`<div class="q-visual-grid cols-${z}">${L}</div>`,estHeightMm:F,structured:{kind:"pack_row",estHeightMm:F,sectionIdx:o.sectionIdx,cols:z,packKind:z===3?"visual_grid":"visual_pair",showItemScore:b,entries:P.map(A=>({no:A.no,score:A.score,extraBlankLines:A.extraBlankLines,question:A.question}))}});continue}if(t.density!=="relaxed"&&x.extraBlankLines===0&&He(y)&&h+1<o.entries.length&&o.entries[h+1].extraBlankLines===0&&He(o.entries[h+1].question)){const v=[o.entries[h],o.entries[h+1]];h+=2;const z=v.map(F=>{const A=me(F.question,o.displayTitle).stem,D=/（[\u3000\s]*）|\(\s*\)/.test(A),W=F.question.type==="judge"&&t.judgeStyle==="bracket"&&!D?'<span class="q-choice-blank">（&emsp;&emsp;）</span>':"";return`<div class="q-pack-cell" data-qid="${F.question.id}"><span class="q-no">${F.no}.</span> <span>${I(A,F.question.subjectId===3,{blankTier:Se(F.question)})}${W}</span>${b?` <span class="q-score">（${F.score}分）</span>`:""}</div>`}).join(""),P=Math.max(45,(i-3.2)/2-2),B=s.bodyPt*.3528*s.lineHeight,L=v.reduce((F,A)=>{const D=me(A.question,o.displayTitle).stem,W=Q(Y(D,A.question.subjectId===3),s.bodyPt)+14;return Math.max(F,Math.ceil(W/P))},1),T=Math.round((L*B+2)*m*10)/10;l.push({html:`<div class="q-pack-grid cols-2 pair-grid">${z}</div>`,estHeightMm:T,structured:{kind:"pack_row",estHeightMm:T,sectionIdx:o.sectionIdx,cols:2,packKind:"pair",showItemScore:b,entries:v.map(F=>({no:F.no,score:F.score,extraBlankLines:F.extraBlankLines,question:F.question}))}});continue}const C=je(y,x.score,t,s,i,a,x.extraBlankLines,m,o.displayTitle);l.push({html:Be(y,x.no,x.score,t,s,i,a,x.extraBlankLines,b,M,o.displayTitle),estHeightMm:C,structured:{kind:"question",estHeightMm:C,sectionIdx:o.sectionIdx,no:x.no,score:x.score,showItemScore:b,extraBlankLines:x.extraBlankLines,question:y}}),h+=1}}return l}function Ve(e,t,s){let i=e[t].estHeightMm,a=t;for(;e[a].keepWithNext&&a+1<e.length;)a+=1,i+=e[a].estHeightMm;return Math.min(i,s*.92)}function ae(e,t){const s=[];let i=[],a=0;for(let n=0;n<e.length;n+=1){const c=e[n],p=c.keepWithNext?Ve(e,n,t):c.estHeightMm;i.some(m=>!m.keepWithNext)&&a+p>t&&(s.push(i),i=[],a=0),i.push(c),a+=c.estHeightMm}return i.length>0&&s.push(i),s.length>0?s:[[]]}function ft(e,t,s){const i=e.reduce((_,r)=>_+r.estHeightMm,0),a=Math.max(85,s-i-6),n=[];let c=0,p=[],l=[],m="left",g=0;const o=()=>c===0?a:s,S=()=>{n.push({headerBlocks:c===0?e:[],leftBlocks:p,rightBlocks:l}),c+=1,p=[],l=[],m="left",g=0};for(let _=0;_<t.length;_+=1){const r=t[_],f=o(),k=r.keepWithNext?Ve(t,_,f):r.estHeightMm;(m==="left"?p:l).some(u=>!u.keepWithNext)&&g+k>f&&(m==="left"?(m="right",g=0):S()),m==="left"?p.push(r):l.push(r),g+=r.estHeightMm}return(p.length>0||l.length>0||n.length===0)&&S(),n}function ut(e,t,s,i,a="",n="",c=""){const p=c?Ae(e,c,{everyBlocks:3,maxInsertions:8}):e,l=`${a?`${w(a)} · `:""}第 ${t} 页 / 共 ${s} 页`,m=i?n?`${l} · ${w(n)}`:l:n?w(n):"",g=m?`<div class="a5-footer">${m}</div>`:"";return`<div class="a5-half">
    <div class="a5-body">${p}</div>
    ${g}
  </div>`}function qe(){return'<div class="a5-half blank-half"><div class="a5-body"></div></div>'}function se(e,t,s,i,a,n,c=!1,p="",l=""){const m=e.length,g=e.map((f,k)=>ut(f.map(b=>b.html).join(""),k+1,m,n,t,p,l)),o=[];if(s==="booklet"){const f=g.slice();for(;f.length%4!==0;)f.push(qe());const k=f.length,b=k/4;for(let u=0;u<b;u+=1){const H=f[k-1-2*u],q=f[2*u],j=f[2*u+1],N=f[k-2-2*u];o.push(`<div class="a4-2up-sheet front">
        <div class="a5-slot left">${H}</div>
        <div class="cut-guide"></div>
        <div class="a5-slot right">${q}</div>
      </div>`),o.push(`<div class="a4-2up-sheet back ${a==="long"?"flip-180":""}">
        <div class="a5-slot left">${j}</div>
        <div class="cut-guide"></div>
        <div class="a5-slot right">${N}</div>
      </div>`)}const M=i?Math.ceil(o.length/2):o.length;return{html:o.join(""),logicalCount:m,physicalSheets:M}}const S=g.slice();i&&S.length%2===1&&(S.length>1||c)&&S.push(qe());for(let f=0;f<S.length;f+=1){const k=i&&f%2===1;o.push(`<div class="a4-2up-sheet ${k?"back":"front"} ${k&&a==="long"?"flip-180":""}">
      <div class="a5-slot left">${S[f]}</div>
      <div class="cut-guide"></div>
      <div class="a5-slot right">${S[f]}</div>
    </div>`)}const r=i?Math.ceil(o.length/2):o.length;return{html:o.join(""),logicalCount:m,physicalSheets:r}}function bt(e,t){const s=t.difficultyBuckets.map(n=>`<tr><td>${w(n.label)}</td><td>${n.count} 题</td><td>${n.score} 分</td><td>${n.percent}%</td></tr>`).join(""),i=t.unitCoverage.map(n=>`<tr><td>${w(n.unitTitle)}</td><td>第 ${n.questionNos.join("、")} 题</td><td>${n.count} 题</td><td>${n.score} 分</td></tr>`).join(""),a=t.typeBreakdown.map(n=>`<tr><td>${w(n.label)}</td><td>${n.count} 题</td><td>${n.score} 分</td><td>${n.percent}%</td></tr>`).join("");return[{html:`<div class="bp-sheet">
        <header class="paper-header compact">
          <h1 class="paper-title">${w(e.title)} · 双向细目表与试卷分析</h1>
          <div class="paper-sub">总题量 ${t.totalQuestions} 题 · 满分 ${t.totalScore} 分 · 预计难度系数 ${t.avgDifficulty.toFixed(2)}（${t.difficultyLabel}）</div>
        </header>
        <div class="bp-grid-2">
          <div>
            <div class="bp-sub-title">一、难度梯度结构</div>
            <table class="bp-table"><thead><tr><th>难度层</th><th>题量</th><th>分值</th><th>占比</th></tr></thead><tbody>${s}</tbody></table>
          </div>
          <div>
            <div class="bp-sub-title">二、题型分值配比</div>
            <table class="bp-table"><thead><tr><th>题型</th><th>题量</th><th>分值</th><th>分值占比</th></tr></thead><tbody>${a}</tbody></table>
          </div>
        </div>
        <div class="bp-sub-title" style="margin-top:8px">三、教材单元与考点覆盖明细</div>
        <table class="bp-table"><thead><tr><th>所属单元 / 考点</th><th>对应题号</th><th>题量</th><th>分值</th></tr></thead><tbody>${i}</tbody></table>
      </div>`,estHeightMm:140}]}function $e(e,t,s,i){var g,o,S,_,r,f;const a=[];if(s.includeAnswerSheet){const b=s.answerSheetTheme==="exam_red"?"as-card as-theme-red":"as-card",M=i<145,u=s.answerSheetBarcode?`<div class="as-exam-id-zone">
          <div class="as-barcode-box">
            <div class="as-barcode-title">贴条形码区</div>
            <div class="as-barcode-sub">（正面朝上，切勿贴出虚线方框）</div>
          </div>
          <div class="as-id-grid-box">
            <div class="as-id-grid-head">准考证号 / 学号填涂区</div>
            <div class="as-id-cols">
              ${Array.from({length:6}).map(()=>`<div class="as-id-col">
                    <div class="as-id-write"></div>
                    ${Array.from({length:10}).map(($,d)=>`<span class="as-id-num">[${d}]</span>`).join("")}
                  </div>`).join("")}
            </div>
          </div>
        </div>`:"";a.push({html:`<div class="${b} as-head-block">
        <div class="as-card-title">${w(s.schoolName?`${s.schoolName} · `:"")}${w(e.title)} · 答题卡</div>
        <div class="as-meta-bar">
          <span>班级：<span class="meta-line cls"></span></span>
          <span>姓名：<span class="meta-line name"></span></span>
          <span>得分：<span class="meta-line score"></span></span>
        </div>
        ${u}
        <div class="as-notice">
          <span><b>答题规范：</b>1. 选择与判断题请用 2B 铅笔规范涂满对应方框；2. 填空与解答题请用黑色签字笔在对应边框内工整作答，超出答题框无效。</span>
          <span class="as-demo">正确填涂 <i class="as-fill-demo"></i></span>
        </div>
      </div>`,estHeightMm:s.answerSheetBarcode?58:29});const H=t.filter($=>$.question.type==="single"||$.question.type==="multiple"||$.question.type==="judge"),q=t.filter($=>$.question.type==="fill"||$.question.type==="cloze"||$.question.type==="pinyin_word"||ye($.question,$.score,$.sectionTitle)),j=new Set(q.map($=>$.question.id)),N=t.filter($=>$.question.type!=="single"&&$.question.type!=="multiple"&&$.question.type!=="judge"&&!j.has($.question.id));if(H.length>0){const $=[];for(let x=0;x<H.length;x+=5){const C=H.slice(x,x+5).map(v=>{const z=v.question.type==="judge"?'<span class="as-b">[√]</span><span class="as-b">[×]</span>':'<span class="as-b">[A]</span><span class="as-b">[B]</span><span class="as-b">[C]</span><span class="as-b">[D]</span>';return`<div class="as-obj-row"><span class="as-qno">${v.no}</span><span class="as-bubbles">${z}</span></div>`}).join("");$.push(`<div class="as-obj-group">${C}</div>`)}const d=M?2:4,h=Math.ceil($.length/d);a.push({html:`<div class="${b} as-panel">
          <div class="as-panel-title">一、客观题填涂区（共 ${H.length} 小题）</div>
          <div class="as-obj-matrix cols-${d}">${$.join("")}</div>
        </div>`,estHeightMm:10+h*24})}if(q.length>0){const $=q.every(C=>ye(C.question,C.score,C.sectionTitle)),d=M?$?2:1:$?4:2,h=q.map(C=>{var v;if(C.question.type==="pinyin_word"){const z=C.question.options&&typeof C.question.options=="object"?C.question.options:null,P=((v=z==null?void 0:z.words)==null?void 0:v.reduce((B,L)=>B+(Array.isArray(L.chars)?L.chars.length:2),0))||4;return`<div class="as-fill-row full"><span class="as-qno">${C.no}.</span>${Ye(Math.min(12,P),e.grade<=2?12:10)}</div>`}return C.no===0?`<div class="as-fill-row"><span class="as-fill-line"></span><span class="as-pts">(${C.score}分)</span></div>`:`<div class="as-fill-row"><span class="as-qno">${C.no}.</span><span class="as-fill-line"></span><span class="as-pts">(${C.score}分)</span></div>`}).join(""),x=q.filter(C=>C.question.type==="pinyin_word").length,y=q.length-x;a.push({html:`<div class="${b} as-panel">
          <div class="as-panel-title">${H.length>0?"二":"一"}、填空与直接作答区（共 ${q.length} 小题）</div>
          <div class="as-fill-grid cols-${d}">${h}</div>
        </div>`,estHeightMm:12+x*(e.grade<=2?15:13)+Math.ceil(y/d)*8.5})}if(N.length>0){const $=H.length>0&&q.length>0?"三":H.length>0||q.length>0?"二":"一";a.push({html:`<div class="${b} as-subj-header">${$}、计算、简答与表达作答区（请在对应题号边框内作答）</div>`,estHeightMm:8,keepWithNext:!0});for(const d of N){const h=d.question,x=ke(h,d.score),y=_e(h,d.score);if(x){const{cols:C,rows:v}=Me(h,M?16:s.essayColumns,s.density,M,0),z=Array.from({length:v}).map((P,B)=>{const L=(B+1)*C,T=s.essayMark&&L%100===0?`<span class="as-essay-mark">${L}字</span>`:"";return`<div class="as-essay-row" style="grid-template-columns:repeat(${C},1fr)">${Array.from({length:C}).map(()=>'<span class="as-essay-cell"></span>').join("")}${T}</div>`}).join("");a.push({html:`<div class="${b} as-subj-box">
              <div class="as-subj-bar"><span>第 ${d.no} 题 · 习作答题区（${d.score} 分）</span><span class="as-subj-hint">请在方格内工整书写</span></div>
              <div class="as-essay-grid">${z}</div>
            </div>`,estHeightMm:v*(M?6.8:8.4)+12})}else if(y){const C=M?5:7;a.push({html:`<div class="${b} as-subj-box">
              <div class="as-subj-bar"><span>第 ${d.no} 题 · 英语书面表达（${d.score} 分）</span><span class="as-subj-hint">四线三格规范书写</span></div>
              <div class="as-en-pad">${ie(C,M)}</div>
            </div>`,estHeightMm:C*12.5+12})}else{const C=h.type==="calculation"?d.score>=5?30:22:d.score>=8?36:26,z=h.subjectId===1||h.subjectId===3?Array.from({length:Math.max(2,Math.floor(C/8.5))}).map(()=>'<div class="as-ruled-line"></div>').join(""):`<div class="as-math-pad" style="height:${C}mm"></div>`;a.push({html:`<div class="${b} as-subj-box">
              <div class="as-subj-bar"><span>第 ${d.no} 题（${d.score} 分）</span><span class="as-subj-hint">${h.subjectId===2?"请写出完整计算或解答步骤":"请在框内作答"}</span></div>
              <div class="as-subj-body">${z}</div>
            </div>`,estHeightMm:C+10})}}}}const n=s.includeBlueprintTable?bt(e,Ue(e)):[],c=[];if(s.includeTeacherExplanation){c.push({html:`<header class="paper-header compact">
        <h1 class="paper-title">${w(e.title)} · 参考答案与教师讲解</h1>
        <div class="paper-sub">供教师批改讲评使用（含考点定位、分步讲解与易错提醒）</div>
      </header>`,estHeightMm:18});for(const k of t){const b=k.question,M=Z(b.answer,{type:b.type,options:b.options}),u=b.explanation,H=(o=(g=b.rubric)==null?void 0:g.tiers)!=null&&o.length?`<div class="exp-rubric"><b>评分标准：</b>${b.rubric.tiers.map($=>`${w($.level)}(${w($.score)}): ${w($.criteria)}`).join(" ｜ ")}</div>`:"",q=k.no>0?`第 ${k.no} 题（${k.score}分）`:`直接写出得数 · 第 ${k.oralOrder??1} 题（${k.score}分）`,j=(((S=u==null?void 0:u.kpFocus)==null?void 0:S.length)??0)+(((_=u==null?void 0:u.steps)==null?void 0:_.length)??((r=b.solution)==null?void 0:r.length)??0)+(((f=u==null?void 0:u.pitfall)==null?void 0:f.length)??0)+M.length,N=12+Math.ceil(j/Math.max(24,Math.floor(i/3.1)))*4.2+(H?8:0);c.push({html:`<div class="exp-item">
          <div class="exp-head">
            <span class="exp-no">${q}</span>
            <span class="exp-ans">答案：${I(M,b.subjectId===3)}</span>
          </div>
          ${u!=null&&u.kpFocus?`<div class="exp-line kp">${I(u.kpFocus)}</div>`:""}
          ${u!=null&&u.steps?`<div class="exp-line">${I(u.steps)}</div>`:b.solution?`<div class="exp-line">${I(b.solution)}</div>`:""}
          ${u!=null&&u.pitfall?`<div class="exp-line pitfall">${I(u.pitfall)}</div>`:""}
          ${H}
        </div>`,estHeightMm:N})}}const p=[],l=t.filter(k=>{var b;return!!(k.question.audioText||(b=k.question.group)!=null&&b.audioScript)});if(s.includeListeningScript&&l.length>0){p.push({html:`<header class="paper-header compact">
        <h1 class="paper-title">${w(e.title)} · 英语听力原文</h1>
        <div class="paper-sub">提示：每小题读两遍，两遍间停顿 3 秒，题间停顿 5 秒</div>
      </header>`,estHeightMm:18});const k=new Set;for(const b of l){const M=b.question.group;M!=null&&M.audioScript?k.has(M.id)||(k.add(M.id),p.push({html:`<div class="listen-block"><div class="listen-head">【短文/对话听力 · ${w(Qe(M.title))}（读两遍）】</div><p>${I(M.audioScript,!0)}</p></div>`,estHeightMm:14+Math.ceil(M.audioScript.length/36)*4.5})):b.question.audioText&&p.push({html:`<div class="listen-row"><b>第 ${b.no} 题：</b>${I(b.question.audioText,!0)}</div>`,estHeightMm:7+Math.ceil(b.question.audioText.length/40)*4.2})}}const m=[];return s.includeQuickAnswerCard&&t.length>0&&m.push({html:xt(e,t,i),estHeightMm:140}),{answerBlocks:a,quickAnswerBlocks:m,blueprintBlocks:n,explanationBlocks:c,listeningBlocks:p}}function xt(e,t,s=180){const i=t??ue(e,"standard").numbered,a=new Map;for(const p of i){const l=De(p.sectionTitle||"精选试题")||"精选试题",m=a.get(l)??[];m.push(p),a.set(l,m)}const n=s<140,c=[];for(const[p,l]of a.entries()){const m=Math.round(l.reduce((_,r)=>_+Number(r.score||0),0)*100)/100,g=l.filter(_=>_.no===0),o=l.filter(_=>_.no>0),S=[];if(g.length>0){const _=n?3:4,r=g.map(f=>{const k=Z(f.question.answer,{type:f.question.type,options:f.question.options});return`<div class="qa-oral-cell"><b class="qa-val">${I(k,!1)}</b></div>`}).join("");S.push(`<div class="qa-oral-block">
        <div class="qa-oral-tip">直接写出得数（按行从左到右，共 ${g.length} 小题）：</div>
        <div class="qa-oral-grid cols-${_}">${r}</div>
      </div>`)}if(o.length>0){const _=o.every(f=>{const k=Z(f.question.answer,{type:f.question.type,options:f.question.options});return(f.question.type==="single"||f.question.type==="multiple"||f.question.type==="judge")&&k.length<=8}),r=!_&&o.length>=3&&o.every(f=>{const k=Z(f.question.answer,{type:f.question.type,options:f.question.options});return k.length>0&&k.length<=14&&!k.includes(`
`)});if(_||r){const f=_?n?4:5:n?2:4,k=o.map(b=>{const M=Z(b.question.answer,{type:b.question.type,options:b.question.options}),u=b.question.type==="judge"?/正确|√/.test(M)?"√":"×":_?M.replace(/^([A-F])[.、．\s].*$/,"$1"):M;return`<div class="qa-obj-cell"><span class="qa-no">${b.no}.</span><b class="qa-val">${_?w(u):I(u,b.question.subjectId===3)}</b><em class="qa-pt">(${b.score})</em></div>`}).join("");S.push(`<div class="qa-obj-grid cols-${f}">${k}</div>`)}else{const f=o.map(k=>{const b=Z(k.question.answer,{type:k.question.type,options:k.question.options}),M=b.length>140?`${b.slice(0,138)}…`:b;return`<div class="qa-row">
              <span class="qa-no">${k.no}.</span>
              <span class="qa-ans">${I(M,k.question.subjectId===3)}</span>
              <span class="qa-pt">${k.score}分</span>
            </div>`}).join("");S.push(`<div class="qa-row-list">${f}</div>`)}}c.push(`<div class="qa-sec">
      <div class="qa-sec-head"><span>${w(p)}</span><span>共 ${l.length} 题 · ${m} 分</span></div>
      ${S.join("")}
    </div>`)}return`<div class="qa-card">
    <div class="qa-head">
      <div class="qa-title">${w(e.title)} · 批改速查答案卡</div>
      <div class="qa-sub">教师红笔批改专用（单页紧凑版 · 共 ${i.length} 题 · 满分 ${e.totalScore} 分）</div>
    </div>
    ${c.join("")}
  </div>`}function vt(e,t,s,i=!1){var q;const a=e.kind==="lesson_worksheet"||!!((q=e.reviewMeta)!=null&&q.lessonTitle),c={none:"",circle:"○",triangle:"△",square:"□"}[s.stealthTierBadge]??"",p=c?`<span class="stealth-tier-mark" style="float:right;font-size:11pt;color:#64748b;font-weight:600;letter-spacing:1px">${c}</span>`:"",l=s.schoolName?`<div class="paper-school">${w(s.schoolName)}</div>`:"",m=s.handwritingScore>0?` · 卷面分 ${s.handwritingScore} 分`:"",g=s.bonusScore>0?` · 附加题 ${s.bonusScore} 分`:"",o=s.evaluationMode==="star_encourage"||s.evaluationMode==="grade_level",S=o?`建议用时 ${e.duration} 分钟 · 素养达成诊断`:a?`建议用时 ${e.duration} 分钟 · 满分 ${e.totalScore} 分${m}`:`满分 ${e.totalScore} 分 · 建议用时 ${e.duration} 分钟${m}${g}`,_=s.evaluationMode==="star_encourage"?'<span class="meta-field">成长点亮：☆☆☆☆☆</span>':s.evaluationMode==="grade_level"?'<span class="meta-field">综合等第：□优秀 &nbsp;□良好 &nbsp;□合格 &nbsp;□待加强</span>':a?'<span class="meta-field">日期：<span class="meta-line date-sm"></span>月<span class="meta-line date-sm"></span>日</span>':'<span class="meta-field">得分：<span class="meta-line score"></span></span>',r=s.infoLayout==="top"?`<div class="student-meta">
            <span class="meta-field">班级：<span class="meta-line cls"></span></span>
            <span class="meta-field">姓名：<span class="meta-line name"></span></span>
            ${_}
          </div>`:"",f=s.notice?`<div class="paper-notice">${w(s.notice).replace(/\n/g,"<br/>")}</div>`:"",k=[...t.map((j,N)=>`<th>${We[N]??N+1}</th>`),...s.handwritingScore>0?["<th>卷面</th>"]:[],...s.bonusScore>0?["<th>附加</th>"]:[],"<th>总分</th>"],b=t.length+(s.handwritingScore>0?1:0)+(s.bonusScore>0?1:0)+1,M=s.showScoreTable&&!o&&t.length>0?`<table class="score-table">
          <tr><th>题号</th>${k.join("")}</tr>
          <tr><td>得分</td>${Array.from({length:b}).map(()=>"<td>&nbsp;</td>").join("")}</tr>
          ${s.scoreTableReviewer?`<tr><td>阅卷人</td>${Array.from({length:b}).map(()=>"<td>&nbsp;</td>").join("")}</tr>`:""}
        </table>`:"";let u=i?19:s.density==="relaxed"?22:19;return s.schoolName&&(u+=5.5),s.infoLayout==="top"&&(u+=i?9:10),s.notice&&(u+=9.5),s.showScoreTable&&!o&&(u+=s.scoreTableReviewer?17:12),{html:`<header class="paper-header ${i?"a5-header":""} ${s.density!=="relaxed"?"compact":""}">
    ${p}${l}
    <h1 class="paper-title">${w(e.title)}</h1>
    <div class="paper-sub">${w(S)}</div>
    ${r}
    ${f}
    ${M}
  </header>`,estHeightMm:u}}function ze(e,t,s){if(s)return 168;const i=t.density==="ultra"?21:t.density==="compact"?24:28,a=e.twoCol?11:7;return Math.max(120,e.heightMm-i-a)}function Te(e,t){if(e.length<2)return!1;const s=a=>a.reduce((n,c)=>n+c.estHeightMm,0),i=a=>a.some(n=>n.estHeightMm>=t*.58);for(let a=0;a<e.length;a+=1){const n=e[a],c=s(n);if(a===e.length-1){const l=n.filter(m=>!m.keepWithNext).length;if(!i(n)&&c<t*.26&&l<=2)return!0}else if(!i(n)&&c<t*.48)return!0}return!1}function Ze(e,t,s,i,a){const n=a?128:i.twoCol?(i.widthMm-(s.showBindingLine?52:38)-10)/2:i.widthMm-(s.showBindingLine?38:25),c=ze(i,s,a),p=vt(e,t,s,a),l=o=>{var b;const S=lt(e.grade,s.typographyTier,s.density,s.fontScale,o,a),_=[],r=[];if(s.includeStudentPaper){if(_.push({html:p.html,estHeightMm:p.estHeightMm,structured:{kind:"header",estHeightMm:p.estHeightMm}}),(b=e.reviewMeta)!=null&&b.microDrill&&e.reviewMeta.microDrill.items.length>0){const M=e.reviewMeta.microDrill.items.length,u=e.reviewMeta.microDrill.kind==="zh_hanzi"?a?24:(e.grade<=2?15:13)*Math.max(1,Math.ceil(Math.min(M,6)/3))+13:e.reviewMeta.microDrill.kind==="en_vocab"?Math.max(25,Math.ceil(Math.min(M,a?4:6)/2)*14+12):19;_.push({html:pt(e.reviewMeta.microDrill,a,e.grade),estHeightMm:u,structured:{kind:"micro_drill",estHeightMm:u,drill:e.reviewMeta.microDrill}})}if(r.push(...ht(t,s,S,n,a,i.twoCol,o,e.grade)),s.bonusScore>0&&r.push({html:`<div class="bonus-box"><div class="bonus-head">附加拓展题（+${s.bonusScore} 分${a?"":"，不计入基础满分"}）</div><div class="bonus-body"></div></div>`,estHeightMm:a?26:30,structured:{kind:"bonus_box",estHeightMm:a?26:30,bonusScore:s.bonusScore}}),s.graphPaper!=="none"){const M=a?Math.min(s.graphPaperHeight,55):s.graphPaperHeight;r.push({html:mt(s.graphPaper,M),estHeightMm:M+(a?8:10),structured:{kind:"graph_paper",estHeightMm:M+(a?8:10),mode:s.graphPaper,heightMm:M}})}!a&&s.printRuler&&r.push({html:gt(),estHeightMm:16,structured:{kind:"print_ruler",estHeightMm:16}})}const f=s.includeStudentPaper&&i.twoCol?ft(_,r,c):[],k=s.includeStudentPaper&&!i.twoCol?ae([..._,...r],c):[];return{tighten:o,typo:S,contentWidthMm:n,singleColCapH:c,headerPackBlocks:_,bodyPackBlocks:r,singlePages:k,twoColPages:f}},m=s.fitOnePageTighten?.93:1,g=l(m);if(s.includeStudentPaper&&!i.twoCol&&!s.fitOnePageTighten&&Te(g.singlePages,c))for(const o of[.93,.89]){const S=l(o);if(S.singlePages.length<g.singlePages.length&&!Te(S.singlePages,c))return S}return g}function yt(e,t){const s=Oe(e,t),i=ne[s.paperSize]??ne.A4,{numbered:a,sectionsRender:n}=ue(e,s.sectionNaming),c=Ue(e),p=s.paperSize==="A4_2UP_A5",l=Ze(e,n,s,i,p),{singleColCapH:m,headerPackBlocks:g,bodyPackBlocks:o}=l,_=[...g,...o].reduce((v,z)=>v+z.estHeightMm,0),r=i.twoCol?m*2:m,f=r>0?_/r:1,k=p?128:i.widthMm-28,b=ze({heightMm:i.heightMm,twoCol:!1},s,p),M=$e(e,a,s,k),u=[];let H=0;const q=v=>v.structured??{kind:"raw_html",estHeightMm:v.estHeightMm,html:v.html};s.includeStudentPaper&&(i.twoCol?(H=l.twoColPages.length,l.twoColPages.forEach(v=>{u.push({pageNo:u.length+1,totalPages:0,part:"student",partLabel:"学生试卷",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!0,isA5TwoUp:!1,headerBlocks:v.headerBlocks.map(q),blocks:v.leftBlocks.map(q),rightBlocks:v.rightBlocks.map(q)})})):(H=l.singlePages.length,l.singlePages.forEach((v,z)=>{const P=v.map(q);u.push({pageNo:u.length+1,totalPages:0,part:"student",partLabel:p?`学生卷 A5 · 第 ${z+1} 面`:"学生试卷",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!1,isA5TwoUp:p,a5RightPageNo:p?z+1:void 0,blocks:P,rightBlocks:p?P:void 0})})));const j=!s.fitOnePageTighten&&H>1&&f-Math.floor(f)>0&&f-Math.floor(f)<=.22;s.scratch==="page"&&s.includeStudentPaper&&u.push({pageNo:u.length+1,totalPages:0,part:"draft",partLabel:"演算草稿页",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!1,isA5TwoUp:p,blocks:[{kind:"raw_html",estHeightMm:160,html:`<div class="anti-bleed-page"><div class="draft-title">演算与草稿区</div><div class="draft-sub">${w(e.title)} · 专用演算纸</div></div>`}]});const N=(v,z,P)=>{if(v.length===0)return;const B=ae(v,b);for(const L of B){const T=L.map(F=>F.html).join("");u.push({pageNo:u.length+1,totalPages:0,part:z,partLabel:P,widthMm:i.widthMm,heightMm:i.heightMm,twoCol:!1,isA5TwoUp:p,blocks:[{kind:"raw_html",estHeightMm:b,html:T}],rawHtml:T})}};N(M.answerBlocks,"answer_sheet","独立标准答题卡"),N(M.quickAnswerBlocks,"quick_answer","批改速查答案卡"),N(M.blueprintBlocks,"blueprint","双向细目表"),N(M.explanationBlocks,"explanation","参考答案与教师讲解"),N(M.listeningBlocks,"listening","英语听力原文"),u.length===0&&u.push({pageNo:1,totalPages:1,part:"student",partLabel:"学生试卷",widthMm:i.widthMm,heightMm:i.heightMm,twoCol:i.twoCol,isA5TwoUp:p,blocks:[]});const $=u.length;u.forEach((v,z)=>{v.pageNo=z+1,v.totalPages=$});const d=$,h=Math.max(1,s.duplex?Math.ceil(d/2):d),x=p&&s.a5Imposition==="copy2"?2:1,y=p?s.a5Imposition==="booklet"?`共 ${d} 页 A5 · ${s.duplex?"双面":"单面"}对折成册（用 ${h} 张 A4）`:`共 ${d} 页 A5 · ${s.duplex?"双面":"单面"}用 ${h} 张 A4（裁切得 2 份）`:`共 ${d} 页 · ${i.shortLabel}（${s.duplex?`双面 ${h} 张`:`单面 ${h} 张`}）`,C={paperSize:s.paperSize,logicalPages:d,physicalSheets:h,baselineA4Sheets:d,copiesPerRun:x,savedPercent:0,duplex:s.duplex,nearOverflow:j,overflowRatio:Math.round(f*100)/100,summaryText:y};return{paperSize:s.paperSize,widthMm:i.widthMm,heightMm:i.heightMm,twoCol:i.twoCol,isA5TwoUp:p,pages:u,stats:C,diagnostics:c}}function Lt(e,t){return yt(e,t).stats}const Le=`
  ${oe}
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
`,Fe=`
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
`;function Ft(e,t){const s=Oe(e,t),i=ne[s.paperSize]??ne.A4,{numbered:a,sectionsRender:n}=ue(e,s.sectionNaming),c=s.paperSize==="A4_2UP_A5",p=Ze(e,n,s,i,c),{typo:l,tighten:m}=p,g=st({docType:"paper",docRef:String(e.id??e.title),subjectId:e.subjectId,grade:e.grade}),o=it(g.shortCode),S=w(at());if(c){const v=[],z=$e(e,a,s,128),P=[...z.explanationBlocks,...z.listeningBlocks],B=z.answerBlocks.length>0||z.quickAnswerBlocks.length>0||z.blueprintBlocks.length>0||P.length>0;if(s.includeStudentPaper){const T=se(p.singlePages,"",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,B,o,g.zeroWidth);v.push(T.html)}if(z.answerBlocks.length>0){const T=ae(z.answerBlocks,172),F=z.quickAnswerBlocks.length>0||z.blueprintBlocks.length>0||P.length>0;v.push(se(T,"标准答题卡",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,F,o,g.zeroWidth).html)}if(z.quickAnswerBlocks.length>0){const T=z.blueprintBlocks.length>0||P.length>0;v.push(se([z.quickAnswerBlocks],"批改速查答案卡",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,T,o,g.zeroWidth).html)}if(z.blueprintBlocks.length>0&&v.push(se([z.blueprintBlocks],"双向细目表",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,P.length>0,o,g.zeroWidth).html),P.length>0){const T=ae(P,172);v.push(se(T,"教师参考与讲解",s.a5Imposition,s.duplex,s.duplexFlip,s.pageNumber,!1,o,g.zeroWidth).html)}const L=`${(1.5*m).toFixed(2)}mm`;return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<meta name="author" content="${S}"/>
<meta name="lkw-trace" content="${g.metaToken}"/>
<title>${w(e.title)} - 乐课未来</title>
<style>
  @page { size: 297mm 210mm; margin: 0; }
  :root {
    --blank-scale: ${s.blankScale};
    --essay-cell-mm: ${l.essayCellMm}mm;
    --en-four-mm: ${l.enFourLineMm}mm;
    --en-four-gap: ${l.enFourLineGapMm}mm;
    --short-line-mm: ${l.shortLineMm}mm;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; color: #1a1d21; font-family: ${l.fontFamily}; font-size: ${l.bodyPt}pt; line-height: ${l.lineHeight}; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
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
  .paper-title { margin: 0; font-size: ${l.titlePt}pt; font-weight: 700; color: #0f172a; }
  .paper-sub { margin-top: 1.5mm; font-size: 7.8pt; color: #475569; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .student-meta { margin-top: 3mm; padding: 1.5mm 0 1mm; display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; font-size: 8.4pt; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .score-table { width: 100%; border-collapse: collapse; margin-top: 2mm; font-size: 7.2pt; }
  .score-table th, .score-table td { border: 0.6pt solid #334155; padding: 1px 2px; text-align: center; }
  .score-table th { background: #f8fafc; font-weight: 600; }
  .sec-title { font-size: ${l.secTitlePt}pt; font-weight: 700; padding: 1.5px 5px; background: #f1f5f9; border-left: 2.4pt solid #2f5d4e; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .sec-pts, .sec-tip { font-weight: 400; font-size: 7.6pt; color: #475569; }
  .group-box { border: 0.6pt solid #94a3b8; background: #fafaf9; padding: 4px 6px; margin: 1.5mm 0 2.5mm; border-radius: 2px; }
  .group-title { font-weight: 700; font-size: 8.6pt; color: #1f3a30; margin-bottom: 2px; }
  .group-passage { font-size: 8.5pt; line-height: 1.5; }
  .q-item { margin-bottom: ${L}; }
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
  .q-opt { font-size: ${l.optPt}pt; }
  .q-sorting-pool { display: flex; flex-wrap: wrap; gap: 3px; padding-left: 1.4em; margin: 1.5px 0; }
  .sort-chip { border: 0.5pt solid #64748b; border-radius: 2px; padding: 0.5px 4px; font-size: 7.8pt; }
  .q-write-line { border-bottom: 0.6pt solid #475569; height: 6mm; margin: 1.5px 0 2px 1.4em; }
  .q-write-line.short { width: 32mm; }
  .match-row { grid-template-columns: minmax(0, 1fr) 24mm minmax(0, 1fr); min-height: 7.2mm; }
  ${Le}
  ${Fe}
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
${s.schoolName?v.join("").replace(/<div class="a5-slot (left|right)">/g,`<div class="a5-slot $1"><div class="school-watermark" aria-hidden="true"><span>${w(s.schoolName)}</span></div>`):v.join("")}
</body>
</html>`}const _=i.heightMm<280,r=s.infoLayout==="left"?_?"学校：________ &nbsp; 班级：______ &nbsp; 姓名：______ &nbsp; 学号：____ &nbsp; …… 密 … 封 … 线 … 内 … 不 … 要 … 答 … 题 ……":"学校：____________ &nbsp; 班级：_______ &nbsp; 姓名：________ &nbsp; 学号：_____ &nbsp;&nbsp; ……… 密 …… 封 …… 线 …… 内 …… 不 …… 要 …… 答 …… 题 ………":"……… 密 …… 封 …… 线 …… 内 …… 不 …… 要 …… 答 …… 题 ………",f=i.widthMm-28,k=ze({heightMm:i.heightMm,twoCol:!1},s,!1),b=$e(e,a,s,f),M=[];s.includeStudentPaper&&(i.twoCol?p.twoColPages.forEach((v,z)=>{const P=v.headerBlocks.map(T=>T.html).join(""),B=v.leftBlocks.map(T=>T.html).join(""),L=v.rightBlocks.map(T=>T.html).join("");M.push({htmlBody:`${P}<div class="explicit-cols-2"><div class="explicit-col left">${B}</div><div class="explicit-col right">${L}</div></div>`,isTwoCol:!0,showSeal:s.showBindingLine&&z===0,label:`${e.title}`})}):p.singlePages.forEach((v,z)=>{M.push({htmlBody:v.map(P=>P.html).join(""),isTwoCol:!1,showSeal:s.showBindingLine&&z===0,label:`${e.title}`})})),s.scratch==="page"&&s.includeStudentPaper&&M.push({htmlBody:`<div class="anti-bleed-page"><div class="draft-title">演算与草稿区</div><div class="draft-sub">${w(e.title)} · 专用演算纸</div></div>`,isTwoCol:!1,showSeal:!1,label:"演算草稿页"});const u=(v,z)=>{if(v.length===0)return;const P=ae(v,k);for(const B of P)M.push({htmlBody:B.map(L=>L.html).join(""),isTwoCol:!1,showSeal:!1,label:z})};u(b.answerBlocks,`${e.title} · 答题卡`),u(b.quickAnswerBlocks,`${e.title} · 速查答案卡`),u(b.blueprintBlocks,`${e.title} · 双向细目表`),u(b.explanationBlocks,`${e.title} · 参考答案与讲解`),u(b.listeningBlocks,`${e.title} · 英语听力原文`),s.includeExamSignoffSheet&&M.push({htmlBody:`<div style="font-family:'PingFang SC','Microsoft YaHei',sans-serif;color:#1e293b">
        <h2 style="text-align:center;font-size:15pt;margin:0 0 4px;color:#0f172a">${w(s.schoolName||"学校教务处")} · 学科命题质量三审备案表</h2>
        <div style="text-align:center;font-size:9.5pt;color:#475569;margin-bottom:12px">试卷名称：${w(e.title)} &nbsp;|&nbsp; 适用年级：${e.grade}年级 &nbsp;|&nbsp; 试题总量：${e.items.length} 题 &nbsp;|&nbsp; 建议时长：${e.duration} 分钟</div>
        <table style="width:100%;border-collapse:collapse;font-size:9.5pt">
          <tr><th style="border:0.8pt solid #475569;padding:7px;background:#f8fafc;width:22%">核查维度</th><th style="border:0.8pt solid #475569;padding:7px;background:#f8fafc">命题质量与课标合规自查要点</th><th style="border:0.8pt solid #475569;padding:7px;background:#f8fafc;width:20%">自评结论</th></tr>
          <tr><td style="border:0.8pt solid #475569;padding:7px;font-weight:600">课标与学段边界</td><td style="border:0.8pt solid #475569;padding:7px">严格依据2022版义务教育课程标准命题，无跨学段超纲题、偏题、怪题及机械记忆凑数题。</td><td style="border:0.8pt solid #475569;padding:7px;text-align:center">□ 合规 &nbsp; □ 需修订</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:7px;font-weight:600">情境与素养导向</td><td style="border:0.8pt solid #475569;padding:7px">贴近学生生活、科技与传统文化情境，兼顾基础巩固、应用迁移与思维探究梯度。</td><td style="border:0.8pt solid #475569;padding:7px;text-align:center">□ 合规 &nbsp; □ 需修订</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:7px;font-weight:600">科学性与版面规范</td><td style="border:0.8pt solid #475569;padding:7px">题干表述准确、设问无歧义、参考答案经独立重做验算无误，字号行距符合近视防控卫生要求。</td><td style="border:0.8pt solid #475569;padding:7px;text-align:center">□ 合规 &nbsp; □ 需修订</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:12px 7px;font-weight:600">一审（学科备课组）</td><td colspan="2" style="border:0.8pt solid #475569;padding:12px 7px">审核意见：________________________________________________<br/><br/>命题人签字：______________ &nbsp;&nbsp;&nbsp; 备课组长签字：______________ &nbsp;&nbsp;&nbsp; 日期：____年__月__日</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:12px 7px;font-weight:600">二审（教研组/教导处）</td><td colspan="2" style="border:0.8pt solid #475569;padding:12px 7px">复审意见：________________________________________________<br/><br/>教导主任签字：______________ &nbsp;&nbsp;&nbsp; 日期：____年__月__日</td></tr>
          <tr><td style="border:0.8pt solid #475569;padding:12px 7px;font-weight:600">三审（分管教学副校长）</td><td colspan="2" style="border:0.8pt solid #475569;padding:12px 7px">终审批准付印意见：________________________________________<br/><br/>审定人签字：______________ &nbsp;&nbsp;&nbsp; 日期：____年__月__日</td></tr>
        </table>
      </div>`,isTwoCol:!1,showSeal:!1,label:`${e.title} · 命题三审备案表`});const H=s.schoolName?`<div class="school-watermark" aria-hidden="true"><span>${w(s.schoolName)}</span></div>`:"",q=M.length,j=M.map((v,z)=>{const P=v.showSeal?`<div class="seal-gutter"><span>${r}</span></div>`:"",B=v.htmlBody.includes("anti-bleed-page"),L=B?v.htmlBody:Ae(v.htmlBody,g.zeroWidth,{everyBlocks:3,maxInsertions:8}),T=B?"":s.pageNumber?`<footer class="sheet-page-foot">${w(v.label)} · 第 ${z+1} 页 / 共 ${q} 页 · ${w(o)}</footer>`:`<footer class="sheet-page-foot">${w(o)}</footer>`;return`<section class="print-sheet ${v.showSeal?"with-seal":""}">
        ${H}
        <div class="print-sheet-inner">
          ${P}
          <div class="sheet-main">${L}</div>
        </div>
        ${T}
      </section>`}).join(""),N=s.density==="ultra"?"7.5mm 10.5mm 6.5mm 10.5mm":s.density==="compact"?"8.5mm 12mm 7mm 12mm":"10.5mm 13.5mm 8mm 13.5mm",$=s.density==="ultra"?"26mm":s.density==="compact"?"33mm":"42mm",d=s.density==="ultra"?"44mm":s.density==="compact"?"54mm":"64mm",x=`${((s.density==="ultra"?3.5:s.density==="compact"?5.5:8.5)*m).toFixed(1)}px`,y=(i.heightMm-.8).toFixed(1),C=Math.max(150,i.heightMm-32);return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<meta name="author" content="${S}"/>
<meta name="lkw-trace" content="${g.metaToken}"/>
<title>${w(e.title)} - 乐课未来</title>
<style>
  @page { size: ${i.cssPage}; margin: 0; }
  :root {
    --blank-scale: ${s.blankScale};
    --essay-cell-mm: ${l.essayCellMm}mm;
    --en-four-mm: ${l.enFourLineMm}mm;
    --en-four-gap: ${l.enFourLineGapMm}mm;
    --short-line-mm: ${l.shortLineMm}mm;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; color: #1a1d21; font-family: ${l.fontFamily}; font-size: ${l.bodyPt}pt; line-height: ${l.lineHeight}; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .print-sheet {
    position: relative;
    width: ${i.widthMm}mm;
    min-height: ${y}mm;
    padding: ${N};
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
  .seal-gutter { width: 12mm; flex: 0 0 12mm; max-height: ${C}mm; overflow: hidden; border-right: 1px dashed #991b1b; display: flex; align-items: center; justify-content: center; writing-mode: vertical-rl; text-orientation: mixed; font-size: ${_?"7.2pt":"7.8pt"}; color: #475569; letter-spacing: ${_?"0.4px":"0.8px"}; padding: 3mm 2mm 3mm 0; white-space: nowrap; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .sheet-main { flex: 1; min-width: 0; }
  .explicit-cols-2 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: 10mm; align-items: start; }
  .explicit-col { min-width: 0; }
  .explicit-col.right { border-left: 0.6pt solid #cbd5e1; padding-left: 5mm; margin-left: -5mm; }
  .paper-header { text-align: center; border-bottom: 1.4pt solid #1e293b; padding-bottom: 2.5mm; margin-bottom: 3.5mm; }
  .paper-header.compact { padding-bottom: 2mm; margin-bottom: 2.8mm; }
  .paper-title { margin: 0; font-size: ${l.titlePt}pt; font-weight: 700; letter-spacing: 0.6px; color: #0f172a; }
  .paper-sub { margin-top: 1.5mm; font-size: 8.8pt; color: #475569; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .student-meta { margin: 3mm 0 1mm; padding: 1mm 0; display: flex; justify-content: center; flex-wrap: nowrap; gap: 8mm; font-size: 10pt; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; color: #1e293b; }
  .score-table { width: 100%; border-collapse: collapse; margin-top: 2.5mm; font-size: 8.4pt; }
  .score-table th, .score-table td { border: 0.7pt solid #334155; padding: 2.5px 4px; text-align: center; }
  .score-table th { background: #f8fafc; font-weight: 600; }
  .sec-title { font-size: ${l.secTitlePt}pt; font-weight: 700; padding: 2px 7px; background: #f1f5f9; border-left: 3pt solid #2f5d4e; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .sec-pts, .sec-tip { font-weight: 400; font-size: 8.8pt; color: #475569; }
  .group-box { border: 0.7pt solid #94a3b8; background: #fafaf9; padding: 6px 9px; margin: 5px 0 7px; border-radius: 3px; break-inside: avoid; }
  .group-title { font-weight: 700; font-size: 9.8pt; color: #1f3a30; margin-bottom: 3.5px; }
  .group-passage { font-size: ${Math.max(9.5,l.bodyPt-.5).toFixed(1)}pt; line-height: 1.62; }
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
  .q-svg svg { max-width: 100%; max-height: ${$}; height: auto; overflow: visible; }
  .q-svg svg.zh-scene-svg { max-height: ${d}; }
  .q-options { display: grid; gap: 3px 12px; padding-left: 1.6em; margin-top: 3px; }
  .q-options.cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .q-options.cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .q-options.cols-1 { grid-template-columns: 1fr; }
  .q-opt { font-size: ${l.optPt}pt; }
  .muted { color: #64748b; font-size: 8.4pt; }
  .q-sorting-pool { display: flex; flex-wrap: wrap; gap: 5px; padding-left: 1.6em; margin: 3px 0 4px; }
  .sort-chip { border: 0.6pt solid #64748b; border-radius: 2px; padding: 1.5px 6px; font-size: 9pt; }
  .q-write-line { border-bottom: 0.75pt solid #475569; height: 7.5mm; margin: 2px 0 4px 1.6em; }
  .q-write-line.short { width: 38mm; }
  ${Le}
  ${Fe}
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
${j}
</body>
</html>`}function le(e,t,s){return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${w(e)}</title>
<style>
  @page { size: 297mm 210mm; margin: 0; }
  ${oe}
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
</html>`}function be(e,t,s){return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${w(e)}</title>
<style>
  @page { size: 210mm 297mm; margin: 0; }
  ${oe}
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; width: 210mm; min-height: 297mm; background: #fff; color: #1e293b; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ws-a4-sheet { width: 210mm; min-height: 297mm; padding: 12mm 14mm; background: #fff; }
  ${s}
</style>
</head>
<body><div class="ws-a4-sheet">${t}</div></body>
</html>`}function Ne(e,t,s,i){return Array.isArray(e)&&e.length>0?`<svg class="hz-vec-glyph" viewBox="0 0 1024 1024" aria-hidden="true"><g transform="translate(0, 900) scale(1, -1)">${e.map(n=>`<path d="${w(n)}" fill="${t}"/>`).join("")}</g></svg>`:`<span class="${i}">${w(s)}</span>`}function Nt(e){const t=!!e.a5TwoUp,s=e.gridType??"tian",i=s==="mi"||s==="huigong"||s==="pinyin-tian"?s:"tian",a=i==="pinyin-tian",n=t?8:9,c=Math.max(1,Math.min(n-1,e.traceCount??(t?2:3))),p=n-c,l=i==="mi"?"tzg-lg mzg":i==="huigong"?"tzg-lg hgg":"tzg-lg",m=(d,h=!1)=>`<span class="py-track">${re(d,{faint:h,framed:!0})}</span>`,g=e.mode==="copybook"?e.chars.slice(0,t?a?8:10:a?10:12).map(d=>{const h=d.radical?`${d.radical}部`:"",x=d.strokes?`${d.strokes}画`:"",y=[h,x].filter(Boolean).join("·"),C=Array.isArray(d.words)&&d.words.length>0?d.words.slice(0,2).join(" "):"",v=Ne(d.glyphPaths,"#b91c1c",d.char,"hz-big-txt"),z=Ne(d.glyphPaths,"#cbd5e1",d.char,"tzg-trace-lg"),P=B=>{const L=B==="trace"?`<span class="${l}">${z}</span>`:`<span class="${l}"></span>`;return a?`<span class="py-tian-cell">${m(B==="trace"?d.pinyin??"":"",B==="trace")}${L}</span>`:L};return`<div class="hz-row">
              <div class="hz-sample">
                <div class="hz-py">${re(d.pinyin??"",{framed:!1})}</div>
                <div class="hz-big">${v}</div>
                ${y?`<div class="hz-sub">${w(y)}</div>`:""}
                ${C?`<div class="hz-words">${w(C)}</div>`:""}
              </div>
              <div class="hz-boxes">
                ${Array.from({length:c}).map(()=>P("trace")).join("")}
                ${Array.from({length:p}).map(()=>P("empty")).join("")}
              </div>
            </div>`}).join(""):`<div class="dict-grid">${e.chars.slice(0,t?16:24).map(d=>{const h=d.word||d.char,x=Array.from(h),y=Math.max(2,x.length),C=(d.pinyin||"").trim(),v=C?C.split(/\s+/).filter(Boolean):[],z=Array.from({length:y}).map((P,B)=>{const L=v[B]??"";return`<div class="dict-char-col"><span class="dict-char-py">${re(L,{framed:!0})}</span><span class="${l}"></span></div>`}).join("");return`<div class="dict-item${y>=4?" is-long":""}">
              <div class="dict-chars">${z}</div>
            </div>`}).join("")}</div>`,o=e.subtitle?`<div class="ws-sub">${w(e.subtitle)}</div>`:"",S=t?a?"11.2mm":"12.0mm":a?"13.6mm":"14.8mm",_=t?"10.6mm":"13.2mm",r=t?"5.6mm":"6.8mm",f=t?"5.8mm":"7.2mm",k=t?"5.3mm":"6.6mm",b=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><line x1="50" y1="0" x2="50" y2="100" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/><line x1="0" y1="50" x2="100" y2="50" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/></svg>'),M=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><line x1="0" y1="0" x2="100" y2="100" stroke="#f5a5a5" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="100" y1="0" x2="0" y2="100" stroke="#f5a5a5" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="50" y1="0" x2="50" y2="100" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/><line x1="0" y1="50" x2="100" y2="50" stroke="#e57373" stroke-width="1.6" stroke-dasharray="5,4"/></svg>'),u=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><line x1="50" y1="0" x2="50" y2="100" stroke="#e57373" stroke-width="1.4" stroke-dasharray="5,4"/><line x1="0" y1="50" x2="100" y2="50" stroke="#e57373" stroke-width="1.4" stroke-dasharray="5,4"/><rect x="24" y="20" width="52" height="60" fill="none" stroke="#d97777" stroke-width="1.4" stroke-dasharray="4,3"/></svg>'),H=`url("data:image/svg+xml,${b}") center / 100% 100% no-repeat`,q=`url("data:image/svg+xml,${M}") center / 100% 100% no-repeat`,j=`url("data:image/svg+xml,${u}") center / 100% 100% no-repeat`,N=`
    .ws-body { font-family: ${J}, "Kaiti SC", "KaiTi", "STKaiti", "Noto Serif SC", serif; color: #1e293b; }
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
    .py-tian-cell { display: inline-flex; flex-direction: column; align-items: stretch; width: ${S}; }
    .py-track { display: block; width: ${S}; height: ${r}; line-height: 0; margin-bottom: -0.35mm; position: relative; z-index: 1; }
    .tzg-lg { position: relative; display: inline-flex; align-items: center; justify-content: center; width: ${S}; height: ${S}; border: 0.85pt solid #b91c1c; background: ${H}; box-sizing: border-box; }
    .tzg-lg.mzg { background: ${q}; }
    .tzg-lg.hgg { background: ${j}; }
    .tzg-trace-lg { font-size: ${t?"9.0mm":"11.2mm"}; color: #cbd5e1; line-height: 1; }
    .dict-grid { display: grid; grid-template-columns: repeat(${t?2:3}, minmax(0, 1fr)); gap: ${t?"7px 8px":"13px 12px"}; }
    .dict-item { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; break-inside: avoid; padding: 2px 0; }
    .dict-chars { display: inline-flex; align-items: flex-end; justify-content: center; gap: ${t?"1.1mm":"1.6mm"}; }
    .dict-char-col { display: inline-flex; flex-direction: column; align-items: center; width: ${S}; flex: 0 0 auto; }
    .dict-char-py { display: block; width: ${S}; height: ${f}; line-height: 0; margin-bottom: -0.35mm; position: relative; z-index: 1; }
    .dict-item.is-long .dict-chars { gap: ${t?"0.8mm":"1.2mm"}; }
    .dict-item.is-long .dict-char-col { width: ${_}; }
    .dict-item.is-long .tzg-lg { width: ${_}; height: ${_}; }
    .dict-item.is-long .dict-char-py { width: ${_}; height: ${k}; }
  `,$=`<div class="ws-body">
    <h1>${w(e.title)}</h1>
    ${o}
    <div class="meta">班级：________ &nbsp; 姓名：________ &nbsp; 日期：__月__日 &nbsp; 评价：☆☆☆☆☆</div>
    ${g}
  </div>`;return t?le(e.title,$,N):be(e.title,$,N)}function It(e){const t=!!e.a5TwoUp,s=e.words.slice(0,t?16:24),i=s.map((c,p)=>`<div class="en-row">
        <div class="en-cue">
          <b>${p+1}.</b>
          ${e.mode==="copy"?`<span class="en-word">${w(c.word)}</span>`:""}
          <span class="en-zh">${w(c.meaning)}</span>
        </div>
        <div class="en-four-line">
          <span></span><span></span><span></span><span></span>
          ${e.mode==="copy"?`<em class="trace-word">${w(c.word)}</em>`:""}
        </div>
      </div>`).join(""),a=`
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
  `,n=`<div class="ws-body">
    <h1>${w(e.title)}</h1>
    <div class="meta">Class: _______ &nbsp; Name: _________ &nbsp; Score: ____ / ${s.length}</div>
    <div class="en-grid">${i}</div>
  </div>`;return t?le(e.title,n,a):be(e.title,n,a)}function wt(e){const s=e.replace(/=/g,"").trim().match(/^(\d+(?:\.\d+)?)\s*([+\-×÷])\s*(\d+(?:\.\d+)?)$/);if(!s)return'<div class="drill-work"></div>';const[,i,a,n]=s;if(a==="÷")return`<div class="drill-vert-area">
      <div class="ld-box">
        <div class="ld-quotient"></div>
        <div class="ld-row">
          <span class="ld-divisor">${w(n)}</span>
          <span class="ld-bracket">${w(i)}</span>
        </div>
        <div class="ld-scratch"></div>
      </div>
    </div>`;const[c,p=""]=i.split("."),[l,m=""]=n.split("."),g=i.includes(".")||n.includes("."),o=Math.max(c.length,l.length),S=Math.max(p.length,m.length),_=(k,b)=>{const M=" ".repeat(Math.max(0,o-k.length))+k;return g?`${M}.${b.padEnd(S," ")}`:M},r=_(c,p),f=_(l,m);return`<div class="drill-vert-area">
    <div class="vc-stack">
      <div class="vc-row"><span class="vc-op"></span><span class="vc-num">${w(r)}</span></div>
      <div class="vc-row"><span class="vc-op">${w(a)}</span><span class="vc-num">${w(f)}</span></div>
      <div class="vc-rule"></div>
      <div class="vc-ans-space"></div>
    </div>
  </div>`}function $t(e,t="#2f5d4e"){const s=String(e??"").trim();return/^#[0-9a-fA-F]{3,8}$/.test(s)?s:t}function kt(e,t){return`<svg class="drill-scaffold-svg make10" viewBox="0 0 210 104" width="100%" aria-hidden="true">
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
  </svg>`}function _t(e,t){return`<svg class="drill-scaffold-svg break10" viewBox="0 0 216 106" width="100%" aria-hidden="true">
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
  </svg>`}function St(e,t){const s=e.blankPos==="top"?"":String(e.top),i=e.blankPos==="left"?"":String(e.left),a=e.blankPos==="right"?"":String(e.right);return`<svg class="drill-scaffold-svg split" viewBox="0 0 116 86" width="100%" aria-hidden="true">
    <rect x="40" y="4" width="36" height="26" rx="13" fill="${s?"#f8faf9":"#fff"}" stroke="${t}" stroke-width="${s?"1.2":"1.6"}"/>
    ${s?`<text x="58" y="22" text-anchor="middle" font-size="16" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${s}</text>`:""}
    <line x1="50" y1="30" x2="29" y2="52" stroke="${t}" stroke-width="1.25"/>
    <line x1="66" y1="30" x2="87" y2="52" stroke="${t}" stroke-width="1.25"/>
    <rect x="11" y="52" width="36" height="26" rx="4" fill="${i?"#f8faf9":"#fff"}" stroke="${t}" stroke-width="${i?"1.2":"1.6"}"/>
    ${i?`<text x="29" y="70" text-anchor="middle" font-size="16" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${i}</text>`:""}
    <rect x="69" y="52" width="36" height="26" rx="4" fill="${a?"#f8faf9":"#fff"}" stroke="${t}" stroke-width="${a?"1.2":"1.6"}"/>
    ${a?`<text x="87" y="70" text-anchor="middle" font-size="16" font-weight="700" fill="#162420" font-family="'Noto Serif SC',serif">${a}</text>`:""}
  </svg>`}function ve(e,t){var S,_;const{twoUp:s,accent:i,showFooterKey:a}=t,n=e.category==="vertical"||e.layoutStyle==="vertical",c=e.oralType==="make10"||e.oralType==="break10"||e.oralType==="split",p=e.items.map(r=>{var M,u,H;if(((M=r.visualMeta)==null?void 0:M.kind)==="make10")return`<div class="drill-cell scaffold-card">
          <span class="drill-badge">${r.index}</span>
          ${kt(r.visualMeta,i)}
        </div>`;if(((u=r.visualMeta)==null?void 0:u.kind)==="break10")return`<div class="drill-cell scaffold-card">
          <span class="drill-badge">${r.index}</span>
          ${_t(r.visualMeta,i)}
        </div>`;if(((H=r.visualMeta)==null?void 0:H.kind)==="split")return`<div class="drill-cell split-card">
          <span class="drill-badge">${r.index}</span>
          ${St(r.visualMeta,i)}
        </div>`;if(e.category==="equation")return`<div class="drill-cell equation">
          <div class="drill-head"><span class="drill-no">${r.index}.</span> <span class="drill-expr">${I(r.expression)}</span></div>
          <div class="drill-work"></div>
        </div>`;if(n&&/^[0-9.\s]+[+\-−×÷][0-9.\s]+=?$/.test(r.expression.trim()))return`<div class="drill-cell vertical">
          <div class="drill-head"><span class="drill-no">${r.index}.</span> <span class="drill-expr">${I(r.expression)}</span></div>
          ${wt(r.expression)}
        </div>`;const f=e.showItemNumbers!==!1,k=r.oralType==="compare"||r.oralType==="fill"||r.expression.includes("○")||r.expression.includes("( )"),b=I(r.expression.replace(/\(\s*\)/g,"（　　）"));return`<div class="drill-cell oral">
        ${f?`<span class="drill-no">${r.index}.</span>`:""}
        <span class="drill-expr">${b}</span>
        ${k?"":'<span class="drill-blank"></span>'}
      </div>`}).join(""),l=(S=e.className)!=null&&S.trim()?`<span class="meta-val">${w(e.className.trim())}</span>`:'<span class="meta-line"></span>',m=(_=e.studentName)!=null&&_.trim()?`<span class="meta-val">${w(e.studentName.trim())}</span>`:'<span class="meta-line"></span>',g=e.totalPages&&e.totalPages>1?`<span class="page-pill">第 ${e.pageNumber??1} / ${e.totalPages} 份</span>`:"",o=a&&!s?`<div class="key-box">
          <div class="key-title">参考答案（打印后可沿虚线裁开）</div>
          <div class="key-grid">${e.items.map(r=>`<span><b>${r.index}.</b> ${I(r.answer,!1,{glueTrailingBracket:!1})}</span>`).join("")}</div>
        </div>`:"";return`<div class="ws-body${c?" is-scaffold":""}">
    <div class="ws-head-row">
      <h1>${w(e.title)}</h1>
      ${g}
    </div>
    <div class="meta">
      <span>班级：${l}</span>
      <span>姓名：${m}</span>
      <span>日期：<span class="meta-line sm"></span></span>
      <span>限时：${e.estimatedMinutes} 分</span>
      <span>对题：___ / ${e.items.length}</span>
    </div>
    <div class="drill-grid">${p}</div>
    ${o}
  </div>`}function Mt(e,t={}){const s=e.length>0?e:[],i=s[0];if(!i)return be("口算练习单","<p>暂无题目</p>","");const a=!!t.a5TwoUp,n=a||t.orientation==="landscape",c=$t(t.lineColor??i.lineColor,"#2f5d4e"),p=t.printPreset??"footer_answer_strip",l=i.category==="vertical"||i.layoutStyle==="vertical",m=i.oralType==="make10"||i.oralType==="break10",g=i.oralType==="split",o=i.cols??(m?2:g?4:3),S=a?Math.min(o,g?3:2):o,_=i.items.length,r=!l&&!m&&!g&&_>=60,f=!l&&!m&&!g&&_>=90,k=`
    .ws-body { font-family: ${J}, "Noto Serif SC", "Songti SC", "SimSun", serif; color: #0f172a; }
    .ws-head-row { position: relative; display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 4px; }
    h1 { text-align: center; font-size: ${a?"11.8pt":"15pt"}; margin: 0; color: #162420; letter-spacing: 0.03em; }
    .page-pill { font-family: "PingFang SC", sans-serif; font-size: 8.2pt; font-weight: 700; color: ${c}; border: 0.8pt solid ${c}; border-radius: 99px; padding: 1px 7px; white-space: nowrap; }
    .meta { display: flex; flex-wrap: wrap; justify-content: center; gap: ${a?"4px 8px":"4px 14px"}; font-size: ${a?"7.8pt":"9.4pt"}; color: #334155; padding-bottom: 5px; border-bottom: 1.2pt solid ${c}; margin-bottom: ${a?"7px":r?"8px":"11px"}; font-family: "PingFang SC", "Noto Sans SC", sans-serif; }
    .meta-line { display: inline-block; min-width: ${a?"14mm":"22mm"}; border-bottom: 0.75pt solid #475569; height: 1em; vertical-align: bottom; }
    .meta-line.sm { min-width: ${a?"12mm":"18mm"}; }
    .meta-val { font-weight: 700; color: #0f172a; padding: 0 4px; border-bottom: 0.75pt solid ${c}; }
    .drill-grid {
      display: grid;
      grid-template-columns: repeat(${S}, minmax(0, 1fr));
      gap: ${m?a?"5px 7px":"5.5px 10px":g?a?"5px 7px":"8px 10px":l?a?"7px 9px":"10px 12px":f?"4px 10px":r?"6px 12px":a?"6px 10px":"10px 14px"};
    }
    .drill-cell { font-size: ${a?"9.2pt":f?"9.6pt":r?"10.4pt":"11.4pt"}; break-inside: avoid; }
    .drill-cell.oral { display: flex; align-items: baseline; gap: 4px; padding: ${f?"1.5px 0":"2.5px 0"}; }
    .drill-cell.vertical, .drill-cell.equation { border: 0.6pt dashed ${c}88; border-radius: 4px; padding: ${a?"4px 6px":"6px 8px"}; }
    .drill-cell.scaffold-card, .drill-cell.split-card {
      position: relative;
      border: 0.7pt solid ${c}44;
      border-radius: 6px;
      padding: ${a?"3px 5px 2px":"3.5px 7px 2px"};
      background: #fff;
    }
    .drill-badge {
      position: absolute;
      top: 4px;
      left: 6px;
      font-family: "PingFang SC", sans-serif;
      font-size: 7.8pt;
      font-weight: 700;
      color: ${c};
      opacity: 0.85;
    }
    .drill-scaffold-svg { display: block; width: 100%; height: auto; max-height: ${m?a?"24mm":"27.2mm":a?"22mm":"27mm"}; }
    .drill-head { display: flex; align-items: baseline; gap: 4px; font-size: ${a?"8.5pt":"9.8pt"}; color: #334155; }
    .drill-no { font-weight: 700; color: ${c}; font-size: ${a?"7.8pt":f?"8.2pt":"9pt"}; flex: 0 0 auto; }
    .drill-expr { white-space: nowrap; }
    .drill-blank { flex: 1; border-bottom: 0.75pt solid ${c}aa; min-width: 10mm; }
    .q-compare-circle { display: inline-block; width: 1.18em; height: 1.18em; border: 0.9pt solid ${c}; border-radius: 50%; vertical-align: -0.2em; margin: 0 3px; }
    .q-choice-blank { display: inline-block; min-width: 11mm; text-align: center; }
    .drill-work { height: ${a?"15mm":"22mm"}; border: 0.5pt dashed #cbd5e1; border-radius: 3px; margin-top: 4px; }
    .drill-vert-area { margin-top: ${a?"4px":"6px"}; padding-left: ${a?"4mm":"6mm"}; font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace; }
    .vc-stack { display: inline-flex; flex-direction: column; min-width: ${a?"18mm":"22mm"}; }
    .vc-row { display: flex; align-items: baseline; justify-content: flex-end; gap: 3px; font-size: ${a?"10pt":"11.6pt"}; line-height: 1.38; letter-spacing: 0.16em; }
    .vc-op { width: 1.1em; text-align: center; font-family: "Noto Serif SC", serif; font-weight: 700; letter-spacing: 0; color: ${c}; }
    .vc-num { white-space: pre; }
    .vc-rule { border-bottom: 1pt solid #0f172a; margin: 2px 0 3px; }
    .vc-ans-space { height: ${a?"11mm":"16mm"}; }
    .ld-box { display: inline-flex; flex-direction: column; }
    .ld-quotient { height: ${a?"4.5mm":"5.5mm"}; }
    .ld-row { display: inline-flex; align-items: center; font-size: ${a?"10pt":"11.5pt"}; line-height: 1.25; }
    .ld-divisor { padding-right: 3px; }
    .ld-bracket { display: inline-block; border-top: 0.95pt solid #0f172a; border-left: 1pt solid #0f172a; border-top-left-radius: 7px 14px; padding: 1px 6px 1px 5px; letter-spacing: 0.14em; }
    .ld-scratch { height: ${a?"11mm":"15mm"}; }
    .key-box { margin-top: 12px; border-top: 1pt dashed ${c}; padding-top: 6px; break-inside: avoid; }
    .key-title { font-size: 9pt; font-weight: 700; color: ${c}; margin-bottom: 5px; font-family: "PingFang SC", sans-serif; }
    .key-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 3px 8px; font-size: 8.6pt; color: #1f3a30; }
    .ans-section { margin-bottom: 10px; padding: 8px 10px; border: 0.75pt solid ${c}44; border-radius: 5px; break-inside: avoid; }
    .ans-section-head { font-size: 10pt; font-weight: 700; color: ${c}; margin-bottom: 6px; font-family: "PingFang SC", sans-serif; }
    .ans-grid-lg { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 4px 10px; font-size: 9.2pt; line-height: 1.5; }
  `;if(a&&s.length===1&&p!=="parent_answer_page"){const H=ve(i,{twoUp:!0,accent:c,showFooterKey:!1});return le(i.title,H,k)}const b=n?"297mm":"210mm",M=n?"210mm":"297mm",u=[];for(const H of s)if(a){const q=ve(H,{twoUp:!0,accent:c,showFooterKey:!1});u.push(`<div class="ws-page ws-2up-sheet">
        <div class="ws-half">${q}</div>
        <div class="ws-cut"></div>
        <div class="ws-half">${q}</div>
      </div>`)}else{const q=ve(H,{twoUp:!1,accent:c,showFooterKey:p==="footer_answer_strip"});u.push(`<div class="ws-page ws-a4-sheet">${q}</div>`)}if(p==="parent_answer_page"){const H=s.map((q,j)=>{const N=s.length>1?`第 ${j+1} 份参考答案（共 ${q.items.length} 题）`:`参考答案（共 ${q.items.length} 题）`,$=q.items.map(d=>`<span><b>${d.index}.</b> ${I(d.answer,!1,{glueTrailingBracket:!1})}</span>`).join("");return`<div class="ans-section"><div class="ans-section-head">${N}</div><div class="ans-grid-lg">${$}</div></div>`}).join("");u.push(`<div class="ws-page ws-a4-sheet">
      <div class="ws-body">
        <h1>${w(i.title)} · 核对答案页</h1>
        <div class="meta"><span>仅供教师批改 / 家长核对使用</span><span>共 ${s.length} 份练习</span></div>
        ${H}
      </div>
    </div>`)}return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${w(i.title)}</title>
<style>
  @page { size: ${b} ${M}; margin: 0; }
  ${oe}
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; width: ${b}; background: #fff; color: #0f172a; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ws-page { width: ${b}; min-height: ${M}; background: #fff; page-break-after: always; break-after: page; }
  .ws-page:last-child { page-break-after: auto; break-after: auto; }
  .ws-a4-sheet { padding: ${n?"10mm 13mm":"11mm 13mm"}; }
  .ws-2up-sheet { position: relative; height: 210mm; display: grid; grid-template-columns: 148.5mm 148.5mm; overflow: hidden; }
  .ws-half { width: 148.5mm; height: 210mm; padding: 7.5mm 9mm; overflow: hidden; }
  .ws-cut { position: absolute; left: 148.5mm; top: 0; bottom: 0; border-left: 0.5pt dashed #cbd5e1; pointer-events: none; }
  ${k}
</style>
</head>
<body>${u.join("")}</body>
</html>`}function At(e,t=!0,s=!1){return Mt([e],{printPreset:t?"footer_answer_strip":"student",a5TwoUp:s,lineColor:e.lineColor})}function Et(e){const t=!!e.onlyAnnotatedOrStarred,s=!!e.includeExplanation,i=new Date().toLocaleDateString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit"}),a=e.items.filter(m=>!!(m.inkDataUrl||m.scratchDataUrl)).length,n=e.items.filter(m=>m.starred).length,c=t?e.items.filter(m=>m.starred||!!(m.inkDataUrl||m.scratchDataUrl)):e.items,p=c.length>0?c:e.items,l=p.map(m=>{var q,j,N,$;const g=m.question,o=g.subjectId===3,S=!!m.inkDataUrl,_=!!m.scratchDataUrl,r=S||_,f=Z(g.answer,{type:g.type,options:g.options});let k="";if((g.type==="single"||g.type==="multiple")&&Array.isArray(g.options))k=`<div class="bh-opts">${g.options.map((h,x)=>{const y=String.fromCharCode(65+x),C=String(h).replace(/^[A-F][.、．\s]+/,"");return`<div class="bh-opt"><b>${y}.</b> ${I(C,o)}</div>`}).join("")}</div>`;else if(g.type==="matching"&&g.options&&typeof g.options=="object"){const d=g.options;d.left&&d.right&&(k=`<div class="bh-match">${d.left.map((x,y)=>{var C;return`<span>${y+1}.${w(x)} ↔ ${String.fromCharCode(65+y)}.${w(((C=d.right)==null?void 0:C[y])??"")}</span>`}).join(" ｜ ")}</div>`)}const b=`<div class="bh-stem-wrap ${S?"has-ink":""}">
        <div class="bh-stem-content">
          <div class="bh-stem-text"><span class="bh-no">${m.no}.</span> ${I(g.stem,o)} <span class="bh-score">(${m.score}分)</span></div>
          ${g.mediaSvg&&g.mediaSvg.trim().startsWith("<svg")?`<div class="bh-svg">${g.mediaSvg}</div>`:""}
          ${k}
        </div>
        ${S?`<img class="bh-ink-overlay" src="${m.inkDataUrl}" alt="教师红笔批注"/>`:""}
      </div>`,M=_?`<div class="bh-scratch-box">
            <div class="bh-scratch-label">教师演算板书</div>
            <img class="bh-scratch-img" src="${m.scratchDataUrl}" alt="教师演算草稿板"/>
          </div>`:"",u=[m.starred?'<span class="bh-badge star">重点错题</span>':"",r?'<span class="bh-badge ink">含课堂板书</span>':""].filter(Boolean).join(""),H=s&&((q=g.explanation)!=null&&q.steps||g.solution)?`<div class="bh-exp">
              ${(j=g.explanation)!=null&&j.kpFocus?`<div class="bh-exp-line"><b>${I(g.explanation.kpFocus)}</b></div>`:""}
              <div class="bh-exp-line">${I(((N=g.explanation)==null?void 0:N.steps)||g.solution||"",o)}</div>
              ${($=g.explanation)!=null&&$.pitfall?`<div class="bh-exp-line pitfall">${I(g.explanation.pitfall)}</div>`:""}
            </div>`:"";return`<article class="bh-card ${r?"annotated":"compact"}">
        ${u?`<div class="bh-card-badges">${u}</div>`:""}
        <div class="bh-body ${_?"split":""}">
          ${b}
          ${M}
        </div>
        <div class="bh-ans-bar"><b>参考答案：</b><span>${I(f,o)}</span></div>
        ${H}
      </article>`}).join("");return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<title>${w(e.title)} · 课堂讲评板书单</title>
<style>
  @page { size: 210mm 297mm; margin: 11mm 12mm; }
  ${oe}
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; color: #1e293b; font-family: ${J}, "Noto Serif SC", "Songti SC", "SimSun", serif; font-size: 9.8pt; line-height: 1.48; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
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
    <h1>${w(e.title)} · 课堂讲评板书单</h1>
    <div class="bh-meta">${w(e.subtitle||"")} ${e.subtitle?"· ":""}讲评日期：${i} · 共 ${p.length} 题（含红笔/板书 ${a} 题 · 重点错题 ${n} 题）</div>
  </header>
  ${l}
</body>
</html>`}function zt(e){try{const t=JSON.parse(e);if(Array.isArray(t))return t.map(s=>String(s).trim()).filter(Boolean)}catch{}return String(e??"").split(/\n+/).map(t=>t.trim()).filter(Boolean)}function Ct(e){const t=[],s=/([^，。？！；、]+)([，。？！；、]?)/g;let i;for(;(i=s.exec(e))!==null;){const a=i[1].trim();a&&t.push({text:a,punct:i[2]||""})}return t}function Rt(e){const t=!!e.a5TwoUp,s=e.poems.slice(0,t?3:6),i={hide_second:"看上句写下句",hide_first:"看下句写上句",hide_random:"交错挖空默写",full_blank:"整首规范默写"},a=[],n=s.map((m,g)=>{const o=zt(m.lines),S=[],_=o.map((f,k)=>`<div class="poem-line">${Ct(f).map((u,H)=>(e.mode==="full_blank"?!0:e.mode==="hide_second"?H%2===1:e.mode==="hide_first"?H%2===0:(k+H)%2===1)?(S.push(u.text),`<span class="poem-blank" style="min-width:${Math.max(5,u.text.length+1.5)}em"></span><span class="poem-punct">${w(u.punct)}</span>`):`<span class="poem-txt">${w(u.text)}</span><span class="poem-punct">${w(u.punct)}</span>`).join("")}</div>`).join("");a.push(`<div class="key-item"><b>${g+1}. 《${w(m.title)}》：</b>${w(S.join(" / "))}</div>`);const r=[m.dynasty?`[${m.dynasty}]`:"",m.author].filter(Boolean).join(" ");return`<section class="poem-card">
        <div class="poem-head">
          <span class="poem-idx">${g+1}.</span>
          <strong class="poem-title">《${w(m.title)}》</strong>
          <span class="poem-author">${w(r)}</span>
        </div>
        <div class="poem-body">${_}</div>
      </section>`}).join(""),c=e.includeAnswerKey!==!1&&!t?`<div class="key-box">
          <div class="key-title">教师核对参考答案（打印后可沿虚线裁开）</div>
          ${a.join("")}
        </div>`:"",p=`
    .ws-body { font-family: ${J}, "Noto Serif SC", "Songti SC", "KaiTi", serif; color: #1e293b; }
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
  `,l=`<div class="ws-body">
    <h1>${w(e.title)}</h1>
    <div class="meta">班级：______ &nbsp; 姓名：________ &nbsp; 模式：${i[e.mode]} &nbsp; 默写评价：☆☆☆☆☆</div>
    ${n}
    ${c}
  </div>`;return t?le(e.title,l,p):be(e.title,l,p)}function Gt(e){const t=e.stations.map(a=>`<div class="cv-station">
        <div class="cv-st-head">
          <span class="cv-st-no">第 ${a.stationNo} 关 · ${w(a.name)}</span>
          <span class="cv-st-focus">${w(a.abilityFocus)}</span>
        </div>
        <div class="cv-st-task">${w(a.taskSummary)}</div>
        <div class="cv-st-eval">
          <span>闯关星章：☆ &nbsp; ☆ &nbsp; ☆ &nbsp; ☆ &nbsp; ☆</span>
          <span class="cv-stamp-circle">盖章区</span>
        </div>
      </div>`).join(""),s=`
    .cv-card { font-family: ${J}, "Kaiti SC", "KaiTi", "STKaiti", "Noto Serif SC", serif; color: #1e293b; border: 1.2pt solid #1f3a30; border-radius: 6px; padding: 10px 12px; background: #fff; }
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
    ${e.schoolName?`<div class="cv-school">${w(e.schoolName)}</div>`:""}
    <div class="cv-title">${w(e.title)}</div>
    <div class="cv-sub">${w(e.subjectName)} · ${w(e.volumeLabel)} · 无纸笔素养游园集章卡</div>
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
  </div>`;return le(e.title,i,s)}export{ne as PAPER_SIZE_SPEC,yt as buildStructuredPrintModel,pe as computeAutoOptionColumns,Me as computeEssayGridLayout,Ue as computePaperDiagnostics,Lt as estimatePrintStats,Tt as getPrintSceneDefaults,Se as inferBlankTier,we as isCompactVisualCardQuestion,ge as isCompositeWideVisualSvg,X as isPictureEquationQuestion,xe as isThreeColCompactVisualCard,he as isUnnumberedOralEntry,Ce as isVerticalCalculation,Re as normalizeChineseTypography,Oe as normalizePrintOptions,Ke as parseMultiSubItemGrid,Gt as renderCarnivalStampCardHtml,Et as renderClassroomBoardHandoutHtml,It as renderEnglishWorksheetHtml,Nt as renderHanziWorksheetHtml,Mt as renderMathDrillBatchHtml,At as renderMathDrillHtml,Ft as renderPaperPrintHtml,rt as renderPassageHtml,Rt as renderPoemWorksheetHtml,xt as renderQuickAnswerCardHtml,I as renderRichTextHtml,Ge as renderTianzigeSvg,lt as resolveGradeTypography,fe as resolveLowGradeWordProblemBox,dt as resolveSectionDisplayTitle,Qe as sanitizeGroupTitle,De as sanitizeSectionTitle,me as stripRedundantSectionStem,Pe as stripRedundantVerticalPrefix};
