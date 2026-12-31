function createSurveyNotice() {
 const notice = document.createElement('details');
 notice.id = 'community-survey';
 notice.open = true;
 notice.style.border = '3px solid #ef3038';
 notice.style.boxShadow = '0 0 0 3px rgba(239, 48, 56, 0.16)';
 notice.innerHTML = `
  <summary>
   <img src="./images/guide-mascot.webp?v=20260915t1" alt="">
   <strong></strong><span class="click-cue" aria-hidden="true">CLICK</span>
  </summary>
  <div class="guide-disclosure-body">
   <div class="survey-intro" style="white-space:pre-line;word-break:normal;overflow-wrap:anywhere"></div>
   <div class="survey-info" style="margin-top:8px"></div>
   <a class="survey-form" hidden style="display:none;padding:10px 0;text-decoration:underline" href="https://forms.gle/YkUsiXQGw8DBKVZJ7" target="_blank" rel="noopener noreferrer"></a>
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
   "이번 비공식 설문조사는 아카라이브 스타세이비어 채널에서 한국 커뮤니티 유저분들을 대상으로 시작했습니다. 설문을 진행하는 과정에서 해외 유저분들도 참여해 주셨습니다. 이를 계기로 더 많은 지역의 유저분들께서 어떤 점을 즐기고 계신지, 어떤 부분이 아쉬웠는지 폭넓게 듣고자 합니다.\n\n현재 플레이 중인 분과 휴식·중단 중인 분 모두 참여해 주셔서 감사합니다. 설문은 종료되었으며, 아래에서 최종 집계 결과를 확인할 수 있습니다.\n\n설문 결과는 아카라이브 스타세이비어 채널(한국 커뮤니티)과 이 가이드 사이트에서 공개합니다. 가능하면 주관식 의견도 원문을 최대한 살려 스튜디오비사이드에 전달하겠습니다. 참여 보상은 없으며, 개발사의 답변이나 개선 사항 반영은 보장되지 않습니다.\n\n설문은 익명이며 이메일 주소를 수집하지 않습니다. Google 로그인은 중복 응답 방지용입니다. 닉네임이나 UID 등 개인을 식별할 수 있는 정보는 적지 말아 주세요. 게임에 대한 비판은 자유롭게 작성하시되, 특정인을 향한 인신공격은 삼가 주세요.",
   '12월 31일 23시 59분 설문 종료 (한국 시간) · 총 8개 분야, 61문항 중 응답에 따라 일부 생략',
   '구글폼에서 설문 참여하기 ↗',
   '문항 및 선택지 번역본 다운로드 (TXT)',
   '2027년 1월 1일 최종 업데이트 · 169명 응답 (마지막 응답: 12월 31일 22:37:42, 한국 시간)',
   '최종 집계 결과 보기 (전체 문항 응답 통계)'
  ],
  en: [
   'Community survey',
   "We started this unofficial survey for the Korean StarSavior community on Arca Live. Some players from outside Korea have already joined in, and we’d love to hear from players in even more regions about what they enjoy and what could be better.\n\nThank you to everyone who participated, whether still playing, taking a break or no longer playing. The survey is closed; the final results are available below.\n\nWe’ll publish the survey results both on the Korean StarSavior community channel on Arca Live and on this guide site so everyone can see what other players think. If possible, we’ll also share your comments with StudioBside, keeping your original wording wherever we can. There’s no participation reward, and we can’t guarantee a reply or changes to the game.\n\nThe survey is anonymous. We don’t collect email addresses. Google sign-in helps prevent duplicate responses. Please leave out nicknames, UIDs and other identifying details. Feel free to criticize the game, but please avoid personal attacks.",
   'Closed December 31 at 11:59 PM KST · 61 questions in 8 sections. Some are skipped based on your answers.',
   'Open the survey in Korean on Google Forms ↗',
   'Download translated questions and answer choices (TXT)',
   'Final update: January 1, 2027 · 169 responses (last response: December 31, 22:37:42 KST)',
   'View final results (all questions)'
  ],
  ja: [
   'アンケートのご案内',
   "この非公式アンケートは、当初、韓国のスターセイヴァーコミュニティの皆さんを対象に、Arca Liveのスターセイヴァーチャンネルで始めました。韓国以外の方からもご回答をいただいたことをきっかけに、より多くの地域の皆さんに、ゲームの好きなところや改善してほしい点を伺いたいと考えています。\n\n現在プレイ中の方も、お休み中の方も、すでにプレイをやめた方も、ご参加いただきありがとうございました。アンケートは終了しました。最終集計結果は下記からご覧いただけます。\n\nほかのプレイヤーの皆さんのご意見もご覧いただけるよう、アンケートの集計結果は韓国のコミュニティ「Arca Live」のスターセイヴァーチャンネルと当ガイドサイトの両方で公開します。可能であれば、自由記述の回答もできるだけ原文のままStudioBsideにお届けします。参加報酬はありません。また、開発元からの回答やゲームへの反映はお約束できません。\n\n回答は匿名で、メールアドレスは収集しません。Googleへのログインは重複回答を防ぐために必要です。ニックネームやUIDなど、個人を特定できる情報は記入しないでください。ゲームへの批判はご自由にお書きいただけますが、個人への攻撃はお控えください。",
   '12月31日23時59分に終了（日本時間）・全8分野、61問。回答に応じて一部の質問は省略されます。',
   'Googleフォームで回答する（韓国語）↗',
   '質問と選択肢の翻訳をダウンロード（TXT）',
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
  ['strong','.survey-intro','.survey-info','.survey-form','.survey-files','.survey-result-date','.survey-result-link'].forEach((selector, i) => {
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
