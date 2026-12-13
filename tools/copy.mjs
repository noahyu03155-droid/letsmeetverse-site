// One row per phrase. The eight columns follow the locale order below.
export const locales = ['en','zh-Hans','zh-Hant','es','ja','ko','ru','fr'];
export const labels = ['English','简体中文','繁體中文','Español','日本語','한국어','Русский','Français'];
export const route = lang => lang === 'en' ? '/' : '/' + lang + '/';
export function table(source) {
  const result = Object.fromEntries(locales.map(l => [l, {}]));
  for (const row of source.trim().split('\n')) {
    if (!row.trim()) continue;
    const [k, ...values] = row.split('|').map(s => s.trim());
    if (!k || values.length !== locales.length || values.some(v => !v) || Object.hasOwn(result.en, k)) throw Error('Translation row ' + k);
    locales.forEach((l,i) => result[l][k] = values[i]);
  }
  return result;
}
export const ui = table(`
places|Places|地点|地點|Lugares|エリア|장소|Локации|Lieux
diary|Dev Diary|开发日志|開發日誌|Diario de desarrollo|開発日誌|개발 일지|Дневник разработки|Journal de développement
early|Early Access|抢先体验|搶先體驗|Acceso anticipado|早期アクセス|얼리 액세스|Ранний доступ|Accès anticipé
login|Log in|登录|登入|Iniciar sesión|ログイン|로그인|Войти|Connexion
language|Language|语言|語言|Idioma|言語|언어|Язык|Langue
nav|Site menu|菜单|選單|Menú|メニュー|메뉴|Меню|Menu
main|Skip to content|跳到正文|跳至內容|Ir al contenido|本文へ移動|본문으로 건너뛰기|К содержанию|Aller au contenu
close|Close|关闭|關閉|Cerrar|閉じる|닫기|Закрыть|Fermer
next|Next scene|下一幕|下一幕|Escena siguiente|次の風景|다음 장면|Следующая сцена|Scène suivante
prev|Previous scene|上一幕|上一幕|Escena anterior|前の風景|이전 장면|Предыдущая сцена|Scène précédente
genre|Social life sim|社交生活模拟游戏|社交生活模擬遊戲|Simulador de vida social|ソーシャルライフシム|소셜 라이프 시뮬레이션|Симулятор общения и жизни|Simulation de vie sociale
dev|In development|开发中|開發中|En desarrollo|開発中|개발 중|В разработке|En développement
tag|Meet new people in a growing world. Share a meal, ride the Ferris wheel together and make your room your own.|在不断扩展的世界里结识新朋友。一起吃顿饭，坐上摩天轮，再把房间布置成喜欢的样子。|在不斷擴展的世界裡認識新朋友。相約吃飯、一起搭摩天輪，再把房間布置成自己喜歡的模樣。|Conoce gente en un mundo que sigue creciendo. Queda para cenar, sube a la noria en buena compañía y decora tu habitación a tu gusto.|出会いの場所が広がっていく。誰かと一緒に食事をしたり、観覧車に乗ったり。自分の部屋も好きなように飾れます。|점점 넓어지는 세상에서 새 친구를 만나 보세요. 함께 밥을 먹고 관람차도 타고, 내 방은 취향대로 꾸며 보세요.|В мире всё больше мест для встреч. Знакомьтесь, ужинайте вместе, катайтесь на колесе обозрения и обустраивайте свою комнату.|Le monde s’agrandit au fil des rencontres. Partagez un repas, faites un tour de grande roue à deux et décorez votre chambre à votre goût.
join|Pre-register free|免费预约|免費預約|Prerregistro gratis|無料で事前登録|무료 사전 등록|Записаться бесплатно|Se préinscrire gratuitement
browse|Explore places|探索地点|探索各地|Explorar lugares|エリアを見る|장소 둘러보기|Выбрать место|Explorer les lieux
section|Places to explore|去哪里逛逛？|想去哪裡逛逛？|Lugares por descubrir|行ってみたい場所|어디로 떠나 볼까요?|Куда отправиться|Des lieux à découvrir
preview|Preview in development|开发中预览|開發中預覽|Avance en desarrollo|開発中の映像|개발 중인 영상|Кадры из разработки|Aperçu en cours de développement
play|Watch|观看|觀看|Ver|映像を見る|영상 보기|Смотреть|Voir la vidéo
sm|Santa Monica|圣莫尼卡|聖塔莫尼卡|Santa Mónica|サンタモニカ|산타모니카|Санта-Моника|Santa Monica
hk|Hong Kong|香港|香港|Hong Kong|香港|홍콩|Гонконг|Hong Kong
pier|Seabreeze Pier|Seabreeze Pier 码头|Seabreeze Pier 碼頭|Muelle Seabreeze Pier|Seabreeze Pier|Seabreeze Pier 부두|Пирс Seabreeze Pier|Jetée de Seabreeze Pier
street|Third Street|第三街|第三街|Third Street|サードストリート|서드 스트리트|Третья улица|Third Street
mk|Mong Kok|旺角|旺角|Mong Kok|旺角|몽콕|Монгкок|Mong Kok
smText|Meet on the pier or window-shop on Third Street. We’re building out Palisades Park and Ocean Avenue, too.|在码头碰面，或一起逛逛第三街的橱窗。帕利塞兹公园和海洋大道也在建设中。|約在碼頭見面，或一起逛逛第三街的櫥窗。帕利塞茲公園和海洋大道也在建置中。|Queda en el muelle o mira escaparates en Third Street. También estamos creando Palisades Park y Ocean Avenue.|桟橋で待ち合わせて、サードストリートでお店をのぞいてみよう。パリセーズ公園とオーシャンアベニューも制作中です。|부두에서 만나 서드 스트리트에서 쇼윈도를 구경해 보세요. 팰리세이즈 공원과 오션 애비뉴도 만들고 있어요.|Встретьтесь на пирсе и загляните в витрины Третьей улицы. Мы также работаем над парком Палисейдс и Оушен-авеню.|Retrouvez-vous sur la jetée ou faites du lèche-vitrines sur Third Street. Nous travaillons aussi sur Palisades Park et Ocean Avenue.
hkText|Walk the same block of Mong Kok by day and after dark. Watch the signs light up the wet pavement.|白天和入夜后，走过旺角同一段街道，看看招牌的灯光怎样映在湿漉漉的路面上。|白天和入夜後，走過旺角的同一段街道，看看招牌燈光如何映在濕亮的路面上。|Recorre la misma calle de Mong Kok de día y de noche. Fíjate en los letreros que se reflejan en el suelo mojado.|昼と夜、旺角の同じ道を歩いてみよう。濡れた路面に看板の光が映ります。|낮과 밤의 몽콕 거리를 걸어 보세요. 비에 젖은 길 위로 간판 불빛이 번져요.|Пройдите по одной из улиц Монгкока днём и ночью. На мокром асфальте отражаются огни вывесок.|Parcourez la même rue de Mong Kok de jour puis de nuit. Les enseignes se reflètent sur la chaussée mouillée.
waterText|The clock at the underwater park stopped at 11:21. Follow the glowing fish to the Pearl Carousel.|水下乐园的时钟停在了 11:21。跟着发光的鱼群去找 Pearl Carousel。|水下樂園的時鐘停在了 11:21。跟著發光的魚群去找 Pearl Carousel。|El reloj del parque submarino se paró a las 11:21. Sigue a los peces luminosos hasta Pearl Carousel.|海底遊園地の時計は11時21分で止まったまま。光る魚の群れを追って Pearl Carousel へ。|바닷속 놀이공원의 시계가 11시 21분에 멈췄어요. 빛나는 물고기 떼를 따라 Pearl Carousel로 가 보세요.|Часы в подводном парке застыли на 11:21. Светящиеся рыбки укажут путь к Pearl Carousel.|L’horloge du parc sous-marin s’est arrêtée à 11 h 21. Suivez les poissons lumineux jusqu’au Pearl Carousel.
egg|Easter egg|隐藏彩蛋|隱藏彩蛋|Secreto|隠し要素|이스터 에그|Пасхалка|Secret caché
isleText|A hidden path through the rainforest. Look for the blue bird perched above the stream.|雨林里藏着一条小路。找找停在溪流上方的蓝色小鸟。|雨林裡藏著一條小徑。找找停在溪流上方的藍色小鳥。|Un sendero oculto en la selva. Busca el pájaro azul posado sobre el arroyo.|熱帯雨林の隠れ道へ。小川の上の枝にとまる青い鳥を探してみよう。|열대우림 속 숨은 길을 따라가다 보면 개울 위 나뭇가지에 앉은 파랑새를 만날 수 있어요.|В тропическом лесу спрятана тропинка. Найдите синюю птицу на ветке над ручьём.|Un sentier se cache dans la forêt tropicale. Cherchez l’oiseau bleu perché au-dessus du ruisseau.
read|Read the diary|阅读日志|閱讀日誌|Leer el diario|日誌を読む|일지 읽기|Читать дневник|Lire le journal
see|View the coaster plan|查看过山车路线图|查看雲霄飛車路線圖|Ver el plano de la montaña rusa|コースターのルートを見る|롤러코스터 노선 보기|Схема американских горок|Voir le tracé des montagnes russes
invite|Use an invite code|使用邀请码|使用邀請碼|Usar un código de invitación|招待コードを使う|초대 코드 사용|Ввести код приглашения|Utiliser un code d’invitation
cta|Get an invitation|预约领取邀请|預約領取邀請|Recibe tu invitación|招待を受け取ろう|초대장 받기|Получить приглашение|Recevoir une invitation
intro|We’ll email invitations in batches. Dating is for players 18 and older.|我们会分批发送邀请邮件。约会功能仅限年满 18 岁的玩家。|我們會分批寄出邀請信。約會功能僅限年滿 18 歲的玩家。|Enviaremos invitaciones por correo en varias tandas. Las citas están disponibles a partir de los 18 años.|招待メールを順次お送りします。デート機能は18歳以上の方が対象です。|초대장은 이메일로 순차 발송해요. 데이트 기능은 만 18세 이상만 이용할 수 있어요.|Приглашения придут на почту в несколько этапов. Свидания доступны с 18 лет.|Nous enverrons les invitations par e-mail en plusieurs vagues. Les rencontres amoureuses sont réservées aux 18 ans et plus.
opt|Send me Dev Diary updates too|也给我发送开发日志|也寄開發日誌給我|También quiero recibir el diario de desarrollo|開発日誌の更新も受け取る|개발 일지 소식도 받기|Хочу также получать дневник разработки|Recevoir aussi le journal de développement
privacy|Privacy Policy|隐私政策|隱私權政策|Política de privacidad|プライバシーポリシー|개인정보 처리방침|Политика конфиденциальности|Politique de confidentialité
terms|Terms of Service|服务条款|服務條款|Condiciones de uso|利用規約|이용약관|Условия использования|Conditions d’utilisation
delete|Delete account|删除账号|刪除帳號|Eliminar la cuenta|アカウント削除|계정 삭제|Удалить аккаунт|Supprimer le compte
archive|November archive|十一月存档|十一月封存|Archivo de noviembre|11月のアーカイブ|11월 기록|Архив за ноябрь|Archives de novembre
introDiary|Notes and short films from the places we’re building.|用文字和短片记录我们正在打造的地方。|用文字和短片記錄我們正在打造的地方。|Notas y vídeos breves sobre los lugares que estamos creando.|制作中のエリアを、日誌と短い映像でご紹介します。|만들고 있는 장소들의 이야기를 글과 짧은 영상으로 전해요.|Заметки и короткие видео о местах, которые мы создаём.|Des notes et de courtes vidéos sur les lieux que nous créons.
`);
