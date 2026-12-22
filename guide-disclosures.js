function createSurveyNotice() {
 const notice = document.createElement('details');
 notice.id = 'community-survey';
 notice.innerHTML = `
  <summary>
   <img src="./images/guide-mascot.webp?v=20260915t1" alt="">
   <strong></strong><span class="click-cue" aria-hidden="true">CLICK</span>
  </summary>
  <div class="guide-disclosure-body">
   <div class="survey-intro"></div>
   <div class="survey-info" style="margin-top:8px"></div>
   <a class="survey-form" style="display:inline-block;padding:10px 0;text-decoration:underline" href="https://forms.gle/YkUsiXQGw8DBKVZJ7" target="_blank" rel="noopener noreferrer"></a>
   <div class="survey-files"></div>
   <div style="display:flex;flex-wrap:wrap;gap:0 16px">
    <a href="./survey/StarSavior_EN.txt" download lang="en" style="padding:8px 0">English</a>
    <a href="./survey/StarSavior_JA.txt" download lang="ja" style="padding:8px 0">日本語</a>
    <a href="./survey/StarSavior_ZH-CN.txt" download lang="zh-Hans" style="padding:8px 0">简体中文</a>
    <a href="./survey/StarSavior_ZH-TW.txt" download lang="zh-Hant" style="padding:8px 0">繁體中文</a>
   </div>
  </div>`;
 const messages = {
  ko: [
   '설문조사 안내',
   '스타세이비어 채널에서 게임 만족도와 개선 의견을 듣기 위해 진행하는 비공식 설문입니다. 현재 플레이 중인 분과 쉬고 계시거나 그만두신 분 모두 참여하실 수 있습니다. 집계 결과는 채널에 공개하고, 가능하면 스튜디오비사이드에도 전달할 예정입니다.',
   '12월 31일 23시 59분까지 (한국 시간) · 총 8개 분야, 61문항 중 응답에 따라 일부 생략',
   '구글폼에서 설문 참여하기 ↗',
   '문항 및 선택지 번역본 다운로드 (TXT)'
  ],
  en: [
   'Community survey',
   'The StarSavior community on Arca Live invites current and former players to share what they enjoy and what could improve. We’ll publish the results on the channel and share them with StudioBside if possible. This is an unofficial survey.',
   'Closes December 31 at 11:59 PM KST · 61 questions in 8 sections. Some are skipped based on your answers.',
   'Open the survey in Korean on Google Forms ↗',
   'Download translated questions and answer choices (TXT)'
  ],
  ja: [
   'アンケートのご案内',
   'Arca Liveのスターセイヴァーチャンネルでは、ゲームの満足度や改善点について非公式アンケートを実施しています。現在プレイ中の方も、休止中の方やすでに引退された方もご参加いただけます。集計結果はチャンネルで公開し、可能であればStudioBsideにもお届けします。',
   '12月31日23時59分まで（日本時間）・全8分野、61問。回答に応じて一部の質問は省略されます。',
   'Googleフォームで回答する（韓国語）↗',
   '質問と選択肢の翻訳をダウンロード（TXT）'
  ]
 };
 const select = document.getElementById('language-select');
 function renderSurvey() {
  const copy = messages[select?.value] || messages[document.documentElement.lang] || messages.ko;
  ['strong','.survey-intro','.survey-info','.survey-form','.survey-files'].forEach((selector, i) => {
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
