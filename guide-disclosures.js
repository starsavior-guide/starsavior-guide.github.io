function createSurveyNotice() {
 const notice = document.createElement('details');
 notice.id = 'community-survey';
 notice.open = true;
 notice.innerHTML = `
  <summary>
   <img src="./images/guide-mascot.webp?v=20260915t1" alt="">
   <strong></strong><span class="click-cue" aria-hidden="true">CLICK</span>
  </summary>
  <div class="guide-disclosure-body">
   <div class="survey-intro" style="white-space:pre-line;word-break:normal;overflow-wrap:anywhere"></div>
   <div class="survey-interim" style="border:1px solid var(--line-strong);border-radius:8px;padding:12px;margin:6px 0 12px;background:var(--surface)">
    <div class="survey-result-date" style="margin-bottom:4px;color:var(--muted)"></div>
    <a class="survey-result-link" href="./survey/interim-2026-12-24.html" style="display:block;padding:6px 0;text-decoration:underline"></a>
    <div class="survey-result-languages" style="display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center">
     <a href="./survey/interim-2026-12-24.html?lang=ko" lang="ko" hreflang="ko">한국어</a>
     <a href="./survey/interim-2026-12-24.html?lang=en" lang="en" hreflang="en">English</a>
     <a href="./survey/interim-2026-12-24.html?lang=ja" lang="ja" hreflang="ja">日本語</a>
     <a href="./survey/interim-2026-12-24.html?lang=zh-cn" lang="zh-Hans" hreflang="zh-Hans">简体中文</a>
     <a href="./survey/interim-2026-12-24.html?lang=zh-tw" lang="zh-Hant" hreflang="zh-Hant">繁體中文</a>
    </div>
   </div>
  </div>`;
 const messages = {
  ko: [
   '설문조사 안내',
   "설문조사가 종료되었습니다.\n참여해 주신 모든 단장님께 진심으로 감사드립니다.\n\n개인정보 등 민감한 내용과 디렉터 및 대표를 향한 인신공격성 표현을 제외한 모든 설문 응답은 별도로 정리하여 개발사에 전달할 예정입니다.\n\n모두 새해 복 많이 받으시고, 평생 스세하시길 바랍니다!",
   '2027년 1월 1일 최종 업데이트 · 169명 응답 (마지막 응답: 12월 31일 22:37:42, 한국 시간)',
   '최종 집계 결과 보기 (전체 문항 응답 통계)'
  ],
  en: [
   'Community survey',
   "The survey has ended.\nThank you sincerely to all Captains who participated.\n\nAll survey responses will be compiled separately and delivered to the developers, excluding sensitive information such as personal details and personal attacks directed at the game director or CEO.\n\nHappy New Year, and may you enjoy Star Savior for many years to come!",
   'Final update: January 1, 2027 · 169 responses (last response: December 31, 22:37:42 KST)',
   'View final results (all questions)'
  ],
  ja: [
   'アンケートのご案内',
   "アンケートは終了しました。\nご参加いただいたすべての団長の皆さまに、心より感謝申し上げます。\n\n個人情報などの機微な内容や、ディレクターおよび代表への個人攻撃にあたる表現を除き、すべての回答を別途取りまとめて開発元にお届けする予定です。\n\n皆さま、あけましておめでとうございます。これからも末永くスタセを楽しんでください！",
   '2027年1月1日 最終更新・169件の回答（最終回答：12月31日22:37:42、日本時間）',
   '最終集計結果を見る（全設問）'
  ]
 };
 const select = document.getElementById('language-select');
 function renderSurvey() {
  const language = select?.value || document.documentElement.lang || 'ko';
  const copy = messages[language] || messages.ko;
  const resultFiles = {ko:'interim-2026-12-24.html?lang=ko',en:'interim-2026-12-24.html?lang=en',ja:'interim-2026-12-24.html?lang=ja'};
  notice.querySelector('.survey-result-link').href = './survey/' + (resultFiles[language] || resultFiles.ko);
  ['strong','.survey-intro','.survey-result-date','.survey-result-link'].forEach((selector, i) => {
   notice.querySelector(selector).textContent = copy[i];
  });
 }
 renderSurvey();
 select?.addEventListener('change', renderSurvey);
 return notice;
}

function compactGuides(){
 const page=document.querySelector('#list-view .page-heading');
 if(!page||!page.querySelector('#savior-update-notice'))return false;
 const entries=[page.querySelector('#savior-update-notice'),page.querySelector('#savior-recommendation-warning'),page.querySelector('.newbie-equipment-notice'),page.querySelector('#useful-sites-notice')];
 if(entries.some(el=>!el))return false;
 const group=document.createElement('div');
 group.className='guide-disclosures';
 entries[0].before(group);
 group.append(createSurveyNotice());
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
