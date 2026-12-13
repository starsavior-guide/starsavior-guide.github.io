function compactGuides(){
 const page=document.querySelector('#list-view .page-heading');
 if(!page||!page.querySelector('#savior-update-notice'))return false;
 const entries=[page.querySelector('#savior-update-notice'),page.querySelector('#savior-recommendation-warning'),page.querySelector('.newbie-equipment-notice'),page.querySelector('#useful-sites-notice')];
 if(entries.some(el=>!el))return false;
 const group=document.createElement('div');
 group.className='guide-disclosures';
 entries[0].before(group);
 for(const entry of entries){
  const item=document.createElement('details');
  const summary=document.createElement('summary');
  summary.append(entry.querySelector('img'),entry.querySelector('strong'));
  const cue=document.createElement('span');
  cue.className='click-cue';
  cue.textContent='CLICK';
  cue.setAttribute('aria-hidden','true');
  summary.append(cue);
  const body=document.createElement('div');
  body.className='guide-disclosure-body';
  const copy=entry.querySelector('.site-guidance-copy,.newbie-equipment-notice-copy');
  body.append(...copy.childNodes);
  item.id=entry.id;
  entry.remove();
  item.append(summary,body);
  group.append(item);
 }
 return true;
}
const guideObserver=new MutationObserver(()=>{if(compactGuides())guideObserver.disconnect()});
guideObserver.observe(document.body,{childList:true,subtree:true});
