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
opening|The PC version launches on December 31.|电脑版将于 12 月 31 日开放。|電腦版將於 12 月 31 日開放。|La versión para PC se estrena el 31 de diciembre.|PC版は12月31日にオープンします。|PC 버전은 12월 31일에 열립니다.|Версия для ПК выйдет 31 декабря.|La version PC sortira le 31 décembre.
join|Pre-register free|免费预约|免費預約|Prerregistro gratis|無料で事前登録|무료 사전 등록|Записаться бесплатно|Se préinscrire gratuitement
browse|Explore places|探索地点|探索各地|Explorar lugares|エリアを見る|장소 둘러보기|Выбрать место|Explorer les lieux
section|Places to explore|去哪里逛逛？|想去哪裡逛逛？|Lugares por descubrir|行ってみたい場所|어디로 떠나 볼까요?|Куда отправиться|Des lieux à découvrir
preview|Preview in development|开发中预览|開發中預覽|Avance en desarrollo|開発中の映像|개발 중인 영상|Кадры из разработки|Aperçu en cours de développement
play|Watch|观看|觀看|Ver|映像を見る|영상 보기|Смотреть|Voir la vidéo
sm|Santa Monica|圣莫尼卡|聖塔莫尼卡|Santa Mónica|サンタモニカ|산타모니카|Санта-Моника|Santa Monica
hk|Hong Kong|香港|香港|Hong Kong|香港|홍콩|Гонконг|Hong Kong
pier|Seabreeze Pier|Seabreeze Pier 码头|Seabreeze Pier 碼頭|Muelle Seabreeze Pier|Seabreeze Pier|Seabreeze Pier 부두|Пирс Seabreeze Pier|Jetée de Seabreeze Pier
street|Third Street|第三街|第三街|Third Street|サードストリート|서드 스트리트|Третья улица|Third Street
ocean|Ocean Avenue|海洋大道|海洋大道|Ocean Avenue|オーシャンアベニュー|오션 애비뉴|Оушен-авеню|Ocean Avenue
rain|After rain|雨后|雨後|Después de la lluvia|雨上がり|비가 그친 뒤|После дождя|Après la pluie
oceanText|Pass the arched windows in daylight, then peek into the softly lit rooms at dusk.|白天走过一排拱窗，傍晚再看看窗内柔和的灯光。|白天走過一排拱窗，傍晚再看看窗內柔和的燈光。|Pasa junto a los ventanales en arco de día y asómate al anochecer a las habitaciones iluminadas.|昼間にアーチ窓の前を歩いたら、夕暮れには柔らかな光に包まれた部屋をのぞいてみましょう。|낮에는 아치형 창문을 따라 걸어 보고, 해 질 무렵엔 은은하게 불이 켜진 방 안을 들여다보세요.|Днём пройдите мимо арочных окон, а в сумерках загляните в комнаты с мягким светом.|Longez les fenêtres cintrées de jour, puis découvrez la douce lumière des pièces à la tombée de la nuit.
shopsText|Stop at four shops on Seabreeze Pier and watch the Ferris wheel light up as evening falls.|逛逛 Seabreeze Pier 码头的四家小店，入夜时看摩天轮亮起彩灯。|逛逛 Seabreeze Pier 碼頭的四家小店，入夜時看摩天輪亮起彩燈。|Visita las cuatro tiendas de Seabreeze Pier y mira cómo se ilumina la noria al anochecer.|Seabreeze Pier の4軒の店を巡り、夕暮れに観覧車がライトアップされる様子を眺めましょう。|Seabreeze Pier의 가게 네 곳을 둘러보고 어스름이 내릴 때 대관람차에 불이 켜지는 모습을 지켜보세요.|Загляните в четыре лавки на пирсе Seabreeze Pier и посмотрите, как в сумерках загорается колесо обозрения.|Faites le tour des quatre boutiques de Seabreeze Pier et regardez la grande roue s’illuminer à la nuit tombée.
rainText|Follow the light past the stairwell to a bookshop still open after the rain.|沿着灯光走过楼梯口，雨后的书店还开着门。|沿著燈光走過樓梯口，雨後的書店還開著門。|Sigue la luz más allá de la escalera hasta la librería que sigue abierta después de la lluvia.|階段の先の明かりをたどると、雨上がりもまだ開いている書店が見えてきます。|불빛을 따라 계단 입구를 지나면 비가 그친 뒤에도 문을 연 서점이 나와요.|Пройдите мимо лестницы к свету книжного магазина. После дождя он всё ещё открыт.|Suivez la lumière au-delà de l’escalier jusqu’à la librairie encore ouverte après la pluie.
wheelAlt|The Ferris wheel glows in pink and blue over the water|水面上方的摩天轮闪着粉蓝色的光|水面上方的摩天輪閃著粉藍色的光|La noria brilla en tonos rosas y azules sobre el agua|水辺でピンクと青に輝く観覧車|물가에서 분홍빛과 푸른빛으로 빛나는 대관람차|Розовые и голубые огни колеса обозрения над водой|La grande roue brille en rose et bleu au-dessus de l’eau
oceanAlt|Warm light behind an arched window on Ocean Avenue|海洋大道的拱窗透出暖光|海洋大道的拱窗透出暖光|Luz cálida tras una ventana en arco de Ocean Avenue|オーシャンアベニューのアーチ窓から漏れる暖かな光|오션 애비뉴의 아치형 창문 너머로 새어 나오는 따스한 빛|Тёплый свет в арочном окне на Оушен-авеню|Lueur chaleureuse derrière une fenêtre cintrée sur Ocean Avenue
rainAlt|A green bookshop sign above rows of books beside a stairwell|楼梯口旁，绿色书店招牌下摆着一排排书|樓梯口旁，綠色書店招牌下擺著一排排書|Hileras de libros bajo el letrero verde de la librería junto a la escalera|階段脇の書店の緑の看板と本が並ぶ棚|계단 옆 서점의 초록색 간판 아래로 늘어선 책들|Ряды книг под зелёной вывеской книжного магазина у лестницы|Des rangées de livres sous l’enseigne verte de la librairie près de l’escalier
mk|Mong Kok|旺角|旺角|Mong Kok|旺角|몽콕|Монгкок|Mong Kok
smText|Take an evening stroll along Third Street and look in the glowing shop windows.|傍晚逛逛第三街，看看亮起灯的橱窗。|傍晚逛逛第三街，看看亮起燈的櫥窗。|Pasea por Third Street al anochecer y mira los escaparates iluminados.|夕暮れのサードストリートを歩きながら、明かりのともるショーウィンドウをのぞいてみよう。|해 질 무렵 서드 스트리트를 걸으며 불이 켜진 쇼윈도를 구경해 보세요.|Прогуляйтесь вечером по Третьей улице и загляните в освещённые витрины.|À la tombée du jour, flânez sur Third Street devant les vitrines éclairées.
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
