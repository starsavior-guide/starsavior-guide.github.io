"use strict";
const COMMENT_TRANSLATION_UI={
 ko:{original:"원문 보기",pending:"번역 준비 중 · 원문",help:"번역문은 미리 작성해 제공하며, 원문은 그대로 보존합니다. 번역의 게임 용어와 뉘앙스는 원문과 다를 수 있습니다.",progress:(n,m)=>"번역 완료 "+n+" / "+m+"개 응답 (중복 제외). 나머지는 원문을 표시합니다."},
 en:{original:"View original",pending:"Translation pending · Original",help:"Translations are prepared in advance. Original wording is preserved; game terminology and nuances may differ in translation.",progress:(n,m)=>n+" / "+m+" unique responses translated. Remaining responses are shown in their original language."},
 ja:{original:"原文を見る",pending:"翻訳準備中・原文",help:"翻訳済みの回答を表示し、原文はそのまま保存しています。ゲーム用語やニュアンスが原文と異なる場合があります。",progress:(n,m)=>"翻訳済み "+n+" / "+m+" 件（重複除く）。未翻訳の回答は原文を表示します。"},
 "zh-cn":{original:"查看原文",pending:"翻译准备中 · 原文",help:"译文已提前准备，并保留原文。游戏术语和语气可能与原文存在差异。",progress:(n,m)=>"已翻译 "+n+" / "+m+" 条不同回复。其余回复显示原文。"},
 "zh-tw":{original:"查看原文",pending:"翻譯準備中 · 原文",help:"譯文已提前準備，並保留原文。遊戲術語和語氣可能與原文存在差異。",progress:(n,m)=>"已翻譯 "+n+" / "+m+" 條不同回覆。其餘回覆顯示原文。"}
};
let staticCommentMap=new Map(),staticCommentCount=0,staticCommentTotal=0;
function setCommentTranslations(data){staticCommentMap=new Map(data.entries);staticCommentCount=data.translated;staticCommentTotal=data.total;}
function translatedComment(source,locale){return staticCommentMap.get(source)?.[locale]??source;}
function commentTranslationNotice(locale){const t=COMMENT_TRANSLATION_UI[locale];return t.help+(staticCommentCount<staticCommentTotal?" "+t.progress(staticCommentCount,staticCommentTotal):"");}
function commentView(source,locale,blank){
 const t=COMMENT_TRANSLATION_UI[locale],box=document.createElement("div");box.className="comment";
 const display=document.createElement("div");display.className="comment-translated-text";display.textContent=translatedComment(source,locale)||blank;box.append(display);
 if(translatedComment(source,locale)!==source){
  const details=document.createElement("details");details.className="comment-original-details";
  const summary=document.createElement("summary");summary.textContent=t.original;
  const original=document.createElement("div");original.className="comment-original";original.textContent=source||blank;
  details.append(summary,original);box.append(details);
 }else if(!staticCommentMap.has(source)&&locale!=="ko"){
  const note=document.createElement("div");note.className="comment-translation-status";note.textContent=t.pending;box.append(note);
 }
 return box;
}
