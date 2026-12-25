export const languages = ['en','zh-Hans','zh-Hant','es','ja','ko','ru','fr'];
export const native = ['English','简体中文','繁體中文','Español','日本語','한국어','Русский','Français'];
export const words = Object.fromEntries(languages.map(l=>[l,{}]));
for (const row of `
language|Language|语言|語言|Idioma|言語|언어|Язык|Langue
download|PC launch on December 31|电脑版 12 月 31 日开放|電腦版 12 月 31 日開放|Estreno en PC el 31 de diciembre|PC版は12月31日オープン|PC 버전 12월 31일 오픈|Версия для ПК выйдет 31 декабря|Sortie sur PC le 31 décembre
pcTitle|PC launch|电脑版|電腦版|Estreno en PC|PC版|PC 버전|Старт на ПК|Sortie sur PC
date|December 31|12 月 31 日开放|12 月 31 日開放|31 de diciembre|12月31日オープン|12월 31일 오픈|31 декабря|31 décembre
pcText|Pre-register with your email. We’ll send invitations in batches.|用邮箱预约，我们会分批发送邀请邮件。|用電子信箱預約，我們會分批寄出邀請信。|Regístrate con tu correo. Enviaremos las invitaciones por tandas.|メールアドレスで事前登録すると、順次招待メールが届きます。|이메일로 사전 등록해 주세요. 초대장을 순차적으로 보내 드려요.|Запишитесь, указав электронную почту. Мы разошлём приглашения в несколько этапов.|Préinscrivez-vous avec votre adresse e-mail. Les invitations seront envoyées par vagues.
join|Pre-register free|免费预约|免費預約|Prerregistro gratis|無料で事前登録|무료 사전 등록|Записаться бесплатно|Se préinscrire gratuitement
day|Day|白天|白天|Día|昼|낮|День|Jour
dusk|Dusk|黄昏|黃昏|Atardecer|夕暮れ|해 질 무렵|Сумерки|Crépuscule
preview|In development|开发中|開發中|En desarrollo|開発中|개발 중|В разработке|En développement
dayAlt|Palm trees at the pier entrance|码头入口的棕榈树|碼頭入口的棕櫚樹|Palmeras a la entrada del muelle|桟橋の入口のヤシの木|부두 입구의 야자수|Пальмы у входа на пирс|Palmiers à l’entrée de la jetée
duskAlt|Carousel hall at dusk|黄昏时的旋转木马大厅|黃昏時的旋轉木馬大廳|Pabellón del carrusel al atardecer|夕暮れの回転木馬のホール|해 질 무렵의 회전목마 건물|Павильон карусели в сумерках|Pavillon du manège au crépuscule
`.trim().split('\n')) {
 const [key,...values]=row.split('|');
 if(values.length!==languages.length||values.some(v=>!v.trim())||key in words.en) throw Error(key);
 languages.forEach((l,i)=>words[l][key]=values[i]);
}
