// Telegram ichida alohida oynada ochiladigan sahifa: test (hamma savol bitta varaqda) va testlar ro'yxati
//   /app?q=ID — test,  /app?v=my — Testlarim,  /app?v=cat — Muallif testlari
export const APP_HTML = String.raw`<!DOCTYPE html>
<html lang="uz"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>LingoUP</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
:root{--bg:var(--tg-theme-bg-color,#fff);--card:var(--tg-theme-secondary-bg-color,#f1f3f5);--tx:var(--tg-theme-text-color,#111);--hint:var(--tg-theme-hint-color,#707579);--ac:var(--tg-theme-button-color,#2481cc);--act:var(--tg-theme-button-text-color,#fff);--red:#d93025;--safe:calc(var(--tg-content-safe-area-inset-top,0px) + var(--tg-safe-area-inset-top,0px))}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);font:16px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-text-size-adjust:100%}
button,input,select,textarea{font:inherit;color:inherit}button{cursor:pointer}
:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
h1{flex:1;min-width:0;font-size:16px;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.big{display:block;width:100%;min-height:48px;margin:0 0 10px;padding:8px 14px;border:0;border-radius:12px;background:var(--ac);color:var(--act);font-weight:600}
.big.sec{background:var(--card);color:var(--tx)}.big.red{background:var(--red);color:#fff}.big:disabled{opacity:.6}
/* Test */
#top{position:sticky;top:0;z-index:2;background:var(--bg);padding:calc(10px + var(--safe)) 16px 8px;border-bottom:1px solid var(--card)}
.row{display:flex;gap:12px;align-items:center;justify-content:space-between;max-width:720px;margin:auto}
#time{font-weight:700;font-variant-numeric:tabular-nums;font-size:18px;white-space:nowrap}#time.low{color:var(--red)}#time:empty{display:none}
#nums{display:flex;gap:6px;overflow-x:auto;max-width:720px;margin:8px auto 0;padding-bottom:4px}
#nums button{flex:none;min-width:36px;height:36px;border:0;border-radius:8px;background:var(--card);font-size:14px}
#nums button.on{background:var(--ac);color:var(--act)}
#list{max-width:720px;margin:auto;padding:12px 16px 110px}
.q{padding:14px 0 18px;border-bottom:1px solid var(--card);scroll-margin-top:calc(112px + var(--safe))}
.q p{margin:0 0 10px;font-weight:600;white-space:pre-wrap;overflow-wrap:anywhere}
.q img{display:block;max-width:100%;border-radius:8px;margin:0 0 10px;background:#fff}
.q label{position:relative;display:flex;gap:10px;align-items:flex-start;padding:11px 12px;margin:6px 0;border-radius:10px;background:var(--card);cursor:pointer;overflow-wrap:anywhere}
.q label b{flex:none;width:22px}.q label.on{background:var(--ac);color:var(--act)}
.q label input{position:absolute;opacity:0;width:1px;height:1px}.q label:focus-within{outline:2px solid var(--ac);outline-offset:2px}.q label span{min-width:0}
#foot,#lf{position:fixed;left:0;right:0;bottom:0;z-index:2;background:var(--bg);border-top:1px solid var(--card);padding:10px 16px calc(10px + env(safe-area-inset-bottom))}
#go{max-width:720px;margin:auto}
#net{max-width:720px;margin:0 auto 6px;font-size:13px;color:var(--red)}#net:empty{display:none}
#full,#lfull{flex:none;width:36px;height:36px;border:0;border-radius:8px;background:var(--card);font-size:18px}
/* Xabar va oynachalar */
#msg{max-width:480px;margin:16vh auto 0;padding:0 24px 24px;text-align:center}#msg h2{font-size:22px;margin:0 0 12px}#msg p{color:var(--hint);white-space:pre-line;margin:0 0 20px}
.score{font-size:44px;font-weight:700;margin:0 0 8px}
#dlg{position:fixed;inset:0;z-index:9;background:var(--bg);overflow:auto;display:flex;padding:calc(24px + var(--safe)) 24px 24px}
#dlg>div{max-width:440px;width:100%;margin:auto}#dlg h2{font-size:20px;margin:0 0 12px;overflow-wrap:anywhere}#dlg p{margin:0 0 20px;white-space:pre-line;color:var(--hint);overflow-wrap:anywhere}#dlg .bad{color:var(--red);margin:0 0 12px}#dlg .bad:empty{display:none}
.f{display:block;margin:0 0 14px}.f span{display:block;font-size:14px;color:var(--hint);margin:0 0 4px}
.f input,.f textarea,.f select,#find{width:100%;min-height:44px;padding:9px 12px;border:1px solid transparent;border-radius:10px;background:var(--card);color:var(--tx)}.f textarea{min-height:80px;resize:vertical}
/* Ro'yxat */
#lh{position:sticky;top:0;z-index:2;background:var(--bg);border-bottom:1px solid var(--card);padding:calc(12px + var(--safe)) 16px 10px}
#lh>div,#ll,#lf>div{max-width:900px;margin:auto}#lh h1{font-size:18px}
.lr{display:flex;gap:12px;align-items:center;margin:0 auto 10px!important}
.tb{flex:none;border:0;background:none;color:var(--tg-theme-link-color,var(--ac));padding:6px 0;min-height:36px}
#ll{display:grid;gap:8px;padding:12px 16px 100px}
.t{display:flex;gap:12px;align-items:center;width:100%;min-height:60px;padding:10px 14px;border:0;border-radius:12px;background:var(--card);text-align:left}
.t>i{flex:none;font-style:normal;width:22px;text-align:center}.t>span{min-width:0;overflow-wrap:anywhere}.t small{display:block;color:var(--hint);font-size:13px}
.t.on{box-shadow:inset 0 0 0 2px var(--ac)}.t .ck{height:22px;border:2px solid var(--hint);border-radius:6px;line-height:18px;font-size:14px}.t.on .ck{background:var(--ac);border-color:var(--ac);color:var(--act)}
#none{color:var(--hint);text-align:center;padding:32px 16px;margin:0}
@media(hover:hover){.q label:not(.on):hover,#nums button:not(.on):hover,.t:not(.on):hover{box-shadow:inset 0 0 0 2px var(--ac)}}
@media(min-width:700px){#ll{grid-template-columns:1fr 1fr}#none{grid-column:1/-1}}
/* Kompyuter: chapda savollar, o'ngda vaqt, savol raqamlari va yakunlash */
@media(min-width:860px){
:root{--side:320px;--edge:max(28px,calc(50vw - 620px));--t:calc(24px + var(--safe))}
#top{position:fixed;top:var(--t);right:var(--edge);bottom:116px;width:var(--side);padding:20px;border:1px solid var(--card);border-radius:16px;display:flex;flex-direction:column}
#top .row{flex-wrap:wrap;margin:0;max-width:none;width:100%}
#top h1{font-size:18px;line-height:1.3;white-space:normal;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}
#time{order:3;width:100%;font-size:40px;line-height:1.1}
#nums{display:grid;grid-template-columns:repeat(6,1fr);align-content:start;gap:6px;margin:16px 0 0;padding:2px;overflow:hidden auto;flex:1;min-height:0;max-width:none;width:100%}
#nums button{min-width:0;height:38px}
#list{max-width:none;margin:0 calc(var(--edge) + var(--side) + 32px) 0 var(--edge);padding:var(--t) 0 48px;font-size:17px}
.q{scroll-margin-top:var(--t);padding:0 0 24px;margin:0 0 24px}.q:last-child{border:0}.q p{font-size:19px}.q img{max-height:60vh}
.q label{padding:13px 16px;margin:8px 0}
#foot{left:auto;right:var(--edge);bottom:24px;width:var(--side);padding:0;border:0}#go{min-height:56px;margin:0}
}
/* Ro'yxat kompyuterda: sarlavha va qidiruv bir qatorda, testlar bir necha ustunda, oynachalar o'rtada */
@media(min-width:860px){
#lh{display:flex;gap:24px;align-items:center;padding:calc(18px + var(--safe)) max(28px,calc(50vw - 620px)) 16px}
#lh>div{margin:0!important;max-width:none}#lh .lr{display:contents}#lh .lr>*{order:2;flex:none}#lh .lr>h1{order:0;flex:1 1 0;min-width:0;font-size:22px}#lh>div:last-child{order:1;flex:0 1 420px}
#ll{max-width:none;margin:0;padding:20px max(28px,calc(50vw - 620px)) 110px;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:12px}
.t{min-height:72px;padding:14px 18px;align-items:flex-start}.tb{padding:6px 10px;border-radius:8px}
#lf>div{max-width:420px}
#dlg{background:rgba(0,0,0,.6)}#dlg>div{max-width:520px;background:var(--bg);border:1px solid var(--card);border-radius:16px;padding:28px}
}
@media(hover:hover) and (min-width:860px){.tb:hover{background:var(--card)}}
/* Kichik telefonlar */
@media(max-width:359px){#lh,#ll,#lf{padding-left:12px;padding-right:12px}.lr{gap:8px}#lh h1{font-size:16px}.t{padding:10px 12px}#dlg{padding-left:16px;padding-right:16px}}
[hidden]{display:none!important}
</style></head><body>
<header id="top" hidden><div class="row"><h1 id="title"></h1><div id="time" role="timer"></div><button id="full" hidden>⛶</button></div><div id="nums"></div></header>
<main id="list" hidden></main>
<footer id="foot" hidden><div id="net" role="status"></div><button id="go" class="big"></button></footer>
<header id="lh" hidden><div class="lr"><h1 id="lt"></h1><button id="all" class="tb" hidden></button><button id="pick" class="tb" hidden></button><button id="lfull" hidden>⛶</button></div><div><input id="find" type="search" autocomplete="off"></div></header>
<main id="ll" hidden></main>
<footer id="lf" hidden><div><button id="rm" class="big red"></button></div></footer>
<div id="msg" aria-live="polite"><p>…</p></div>
<div id="dlg" role="dialog" aria-modal="true" hidden><div></div></div>
<script>
(function(){
var L={
uz:{my:"Testlarim",cat:"Muallif testlari",find:"Nomi bo'yicha qidirish",pick:"Belgilash",cancel:"Bekor qilish",all:"Hammasi",none:"Hech biri",rm:"O'chirish",rmQ:"Tanlangan testlar o'chirilsinmi? Soni: ",rmP:"Natijalari va kanaldagi postlari ham o'chadi. Buni qaytarib bo'lmaydi.",rmY:"Ha, o'chirish",more:"… va yana ",empty:"Hali test yo'q. Botga fayl yuboring, u test tuzib beradi.",nf0:"Bunday test topilmadi.",qn:" ta savol",start:"Boshlash",chat:"Chatda bittalab yechish",card:"Botda ochish (statistika, titul, ulashish)",edit:"Tahrirlash",close:"Yopish",save:"Saqlash",name:"Nomi",desc:"Tavsif",mode:"Test turi",timeQ:"Har bir savolga vaqt",timeT:"Umumiy vaqt",shuf:"Aralashtirish",modes:{quiz:"Mashq (viktorina)",exam:"Online imtihon",page:"Bitta sahifada"},shufs:{all:"Hammasi aralashtiriladi",q:"Faqat savollar",a:"Faqat javoblar",none:"Aralashtirilmaydi"},s:" soniya",m:" daqiqa",h:" soat",inf:"cheklanmagan",per:"savolga ",took:" kishi yechgan",priv:"faqat sizda",live:"kanalda",liveA:"hammaga ochiq",wait:"tekshiruvda",
yes:"Ha, yakunlash",cont:"Davom etish",full:"To'liq ekran",go:"Yakunlash",left:"Yakunlaysizmi? Javobsiz savollar: ",allQ:"Testni yakunlaysizmi?",net:"Internet yo'q. Javoblar ulanish tiklangach saqlanadi.",done:"Test yakunlandi",ok:"To'g'ri",bad:"Xato",no:"Javobsiz",lock:"Javoblar o'qituvchi ruxsat bergach botga yuboriladi.",open:"Natija va xatolaringiz botga yuborildi.",back:"Botga qaytish",toList:"Ro'yxatga qaytish",again:"Qayta urinish",tg:"Sahifani botdagi tugma orqali oching.",
e:{server:"Xatolik yuz berdi. Sahifani yopib, qaytadan oching.",nf:"Test topilmadi yoki o'chirilgan.",pend:"Test hali tekshiruvda.",ban:"Siz botdan bloklangansiz.",join:"Avval botga qaytib, kanallarimizga a'zo bo'ling.",busy:"Chatda boshqa test davom etmoqda. Avval uni yakunlang yoki /stop yozing.",other:"Sizda yakunlanmagan test bor:",gone:"Bu test yopilgan. Uni qaytadan oching.",link:"Matnda havola yoki username bor. Uni olib tashlang.",word:"Matnda bot qoidalariga to'g'ri kelmaydigan so'z bor.",name:"Nom bo'sh bo'lmasin.",net:"Internet yo'q. Qayta urinib ko'ring.",auth:"Sahifa eskirgan. Uni yopib, botdagi tugma orqali qaytadan oching."}},
ru:{my:"Мои тесты",cat:"Тесты автора",find:"Поиск по названию",pick:"Выбрать",cancel:"Отмена",all:"Все",none:"Снять все",rm:"Удалить",rmQ:"Удалить выбранные тесты? Количество: ",rmP:"Результаты и посты в канале тоже удалятся. Это нельзя отменить.",rmY:"Да, удалить",more:"… и ещё ",empty:"Тестов пока нет. Отправьте боту файл, и он составит тест.",nf0:"Такой тест не найден.",qn:" вопр.",start:"Начать",chat:"Решать в чате по одному",card:"Открыть в боте (статистика, бланк, поделиться)",edit:"Изменить",close:"Закрыть",save:"Сохранить",name:"Название",desc:"Описание",mode:"Тип теста",timeQ:"Время на вопрос",timeT:"Общее время",shuf:"Перемешивание",modes:{quiz:"Тренировка (викторина)",exam:"Онлайн-экзамен",page:"На одной странице"},shufs:{all:"Перемешивать всё",q:"Только вопросы",a:"Только ответы",none:"Без перемешивания"},s:" сек",m:" мин",h:" ч",inf:"без ограничения",per:"на вопрос ",took:" чел. решили",priv:"только у вас",live:"в канале",liveA:"открыт всем",wait:"на проверке",
yes:"Да, завершить",cont:"Продолжить",full:"Во весь экран",go:"Завершить",left:"Завершить? Вопросов без ответа: ",allQ:"Завершить тест?",net:"Нет интернета. Ответы сохранятся, когда связь восстановится.",done:"Тест завершён",ok:"Верно",bad:"Неверно",no:"Без ответа",lock:"Ответы придут в бот после разрешения преподавателя.",open:"Результат и ошибки отправлены в бот.",back:"Вернуться в бот",toList:"К списку",again:"Ещё раз",tg:"Откройте страницу через кнопку в боте.",
e:{server:"Произошла ошибка. Закройте страницу и откройте снова.",nf:"Тест не найден или удалён.",pend:"Тест ещё на проверке.",ban:"Вы заблокированы в боте.",join:"Сначала вернитесь в бот и подпишитесь на наши каналы.",busy:"В чате идёт другой тест. Сначала завершите его или напишите /stop.",other:"У вас есть незавершённый тест:",gone:"Этот тест закрыт. Откройте его заново.",link:"В тексте есть ссылка или username. Уберите её.",word:"В тексте есть слово, нарушающее правила бота.",name:"Название не может быть пустым.",net:"Нет интернета. Попробуйте ещё раз.",auth:"Страница устарела. Закройте её и откройте через кнопку в боте."}},
en:{my:"My quizzes",cat:"Author's quizzes",find:"Search by title",pick:"Select",cancel:"Cancel",all:"All",none:"Clear",rm:"Delete",rmQ:"Delete the selected quizzes? Count: ",rmP:"Their results and channel posts are deleted too. This cannot be undone.",rmY:"Yes, delete",more:"… and more: ",empty:"No quizzes yet. Send the bot a file and it will make one.",nf0:"No quiz matches.",qn:" questions",start:"Start",chat:"Take it in the chat, one by one",card:"Open in the bot (statistics, sheet, share)",edit:"Edit",close:"Close",save:"Save",name:"Title",desc:"Description",mode:"Quiz type",timeQ:"Time per question",timeT:"Total time",shuf:"Shuffle",modes:{quiz:"Practice (quiz)",exam:"Online exam",page:"On one page"},shufs:{all:"Shuffle everything",q:"Questions only",a:"Answers only",none:"No shuffle"},s:" sec",m:" min",h:" h",inf:"unlimited",per:"per question ",took:" took it",priv:"only you",live:"in the channel",liveA:"open to everyone",wait:"under review",
yes:"Yes, finish",cont:"Continue",full:"Full screen",go:"Finish",left:"Finish now? Unanswered questions: ",allQ:"Finish the test?",net:"No connection. Answers will be saved when it is back.",done:"Test finished",ok:"Correct",bad:"Wrong",no:"Unanswered",lock:"Answers are sent to the bot once the teacher allows it.",open:"Your result and mistakes were sent to the bot.",back:"Back to the bot",toList:"Back to the list",again:"Try again",tg:"Open this page with the button in the bot.",
e:{server:"Something went wrong. Close the page and open it again.",nf:"Quiz not found or deleted.",pend:"This quiz is still under review.",ban:"You are banned from the bot.",join:"First go back to the bot and join our channels.",busy:"Another quiz is running in the chat. Finish it or send /stop first.",other:"You have an unfinished test:",gone:"This test is closed. Open it again.",link:"The text has a link or a username. Remove it.",word:"The text has a word that breaks the bot's rules.",name:"The title cannot be empty.",net:"No connection. Try again.",auth:"This page is out of date. Close it and open it with the button in the bot."}},
tr:{my:"Testlerim",cat:"Yazarın testleri",find:"Ada göre ara",pick:"Seç",cancel:"İptal",all:"Hepsi",none:"Temizle",rm:"Sil",rmQ:"Seçilen testler silinsin mi? Sayı: ",rmP:"Sonuçları ve kanaldaki gönderileri de silinir. Bu geri alınamaz.",rmY:"Evet, sil",more:"… ve ayrıca ",empty:"Henüz test yok. Bota dosya gönderin, test hazırlasın.",nf0:"Böyle bir test bulunamadı.",qn:" soru",start:"Başlat",chat:"Sohbette tek tek çöz",card:"Botta aç (istatistik, optik form, paylaş)",edit:"Düzenle",close:"Kapat",save:"Kaydet",name:"Ad",desc:"Açıklama",mode:"Test türü",timeQ:"Soru başına süre",timeT:"Toplam süre",shuf:"Karıştırma",modes:{quiz:"Alıştırma (quiz)",exam:"Online sınav",page:"Tek sayfada"},shufs:{all:"Hepsi karıştırılır",q:"Sadece sorular",a:"Sadece cevaplar",none:"Karıştırılmaz"},s:" sn",m:" dk",h:" saat",inf:"sınırsız",per:"soru başına ",took:" kişi çözdü",priv:"sadece sizde",live:"kanalda",liveA:"herkese açık",wait:"incelemede",
yes:"Evet, bitir",cont:"Devam et",full:"Tam ekran",go:"Bitir",left:"Bitirilsin mi? Cevapsız soru: ",allQ:"Test bitirilsin mi?",net:"Bağlantı yok. Cevaplar bağlantı gelince kaydedilecek.",done:"Test bitti",ok:"Doğru",bad:"Yanlış",no:"Boş",lock:"Cevaplar öğretmen izin verince bota gönderilir.",open:"Sonucunuz ve hatalarınız bota gönderildi.",back:"Bota dön",toList:"Listeye dön",again:"Tekrar dene",tg:"Sayfayı bottaki düğmeyle açın.",
e:{server:"Bir hata oluştu. Sayfayı kapatıp yeniden açın.",nf:"Test bulunamadı veya silinmiş.",pend:"Test hâlâ incelemede.",ban:"Bottan engellendiniz.",join:"Önce bota dönüp kanallarımıza katılın.",busy:"Sohbette başka bir test sürüyor. Önce onu bitirin veya /stop yazın.",other:"Bitmemiş bir testiniz var:",gone:"Bu test kapandı. Yeniden açın.",link:"Metinde bağlantı veya kullanıcı adı var. Kaldırın.",word:"Metinde bot kurallarına uymayan bir kelime var.",name:"Ad boş olamaz.",net:"Bağlantı yok. Tekrar deneyin.",auth:"Sayfa eskimiş. Kapatıp bottaki düğmeyle yeniden açın."}}};
var T=L.uz,W=window.Telegram&&Telegram.WebApp,P=new URLSearchParams(location.search),view=P.get("v")==="cat"?"cat":"my",hasList=!!P.get("v");
var $=function(i){return document.getElementById(i)},desk=!!W&&/^(tdesktop|macos|web|weba|webk|unigram)$/.test(W.platform||"");
function safe(f){try{return f()}catch(e){}}
safe(function(){W.ready();W.expand();W.disableVerticalSwipes&&W.disableVerticalSwipes()});
function el(t,x,c){var e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e}
function api(act,b,keep){return fetch("/api/"+act,{method:"POST",keepalive:!!keep,headers:{"content-type":"application/json"},body:JSON.stringify(Object.assign({init:W?W.initData:""},b))}).then(function(r){return r.json()}).then(function(r){if(r.lang&&L[r.lang]){T=L[r.lang];document.documentElement.lang=r.lang}return r})}
function errText(c){return T.e[c]||T.e.server}
function screen(n){["top","list","foot"].forEach(function(i){$(i).hidden=n!=="test"});["lh","ll"].forEach(function(i){$(i).hidden=n!=="list"});$("lf").hidden=n!=="list"||!picking;$("msg").hidden=n!=="msg";$("dlg").hidden=true;
 safe(function(){n!=="list"&&hasList?W.BackButton.show():W.BackButton.hide()})}
function close(){safe(function(){W.close()})}
// btns: [matn, amal, sinf]
function show(h,p,score,btns){screen("msg");var m=$("msg");m.textContent="";if(h)m.appendChild(el("h2",h));if(score)m.appendChild(el("div",score,"score"));if(p)m.appendChild(el("p",p));
 (btns||[]).forEach(function(x){if(!x)return;var b=el("button",x[0],"big "+(x[2]||""));b.onclick=x[1];m.appendChild(b)});window.scrollTo(0,0)}
function fail(c){stopTest();show("",errText(c),"",[hasList&&S0?[T.toList,showList]:null,W&&W.initData?[T.back,close,"sec"]:null])}
var S0=null; // ro'yxat yuklanganmi
function dialog(h,p,btns,body){var d=$("dlg"),b=d.firstChild;b.textContent="";b.appendChild(el("h2",h));if(p)b.appendChild(el("p",p));if(body)b.appendChild(body);
 btns.forEach(function(x){if(!x)return;var e=el("button",x[0],"big "+(x[2]||""));e.onclick=function(){if(x[3])return x[1](e);d.hidden=true;x[1]&&x[1]()};b.appendChild(e)});d.hidden=false;d.scrollTop=0;var f=b.querySelector("button");f&&!body&&f.focus()}

// ---------- Test ----------
var S=null,ans=[],end=0,dirty=false,busy=false,over=true,timer=0,late=0,qid="";
function stopTest(){over=true;clearInterval(timer);clearTimeout(late);safe(function(){W.disableClosingConfirmation()})}
function done(r){stopTest();var q=qid;show(T.done,"✅ "+T.ok+": "+r.ok+"\n❌ "+T.bad+": "+r.bad+"\n⚪️ "+T.no+": "+(r.total-r.ok-r.bad)+"\n\n"+(r.locked?T.lock:T.open),Math.round(r.ok/Math.max(r.total,1)*100)+"%",
 [r.exam?null:[T.again,function(){openTest(q)}],hasList?[T.toList,showList,"sec"]:null,[T.back,close,"sec"]])}
function save(){clearTimeout(late);late=0;if(!dirty||busy||over)return;busy=true;dirty=false;var sid=S.sid;api("save",{sid:sid,ans:ans},JSON.stringify(ans).length<20000).then(function(r){busy=false;if(over||S.sid!==sid)return;$("net").textContent="";
 if(r.done)return done(r.done);if(r.err)return fail(r.err);if(r.left!=null)end=Date.now()+r.left;if(dirty)save()},function(){busy=false;dirty=true;if(!over)$("net").textContent=T.net})}
// Har bosishda emas, qisqa tanaffusdan keyin saqlaymiz; vaqt oz qolganda — darrov
function touch(){dirty=true;if(end&&end-Date.now()<15000)return save();clearTimeout(late);late=setTimeout(save,900)}
function finish(){if(over)return;$("go").disabled=true;var sid=S.sid;api("finish",{sid:sid,ans:ans}).then(function(r){if(over||S.sid!==sid)return;if(r.done)done(r.done);else fail(r.err)},function(){if(over)return;$("go").disabled=false;$("net").textContent=T.net;if(end&&Date.now()>end)setTimeout(finish,2000)})}
function tick(){if(over)return;if(!end){if(dirty&&!busy&&!late)save();return}var s=Math.max(0,Math.ceil((end-Date.now())/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60,z=function(n){return(n<10?"0":"")+n};
 $("time").textContent=(h?h+":"+z(m):m)+":"+z(x);$("time").className=s<60?"low":"";if(!s){clearInterval(timer);finish()}else if(dirty&&!busy&&!late&&s%3===0)save()}
function build(){$("title").textContent=S.title;$("go").textContent=T.go;$("go").disabled=false;$("net").textContent="";$("time").textContent="";var list=$("list"),nums=$("nums"),fl=document.createDocumentFragment(),fn=document.createDocumentFragment();list.textContent="";nums.textContent="";
 S.qs.forEach(function(q,k){var d=el("section",null,"q"),n=el("button",k+1);d.appendChild(el("p",(k+1)+". "+q.q));
  if(q.img){var i=el("img");i.loading="lazy";i.alt="";i.src="/img?u="+S.uid+"&s="+S.sid+"&k="+k+"&t="+S.tok;d.appendChild(i)}
  var ls=q.o.map(function(o,c){var l=el("label"),r=el("input");r.type="radio";r.name="q"+k;r.checked=ans[k]===c;if(r.checked)l.className="on";l.append(r,el("b","ABCDEFGHIJKL"[c]),el("span",o));
   r.onchange=function(){ans[k]=c;ls.forEach(function(e){e.className=e===l?"on":""});n.className="on";touch()};d.appendChild(l);return l});
  if(ans[k]>=0)n.className="on";n.onclick=function(){d.scrollIntoView({behavior:"smooth"})};fl.appendChild(d);fn.appendChild(n)});
 list.appendChild(fl);nums.appendChild(fn);screen("test");window.scrollTo(0,0)}
function openTest(id){stopTest();qid=id;show("","…");api("open",{q:id}).then(function(r){
  if(r.done)return done(r.done);
  if(r.other)return show("",T.e.other+"\n«"+r.other.title+"»","",[[T.cont,function(){openTest(r.other.id)}],hasList&&S0?[T.toList,showList,"sec"]:[T.back,close,"sec"]]);
  if(r.err)return fail(r.err);
  S=r;ans=r.ans;end=r.left==null?0:Date.now()+r.left;dirty=busy=over=false;build();safe(function(){W.enableClosingConfirmation()});tick();timer=setInterval(tick,500);desktop()},function(){fail("net")})}
$("go").onclick=function(){var left=S.qs.length-ans.filter(function(a){return a>=0}).length;dialog(left?T.left+left:T.allQ,"",[[T.yes,finish],[T.cont,null,"sec"]])};
document.addEventListener("visibilitychange",function(){if(document.hidden)save()});
function full(on){try{on?W.requestFullscreen():W.exitFullscreen()}catch(e){fullBtn(false)}}
function fullBtn(on){["full","lfull"].forEach(function(i){$(i).hidden=!on})}
var deskOn=false;
function desktop(){if(deskOn||!desk||!W.isVersionAtLeast||!W.isVersionAtLeast("8.0")||!W.requestFullscreen)return;deskOn=true;fullBtn(true);["full","lfull"].forEach(function(i){var b=$(i);b.title=T.full;b.setAttribute("aria-label",T.full);b.onclick=function(){full(!W.isFullscreen)}});
 safe(function(){W.onEvent("fullscreenFailed",function(){if(!W.isFullscreen)fullBtn(false)})});if(!W.isFullscreen)full(true)}
safe(function(){W.BackButton.onClick(function(){if(!$("dlg").hidden&&over){$("dlg").hidden=true;return}save();stopTest();showList()})});

// ---------- Ro'yxat ----------
var sel=new Set(),picking=false,shown=60,found=[];
// Qidiruv: katta-kichik harf, apostrof turi va turkcha belgilar farq qilmaydi
function norm(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i").replace(/['’‘ʻʼ${"`"}]/g,"")}
// Raqam to'liq mos kelsin: «1-dars» deb qidirilganda 11-dars chiqmaydi
function has(k,y){for(var i=k.indexOf(y);i>=0;i=k.indexOf(y,i+1))if(!(/\d/.test(y[0])&&/\d/.test(k[i-1]||"")))return true;return false}
function span(t){return!t?T.inf:t<60?t+T.s:t%3600?Math.round(t/60*10)/10+T.m:t/3600+T.h}
function sheet(m){return m==="exam"||m==="page"}
function info(x){return x.n+T.qn+" · "+(sheet(x.mode)?"":T.per)+span(x.timer)+" · "+(T.modes[x.mode]||T.modes.quiz)}
function mark(x){return x.wait?"⏳":x.live?"📢":x.own?"🎲":"📝"}
function card(x){var b=el("button",null,"t"),i=el("i",picking?"":mark(x)),s=el("span",x.title);s.appendChild(el("small",info(x)));b.append(i,s);
 function paint(){var on=sel.has(x.id);b.className="t"+(picking&&on?" on":"");if(picking){i.className="ck";i.textContent=on?"✓":"";b.setAttribute("aria-pressed",on)}}
 paint();b.onclick=function(){if(!picking)return detail(x);sel.has(x.id)?sel.delete(x.id):sel.add(x.id);paint();bar()};return b}
