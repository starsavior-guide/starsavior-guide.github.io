// Local Journey DB 2026-12-03. Uses the existing site's state, controls and CSS.
function latestJourneyText(v) {
  const lang = ({ko:'ko-KR',en:'en-US',ja:'ja-JP'})[currentLanguage] || 'ko-KR';
  return typeof v === 'string' ? v : (v?.[lang] || v?.['ko-KR'] || '');
}
function latestJourneyWords() {
  return ({ko:{condition:'조건',none:'획득 보상 없음',options:'보상 후보',detail:'상세 정보',more:'더 보기',external:'외부 여정 선택지 사이트',count:'검색 결과',variant:'경우',or:'또는',level:'레벨별 효과',stat:'능력치',source:'획득처'},en:{condition:'Condition',none:'No reward',options:'Reward candidates',detail:'Details',more:'Show more',external:'External Journey Choice site',count:'Results',variant:'Variant',or:'or',level:'Effects by level',stat:'Stats',source:'Sources'},ja:{condition:'条件',none:'獲得報酬なし',options:'報酬候補',detail:'詳細',more:'もっと見る',external:'外部旅程選択肢サイト',count:'検索結果',variant:'ケース',or:'または',level:'レベル別効果',stat:'能力値',source:'入手先'}})[currentLanguage] || {condition:'조건',none:'획득 보상 없음',options:'보상 후보',detail:'상세 정보',more:'더 보기',external:'외부 여정 선택지 사이트',count:'검색 결과',variant:'경우',or:'또는',level:'레벨별 효과',stat:'능력치',source:'획득처'};
}
function latestJourneyRich(v) {
  return escapeHtml(latestJourneyText(v)).replace(/&lt;b&gt;/g,'<b>').replace(/&lt;\/b&gt;/g,'</b>').replace(/&lt;br\s*\/?&gt;/g,'<br>').replace(/&lt;color=(#[0-9a-fA-F]{3,8})&gt;/g,'<span style="color:$1">').replace(/&lt;\/color&gt;/g,'</span>');
}
function latestJourneyAsset(path) {
  return /^images\/[a-zA-Z0-9_./-]+\.webp$/.test(path || '') && !path.includes('..') ? './data/journey-20261203/'+path : '';
}
function latestJourneyIcon(ref, fallback) {
  const src = latestJourneyAsset(ref?.image || fallback); if (!src) return '';
  const bg = latestJourneyAsset(ref?.frame_bg);
  return `<span class="journey-arcana-reward-icon" style="${!bg && /^#[0-9a-f]{6}$/i.test(ref?.frame || '') ? 'background:'+ref.frame+';border-radius:5px;' : ''}">${bg ? `<img src="${escapeHtml(bg)}" alt="" loading="lazy">` : ''}<img src="${escapeHtml(src)}" alt="" loading="lazy"></span>`;
}
function latestJourneyEntity(ref, doc) {
  return ref ? (doc._entities?.[ref.kind]?.[String(ref.id)] || ref) : null;
}
function latestJourneyStat(s,doc) { return `${latestJourneyText(doc._labels?.[s.type]) || s.type || ''} ${Number(s.value)>=0?'+':''}${s.value ?? ''}`; }
function latestJourneyDetails(ref,doc) {
  const e=latestJourneyEntity(ref,doc); if(!e)return '';
  const w=latestJourneyWords(); const lines=[];
  for(const text of [e.desc,e.description]) if(latestJourneyText(text))lines.push(`<div>${latestJourneyRich(text)}</div>`);
  if(e.turn)lines.push(`<div>${escapeHtml(latestJourneyText(doc._templates?.turn).replace('{0}',e.turn)||String(e.turn))}</div>`);
  if(ref.kind==='RT_JOURNEY_BUFF' && e.value)lines.push(`<div>${escapeHtml(e.type==='JBT_AP_BONUS'?`+${e.value}`:`${e.value/100}%`)}</div>`);
  if(e.levels?.length)lines.push(`<div>${escapeHtml(w.level)}</div>`+e.levels.map(l=>`<div>Lv.${escapeHtml(String(l.level))} ${latestJourneyRich(l.desc)}</div>`).join(''));
  if(e.stat_type)lines.push(`<div>${escapeHtml(latestJourneyStat({type:e.stat_type,value:e.stat_value},doc))}</div>`);
  if(e.ratio)lines.push(`<div>${escapeHtml(String(e.ratio/100))}%</div>`);
  if(e.stats?.length)lines.push(`<div>${e.stats.map(s=>escapeHtml(latestJourneyStat(s,doc))).join(' · ')}</div>`);
  if(e.charm_info?.stat_type)lines.push(`<div>${escapeHtml(latestJourneyStat({type:e.charm_info.stat_type,value:e.charm_info.stat_value},doc))}${e.charm_info.pp ? ' · PP '+escapeHtml(String(e.charm_info.pp)):''}</div>`);
  if(e.charm_info?.se_list?.length)lines.push(...e.charm_info.se_list.map(t=>`<div>${latestJourneyRich(t)}</div>`));
  if(e.req_coin)lines.push(`<div>${escapeHtml(latestJourneyText(doc._labels?.RT_COIN))} ${escapeHtml(String(e.req_coin))}</div>`);
  if(e.events?.length)lines.push(`<div>${escapeHtml(w.source)}: ${e.events.map(t=>escapeHtml(latestJourneyText(t))).join(' · ')}</div>`);
  if(!lines.length)return '';
  return `<details class="journey-arcana-reward-description"><summary>${escapeHtml(w.detail)}</summary>${lines.join('')}</details>`;
}
function latestJourneyReward(r,doc) {
  const w=latestJourneyWords(), ref=r.ref || r.target_ref;
  const options=(r.option_refs || []).map(o=>`<div class="journey-result-block tone-neutral"><div class="journey-arcana-reward-main">${latestJourneyIcon(o)}<span>${escapeHtml(latestJourneyText(o.name))}</span></div>${latestJourneyDetails(o,doc)}</div>`).join('');
  return `<div class="journey-arcana-reward-alternative"><div class="journey-arcana-reward-main">${latestJourneyIcon(ref,r.icon)}<span class="journey-arcana-reward-label">${latestJourneyRich(r.text)}</span></div>${latestJourneyDetails(ref,doc)}${options?`<details open class="journey-arcana-reward-description"><summary>${escapeHtml(w.options)} (${r.option_refs.length})</summary>${options}</details>`:''}</div>`;
}
function latestJourneyOutcome(groups,tone,doc) {
  if(!groups?.length)return ''; const labels=getJourneyLabels(),w=latestJourneyWords();
  return `<div class="journey-result-block journey-arcana-structured-outcome tone-${tone}"><div class="journey-arcana-outcome-title">${escapeHtml(labels[tone==='success'?'success':'failure'])}</div>${groups.map(g=>`<div class="journey-arcana-reward-group">${g.map((r,i)=>(i?`<span class="journey-arcana-reward-or">${escapeHtml(w.or)}</span>`:'')+latestJourneyReward(r,doc)).join('')}</div>`).join('')}</div>`;
}
function latestJourneyVariants(choice) {
  const selected=({easy:'SD_EASY',normal:'SD_NORMAL',hard:'SD_HARD'})[journeyDatabaseState.difficulty];
  return (choice.variants||[]).filter(v=>!selected || !v.difficulty_keys?.length || v.difficulty_keys.includes(selected));
}
function latestJourneyEventVisible(e) {return (e.choices||[]).some(c=>latestJourneyVariants(c).length);}
function latestJourneyEvent(e,doc) {
  const w=latestJourneyWords(); const list=(e.choices||[]).map((c,i)=>({c,i,vs:latestJourneyVariants(c)})).filter(x=>x.vs.length);
  const variants=(vs)=>vs.map((v,i)=>{
    const meta=[...(v.difficulties||[]),...(v.battle_names||[])].map(latestJourneyText).filter(Boolean).map(s=>`<span class="journey-data-row is-difficulty">${escapeHtml(s)}</span>`).join(' ');
    const cond=v.condition?`<div class="journey-result-block tone-neutral"><div class="journey-arcana-outcome-title">${escapeHtml(w.condition)}</div>${latestJourneyReward(v.condition,doc)}</div>`:'';
    const outcomes=latestJourneyOutcome(v.success_rewards,'success',doc)+latestJourneyOutcome(v.failure_rewards,'failure',doc);
    return `<div class="journey-result-block tone-neutral">${vs.length>1?`<div class="journey-arcana-outcome-title">${escapeHtml(w.variant)} ${i+1}</div>`:''}${meta}${cond}${outcomes||`<div class="journey-data-row">${escapeHtml(w.none)}</div>`}</div>`;
  }).join('');
  return `<section class="journey-arcana-event-group"><div class="journey-arcana-event-title">${escapeHtml(latestJourneyText(e.name))}</div>${e.type?`<div class="journey-data-row is-difficulty">${escapeHtml(latestJourneyText(e.type))}</div>`:''}${(e.times||[]).map(t=>`<span class="journey-data-row is-difficulty">${escapeHtml(String(t))}</span>`).join('')}${list.map(({c,i,vs})=>`<div class="journey-arcana-choice-stack"><div class="journey-arcana-choice-title">${latestJourneyText(c.name)||list.length>1?`<span>${i+1}</span> ${escapeHtml(latestJourneyText(c.name))}`:''}</div>${variants(vs.slice(0,15))}${vs.length>15?`<details><summary>${escapeHtml(w.more)} (${vs.length-15})</summary>${variants(vs.slice(15))}</details>`:''}</div>`).join('')}</section>`;
}
function latestJourneySearch(v) { return JSON.stringify(v).normalize('NFKC').toLowerCase().replace(/\s+/g,''); }
function renderLatestJourneyResults() {
  const out=document.querySelector('#journey-results'); if(!out)return;
  const s=journeyDatabaseState,d=s.data,l=getJourneyLabels(),w=latestJourneyWords();
  if(!d){out.innerHTML=`<div class="journey-status">${escapeHtml(l.loading)}</div>`;return;}
  const q=String(s.query||'').normalize('NFKC').toLowerCase().replace(/\s+/g,'');
  const matches=v=>!q || latestJourneySearch(v).includes(q);
  const a=s.showArcana && s.category==='all' ? (d.arcanas||[]).filter(x=>matches(x)&&x.events.some(latestJourneyEventVisible)).map(x=>({a:x})) : [];
  const e=s.showEvents ? Object.entries(d.journeys||{}).filter(([k,v])=>(s.category==='all'||d._categories[k]===s.category)&&matches(v)&&latestJourneyEventVisible(v)).map(([k,v])=>({e:v})) : [];
  const cards=[...a,...e];
  const key=JSON.stringify([currentLanguage,s.query,s.category,s.difficulty,s.showArcana,s.showEvents]);
  if(s.latestKey!==key){s.latestKey=key;s.latestLimit=20;}
  const limit=s.latestLimit||20;
  const external=`<div class="journey-data-row"><a href="https://starsavior-journey-choice.pages.dev/journey-choice" target="_blank" rel="noopener noreferrer">${escapeHtml(w.external)} ↗</a></div>`;
  out.innerHTML=external+`<div class="journey-data-row">${escapeHtml(w.count)}: ${cards.length}</div>`+(cards.length?cards.slice(0,limit).map(({a,e})=>a?`<article class="journey-entry-card journey-arcana-card"><div class="journey-data-row is-title">[${escapeHtml(l.arcana)}] ${escapeHtml(latestJourneyText(a.name))}</div><div class="journey-data-row">${escapeHtml(a.rarity||'')} · ${escapeHtml(latestJourneyText(a.char_name))}</div>${a.events.filter(latestJourneyEventVisible).map(ev=>latestJourneyEvent(ev,d)).join('')}</article>`:`<article class="journey-entry-card">${latestJourneyEvent(e,d)}</article>`).join(''):`<div class="journey-status">${escapeHtml(l.empty)}</div>`)+(cards.length>limit?`<button type="button" id="journey-latest-more" class="journey-category-button">${escapeHtml(w.more)} (${cards.length-limit})</button>`:'');
  out.querySelector('#journey-latest-more')?.addEventListener('click',()=>{s.latestLimit=limit+20;renderLatestJourneyResults();});
}
async function loadLatestJourneyDatabase() {
  const out=document.querySelector('#journey-results');if(!out)return;
  const s=journeyDatabaseState,l=getJourneyLabels(),token=++s.requestToken;
  s.data=null;out.innerHTML=`<div class="journey-status">${escapeHtml(l.loading)}</div>`;
  try{const res=await fetch('./data/journey-20261203/journey-choice.json?v=20261203');if(!res.ok)throw Error(`HTTP ${res.status}`);const d=await res.json();if(!Array.isArray(d.arcanas)||!d.journeys)throw Error('Invalid Journey data');if(token!==journeyDatabaseState.requestToken)return;s.data=d;renderLatestJourneyResults();}catch(error){if(token===journeyDatabaseState.requestToken)out.innerHTML=`<div class="journey-status error">${escapeHtml(l.loadError)}<small>${escapeHtml(error.message||'')}</small></div>`;}
}