function bar(){$("lt").textContent=(S0.v==="cat"?T.cat:T.my)+" · "+(picking?sel.size+"/":"")+found.length;$("pick").hidden=!S0.items.some(function(x){return x.own});$("pick").textContent=picking?T.cancel:T.pick;
 var every=found.length&&found.every(function(x){return sel.has(x.id)});$("all").hidden=!picking||!found.length;$("all").textContent=every?T.none:T.all;$("lf").hidden=!picking||$("ll").hidden;$("rm").textContent=T.rm+" ("+sel.size+")";$("rm").disabled=!sel.size}
function render(){var w=norm($("find").value).split(/\s+/).filter(Boolean),box=$("ll"),f=document.createDocumentFragment();found=S0.items.filter(function(x){return w.every(function(y){return has(x.key,y)})});
 found.slice(0,shown).forEach(function(x){f.appendChild(card(x))});if(!found.length){var p=el("p",S0.items.length?T.nf0:T.empty);p.id="none";f.appendChild(p)}box.textContent="";box.appendChild(f);bar()}
function more(){if($("ll").hidden||shown>=found.length||window.innerHeight+window.scrollY<document.documentElement.scrollHeight-600)return;var f=document.createDocumentFragment();found.slice(shown,shown+60).forEach(function(x){f.appendChild(card(x))});shown+=60;$("ll").appendChild(f);more()}
window.addEventListener("scroll",more,{passive:true});window.addEventListener("resize",more);
$("find").oninput=function(){shown=60;window.scrollTo(0,0);render();more()};
$("pick").onclick=function(){picking=!picking;sel.clear();render()};
$("all").onclick=function(){var every=found.every(function(x){return sel.has(x.id)});found.forEach(function(x){every?sel.delete(x.id):sel.add(x.id)});render()};
$("rm").onclick=function(){askRemove(S0.items.filter(function(x){return sel.has(x.id)}))};
function askRemove(list){var names=list.slice(0,10).map(function(x,i){return(i+1)+". "+x.title}).join("\n")+(list.length>10?"\n"+T.more+(list.length-10):""),err=el("p","","bad");
 dialog(T.rmQ+list.length,names+"\n\n"+T.rmP,[[T.rmY,function(b){b.disabled=true;var ids=list.map(function(x){return x.id});api("del",{ids:ids}).then(function(r){if(r.err){b.disabled=false;err.textContent=errText(r.err);return}
  var gone=new Set(ids);S0.items=S0.items.filter(function(x){return!gone.has(x.id)});sel.clear();picking=false;$("dlg").hidden=true;render()},function(){b.disabled=false;err.textContent=T.e.net})},"red",1],[T.cancel,null,"sec"]],err)}
function inChat(act,x){return function(b){b.disabled=true;api(act,{id:x.id}).then(function(r){if(r.err){$("dlg").hidden=true;return fail(r.err)}close()},function(){b.disabled=false})}}
function detail(x){dialog(x.title,(x.descr?x.descr+"\n\n":"")+"🖊 "+info(x)+"\n🔀 "+T.shufs[x.shuffle]+(x.own?"\n👥 "+x.took+T.took+"\n"+(x.wait?"⏳ "+T.wait:x.live?"📢 "+(S0.author?T.liveA:T.live):"🔒 "+T.priv):""),
 [[T.start,function(){openTest(x.id)}],sheet(x.mode)?null:[T.chat,inChat("run",x),"sec",1],x.own?[T.edit,function(){edit(x)},"sec"]:null,[T.card,inChat("show",x),"sec",1],x.own?[T.rm,function(){askRemove([x])},"red"]:null,[T.close,null,"sec"]])}
function field(name,input){var l=el("label",null,"f"),s=el("span",name);l.append(s,input);l.name_=s;return l}
function options(sl,list,v){sl.textContent="";list.forEach(function(o){var e=el("option",o[1]);e.value=o[0];sl.appendChild(e)});sl.value=v;if(sl.selectedIndex<0)sl.selectedIndex=0}
function edit(x){var f=el("div"),n=el("input"),d=el("textarea"),m=el("select"),t=el("select"),s=el("select"),err=el("p","","bad"),ft=field("",t);n.maxLength=100;n.value=x.title;d.maxLength=300;d.value=x.descr;
 var pairs=function(o){return Object.keys(o).map(function(k){return[k,o[k]]})};options(m,pairs(T.modes),x.mode);options(s,pairs(T.shufs),x.shuffle);
 function times(){var sh=sheet(m.value),same=sh===sheet(x.mode),l=(sh?S0.totals:S0.timers).slice();if(same&&x.timer&&l.indexOf(x.timer)<0)l.push(x.timer);l.sort(function(a,b){return a-b});l.push(0);
  options(t,l.map(function(v){return[v,span(v)]}),same?x.timer:sh?Math.min(7200,Math.max(300,Math.ceil(x.n/5)*300)):30);ft.name_.textContent=sh?T.timeT:T.timeQ;if(t.selectedIndex<=0&&!same&&sh)t.value=S0.totals.filter(function(v){return v>=Math.min(7200,x.n*60)})[0]}
 times();m.onchange=times;f.append(field(T.name,n),field(T.desc,d),field(T.mode,m),ft,field(T.shuf,s),err);
 dialog("✏️ "+T.edit,"",[[T.save,function(b){b.disabled=true;err.textContent="";api("edit",{id:x.id,title:n.value,descr:d.value,mode:m.value,timer:+t.value,shuffle:s.value}).then(function(r){b.disabled=false;if(r.err){err.textContent=errText(r.err);return}
  Object.assign(x,r.item);x.key=norm(x.title);render();detail(x)},function(){b.disabled=false;err.textContent=T.e.net})},"",1],[T.cancel,function(){detail(x)},"sec"]],f)}
function showList(){if(!S0)return loadList();screen("list");render();more()}
function loadList(){show("","…");api("list",{v:view}).then(function(r){if(r.err)return fail(r.err);r.items.forEach(function(x){x.key=norm(x.title)});S0=r;$("find").placeholder=T.find;$("find").setAttribute("aria-label",T.find);showList();desktop()},function(){fail("net")})}

if(!W||!W.initData)show("",T.tg);else if(P.get("q"))openTest(P.get("q"));else{hasList=true;loadList()}
})();
</script></body></html>`;
