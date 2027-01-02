/* LetsMeetVerse, front page. No library: plain WebGL2 and one file of dots (/assets/home/dots.bin). */
(() => {
'use strict';

/* ---------------------------------------------------------------- words
   Every word of the page is here. tools/build.mjs writes them into the pages (tools/home.html), so they read without script.
   To add a language: add a block with the same keys and put the language into the list in tools/home.mjs. */
const WORDS = {
  en: {
    title: 'LetsMeetVerse: bring the world closer', about: 'A social life sim for PC. Meet real people in real places. Coming soon to Santa Monica and Mong Kok.', noscript: 'Signing up needs JavaScript. Please turn it on and reload the page.',
    skip: 'Skip to content', login: 'Log in', signup: 'Sign up', navLabel: 'Account', footLabel: 'More', loading: 'Loading', language: 'Language',
    cityA: 'Mong\u00a0Kok', cityB: 'Santa\u00a0Monica', km: 'km', m: 'm',
    h1: 'Bring the world closer.', lead: 'A social life sim for PC.', opens: 'Coming soon.', pull: 'Scroll to bring them closer',
    meetA: 'Let’s', meetB: 'meet.', meetFull: 'Let’s meet.', what: 'You meet real people in real places. When it snows, it snows for everyone at the same moment.',
    farAlt: 'Two people drawn in dots of light, one in Mong Kok and one in Santa Monica, with the Earth and 11,654 kilometres between them.',
    places: 'Two places open first.', smLine: 'The pier at sunset, the wheel turning, snow on the beach.', mkLine: 'The market street after dark, snow between the stalls.',
    smAlt: 'The pier in Santa Monica at sunset, seen from the snowy beach: the Ferris wheel, the roller coaster and a blue lifeguard hut.',
    mkAlt: 'A narrow Mong Kok market street on a snowy night, with striped awnings, plush cats and bags for sale, and neon signs above.',
    world: 'More cities are coming.', worldLine: 'Santa\u00a0Monica and Mong\u00a0Kok are the first two lights.',
    join: 'Coming soon.', joinLine: 'Sign up to get your invitation by email.', mail: 'Your e-mail', news: 'Send me the Dev Diary too',
    note: 'Invites go out by e-mail in batches, so yours may arrive a few days after we open.', privacyMore: 'What we do with your e-mail', invite: 'Use an invite code',
    sending: 'Saving your place', done: 'You’re on the list. We’ll write to you when your invitation is ready.', already: 'You’re already on the list. We’ll write to you when your invitation is ready.',
    bad: 'That e-mail doesn’t look right. Check it and try again.', wait: 'Too many tries from here. Wait a few minutes and try again.', net: 'We couldn’t reach the server. Check your connection and try again.',
    preview: 'This is a preview: nothing was sent. On the real page you would now be on the list.',
    last: 'Bring the world closer. Build the world’s biggest social game.', diary: 'Dev Diary', early: 'Early Access', privacy: 'Privacy', terms: 'Terms', remove: 'Delete account',
    giftWhen: 'Sign up before 1/15.', gift: 'Get a free glass skateboard.', giftLine: 'A limited edition, each with its own number, only for people who sign up before 1/15. Log in from that day on and yours is waiting.', giftEnds: 'Open until January 14, 11:59 PM, Los Angeles time.', giftPic: 'Design picture', giftAlt: 'A skateboard made of clear glass, standing in the snow at night with neon signs glowing through it.', giftShort: 'Sign up before 1/15 and get a free glass skateboard.', giftDone: 'You’re in. Log in from 1/15 and your glass skateboard is waiting. Your invitation comes by e-mail.', giftAlready: 'You were already on the list, so a glass skateboard is yours too. Log in from 1/15 and it’s waiting.', close: 'Close',
    wall: 'What do you do there?', wFish: 'Nothing, if you like.', wStreet: 'Cross an ocean. Be back for dinner.', wRink: 'Skate.', wBoard: 'Or skate.', wCoaster: 'Scream. Or don’t.', wClub: 'Sing badly. Nobody leaves.', wHouse: 'One building has no name. Don’t go in.', wRoom: 'Go home. Buy the ugly lamp.', wNone: 'This one’s empty.', wWho: 'Who are you bringing?', wNote: 'All filmed inside the game while we build it. When something new goes in, another window lights up.',
    find: 'Nobody invited Ga\u00a0La\u00a0Uncle.', findLine: 'In the game he hides somewhere new every time. Find him and he gives you a ticket. One ticket, one draw, fifty prizes.', findNow: 'He’s hiding in this picture right now.', findAlt: 'A Mong Kok market street on a snowy night. Ga La Uncle is hiding somewhere in it.', him: 'Ga La Uncle', psst: 'psst.',
    won: 'WAH! How you FIND me?!', wonLine: 'Okay la. ONE ticket. One draw.', wonAlt: 'Ga La Uncle, an old man in an orange knitted hat with a toothpick in his mouth, shouting in surprise.', draw: 'Draw', wonBag: 'This round is practice. In the game it’s yours to keep.', again: 'Find him again', odds: 'Tickets are never for sale. Six in ten are 50 coins.',
    prizes: '50 coins|Curry fish balls|Iced lemon tea|Silk stocking milk tea|Pineapple bun with butter|Egg waffle|Red bean pudding|Roasted chestnuts|Hot cocoa|Churros|Candy floss|Ten bits of bait|Twenty snowballs|Five sparklers|One toothpick|Red, white and blue bag|Flip-flops|Enamel mug|Rice cooker|Red thermos|Goldfish calendar|One light bulb|Old radio|Red plastic stool|The market cat|Mong Kok shirt, number 10|His “three for $50” sign|Mahjong tile keyring|His white vest|His headset|The “GA LA!” move|The “told you” move|His gaming chair|His hat|The chair flip|His neon sign|Red, white and blue scooter|A day of free taxis|The title “Ga La Godchild”|We can’t tell you what this one is.'
  },
  'zh-Hant': {
    title: 'LetsMeetVerse：把世界拉近一點', about: 'PC 社交生活模擬遊戲。在真實的地方，認識真實的人。聖塔莫尼卡和旺角即將開幕。', noscript: '預約需要 JavaScript，請開啟後重新載入頁面。', skip: '跳至內容', login: '登入', signup: '預約', navLabel: '帳號', footLabel: '更多',
    loading: '載入中', language: '語言', cityA: '旺角', cityB: '聖塔莫尼卡', km: 'km', m: 'm', h1: '把世界拉近一點', lead: 'PC 社交生活模擬遊戲。', opens: '即將開幕。', pull: '往下滑，讓他們靠近', meetA: '我們', meetB: '見面吧',
    meetFull: '我們見面吧', what: '在真實的地方，認識真實的人。一下起雪來，所有人同一刻都看得到。', farAlt: '由光點畫成的兩個人，一個在旺角，一個在聖塔莫尼卡，中間隔著地球和 11,654 公里。', places: '先開放兩個地方', smLine: '日落的碼頭，摩天輪在轉，沙灘上有雪。', mkLine: '入夜的女人街，檔口之間都是雪。',
    smAlt: '日落時的聖塔莫尼卡碼頭，從積雪的沙灘看過去，有摩天輪、雲霄飛車和一間藍色的救生員小屋。', mkAlt: '下雪的夜晚，旺角一條窄窄的女人街，兩邊是藍白間條棚子，掛滿公仔和布袋，頭頂有霓虹招牌。', world: '更多城市，陸續登場', worldLine: '聖塔莫尼卡和旺角，是最先亮起的兩盞燈。', join: '即將開幕。', joinLine: '留下信箱，我們會寄邀請信給你。', mail: '你的 Email',
    news: '開發日誌也寄給我', note: '邀請信會分批寄出，你可能要等開門後幾天才會收到。', privacyMore: '我們怎樣使用你的 Email', invite: '使用邀請碼', sending: '正在預約', done: '預約好了。邀請準備好，我們就寫信給你。', already: '你之前已經預約過了。邀請準備好，我們就寫信給你。',
    bad: '這個 Email 好像不對，檢查一下再試一次。', wait: '試太多次了，過幾分鐘再試。', net: '連不上伺服器，檢查一下連線再試一次。', preview: '這是預覽，沒有送出任何資料。在正式的頁面上，你現在就預約好了。', last: '把世界拉近一點，做出全世界最大的社交遊戲', diary: '開發日誌', early: '搶先體驗', privacy: '隱私權政策', terms: '服務條款',
    remove: '刪除帳號',
    giftWhen: '1/15 前預約，', gift: '送你一塊玻璃滑板。', giftLine: '限量版，每塊都有自己的編號，只給 1/15 前預約的人。1/15 起登入，你那塊已經在等你。', giftEnds: '截止：洛杉磯時間 1 月 14 日晚上 11:59。', giftPic: '設計圖', giftAlt: '一塊用透明玻璃做的滑板，夜裡插在雪中，霓虹招牌的光從玻璃裡透出來。', giftShort: '1/15 前預約，免費送你一塊玻璃滑板。', giftDone: '預約好了。1/15 起登入，玻璃滑板就是你的。邀請信會寄到你的信箱。', giftAlready: '你之前已經預約過，玻璃滑板也有你的份。1/15 起登入就拿得到。', close: '關閉',
    wall: '在裡面\u200b可以做什麼？', wFish: '什麼都不做\u200b也可以。', wStreet: '越過一個\u200b太平洋，趕得回來\u200b吃晚飯。', wRink: '溜冰。', wBoard: '或者溜滑板。', wCoaster: '尖叫。不叫也行。', wClub: '唱到走音，也沒有人\u200b離場。', wHouse: '有一棟樓\u200b沒有名字。別進去。', wRoom: '回家，買一盞\u200b最醜的燈。', wNone: '這一格是空的。', wWho: '你會帶\u200b誰來？', wNote: '全部在遊戲裡實拍，我們還在做。每放進一樣新東西，就多亮一格。',
    find: '沒有人請 Ga\u00a0La\u00a0Uncle 來。', findLine: '在遊戲裡，他每次都躲在不同的地方。找到他，他就給你一張抽獎券。一張券，抽一次，五十樣獎品。', findNow: '他現在就躲在這張圖裡。', findAlt: '下雪的夜晚，旺角一條市集街，Ga La Uncle 躲在裡面某個地方。', him: 'Ga La Uncle', psst: '殊……',
    won: '嘩！俾你搵到㗎？！', wonLine: '好啦好啦。一張券，抽一次。', wonAlt: 'Ga La Uncle，戴橙色冷帽、咬著牙籤的阿伯，嚇到大叫。', draw: '抽獎', wonBag: '這次只是練習。在遊戲裡抽到，就是你的。', again: '再找他一次', odds: '抽獎券不賣。十張裡有六張是 50 遊戲幣。',
    prizes: '50 遊戲幣|咖喱魚蛋|凍檸茶|絲襪奶茶|菠蘿油|雞蛋仔|砵仔糕|炒栗子|熱朱古力|吉拿棒|棉花糖|十條魚餌|二十個雪球|五支仙女棒|一支牙籤|紅白藍膠袋|人字拖|搪瓷杯|電飯煲|紅色暖水壺|金魚月曆|一個燈膽|舊收音機|紅膠凳|市集貓公仔|旺角 10 號波衫|「$50 三件」價錢牌|麻雀鎖匙扣|他的白背心|他的耳機|動作「㗎啦！」|動作「早就話咗你知」|他的電競椅|他的冷帽|動作「連人帶椅翻」|他的霓虹燈|紅白藍滑板車|的士一日任坐|稱號「Ga La Uncle 契仔契女」|這一樣，我們不能說。'
  },
  'zh-Hans': {
    title: 'LetsMeetVerse：把世界拉近一点', about: 'PC 社交生活模拟游戏。在真实的地方，认识真实的人。圣莫尼卡和旺角即将开幕。', noscript: '预约需要 JavaScript，请开启后重新加载页面。', skip: '跳到正文', login: '登录', signup: '预约', navLabel: '账号', footLabel: '更多',
    loading: '加载中', language: '语言', cityA: '旺角', cityB: '圣莫尼卡', km: 'km', m: 'm', h1: '把世界拉近一点', lead: 'PC 社交生活模拟游戏。', opens: '即将开幕。', pull: '往下滑，让他们靠近', meetA: '我们', meetB: '见面吧',
    meetFull: '我们见面吧', what: '在真实的地方，认识真实的人。一下起雪来，所有人同一刻都看得到。', farAlt: '由光点画成的两个人，一个在旺角，一个在圣莫尼卡，中间隔着地球和 11,654 公里。', places: '先开放两个地方', smLine: '日落的码头，摩天轮在转，沙滩上有雪。', mkLine: '入夜的女人街，摊位之间都是雪。',
    smAlt: '日落时的圣莫尼卡码头，从积雪的沙滩看过去，有摩天轮、过山车和一间蓝色的救生员小屋。', mkAlt: '下雪的夜晚，旺角一条窄窄的女人街，两边是蓝白条纹的棚子，挂满玩偶和布袋，头顶有霓虹招牌。', world: '更多城市，陆续登场', worldLine: '圣莫尼卡和旺角，是最先亮起的两盏灯。', join: '即将开幕。', joinLine: '留下邮箱，我们会把邀请发给你。', mail: '你的邮箱', news: '开发日志也发给我',
    note: '邀请邮件会分批发出，你可能要等开门后几天才会收到。', privacyMore: '我们怎样使用你的邮箱', invite: '使用邀请码', sending: '正在预约', done: '预约好了。邀请准备好，我们就写信给你。', already: '你之前已经预约过了。邀请准备好，我们就写信给你。', bad: '这个邮箱好像不对，检查一下再试一次。', wait: '试太多次了，过几分钟再试。',
    net: '连不上服务器，检查一下网络再试一次。', preview: '这是预览，没有发出任何资料。在正式的页面上，你现在就预约好了。', last: '把世界拉近一点，做出全世界最大的社交游戏', diary: '开发日志', early: '抢先体验', privacy: '隐私政策', terms: '服务条款', remove: '删除账号',
    giftWhen: '1/15 前预约，', gift: '送你一块玻璃滑板。', giftLine: '限量版，每块都有自己的编号，只给 1/15 前预约的人。1/15 起登录，你那块已经在等你。', giftEnds: '截止：洛杉矶时间 1 月 14 日晚上 11:59。', giftPic: '设计图', giftAlt: '一块用透明玻璃做的滑板，夜里插在雪中，霓虹招牌的光从玻璃里透出来。', giftShort: '1/15 前预约，免费送你一块玻璃滑板。', giftDone: '预约好了。1/15 起登录，玻璃滑板就是你的。邀请信会发到你的邮箱。', giftAlready: '你之前已经预约过，玻璃滑板也有你的份。1/15 起登录就拿得到。', close: '关闭',
    wall: '在里面\u200b可以做什么？', wFish: '什么都不做\u200b也可以。', wStreet: '越过一个\u200b太平洋，赶得回来\u200b吃晚饭。', wRink: '溜冰。', wBoard: '或者溜滑板。', wCoaster: '尖叫。不叫也行。', wClub: '唱跑调了，也没人离场。', wHouse: '有一栋楼\u200b没有名字。别进去。', wRoom: '回家，买一盏\u200b最丑的灯。', wNone: '这一格是空的。', wWho: '你会带\u200b谁来？', wNote: '全部在游戏里实拍，我们还在做。每放进一样新东西，就多亮一格。',
    find: '没人请 Ga\u00a0La\u00a0Uncle 来。', findLine: '在游戏里，他每次都躲在不同的地方。找到他，他就给你一张抽奖券。一张券，抽一次，五十样奖品。', findNow: '他现在就躲在这张图里。', findAlt: '下雪的夜晚，旺角一条市集街，Ga La Uncle 躲在里面某个地方。', him: 'Ga La Uncle', psst: '嘘……',
    won: '哇！你怎么找到我的？！', wonLine: '好啦好啦。一张券，抽一次。', wonAlt: 'Ga La Uncle，戴橙色毛线帽、咬着牙签的大叔，吓得大叫。', draw: '抽奖', wonBag: '这次只是练习。在游戏里抽到，就是你的。', again: '再找他一次', odds: '抽奖券不卖。十张里有六张是 50 游戏币。',
    prizes: '50 游戏币|咖喱鱼蛋|冻柠茶|丝袜奶茶|菠萝油|鸡蛋仔|钵仔糕|炒栗子|热巧克力|吉拿棒|棉花糖|十条鱼饵|二十个雪球|五支仙女棒|一根牙签|红白蓝编织袋|人字拖|搪瓷杯|电饭煲|红色暖水壶|金鱼挂历|一个灯泡|旧收音机|红色塑料凳|市集猫公仔|旺角 10 号球衣|“$50 三件”价格牌|麻将钥匙扣|他的白背心|他的耳机|动作“GA LA！”|动作“早跟你说了”|他的电竞椅|他的毛线帽|动作“连人带椅翻”|他的霓虹灯|红白蓝滑板车|出租车一日任坐|称号“Ga La 干儿子干女儿”|这一样，我们不能说。'
  },
  es: {
    title: 'LetsMeetVerse · El mundo, más cerca', about: 'Un simulador de vida social para PC. Conoce a gente de verdad en lugares reales. Muy pronto en Santa Monica y Mong Kok.', noscript: 'Para apuntarte, activa JavaScript y vuelve a cargar la página.',
    skip: 'Saltar al contenido', login: 'Entrar', signup: 'Apuntarme', navLabel: 'Cuenta', footLabel: 'Más información', loading: 'Cargando', language: 'Idioma',
    cityA: 'Mong\u00a0Kok', cityB: 'Santa\u00a0Monica', km: 'km', m: 'm',
    h1: 'El mundo, más cerca.', lead: 'Un simulador de vida social para PC.', opens: 'Muy pronto.', pull: 'Desplázate para acercarlos',
    meetA: '¿Nos', meetB: 'vemos?', meetFull: '¿Nos vemos?', what: 'Conoce a gente de verdad en lugares reales. Cuando empieza a nevar, todos vemos caer los primeros copos a la vez.',
    farAlt: 'Dos siluetas de luz, una en Mong Kok y otra en Santa Monica. Entre ellas, el planeta Tierra y 11.654 kilómetros de distancia.',
    places: 'Empezamos en dos lugares.', smLine: 'Atardece en el muelle. Gira la noria y la nieve cubre la playa.', mkLine: 'La calle del mercado de noche, con nieve entre los puestos.',
    smAlt: 'El muelle de Santa Monica al atardecer, visto desde la playa nevada. Se ven la noria, la montaña rusa y una caseta azul de socorristas.',
    mkAlt: 'Noche de nieve en una calle estrecha del mercado de Mong Kok. Hay toldos de rayas, gatos de peluche y bolsos a la venta, y letreros de neón en lo alto.',
    world: 'Y pronto, más ciudades.', worldLine: 'Las primeras luces se encienden en Santa\u00a0Monica y Mong\u00a0Kok.',
    join: 'Muy pronto.', joinLine: 'Recibe tu invitación por correo.', mail: 'Tu correo electrónico', news: 'Quiero recibir también el diario de desarrollo',
    note: 'Enviaremos las invitaciones por correo en varias tandas. Puede que la tuya llegue unos días después de abrir.', privacyMore: 'Cómo usamos tu correo', invite: 'Usar un código de invitación',
    sending: 'Guardando tu plaza…', done: '¡Ya estás en la lista! Te escribiremos en cuanto tengamos tu invitación.', already: 'Ya estabas en la lista. Te escribiremos en cuanto tengamos tu invitación.',
    bad: 'Esa dirección de correo no parece válida. Revísala e inténtalo de nuevo.', wait: 'Demasiados intentos. Espera unos minutos y vuelve a intentarlo.', net: 'No hemos podido conectar con el servidor. Comprueba tu conexión y vuelve a intentarlo.',
    preview: 'Estás en una vista previa. No se ha enviado nada. En la página oficial ya estarías en la lista.',
    last: 'Acerquemos el mundo. Creemos el mayor juego social del planeta.', diary: 'Diario de desarrollo', early: 'Acceso anticipado', privacy: 'Privacidad', terms: 'Condiciones de uso', remove: 'Eliminar cuenta',
    giftWhen: 'Apúntate antes del 15/1.', gift: 'Llévate gratis un skate de cristal.', giftLine: 'Edición limitada y numerada, solo para quien se apunte antes del 15 de enero. Entra a partir de ese día y el tuyo te estará esperando.', giftEnds: 'Hasta el 14 de enero a las 23:59, hora de Los Ángeles.', giftPic: 'Imagen de diseño', giftAlt: 'Un skate de cristal transparente clavado en la nieve de noche, con las luces de neón brillando a través de él.', giftShort: 'Apúntate antes del 15 de enero y llévate gratis un skate de cristal.', giftDone: '¡Ya está! Entra a partir del 15 de enero y tu skate de cristal te estará esperando. La invitación te llegará por correo.', giftAlready: 'Ya estabas en la lista, así que también hay un skate de cristal para ti. Entra a partir del 15 de enero y es tuyo.', close: 'Cerrar',
    wall: '¿Y qué haces allí?', wFish: 'Nada, si quieres.', wStreet: 'Cruzar un océano y volver para cenar.', wRink: 'Patinar.', wBoard: 'O patinar sobre ruedas.', wCoaster: 'Gritar. O no.', wClub: 'Cantar fatal. Nadie se va.', wHouse: 'Hay un edificio sin nombre. No entres.', wRoom: 'Volver a casa. Comprar la lámpara fea.', wNone: 'Esta está vacía.', wWho: '¿A quién vas a traer?', wNote: 'Todo está grabado dentro del juego, que seguimos construyendo. Cada novedad enciende otra ventana.',
    find: 'Nadie invitó a Ga\u00a0La\u00a0Uncle.', findLine: 'En el juego se esconde cada vez en un sitio distinto. Encuéntralo y te da un boleto. Un boleto, un sorteo, cincuenta premios.', findNow: 'Ahora mismo está escondido en esta imagen.', findAlt: 'Una calle del mercado de Mong Kok en una noche de nieve. Ga La Uncle se esconde en algún rincón.', him: 'Ga La Uncle', psst: 'pst…',
    won: '¡UAH! ¿Cómo me has encontrado?', wonLine: 'Bueno, va. UN boleto. Un sorteo.', wonAlt: 'Ga La Uncle, un señor mayor con gorro de lana naranja y un palillo en la boca, grita de sorpresa.', draw: 'Probar suerte', wonBag: 'Esto es solo un ensayo. En el juego te lo quedas.', again: 'Buscarlo otra vez', odds: 'Los boletos no se venden. En seis de cada diez salen 50 monedas.',
    prizes: '50 monedas|Bolitas de pescado al curri|Té helado con limón|Té con leche de Hong Kong|Bollo piña con mantequilla|Gofre de burbujas|Pudin de judías rojas|Castañas asadas|Chocolate caliente|Churros|Algodón de azúcar|Diez cebos|Veinte bolas de nieve|Cinco bengalas|Un palillo|Bolsa roja, blanca y azul|Chanclas|Taza esmaltada|Arrocera|Termo rojo|Calendario de peces dorados|Una bombilla|Radio vieja|Taburete rojo de plástico|El gato del mercado|Camiseta de Mong Kok, número 10|Su cartel de «tres por 50 $»|Llavero de mahjong|Su camiseta de tirantes|Sus auriculares|El gesto «¡GA LA!»|El gesto «te lo dije»|Su silla de jugar|Su gorro|La voltereta con silla|Su letrero de neón|Patinete rojo, blanco y azul|Un día de taxi gratis|El título «Ahijado de Ga La»|No podemos decirte qué es este.'
  },
  ja: {
    title: 'LetsMeetVerse｜世界を、もっと近くに。', about: '実在する街で、世界の誰かと出会えるPC向けソーシャルライフシミュレーション。サンタモニカと香港の旺角（モンコック）でまもなくオープン。', noscript: '事前登録にはJavaScriptが必要です。有効にしてからページを再読み込みしてください。',
    skip: '本文へ移動', login: 'ログイン', signup: '事前登録', navLabel: 'アカウント', footLabel: '関連リンク', loading: '読み込み中', language: '言語',
    cityA: 'モンコック', cityB: 'サンタモニカ', km: 'km', m: 'm',
    h1: '世界を、もっと近くに。', lead: 'PC向けソーシャルライフシミュレーション。', opens: 'まもなくオープン。', pull: 'スクロールで、ふたりの距離が縮まる',
    meetA: 'ここで', meetB: '会おう。', meetFull: 'ここで会おう。', what: '実在する街で、世界の誰かと出会う。雪が降り始める瞬間も、みんなで一緒に。',
    farAlt: '光の粒で描かれたふたり。ひとりは香港の旺角、もうひとりはサンタモニカにいて、地球を挟んで11,654キロ離れている。',
    places: '最初の舞台は、この2か所。', smLine: '夕暮れの桟橋。観覧車が回り、砂浜には雪が積もる。', mkLine: '夜の女人街。屋台のあいだに雪が残る。',
    smAlt: '雪の積もった砂浜から見た夕暮れのサンタモニカ・ピア。観覧車とジェットコースター、青いライフガードの監視小屋が見える。',
    mkAlt: '雪の夜の旺角、細い市場通り。縞模様の屋台が両側に並び、猫のぬいぐるみやバッグが下がり、上にはネオン看板が光っている。',
    world: '出会える街は、まだまだ増える。', worldLine: '最初に明かりがともるのは、サンタモニカとモンコック。',
    join: 'まもなくオープン。', joinLine: 'メールで招待状をお届けします。', mail: 'メールアドレス', news: '開発日誌もメールで受け取る',
    note: '招待メールは順次お送りします。オープンから数日後に届くこともあります。', privacyMore: 'メールアドレスの利用目的', invite: '招待コードを使う',
    sending: '事前登録中…', done: '事前登録が完了しました。招待の準備ができたらメールでお知らせします。', already: 'このメールアドレスは登録済みです。招待の準備ができたらメールでお知らせします。',
    bad: 'メールアドレスを確認して、もう一度入力してください。', wait: '試行回数が上限に達しました。数分待ってからもう一度お試しください。', net: 'サーバーに接続できませんでした。通信環境を確認して、もう一度お試しください。',
    preview: 'プレビューのため、情報は送信されていません。公開ページではこれで事前登録が完了します。',
    last: '世界を、もっと近くに。世界最大のソーシャルゲームを作ろう。', diary: '開発日誌', early: '早期アクセス', privacy: 'プライバシーポリシー', terms: '利用規約', remove: 'アカウント削除',
    giftWhen: '1/14までの事前登録で、', gift: 'ガラスのスケートボードをプレゼント。', giftLine: '1枚ごとに番号が入った限定版。1/14までに登録した方だけのものです。1/15以降にログインすると受け取れます。', giftEnds: '受付は1月14日23:59まで（ロサンゼルス時間）。', giftPic: 'デザイン画像', giftAlt: '夜の雪に立つ、透明なガラスのスケートボード。ネオンの光がガラスを通り抜けている。', giftShort: '1/14までの事前登録で、ガラスのスケートボードを無料でプレゼント。', giftDone: '事前登録が完了しました。1/15以降にログインすると、ガラスのスケートボードを受け取れます。招待状はメールでお届けします。', giftAlready: 'このメールアドレスは登録済みです。ガラスのスケートボードも、1/15以降のログインで受け取れます。', close: '閉じる',
    wall: 'そこで、\u200b何をする？', wFish: '何もしなくても\u200bいい。', wStreet: '海を越えて、\u200b夕飯までに\u200b帰る。', wRink: 'すべる。', wBoard: 'こっちでも、\u200bすべる。', wCoaster: '叫ぶ。\u200b叫ばなくても\u200bいい。', wClub: '音を外しても、\u200b誰も帰らない。', wHouse: '名前のない\u200b建物がある。\u200b入らないで。', wRoom: '家に帰って、\u200bいちばん変な\u200bランプを買う。', wNone: 'ここは、\u200b空いている。', wWho: '誰を\u200b連れて\u200bくる？', wNote: 'すべて、開発中のゲームの中で撮影しました。新しいものが入るたびに、窓がひとつ灯ります。',
    find: '誰も呼んで\u200bいないのに、\u200bGa\u00a0La\u00a0Uncle。', findLine: 'ゲームの中では、毎回ちがう場所に隠れています。見つけると、くじ引き券を1枚くれます。1枚で1回、賞品は50種類。', findNow: '今、この絵のどこかに隠れています。', findAlt: '雪の夜のモンコックの市場通り。どこかに Ga La Uncle が隠れている。', him: 'Ga La Uncle', psst: 'しーっ……',
    won: 'うわっ！\u200bなんで\u200b見つけた？！', wonLine: 'しょうがないなあ。券は1枚、引くのは1回。', wonAlt: 'オレンジ色のニット帽をかぶり、つまようじをくわえた Ga La Uncle が、驚いて叫んでいる。', draw: 'くじを引く', wonBag: 'これは練習です。ゲームの中なら、そのまま自分のものになります。', again: 'もう一度探す', odds: '券は売っていません。10枚のうち6枚は50コインです。',
    prizes: '50コイン|カレー魚団子|アイスレモンティー|香港式ミルクティー|バター入りパイナップルパン|エッグワッフル|小豆のプリン|焼き栗|ホットココア|チュロス|わたあめ|釣りエサ10個|雪玉20個|手持ち花火5本|つまようじ1本|赤白青のバッグ|ビーチサンダル|ホーローのマグカップ|炊飯器|赤い魔法瓶|金魚のカレンダー|電球1個|古いラジオ|赤いプラスチックの椅子|市場の猫のぬいぐるみ|モンコックの背番号10|「3つで50ドル」の札|麻雀牌のキーホルダー|おじさんの白いランニング|おじさんのヘッドセット|「GA LA！」のポーズ|「だから言ったのに」のポーズ|おじさんのゲーミングチェア|おじさんのニット帽|椅子ごとひっくり返るポーズ|おじさんのネオンサイン|赤白青のキックボード|タクシー1日乗り放題|称号「Ga Laの名づけ子」|これが何かは、言えません。'
  },
  ko: {
    title: 'LetsMeetVerse · 세상을 더 가까이', about: '실제로 있는 도시에서 전 세계 사람들을 만나는 PC용 소셜 라이프 시뮬레이션 게임. 산타모니카와 홍콩 몽콕에서 곧 문을 열어요.', noscript: '사전 등록을 하려면 자바스크립트를 켜고 페이지를 새로고침해 주세요.',
    skip: '본문으로 바로 가기', login: '로그인', signup: '사전 등록', navLabel: '계정', footLabel: '더 보기', loading: '불러오는 중', language: '언어',
    cityA: '몽콕', cityB: '산타모니카', km: 'km', m: 'm',
    h1: '세상을 더 가까이.', lead: 'PC용 소셜 라이프 시뮬레이션 게임.', opens: '곧 문을 열어요.', pull: '아래로 스크롤하면 두 사람이 가까워져요',
    meetA: '우리', meetB: '만나요.', meetFull: '우리 만나요.', what: '실제로 있는 거리에서 세계 곳곳의 사람들을 만나요. 눈이 내리기 시작하는 그 순간도 다 함께 볼 수 있어요.',
    farAlt: '빛의 점으로 그린 두 사람. 한 사람은 홍콩 몽콕에, 다른 한 사람은 산타모니카에 있어요. 지구를 사이에 둔 두 사람의 거리는 11,654km예요.',
    places: '시작은 이 두 곳이에요.', smLine: '노을 지는 부두에 대관람차가 돌고, 모래사장엔 눈이 쌓여요.', mkLine: '밤이 내린 시장 골목, 노점 사이에 쌓인 눈.',
    smAlt: '눈 덮인 모래사장에서 바라본 해 질 무렵의 산타모니카 부두. 대관람차와 롤러코스터, 파란색 인명 구조대 초소가 보여요.',
    mkAlt: '눈 내리는 밤, 몽콕의 좁은 시장 골목. 양쪽에 줄무늬 천막 노점이 늘어서 고양이 인형과 가방을 걸어 놓았고, 위에는 네온 간판이 빛나요.',
    world: '더 많은 도시가 열려요.', worldLine: '산타모니카와 몽콕에 가장 먼저 불이 켜져요.',
    join: '곧 문을 열어요.', joinLine: '이메일로 초대장을 받아 보세요.', mail: '이메일 주소', news: '개발 일지도 이메일로 받기',
    note: '초대장은 이메일로 나눠 보내 드려요. 문을 연 뒤 며칠이 지나서야 받을 수도 있어요.', privacyMore: '이메일 주소 이용 안내', invite: '초대 코드 사용하기',
    sending: '사전 등록 중…', done: '사전 등록이 완료됐어요. 초대장이 준비되면 이메일로 알려 드릴게요.', already: '이미 사전 등록을 마치셨어요. 초대장이 준비되면 이메일로 알려 드릴게요.',
    bad: '이메일 주소가 올바르지 않아요. 확인 후 다시 입력해 주세요.', wait: '시도 횟수가 너무 많아요. 몇 분 뒤에 다시 시도해 주세요.', net: '서버에 연결할 수 없어요. 인터넷 연결을 확인하고 다시 시도해 주세요.',
    preview: '미리 보기라서 입력한 정보는 전송되지 않았어요. 실제 페이지에서는 여기까지 하면 사전 등록이 완료돼요.',
    last: '세상을 더 가까이. 세계에서 가장 큰 소셜 게임을 함께 만들어요.', diary: '개발 일지', early: '얼리 액세스', privacy: '개인정보 처리방침', terms: '이용약관', remove: '계정 삭제',
    giftWhen: '1/15 전에 사전 등록하면', gift: '유리 스케이트보드를 무료로 드려요.', giftLine: '하나하나 번호가 새겨진 한정판이고, 1/15 전에 등록한 분만 받을 수 있어요. 1/15부터 로그인하면 바로 받을 수 있어요.', giftEnds: '로스앤젤레스 시간으로 1월 14일 밤 11시 59분까지예요.', giftPic: '디자인 이미지', giftAlt: '밤의 눈 속에 서 있는 투명한 유리 스케이트보드. 네온 불빛이 유리를 통과해 빛난다.', giftShort: '1/15 전에 사전 등록하면 유리 스케이트보드를 무료로 드려요.', giftDone: '사전 등록이 완료됐어요. 1/15부터 로그인하면 유리 스케이트보드를 받을 수 있어요. 초대장은 이메일로 보내 드릴게요.', giftAlready: '이미 사전 등록을 마치셨으니 유리 스케이트보드도 받을 수 있어요. 1/15부터 로그인해 주세요.', close: '닫기',
    wall: '거기서 뭐 해요?', wFish: '아무것도 안 해도 돼요.', wStreet: '바다를 건넜다가 저녁 먹기 전에 돌아와요.', wRink: '스케이트를 타요.', wBoard: '아니면 보드를 타요.', wCoaster: '소리를 질러요. 안 질러도 돼요.', wClub: '음치여도 괜찮아요. 아무도 안 나가요.', wHouse: '이름 없는 건물이 하나 있어요. 들어가지 마세요.', wRoom: '집에 가서 제일 못생긴 램프를 사요.', wNone: '여기는 비어 있어요.', wWho: '누구랑 올래요?', wNote: '모두 만들고 있는 게임 안에서 찍었어요. 새로운 것이 들어올 때마다 창문이 하나씩 더 켜져요.',
    find: '아무도 Ga\u00a0La\u00a0Uncle을 안 불렀어요.', findLine: '게임에서는 매번 다른 곳에 숨어요. 찾아내면 뽑기권을 한 장 줘요. 한 장에 한 번, 상품은 50가지예요.', findNow: '지금 이 그림 어딘가에 숨어 있어요.', findAlt: '눈 내리는 밤, 몽콕의 시장 거리. 어딘가에 Ga La Uncle이 숨어 있어요.', him: 'Ga La Uncle', psst: '쉿…',
    won: '으악! 어떻게 찾았어?!', wonLine: '알았어, 알았어. 한 장이야. 딱 한 번만 뽑아.', wonAlt: '주황색 털모자를 쓰고 이쑤시개를 문 Ga La Uncle이 놀라서 소리치는 모습.', draw: '뽑기', wonBag: '이번은 연습이에요. 게임에서 뽑으면 내 것이 돼요.', again: '다시 찾기', odds: '뽑기권은 팔지 않아요. 열 장 중 여섯 장은 50코인이에요.',
    prizes: '50코인|카레 어묵볼|아이스 레몬티|홍콩식 밀크티|버터 파인애플 번|에그 와플|팥 푸딩|군밤|핫초코|추로스|솜사탕|미끼 10개|눈덩이 20개|스파클라 5개|이쑤시개 한 개|빨강 하양 파랑 가방|쪼리|법랑 머그잔|전기밥솥|빨간 보온병|금붕어 달력|전구 한 개|낡은 라디오|빨간 플라스틱 의자|시장 고양이 인형|몽콕 10번 유니폼|‘3개 50달러’ 가격표|마작 열쇠고리|아저씨의 흰 러닝셔츠|아저씨의 헤드셋|‘GA LA!’ 동작|‘내가 뭐랬어’ 동작|아저씨의 게이밍 의자|아저씨의 털모자|의자째 뒤집어지는 동작|아저씨의 네온사인|빨강 하양 파랑 킥보드|택시 하루 무료|칭호 ‘Ga La 수양자식’|이건 뭔지 말해 줄 수 없어요.'
  },
  ru: {
    title: 'LetsMeetVerse — мир становится ближе', about: 'Симулятор жизни на ПК, где можно знакомиться с людьми со всего мира на улицах реальных городов. Скоро откроются Санта-Моника и Монгкок.', noscript: 'Чтобы записаться, включите JavaScript и обновите страницу.',
    skip: 'К содержимому', login: 'Войти', signup: 'Записаться', navLabel: 'Аккаунт', footLabel: 'Подробнее', loading: 'Загрузка', language: 'Язык',
    cityA: 'Монгкок', cityB: 'Санта-Моника', km: 'км', m: 'м',
    h1: 'Мир становится ближе.', lead: 'Симулятор жизни и общения на ПК.', opens: 'Скоро открытие!', pull: 'Листайте вниз, чтобы они стали ближе',
    meetA: 'Давайте', meetB: 'встретимся!', meetFull: 'Давайте встретимся!', what: 'Знакомьтесь с людьми со всего мира на улицах реальных городов. А когда пойдёт снег, все увидят первые снежинки одновременно.',
    farAlt: 'Две фигуры из светящихся точек. Одна в Монгкоке, другая в Санта-Монике. Между ними земной шар и 11\u00a0654 километра.',
    places: 'Начнём с двух мест.', smLine: 'Закат над пирсом. Вращается колесо обозрения, на пляже лежит снег.', mkLine: 'Рыночная улица вечером, между прилавками лежит снег.',
    smAlt: 'Вид с заснеженного пляжа на пирс Санта-Моники на закате. Видны колесо обозрения, американские горки и синяя спасательная вышка.',
    mkAlt: 'Снежная ночь на узкой рыночной улице в Монгкоке. По обеим сторонам полосатые навесы, под ними висят плюшевые коты и сумки, а сверху светятся неоновые вывески.',
    world: 'Скоро и другие города.', worldLine: 'Первые огни зажигаются в Санта-Монике и Монгкоке.',
    join: 'Скоро открытие!', joinLine: 'Зарегистрируйтесь, чтобы получить приглашение по электронной почте.', mail: 'Ваша электронная почта', news: 'Хочу также получать дневник разработчиков',
    note: 'Приглашения разошлём по электронной почте в несколько этапов. Ваше письмо может прийти через несколько дней после открытия.', privacyMore: 'Как мы используем адрес вашей почты', invite: 'Ввести код приглашения',
    sending: 'Добавляем вас в список…', done: 'Вы в списке! Напишем вам, как только будет готово приглашение.', already: 'Вы уже в списке. Напишем вам, как только будет готово приглашение.',
    bad: 'Похоже, в адресе почты ошибка. Проверьте его и попробуйте ещё раз.', wait: 'Слишком много попыток. Попробуйте ещё раз через несколько минут.', net: 'Не удалось связаться с сервером. Проверьте подключение к интернету и попробуйте ещё раз.',
    preview: 'Это предварительный просмотр. Данные не отправлены. На сайте вы бы уже попали в список.',
    last: 'Сделаем мир ближе. Создадим самую большую в мире игру для общения.', diary: 'Дневник разработчиков', early: 'Ранний доступ', privacy: 'Конфиденциальность', terms: 'Условия использования', remove: 'Удалить аккаунт',
    giftWhen: 'Запишитесь до 15 января.', gift: 'Стеклянный скейтборд в подарок.', giftLine: 'Ограниченная серия, у каждой доски свой номер, только для тех, кто запишется до 15 января. Войдите в игру 15 января или позже: доска уже будет ждать вас.', giftEnds: 'До 14 января, 23:59 по времени Лос-Анджелеса.', giftPic: 'Дизайн-проект', giftAlt: 'Скейтборд из прозрачного стекла стоит в снегу ночью, сквозь него светятся неоновые вывески.', giftShort: 'Запишитесь до 15 января и получите стеклянный скейтборд в подарок.', giftDone: 'Вы в списке! Войдите в игру 15 января или позже: стеклянный скейтборд уже будет ждать вас. Приглашение придёт по электронной почте.', giftAlready: 'Вы уже были в списке, так что стеклянный скейтборд тоже ваш. Войдите в игру 15 января или позже.', close: 'Закрыть',
    wall: 'А что там делать?', wFish: 'Можно ничего не делать.', wStreet: 'Пересечь океан и вернуться к ужину.', wRink: 'Кататься на коньках.', wBoard: 'Или на доске.', wCoaster: 'Кричать. Или нет.', wClub: 'Петь мимо нот. Никто не уйдёт.', wHouse: 'Есть дом без названия. Не входите.', wRoom: 'Прийти домой. Купить ту уродливую лампу.', wNone: 'А здесь пусто.', wWho: 'Кого возьмёте с собой?', wNote: 'Всё снято прямо в игре, пока мы её делаем. С каждой новинкой загорается ещё одно окно.',
    find: 'Ga\u00a0La\u00a0Uncle никто не звал.', findLine: 'В игре он каждый раз прячется в новом месте. Найдите его, и он даст вам билет. Один билет, одна попытка, пятьдесят призов.', findNow: 'Прямо сейчас он прячется на этой картинке.', findAlt: 'Рыночная улица Монгкока снежной ночью. Где-то здесь прячется Ga La Uncle.', him: 'Ga La Uncle', psst: 'псс…',
    won: 'ВА! Кто меня выдал?!', wonLine: 'Ладно, ладно. ОДИН билет. Одна попытка.', wonAlt: 'Ga La Uncle, пожилой мужчина в оранжевой вязаной шапке и с зубочисткой во рту, кричит от удивления.', draw: 'Тянуть', wonBag: 'Это только тренировка. В игре приз останется у вас.', again: 'Найти его ещё раз', odds: 'Билеты не продаются. В шести из десяти — 50 монет.',
    prizes: '50 монет|Рыбные шарики карри|Холодный чай с лимоном|Гонконгский чай с молоком|Ананасовая булочка с маслом|Пузырчатая вафля|Пудинг с красной фасолью|Жареные каштаны|Горячий шоколад|Чуррос|Сахарная вата|Десять наживок|Двадцать снежков|Пять бенгальских огней|Одна зубочистка|Красно-бело-синяя сумка|Шлёпанцы|Эмалированная кружка|Рисоварка|Красный термос|Календарь с золотыми рыбками|Одна лампочка|Старое радио|Красный пластиковый табурет|Рыночный кот|Футболка Монгкока, номер 10|Его табличка «три за $50»|Брелок с костью маджонга|Его белая майка|Его гарнитура|Жест «GA LA!»|Жест «я же говорил»|Его игровое кресло|Его шапка|Кувырок вместе с креслом|Его неоновая вывеска|Красно-бело-синий самокат|День бесплатного такси|Титул «Крестник Ga La»|Что это, мы сказать не можем.'
  },
  fr: {
    title: 'LetsMeetVerse · Le monde se rapproche', about: 'Un jeu de simulation de vie sociale sur PC. Faites de vraies rencontres dans des lieux qui existent. Ouverture prochaine à Santa Monica et à Mong Kok.', noscript: 'Pour vous inscrire, activez JavaScript puis rechargez la page.',
    skip: 'Aller au contenu', login: 'Connexion', signup: 'S’inscrire', navLabel: 'Compte', footLabel: 'En savoir plus', loading: 'Chargement', language: 'Langue',
    cityA: 'Mong\u00a0Kok', cityB: 'Santa\u00a0Monica', km: 'km', m: 'm',
    h1: 'Le monde se rapproche.', lead: 'Un jeu de simulation de vie sociale sur PC.', opens: 'Ouverture prochaine.', pull: 'Faites défiler pour les rapprocher',
    meetA: 'On se', meetB: 'retrouve\u202f?', meetFull: 'On se retrouve\u202f?', what: 'Faites de vraies rencontres dans des lieux qui existent. Quand la neige se met à tomber, tout le monde voit les premiers flocons au même instant.',
    farAlt: 'Deux silhouettes dessinées en points de lumière, l’une à Mong Kok, l’autre à Santa Monica. Entre elles, le globe terrestre et 11\u202f654 kilomètres.',
    places: 'Deux lieux pour commencer.', smLine: 'Sur la jetée, la grande roue tourne au soleil couchant. La neige recouvre la plage.', mkLine: 'La rue du marché à la nuit tombée, de la neige entre les étals.',
    smAlt: 'La jetée de Santa Monica au coucher du soleil, vue de la plage enneigée. On distingue la grande roue, les montagnes russes et un poste de secours bleu.',
    mkAlt: 'Une nuit de neige dans une rue étroite du marché de Mong Kok. Des auvents rayés de chaque côté, des chats en peluche et des sacs suspendus, et des néons au-dessus.',
    world: 'Bientôt, d’autres villes.', worldLine: 'Les premières lumières s’allument à Santa\u00a0Monica et à Mong\u00a0Kok.',
    join: 'Ouverture prochaine.', joinLine: 'Recevez votre invitation par e-mail.', mail: 'Votre adresse e-mail', news: 'Je souhaite aussi recevoir le journal de développement',
    note: 'Nous enverrons les invitations par e-mail en plusieurs fois. La vôtre arrivera peut-être quelques jours après l’ouverture.', privacyMore: 'Comment nous utilisons votre adresse e-mail', invite: 'Utiliser un code d’invitation',
    sending: 'Inscription en cours…', done: 'Vous êtes sur la liste\u202f! Nous vous écrirons dès que votre invitation sera prête.', already: 'Vous êtes déjà sur la liste. Nous vous écrirons dès que votre invitation sera prête.',
    bad: 'Cette adresse e-mail semble incorrecte. Vérifiez-la et réessayez.', wait: 'Trop de tentatives. Patientez quelques minutes avant de réessayer.', net: 'Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.',
    preview: 'Ceci est un aperçu. Aucune donnée n’a été envoyée. Sur le site en ligne, vous seriez déjà sur la liste.',
    last: 'Rapprochons le monde. Créons le plus grand jeu social au monde.', diary: 'Journal de développement', early: 'Accès anticipé', privacy: 'Confidentialité', terms: 'Conditions d’utilisation', remove: 'Supprimer mon compte',
    giftWhen: 'Inscrivez-vous avant le 15/1.', gift: 'Un skateboard en verre offert.', giftLine: 'Édition limitée et numérotée, réservée aux personnes inscrites avant le 15 janvier. Connectez-vous à partir du 15 janvier, le vôtre vous attend.', giftEnds: 'Jusqu’au 14 janvier à 23 h 59, heure de Los Angeles.', giftPic: 'Image de conception', giftAlt: 'Un skateboard en verre transparent planté dans la neige, la nuit, traversé par la lumière des néons.', giftShort: 'Inscrivez-vous avant le 15 janvier et recevez un skateboard en verre offert.', giftDone: 'C’est fait ! Connectez-vous à partir du 15 janvier, votre skateboard en verre vous attend. Votre invitation arrivera par e-mail.', giftAlready: 'Vous étiez déjà sur la liste, un skateboard en verre vous attend donc aussi. Connectez-vous à partir du 15 janvier.', close: 'Fermer',
    wall: 'Et sur place, on fait quoi\u00a0?', wFish: 'Rien, si vous voulez.', wStreet: 'Traverser un océan et rentrer dîner.', wRink: 'Patiner.', wBoard: 'Ou skater.', wCoaster: 'Crier. Ou pas.', wClub: 'Chanter faux. Personne ne s’en va.', wHouse: 'Un immeuble n’a pas de nom. N’entrez pas.', wRoom: 'Rentrer. Acheter la lampe moche.', wNone: 'Celle-ci est vide.', wWho: 'Vous venez avec qui\u00a0?', wNote: 'Tout est filmé dans le jeu, que nous construisons encore. À chaque nouveauté, une fenêtre de plus s’allume.',
    find: 'Personne n’a invité Ga\u00a0La\u00a0Uncle.', findLine: 'Dans le jeu, il se cache chaque fois ailleurs. Trouvez-le et il vous donne un ticket. Un ticket, un tirage, cinquante lots.', findNow: 'En ce moment, il se cache dans cette image.', findAlt: 'Une rue du marché de Mong Kok, une nuit de neige. Ga La Uncle s’y cache quelque part.', him: 'Ga La Uncle', psst: 'psst…',
    won: 'WAH\u00a0! Comment tu m’as trouvé\u00a0?!', wonLine: 'Bon, d’accord. UN ticket. Un tirage.', wonAlt: 'Ga La Uncle, un vieux monsieur en bonnet de laine orange, un cure-dent à la bouche, crie de surprise.', draw: 'Tirer au sort', wonBag: 'Ici, c’est pour s’entraîner. Dans le jeu, vous le gardez.', again: 'Le chercher encore', odds: 'Les tickets ne sont pas à vendre. Six sur dix donnent 50 pièces.',
    prizes: '50 pièces|Boulettes de poisson au curry|Thé glacé au citron|Thé au lait de Hong Kong|Brioche ananas au beurre|Gaufre à bulles|Pudding aux haricots rouges|Marrons grillés|Chocolat chaud|Churros|Barbe à papa|Dix appâts|Vingt boules de neige|Cinq cierges magiques|Un cure-dent|Sac rouge, blanc et bleu|Tongs|Mug en émail|Cuiseur à riz|Thermos rouge|Calendrier aux poissons rouges|Une ampoule|Vieille radio|Tabouret rouge en plastique|Le chat du marché|Maillot de Mong Kok, numéro 10|Sa pancarte «\u00a0trois pour 50\u00a0$\u00a0»|Porte-clés mahjong|Son débardeur blanc|Son micro-casque|Le geste «\u00a0GA LA\u00a0!\u00a0»|Le geste «\u00a0je te l’avais dit\u00a0»|Son fauteuil de jeu|Son bonnet|La culbute avec la chaise|Son enseigne au néon|Trottinette rouge, blanche et bleue|Une journée de taxi gratuit|Le titre «\u00a0Filleul de Ga La\u00a0»|Celui-ci, on ne peut pas vous dire ce que c’est.'
  }
};
const LANG = WORDS[document.documentElement.lang] ? document.documentElement.lang : 'en', T = WORDS[LANG];

const root = document.documentElement, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const HERE = document.currentScript && document.currentScript.src || location.href;                       // the files lie next to this script, whatever the page's folder

// the language menu: closes on a click outside and on Escape, and remembers the choice for the other pages
const menu = $('.lang');
if (menu) { addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-lang]'); if (a) try { localStorage.setItem('lmv_lang', a.dataset.lang); } catch (_) {} if (!menu.contains(e.target) || a) menu.open = false; }); addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } }); }

/* ---------------------------------------------------------------- sign-up
   The same contract as the live site: POST /api/prereg {email, lang, news, website, src} -> {ok, already} or {err: 'email' | 'wait' | ...} */
const PREVIEW = root.hasAttribute('data-preview');
let API = 'https://play.letsmeetverse.com';
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) { const a = new URLSearchParams(location.search).get('api'); if (a && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(a)) API = a; }
// Only put a short campaign tag in the existing signup field. Never send the full query. Without a tag: which form it was.
const signupSource = form => {
  const own = form.closest('.gift') ? 'popup' : 'site';
  const query = new URLSearchParams(location.search);
  const tags = query.getAll(query.has('src') ? 'src' : 'utm_source');
  if (tags.length !== 1) return own;
  const tag = tags[0];
  return /^[A-Za-z0-9][A-Za-z0-9_-]{0,23}$/.test(tag) && /[A-Za-z]/.test(tag) &&
    !/(?:[0-9][_-]*){9}/.test(tag) ? tag : own;
};
let onJoin = () => {};
// two forms, one way in: the one at the end of the page and the one in the gift window
const sign = form => {
  const mail = $('[type=email]', form), msg = $('.msg', form), send = $('button', form);
  const tell = (key, kind) => { msg.textContent = T[key]; msg.className = 'msg' + (kind ? ' ' + kind : ''); };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const email = mail.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { mail.setAttribute('aria-invalid', 'true'); mail.focus(); return tell('bad', 'bad'); }
    mail.removeAttribute('aria-invalid');
    if (PREVIEW) { tell('preview', 'try'); onJoin(); return; }
    send.disabled = true; tell('sending');
    let j = {};
    try {
      const r = await fetch(API + '/api/prereg', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, lang: LANG === 'zh-Hans' ? 'zh' : LANG, news: !!form.elements.news?.checked, website: form.elements.website.value, src: signupSource(form) }) });
      j = await r.json().catch(() => ({}));
    } catch (_) { j = {}; }
    if (j.ok) { form.classList.add('ok'); tell(GIFT ? j.already ? 'giftAlready' : 'giftDone' : j.already ? 'already' : 'done', 'ok'); try { localStorage.setItem('lmv_prereg', '1'); } catch (_) {} onJoin(); }
    else { send.disabled = false; tell(j.err === 'email' ? 'bad' : j.err === 'wait' ? 'wait' : 'net', 'bad'); }
  });
  mail.addEventListener('input', () => mail.removeAttribute('aria-invalid'));
};

/* ---------------------------------------------------------------- the gift
   Signed up before 15 January 2027, Los Angeles time: a glass skateboard. On that day every trace of it leaves the page by itself.
   The window opens two seconds after the page, once per tab; not for people who signed up in this browser or came straight for the form. */
const GIFT = Date.now() < Date.UTC(2027, 0, 15, 8), gift = $('.gift');
const kept = (box, key) => { try { return window[box].getItem(key); } catch (_) { return null; } };
if (GIFT) {
  root.classList.add('gifting');
  if (gift.showModal && location.hash !== '#signup' && !kept('localStorage', 'lmv_prereg') && !kept('sessionStorage', 'lmv_gift')) {
    const pic = $('img', gift); pic.loading = 'eager';
    setTimeout(async () => {
      await Promise.race([pic.decode().catch(() => {}), new Promise(r => setTimeout(r, 1500))]);
      if (!/^(INPUT|SUMMARY)$/.test(document.activeElement.tagName)) { gift.showModal(); film(); }      // never over somebody who is typing or choosing a language
    }, 2000);
  }
  // four seconds that never end, over the still; only once the window is there, and not where data or motion are to be spared
  const film = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
    const v = $('video', gift); v.src = `/assets/home/gift/glass${matchMedia('(max-aspect-ratio: 85/100)').matches ? '-tall' : ''}.mp4`;
    v.addEventListener('playing', () => v.classList.add('plays'), { once: true }); v.play().catch(() => {});
  };
  gift.addEventListener('click', e => { if (e.target === gift) gift.close(); });
  gift.addEventListener('close', () => { $('video', gift).pause(); try { sessionStorage.setItem('lmv_gift', '1'); } catch (_) {} });
}
$$('form.sign').forEach(sign);

/* ---------------------------------------------------------------- Ga La Uncle hides in the picture of the market street, somewhere else every time.
   Found: one ticket, one draw out of fifty, with the odds of the game (kept in PRIZES.json there). Only practice: nothing is sent or saved. */
const find = $('.find');
{
  // the pictures of him are cut out of the same view, [left, top, width, height] in percent of it: assets/home/uncle/wide-1.webp ... (made by tools/uncle.py)
  const SPOTS = /*spots*/{wide: [[33.33, 63.06, 3.65, 8.15], [53.75, 63.89, 3.33, 7.31], [3.75, 58.98, 5.05, 11.67], [66.3, 51.39, 3.65, 7.04], [83.59, 45.28, 4.22, 9.81]], tall: [[15.74, 67.19, 6.3, 4.53], [57.5, 67.5, 5.93, 4.11], [81.02, 59.48, 6.3, 4.06], [86.2, 70.89, 5.46, 4.27]]}/*spots*/;
  const ODDS = [6000, ...Array(14).fill(200), ...Array(13).fill(50), ...Array(5).fill(25), ...Array(6).fill(15), 10], NAMES = T.prizes.split('|');      // in the order of the pictures in prizes.webp
  const box = $('.scene', find), him = $('.him', find), won = $('.won'), ticket = $('.ticket', won), prize = $('.prize', won), strip = $('.reel div', won), got = $('.got', won), then = $('.then', won);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, upright = matchMedia('(max-aspect-ratio: 85/100)'), voice = {};
  let at = -1, hint = 0, view = false;
  const say = name => { const a = voice[name] ||= new Audio(`/assets/home/uncle/${name}-${LANG === 'zh-Hant' ? 'hk' : 'en'}.m4a`); a.volume = .8; a.currentTime = 0; a.play().catch(() => {}); };
  const hide = () => {
    const kind = upright.matches ? 'tall' : 'wide', all = SPOTS[kind], b = box.getBoundingClientRect(), f = find.getBoundingClientRect(), t = $('.tell', find).getBoundingClientRect();
    // only where the screen shows him whole and the words do not stand on him
    const fits = ([x, y, w, h]) => { const l = b.left + b.width * x / 100, u = b.top + b.height * y / 100, r = l + b.width * w / 100, d = u + b.height * h / 100; return l > f.left + 8 && r < f.right - 8 && u > f.top + 70 && d < f.bottom - 8 && (r < t.left || l > t.right || d < t.top || u > t.bottom); };
    const free = all.map((_, i) => i).filter(i => i !== at && fits(all[i])); if (!free.length) return;
    at = free[Math.floor(Math.random() * free.length)];
    ['left', 'top', 'width', 'height'].forEach((k, i) => { him.style[k] = all[at][i] + '%'; }); $('img', him).src = `/assets/home/uncle/${kind}-${at + 1}.webp`;
    him.classList.add('there'); wait();
  };
  const wait = () => { clearTimeout(hint); find.classList.remove('psst'); if (view) hint = setTimeout(() => find.classList.add('psst'), 9000); };      // he cannot keep quiet for long
  new IntersectionObserver(e => { if (e[0].isIntersecting && at < 0) hide(); }, { rootMargin: '60%' }).observe(find);
  new IntersectionObserver(e => { view = e[0].isIntersecting; wait(); }, { threshold: .6 }).observe(find);
  upright.addEventListener('change', () => { if (at >= 0) { at = -1; hide(); } });
  // the visitor's light
  find.addEventListener('pointermove', e => { const r = find.getBoundingClientRect(); find.style.setProperty('--x', e.clientX - r.left + 'px'); find.style.setProperty('--y', e.clientY - r.top + 'px'); find.classList.toggle('lit', e.pointerType !== 'touch'); }, { passive: true });
  const cell = i => `<i style="background-position:${i % 8 / 7 * 100}% ${Math.floor(i / 8) / 4 * 100}%"></i>`;
  him.addEventListener('click', () => {
    clearTimeout(hint); ticket.hidden = false; ticket.classList.remove('torn'); prize.hidden = then.hidden = true; got.textContent = ''; strip.style.transition = 'none'; strip.style.transform = ''; say('found'); won.showModal();
  });
  const draw = () => { let r = Math.random() * ODDS.reduce((a, b) => a + b), i = 0; while ((r -= ODDS[i]) >= 0) i++; return i; };
  ticket.addEventListener('click', () => {
    if (ticket.classList.contains('torn')) return; ticket.classList.add('torn');
    const i = draw(), n = calm ? 0 : 13, run = Array.from({ length: n }, () => Math.floor(Math.random() * 39)); strip.innerHTML = [...run, i].map(cell).join('');
    const end = () => { got.textContent = NAMES[i]; then.hidden = false; prize.classList.add('won-it'); say('keep'); };
    setTimeout(() => {
      ticket.hidden = true; prize.hidden = false; prize.classList.remove('won-it'); strip.getBoundingClientRect();
      strip.style.transition = `transform ${calm ? 0 : 2.4}s cubic-bezier(.13,.72,.16,1)`; strip.style.transform = `translateY(${-100 * n / (n + 1)}%)`; setTimeout(end, calm ? 0 : 2300);
    }, calm ? 0 : 520);
  });
  $('.more', won).addEventListener('click', () => won.close());
  $('.then .go', won).addEventListener('click', () => { won.close(); say('sign'); });
  won.addEventListener('click', e => { if (e.target === won) won.close(); });
  won.addEventListener('close', () => ticket.hidden ? hide() : wait());      // the ticket is used: he moves on
}

/* ---------------------------------------------------------------- helpers and page parts */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t, step = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const KM = 11654;                                          // Sai Yeung Choi Street South to Santa Monica Pier, WGS84
const nf = new Intl.NumberFormat(LANG);
const far = km => km >= 10 ? `${nf.format(Math.round(km))} ${T.km}` : km >= 1 ? `${nf.format(Math.round(km * 10) / 10)} ${T.km}` : `${nf.format(Math.round(km * 1000))} ${T.m}`;
const hero = $('.hero'), kmBox = $('.km'), kmText = $('.km b'), meet = $$('.meet b'), who = $$('.who'), say = $('.say'), pull = $('.pull'), what = $('.what');
const places = $('.places'), sm = $('.place.sm'), mk = $('.place.mk'), world = $('.world'), rise = $('.rise'), under = $('.under'), pins = $$('.pin'), joinIn = $('.join .in'), ring = $('.ring');
const clocks = () => { ['Asia/Hong_Kong', 'America/Los_Angeles'].forEach((z, i) => { $('time', who[i]).textContent = new Intl.DateTimeFormat(LANG === 'en' ? 'en-US' : LANG, { hour: 'numeric', minute: '2-digit', timeZone: z }).format(new Date()); }); };
clocks(); setInterval(clocks, 10000);
const beads = [], svg = $('svg', ring);
for (let i = 0; i < 96; i++) { const a = i / 96 * 6.28318531 - 1.57079633, c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('cx', (92 * Math.cos(a)).toFixed(2)); c.setAttribute('cy', (92 * Math.sin(a)).toFixed(2)); c.setAttribute('r', 1.6); svg.appendChild(c); beads.push(c); }
const wall = $('.wall'), wins = $$('.win', wall), panes = $$('.pane', wall); if (!still) wall.classList.add('fly');
const flat = () => { root.classList.remove('loading'); root.classList.add('flat', 'ready'); wall.classList.remove('fly'); panes.forEach(p => { p.style.transform = ''; }); };   // no WebGL, or no dots: still pictures, same words

// the bar steps aside on the way down and comes back on the way up
let lastY = scrollY; addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - lastY) > 6 || y < 40) { $('.bar').classList.toggle('away', y > lastY && y > 120); lastY = y; } }, { passive: true });

/* ---------------------------------------------------------------- WebGL */
const canvas = $('#dots');
let gl = null; try { gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' }); } catch (_) {}
if (!gl) return flat();
const NIGHT = [0x12 / 255, 0x10 / 255, 0x26 / 255], BLUE = [.60, .69, 1], DUSK = [1, .64, .44];

const program = (vs, fs) => {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, '#version 300 es\nprecision highp float; precision highp int;\n' + s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = gl.getUniformLocation(p, a); }
  return { p, u };
};
// scene units are CSS pixels, the origin is the middle of the screen, the camera stands uD in front of it
const VIEW = `
uniform vec2 uView; uniform float uD,uT,uDpr,uOff;
vec4 proj(vec3 w){ w.y+=uOff; float z=uD-w.z; return vec4(w.xy/uView*uD,(z-uD)*.4/uD*z,z); }
float hash(float n){ return fract(sin(n*12.9898)*43758.5453); }`;
const DOT = `in vec4 vC; out vec4 o; void main(){ vec2 q=gl_PointCoord-.5; float r=dot(q,q); if(r>.25) discard; o=vec4(vC.rgb*exp(-vC.a*r),0.); }`;
const BODY = `
uniform vec3 uAt; uniform float uS,uYaw,uLean,uA; uniform vec3 uHead;     // head centre (px), px per metre, turn of the body, lean, assembled 0..1, turn of the head
vec3 oct(vec2 e){ vec3 v=vec3(e,1.-abs(e.x)-abs(e.y)); if(v.z<0.) v.xy=(1.-abs(v.yx))*vec2(v.x>=0.?1.:-1.,v.y>=0.?1.:-1.); return normalize(v); }
mat3 ry(float a){ float c=cos(a),s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
mat3 rz(float a){ float c=cos(a),s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }
void pose(inout vec3 p,inout vec3 n){
  float w=smoothstep(-.30,-.065,p.y); mat3 R=ry(uHead.x*w)*rx(uHead.y*w)*rz(uHead.z*w); vec3 v=vec3(0.,-.110,-.022);
  p=R*(p-v)+v; n=R*n; p.z+=uLean*min(p.y+.10,0.); mat3 Y=ry(uYaw); p=Y*p; n=Y*n; }`;

const pSolid = program(VIEW + BODY + `
layout(location=0) in vec3 aP; layout(location=1) in vec2 aN; out vec3 vN; out float vY;
void main(){ vec3 p=aP*1.3,n=oct(aN); vY=p.y; p-=n*(1.-uA)*.06; pose(p,n); vN=n; gl_Position=proj(uAt+p*uS); }`, `
in vec3 vN; in float vY; out vec4 o; uniform vec3 uNight,uInk; uniform vec2 uFade; uniform float uA,uGone;
void main(){ vec3 n=normalize(vN); float a=smoothstep(.0,.20,abs(n.z))*smoothstep(uFade.y,uFade.x,vY)*smoothstep(.55,1.,uA)*uGone; if(a<.02) discard;
  float k=.02+.045*max(dot(n,normalize(vec3(-.3,.75,.55))),0.); o=vec4((uNight+uInk*k*.55)*a,a); }`);

const pFig = program(VIEW + BODY + `
layout(location=0) in vec3 aP; layout(location=1) in vec2 aN; layout(location=2) in uvec2 aQ;
uniform vec3 uInk,uOther,uLight,uMid,uKey,uRing; uniform float uDot,uShine,uSide,uMidI,uLightI,uGone; uniform vec2 uFade; out vec4 vC;
void main(){
  float id=float(gl_VertexID), r1=fract(id*.6180339887), r2=hash(id+.5); int part=int(aQ.x&7u); float rel=float(aQ.x>>3u)/15.5-1., ao=float(aQ.y)/255.;
  vec3 p=aP*1.3, n=oct(aN); float y0=p.y; bool hair=part==1||part==7;
  p+=n*sin(uT*1.2+r2*60.)*.0006; if(hair) p.x+=sin(uT*.7+p.y*13.)*.0034*smoothstep(-.10,-.38,p.y); if(part==6) p.x+=sin(uT*.9+p.y*20.)*.003;
  pose(p,n); vec3 home=uAt+p*uS;
  // entrance: the ring opens, its left half becomes her, its right half him
  float t=clamp((uA-r1*.45)/.55,0.,1.), e=t<.5?4.*t*t*t:1.-pow(-2.*t+2.,3.)*.5, a=1.5708+uSide*r1*3.14159;
  vec3 from=vec3(uRing.xy+uRing.z*(1.+(r2-.5)*.06)*vec2(cos(a),sin(a)),0.);
  vec3 g=mix(from,home,e)+vec3(sin(r1*40.+uT*.3),cos(r1*31.),.9+r2*1.4)*sin(e*3.14159)*uDot*44.;
  g+=vec3(-uSide*(.2+r2),.6+r1,.8*r2)*(1.-uGone)*(1.-uGone)*uDot*420.*r2;
  // light, distances in metres
  float face=n.z, rim=pow(1.-abs(face),2.6), shade=.30+.70*ao;
  vec3 L=(uLight-g)/uS; float lit=max(dot(n,normalize(L))*.9+.1,0.)/(1.+dot(L,L)*20.)*uLightI;
  vec3 M=(uMid-g)/uS; float mid=max(dot(n,normalize(M))*.88+.12,0.)/(1.+dot(M,M)*5.)*uMidI;
  float key=max(dot(n,normalize(uKey)),0.), line=rel>0.?1.+rel*.85:1.+rel*.55;
  float mat= part==0?1.12 : hair?1.: part==2?1. : part==3?.94 : part==4?.8 : 1.02;
  float snow=smoothstep(.55,.95,n.y)*step(.5,float(part))*step(.94,r2);
  float tw=pow(max(0.,sin(uT*.9+r1*628.)),60.)*step(.86,r2)*step(.25,n.y)*step(.5,float(part));
  float band=(g.y-g.x*.5)/uDot-uShine, shine=exp(-band*band/7000.);
  float cut=smoothstep(uFade.y,uFade.x,y0+(r1-.5)*.10), back=smoothstep(-.14,.08,face);
  vec3 c=uInk*(.15+key*.86+rim*.50)*line*mat*shade + uOther*mid*1.35*line*mat*shade + vec3(1.,.97,.94)*(lit*2.3*line*shade+shine*.9) + vec3(.94,.96,1.)*(snow*.55*shade+tw*1.5);
  c*=(.84+r2*.34)*mix(1.,cut*back,e)*mix(.75,1.,e)*uGone;
  float s=uDot*(1.22+r2*r2*r2*1.35)*(1.+shine*.35+tw*.8+snow*.25), px=max(s*uDpr*uD/(uD-g.z),1.4); c*=min(1.,pow(s*uDpr/px,2.));
  gl_Position=proj(g); gl_PointSize=px; vC=vec4(c,9.);
}`, DOT);

// the Earth is drawn like the people: many fine dots on coasts and clouds, few on open water
const pGlobe = program(VIEW + `
layout(location=0) in vec4 aP;                            // direction, then 0 sea, 1 land, 1.3 coast, 2..3 a light and when it goes on
uniform mat3 uR; uniform vec3 uC,uInkL,uInkR; uniform float uRad,uDot,uLights,uOn,uDim; out vec4 vC;
float h3(vec3 p){ p=fract(p*.3183099+.1)*17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float cloud(vec3 d){ float a=uT*.0045, ca=cos(a), sa=sin(a); d.xz=vec2(d.x*ca-d.z*sa,d.x*sa+d.z*ca); vec3 q=d*vec3(2.1,3.6,2.1)+20.; q+=1.5*(vec3(vn(q*1.2+3.1),vn(q*1.2+17.7),vn(q*1.2+31.3))-.5); return smoothstep(.47,.76,vn(q*1.7)*.48+vn(q*3.7+5.)*.27+vn(q*7.9+9.)*.16+vn(q*16.+2.)*.09); }
void main(){
  vec3 n=uR*aP.xyz; float k=aP.w; gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=1.; vC=vec4(0.); if(n.z<=0.) return;
  uint h=uint(gl_VertexID); h=(h^61u)^(h>>16u); h*=9u; h^=h>>4u; h*=0x27d4eb2du; h^=h>>15u; float r=float(h&0xffffu)/65535., r2=float(h>>16u)/65535.;
  float front=smoothstep(.0,.13,n.z), rim=pow(1.-n.z,3.2), sun=.44+.56*smoothstep(-.60,.90,n.y*.88+n.z*.26); vec3 ink=mix(uInkL,uInkR,smoothstep(-.85,.85,n.x)), c; float s;
  if(k<1.5){ float land=step(.5,k), coast=step(1.2,k), cl=cloud(aP.xyz), tl=(land*(.66+.40*coast)+.022)*(1.-.5*cl)*sun, tc=cl*.86*sun, tone=max(max(tl,tc),rim*.66*sun); if(r>tone*1.35) return;
    if(tc>tl){ c=mix(ink,vec3(.92,.94,1.),.5)*(.20+.44*tone+rim*.3)*(.7+.5*r2); s=uDot*(.92+.35*r2); }          // clouds: fine mist
    else { c=ink*(.56+.66*tone+rim*.35)*(.75+.5*r2); s=uDot*(1.16+.42*coast+r2*r2*r2*.8); } }
  else { float on=smoothstep(k-2.,k-1.95,uLights), pop=on*(1.-smoothstep(k-1.94,k-1.80,uLights)); c=mix(vec3(1.,.74,.48),vec3(1.,.93,.86),r)*on*(.95+.25*sin(uT*1.3+r*40.)+pop); s=uDot*(3.8+r*r*5.5+pop*5.); }
  float px=max(s*uDpr,1.3); c*=min(1.,pow(s*uDpr/px,2.))*front*uOn*mix(1.,.22+.78*smoothstep(.55,1.,length(n.xy)),uDim); gl_Position=proj(vec3(uC.xy+n.xy*uRad,uC.z)); gl_PointSize=px; vC=vec4(c,k>1.5?14.:9.); }`, DOT);

const pSnow = program(VIEW + `
layout(location=0) in vec4 aP; uniform float uOn,uWind; out vec4 vC;
void main(){ float z=aP.z, y=1.08-fract(aP.y+uT*(.014+.034*z)*(.75+aP.w*.5))*1.16, x=fract(aP.x+uT*.004*(z-.3)+uWind)*1.16-.08+sin(uT*.24+aP.w*40.)*.008;
  float far=step(z,.90), b=(.06+z*z*.50)*mix(.42,1.,far)*uOn, s=1.3+z*z*4.2+(1.-far)*(5.+aP.w*9.); gl_Position=vec4(x*2.-1.,y*2.-1.,-.2,1.); gl_PointSize=max(s*uDpr,1.3); vC=vec4(vec3(.96,.97,1.)*b,z>.90?13.:9.); }`, DOT);

const pDrift = program(VIEW + BODY + `
uniform vec3 uAt2,uHead2,uInk,uOther; uniform float uYaw2,uDot,uOn,uBow; out vec4 vC;
layout(location=0) in vec3 aP; layout(location=1) in vec3 aE; layout(location=2) in float aR;
vec3 there(vec3 p,vec3 h,float yaw,vec3 at){ float w=smoothstep(-.30,-.065,p.y); mat3 R=ry(h.x*w)*rx(h.y*w); vec3 v=vec3(0.,-.110,-.022); p=R*(p-v)+v; p.z+=uLean*min(p.y+.10,0.); return at+ry(yaw)*p*uS; }
void main(){ float r=hash(aR*771.), t=fract(uT*(.035+.03*r)+aR), e=t*t*(3.-2.*t); vec3 a=there(aP,uHead,uYaw,uAt), b=there(aE,uHead2,uYaw2,uAt2); vec3 g=mix(a,b,e); float up=sin(t*3.14159);
  g.y+=up*uBow*(.35+r)*(r>.5?1.:.55); g+=vec3(sin(uT*.5+aR*50.)*.6,sin(uT*.7+aR*90.),.4+r)*up*uDot*16.; vec3 c=mix(uInk,uOther,smoothstep(.25,.8,t))*up*uOn*(.55+.6*r); float s=uDot*(1.3+r*1.7), px=max(s*uDpr*uD/(uD-g.z),1.3); gl_Position=proj(g); gl_PointSize=px; vC=vec4(c*min(1.,pow(s*uDpr/px,2.)),9.); }`, DOT);

// free dots, filled on the processor: the visitor's light, the ring round the sign-up, a message on its way, the fireworks
const pFree = program(VIEW + `
layout(location=0) in vec4 aP; layout(location=1) in vec4 aC; out vec4 vC; void main(){ gl_Position=proj(aP.xyz); gl_PointSize=max(aP.w*uDpr,1.3); vC=aC; }`, DOT);

// night with holes: a real place shows through dots that grow until the picture is whole. And the Earth as a dark disc in front of the words.
const pNight = program(`layout(location=0) in vec2 aP; uniform vec4 uBox; uniform vec2 uView; uniform float uOff; out vec2 vP; void main(){ vP=mix(uBox.xy,uBox.zw,aP); gl_Position=vec4((vP+vec2(0.,uOff))/uView,0.,1.); }`, `
in vec2 vP; out vec4 o; uniform vec3 uNight; uniform float uOpen,uCell,uMode,uFlip; uniform vec4 uDisc; uniform vec4 uBox;
void main(){
  if(uMode>1.5){ vec2 v=vP-uDisc.xy; float d=length(v), R=uDisc.z, e=(d-R)/R, up=v.y/max(d,1.); vec3 ink=mix(vec3(.44,.52,1.),vec3(1.,.58,.38),smoothstep(-.8,.8,v.x/max(d,1.)));   // the air round the Earth
    float l=e>0.?.62*exp(-e*34.)+.20*exp(-e*8.):.40*exp(e*20.)+.13*exp(e*5.5); o=vec4(ink*l*(.16+.84*smoothstep(-.75,.95,up))*uOpen,0.); return; }
  if(uMode>.5){ vec2 v=vP-uDisc.xy; float d=length(v), a=1.-smoothstep(uDisc.z-1.2,uDisc.z+.4,d), g=clamp(1.-d/uDisc.z,0.,1.), up=v.y/max(d,1.), dawn=pow(max(up,0.),7.)*uDisc.w; vec3 ink=mix(vec3(.42,.46,.95),vec3(1.,.55,.36),v.x/uDisc.z*.9+.5);
    vec3 inside=uNight*(.70+.30*exp(-g*9.))+ink*(.10*exp(-g*26.)+dawn*(.34*exp(-g*90.)+.10*exp(-g*16.))), halo=ink*dawn*(.30*exp(-(d-uDisc.z)/26.)+.17*exp(-(d-uDisc.z)/120.)); o=vec4(mix(halo,inside*uOpen,a),a*uOpen); return; }
  float row=floor(vP.y/uCell/.866), odd=mod(row,2.)*.5; vec2 c=vec2(floor(vP.x/uCell+odd)+.5-odd,row*.866+.433)*uCell; float v=abs(uFlip-(vP.y-uBox.y)/(uBox.w-uBox.y)), k=clamp(uOpen*2.1-v*1.1,0.,1.), r=k*k*uCell*.70, a=smoothstep(r-.8,r+.8,distance(vP,c));
  if(k<=0.) a=1.; if(k>=1.) a=0.; o=vec4(uNight*a,a); }`);

/* ---------------------------------------------------------------- buffers */
const buffer = (data, use = gl.STATIC_DRAW, t = gl.ARRAY_BUFFER) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, data, use); return b; };
const layout = f => { const v = gl.createVertexArray(); gl.bindVertexArray(v); f(); gl.bindVertexArray(null); return v; };
const attr = (i, n, type, norm, stride, off) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, type, norm, stride, off); };
const S = {}, seed = (a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })(1231);
// dots.bin: 'LMV1', then for her and for him: dots, corners and triangles of the hiding solid; height and width of the land map; then the data in that order
const counts = b => { const h = new Uint32Array(b, 0, 9); return { ok: h[0] === 0x31564D4C, f: { n: h[1], sv: h[2], st: h[3] }, m: { n: h[4], sv: h[5], st: h[6] }, land: [h[7], h[8]] }; };
const build = buf => {
  const meta = counts(buf); if (!meta.ok) throw new Error('dots.bin'); let o = 36; const picks = {};
  for (const k of ['f', 'm']) {
    const m = meta[k], at = o, raw = new Uint8Array(buf, o, m.n * 10); o += m.n * 10; const sv = new Uint8Array(buf, o, m.sv * 8); o += m.sv * 8; const tri = new Uint8Array(buf, o, m.st * 6); o += m.st * 6; while (o % 4) o++;
    S[k] = { n: m.n, nt: m.st * 3,
      dots: layout(() => { buffer(raw); attr(0, 3, gl.SHORT, true, 10, 0); attr(1, 2, gl.BYTE, true, 10, 6); gl.enableVertexAttribArray(2); gl.vertexAttribIPointer(2, 2, gl.UNSIGNED_BYTE, 10, 8); }),
      solid: layout(() => { buffer(sv); attr(0, 3, gl.SHORT, true, 8, 0); attr(1, 2, gl.BYTE, true, 8, 6); buffer(tri, gl.STATIC_DRAW, gl.ELEMENT_ARRAY_BUFFER); }) };
    // where drifting dots leave and arrive: the side that faces the other
    const dv = new DataView(buf, at, m.n * 10), list = []; for (let i = 0; i < m.n && list.length < 2600; i++) { const z = dv.getInt16(i * 10 + 4, true) / 32767 * 1.3, y = dv.getInt16(i * 10 + 2, true) / 32767 * 1.3; if (z > .035 && y > -.42) list.push([dv.getInt16(i * 10, true) / 32767 * 1.3, y, z]); } picks[k] = list;
  }
  const N = Math.min(picks.f.length, picks.m.length, 1500), d = [[], []]; for (let i = 0; i < N; i++) d[i % 2].push(...(i % 2 ? picks.m : picks.f)[i], ...(i % 2 ? picks.f : picks.m)[(i * 7) % N], seed());
  S.drift = d.map(a => ({ n: a.length / 7, v: layout(() => { buffer(new Float32Array(a)); attr(0, 3, gl.FLOAT, false, 28, 0); attr(1, 3, gl.FLOAT, false, 28, 12); attr(2, 1, gl.FLOAT, false, 28, 24); }) }));
  // the Earth: evenly spread dots, a little loosened; land and coast from a one-bit map; the order is mixed so that any first part of them is spread evenly too
  const [h, w] = meta.land, bits = new Uint8Array(buf, o, h * w), cols = w * 8, at = (u, v) => { u = (u + cols) % cols; v = clamp(v, 0, h - 1); return bits[v * w + (u >> 3)] >> (7 - (u & 7)) & 1; };
  const M = V.tall ? 100000 : 220000, G = Math.PI * (3 - Math.sqrt(5)), loose = 1.1 / Math.sqrt(M), dots = new Float32Array(M * 4), order = new Uint32Array(M), land = [], coast = [];
  for (let i = 0; i < M; i++) { const j = Math.floor(seed() * (i + 1)); order[i] = order[j]; order[j] = i; }
  for (let j = 0; j < M; j++) {
    const i = order[j], y0 = 1 - 2 * (i + .5) / M, r = Math.sqrt(1 - y0 * y0), a = i * G; let x = Math.cos(a) * r + (seed() - .5) * loose * 2, y = y0 + (seed() - .5) * loose * 2, z = Math.sin(a) * r + (seed() - .5) * loose * 2; const l = 1 / Math.sqrt(x * x + y * y + z * z); x *= l; y *= l; z *= l;
    const lat = Math.asin(y), u = Math.floor((Math.atan2(x, z) / 6.28318531 + .5) * cols), v = Math.floor((.5 - lat / Math.PI) * h), on = at(u, v), q = Math.max(1, Math.round(1.4 / Math.max(.2, Math.cos(lat)))), edge = on && !(at(u - q, v) && at(u + q, v) && at(u, v - 1) && at(u, v + 1));
    const o4 = j * 4; dots[o4] = x; dots[o4 + 1] = y; dots[o4 + 2] = z; dots[o4 + 3] = edge ? 1.3 : on; if (on && Math.abs(lat) < 1.02 && j < 60000) (edge ? coast : land).push([x, y, z]);
  }
  const li = []; for (let i = 0; i < 5000 && li.length < 620; i++) { const from = i % 5 < 2 ? coast : land, p = from[Math.floor(seed() * from.length)]; if (li.every(q => p[0] * q[0] + p[1] * q[1] + p[2] * q[2] < .9984)) li.push(p); }
  const pts = new Float32Array(li.length * 4 + dots.length); li.forEach((p, i) => pts.set([...p, 2.12 + .80 * Math.pow(i / li.length, .8)], i * 4)); pts.set(dots, li.length * 4); S.earth = pts.length / 4;
  S.lights = li.length; S.globe = layout(() => { buffer(pts); attr(0, 4, gl.FLOAT, false, 16, 0); });
};
S.flakes = 1300; S.snow = layout(() => { const a = new Float32Array(S.flakes * 4); for (let i = 0; i < a.length; i++) a[i] = seed(); buffer(a); attr(0, 4, gl.FLOAT, false, 16, 0); });
S.quad = layout(() => { buffer(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])); attr(0, 2, gl.FLOAT, false, 8, 0); });
const FREE = 6000, F = new Float32Array(FREE * 8); let fn = 0, fb; S.free = layout(() => { fb = buffer(F.byteLength, gl.DYNAMIC_DRAW); attr(0, 4, gl.FLOAT, false, 32, 0); attr(1, 4, gl.FLOAT, false, 32, 16); });
const put = (x, y, z, s, r, g, b, a = 9) => { if (fn < FREE) F.set([x, y, z, s, r, g, b, a], fn++ * 8); };

/* ---------------------------------------------------------------- the two places on the Earth */
const dir = (lat, lon) => { const a = lat * Math.PI / 180, b = lon * Math.PI / 180; return [Math.sin(b) * Math.cos(a), Math.sin(a), Math.cos(b) * Math.cos(a)]; };
const HK = dir(22.3193, 114.1707), LA = dir(34.0083, -118.4988);
const slerp = (a, b, t) => { const w = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]), s = Math.sin(w), p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s; return [0, 1, 2].map(i => a[i] * p + b[i] * q); };
const spin = (lon, lat) => { const a = -lon * Math.PI / 180, b = lat * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b); return [ca, sb * sa, -cb * sa, 0, cb, sb, sa, -sb * ca, cb * ca]; };   // turns lon/lat to the front (column major)
const turned = (m, p) => [m[0] * p[0] + m[3] * p[1] + m[6] * p[2], m[1] * p[0] + m[4] * p[1] + m[7] * p[2], m[2] * p[0] + m[5] * p[1] + m[8] * p[2]];

/* ---------------------------------------------------------------- the view */
let V = { W: 1, H: 1, D: 1, dpr: 1 }, quality = 1, share = 1;
const size = () => { const w = root.clientWidth, h = $('.stage').clientHeight, c = Math.max(h, canvas.clientHeight), d = Math.min(devicePixelRatio || 1, 2) * quality; V = { W: w, H: h, C: c, D: h / 2 / Math.tan(13 * Math.PI / 180), dpr: d, tall: w / h < .85 }; const cw = Math.round(w * d), ch = Math.round(c * d); if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; } gl.viewport(0, 0, cw, ch); };
// where the two stand: n = 0 far apart, 1 face to face
const GAP = .235, REACH = .112;
const stand = n => {
  const { W: w, H: h, tall } = V;
  const s0 = tall ? Math.min(h * .50, w * 1.12) : h * .62, s1 = tall ? w * 1.50 : Math.min(h * 1.07, w * .92), s = mix(s0, s1, n);
  const x0 = tall ? w * .345 : Math.min(w * .338, h * 1.02), x1 = (GAP / 2 + REACH) * s1, x = mix(x0, x1, n), eye = tall ? mix(h * .44, h * .45, n) : mix(h * .345, h * .40, n), d = mix(.050, .046, n) * s;
  return { s, eye: h / 2 - eye, a: [-x, h / 2 - eye - d, 0], b: [x, h / 2 - eye + d, 0], gap: 2 * (x - REACH * s), n };
};
const st = { A: still ? 1 : 0, t: 0, dt: 0, p: 0, light: [0, 0, 0], ha: [0, 0], hb: [0, 0] };
let pointer = null, touchT = 0, t0 = 0, last = 0, sparks = [];
const use = q => { gl.useProgram(q.p); const u = q.u; if (u.uView) gl.uniform2f(u.uView, V.W / 2, V.C / 2); if (u.uOff) gl.uniform1f(u.uOff, (V.C - V.H) / 2); if (u.uD) gl.uniform1f(u.uD, V.D); if (u.uT) gl.uniform1f(u.uT, still ? 3 : st.t); if (u.uDpr) gl.uniform1f(u.uDpr, V.dpr); return u; };
const over = () => { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); }, add = () => { gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE); };
const ease = r => still ? 1 : 1 - Math.exp(-st.dt * r);
const box = e => { const r = e.getBoundingClientRect(); return { top: r.top, h: r.height, bottom: r.bottom }; };

const people = (L, up, gone, n) => {
  const unit = V.H / 900, dot = Math.pow(L.s / (V.H * 1.07), .62) * unit * (V.tall ? .82 : 1), sT = (st.t - 2.34) / 2.2, shine = still || sT < 0 || sT > 1 ? 1e4 : mix(-V.W * .8, V.W * .8, 1 - (1 - sT) ** 2) / dot;
  const turn = mix(.66, 1.08, n), face = mix(.36, .30, n), hA = [face + st.ha[0], mix(.02, -.13, n) + st.ha[1], mix(.03, -.05, n)], hB = [-face + st.hb[0], mix(.03, .15, n) + st.hb[1], mix(-.02, -.05, n)];
  const A = [L.a[0], L.a[1] + up, 0], B = [L.b[0], L.b[1] + up, 0], lean = mix(0, .10, n), f = step(.25, 1, n), fade = [mix(-.74, -.24, f), mix(-1.02, -.44, f)], mid = [0, L.eye + up - .02 * L.s, .05 * L.s];
  const two = [['f', A, turn, hA, 1, BLUE, DUSK], ['m', B, -turn, hB, -1, DUSK, BLUE]];
  const pose = (u, at, yaw, h) => { gl.uniform3fv(u.uAt, at); gl.uniform1f(u.uS, L.s); gl.uniform1f(u.uYaw, yaw); gl.uniform3fv(u.uHead, h); gl.uniform1f(u.uLean, lean); if (u.uA) gl.uniform1f(u.uA, st.A); };
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true);
  if (st.A > .3) { over(); const u = use(pSolid); gl.uniform3fv(u.uNight, NIGHT); gl.uniform1f(u.uGone, gone * gone); gl.uniform2fv(u.uFade, fade); for (const [k, at, yaw, h, , ink] of two) { pose(u, at, yaw, h); gl.uniform3fv(u.uInk, ink); gl.bindVertexArray(S[k].solid); gl.drawElements(gl.TRIANGLES, S[k].nt, gl.UNSIGNED_SHORT, 0); } }
  gl.depthMask(false); add(); const u = use(pFig);
  gl.uniform3fv(u.uLight, st.light); gl.uniform1f(u.uLightI, .92 * st.A); gl.uniform3fv(u.uMid, mid); gl.uniform1f(u.uMidI, mix(.95, 1.10, n)); gl.uniform1f(u.uDot, dot); gl.uniform1f(u.uShine, shine); gl.uniform2fv(u.uFade, fade); gl.uniform3f(u.uRing, 0, 0, 92); gl.uniform1f(u.uGone, gone);
  for (const [k, at, yaw, h, side, ink, other] of two) { pose(u, at, yaw, h); gl.uniform3fv(u.uInk, ink); gl.uniform3fv(u.uOther, other); gl.uniform1f(u.uSide, side); gl.uniform3f(u.uKey, -side * .66, .60, .34); gl.bindVertexArray(S[k].dots); gl.drawArrays(gl.POINTS, 0, Math.round(S[k].n * share)); }
  if (!still) { const u = use(pDrift); gl.uniform1f(u.uDot, dot); gl.uniform1f(u.uOn, step(.7, 1, st.A) * mix(.45, .95, n) * gone); gl.uniform1f(u.uBow, mix(.30, .055, n) * L.s);
    [[0, two[0], two[1]], [1, two[1], two[0]]].forEach(([i, a, b]) => { pose(u, a[1], a[2], a[3]); gl.uniform3fv(u.uAt2, b[1]); gl.uniform1f(u.uYaw2, b[2]); gl.uniform3fv(u.uHead2, b[3]); gl.uniform3fv(u.uInk, a[5]); gl.uniform3fv(u.uOther, b[5]); gl.bindVertexArray(S.drift[i].v); gl.drawArrays(gl.POINTS, 0, Math.round(S.drift[i].n * mix(.45, 1, n))); }); }
  gl.disable(gl.DEPTH_TEST);
};
const air = (y, r, on) => night(2, u => { gl.uniform4f(u.uDisc, 0, y, r, 0); gl.uniform1f(u.uOpen, on); }, [-r * 1.7, y - r * 1.7, r * 1.7, y + r * 1.7]);
const earth = (x, y, r, m, on, lights, dot, l, rr, dim = 0) => { add(); const u = use(pGlobe); gl.uniform1f(u.uDim, dim); gl.uniformMatrix3fv(u.uR, false, m); gl.uniform3f(u.uC, x, y, 0); gl.uniform1f(u.uRad, r); gl.uniform1f(u.uOn, on); gl.uniform1f(u.uLights, lights); gl.uniform1f(u.uDot, dot); gl.uniform3fv(u.uInkL, l); gl.uniform3fv(u.uInkR, rr); gl.bindVertexArray(S.globe); gl.drawArrays(gl.POINTS, S.lights, Math.round((S.earth - S.lights) * clamp((r / (V.H * .42)) ** 2, .22, 1) * share)); if (lights > 0) gl.drawArrays(gl.POINTS, 0, S.lights); };
const night = (mode, set, b) => { mode > 1 ? add() : over(); const u = use(pNight); gl.uniform1f(u.uMode, mode); gl.uniform3fv(u.uNight, NIGHT); set(u); gl.uniform4f(u.uBox, ...b); gl.bindVertexArray(S.quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };

/* ---- nine windows: the camera goes from one to the next, round the dark one in the middle, and then steps back.
   In units of one window: -.7 the question, 0 the first window, 8 the dark one, from 8.55 on it steps back. */
const AT = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [0, 1], [1, 1]], END = AT.length - 1, BASE = .6;      // a window is laid out at .6 of the screen: sharp when near, light when far
const reel = (k, on) => {
  let v = $('video', panes[k]), name = wins[k].dataset.film;
  if (!v) { if (!on || !name || navigator.connection?.saveData) return; v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.tabIndex = -1; v.setAttribute('aria-hidden', 'true'); v.src = `/assets/home/wall/${name}${V.tall ? '-tall' : ''}.mp4`; v.addEventListener('playing', () => v.classList.add('plays'), { once: true }); panes[k].append(v); }
  if (on === v.paused) on ? v.play().catch(() => {}) : v.pause();
};
const facade = (b, w, h) => {
  const q = clamp(-b.top / Math.max(1, b.h - h)) * (END + 2.3) - .7, i = clamp(Math.floor(q), 0, END), f = i < END ? step(.40, 1, q - i) : 0, out = step(END + .55, END + 1.25, q), [ax, ay] = AT[i], [bx, by] = AT[Math.min(i + 1, END)];
  const x = mix(ax, bx, f), y = mix(ay, by, f), z = mix(.9 - .27 * Math.sin(Math.PI * f), .326, out), gap = Math.max(5, w * .007), now = q < 0 ? -1 : out > .3 ? 9 : f > .55 ? i + 1 : f > .2 ? -1 : i;
  panes.forEach((p, k) => {
    p.style.transform = `translate(${(w / 2 + (AT[k][0] - x) * (w * z + gap) - w * z / 2).toFixed(1)}px,${(h / 2 + (AT[k][1] - y) * (h * z + gap) - h * z / 2).toFixed(1)}px) scale(${(z / BASE).toFixed(4)})`;
    const c = wins[k].classList; c.toggle('on', k < END && q > k - .25); c.toggle('now', k === now); reel(k, Math.abs(k - Math.min(q, END)) < (out > .1 ? 4.6 : 1.3) && q > k - 1.2);
  });
  wall.classList.toggle('asked', q > -.12); wall.classList.toggle('back', out > .62);
};

// the night over a picture opens in dots when it comes and closes in dots when it goes
const veil = (b, w, h) => {
  const open = still ? 1 : clamp(1 - b.top / h), shut = still ? 0 : clamp(1 - b.bottom / h);
  if (open < 1 || shut > 0) night(0, u => { gl.uniform1f(u.uCell, V.tall ? 17 : 22); gl.uniform1f(u.uFlip, open < 1 ? 0 : 1); gl.uniform1f(u.uOpen, open < 1 ? open * .92 : Math.max(0, 1 - shut * 1.6)); }, [-w / 2, h / 2 - Math.min(b.bottom, h), w / 2, h / 2 - Math.max(b.top, 0)]);
};

const frame = now => {
  const t = now / 1000, test = frame.test; st.dt = Math.min(.05, Math.max(0, t - last)); last = t; st.t = t - t0;
  if (test) { if (test.t != null) st.t = test.t; st.dt = 10; }
  st.A = still ? 1 : test && test.A != null ? test.A : clamp(st.t / 2.6);
  if (st.A > .55 && root.classList.contains('loading')) { root.classList.remove('loading'); root.classList.add('ready'); }
  const { W: w, H: h } = V, bh = box(hero), bp = box(places), bw = box(world), bj = box(joinIn);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.depthMask(true); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); fn = 0;

  // the visitor's light; without a pointer it wanders by itself
  const free = !pointer || (touchT && t - touchT > 1.6), goal = free ? [.26 * w * Math.sin(.37 * st.t + .4), h * (.10 + .13 * Math.cos(.29 * st.t)), .30 * h] : [pointer[0] - w / 2, h / 2 - pointer[1], .22 * h], kl = ease(5);
  for (let i = 0; i < 3; i++) st.light[i] += (goal[i] - st.light[i]) * kl;

  // ---- two people
  const span = Math.max(1, bh.h - h), raw = clamp(-bh.top / span), out = Math.max(0, -bh.top - span);
  if (bh.bottom > 0) {
    const goalP = still ? (raw < .42 ? 0 : 1) : clamp(raw / .60); st.p += (goalP - st.p) * ease(6.5); if (Math.abs(goalP - st.p) < .0005) st.p = goalP;
    const n = step(0, 1, st.p), L = stand(n), gone = 1 - step(.05, .75, out / h), swap = still ? Math.min(1, Math.abs(raw - .42) / .05) : 1, met = still ? (raw > .42 ? 1 : 0) : step(.64, .80, raw);
    const look = P => { const x = clamp((st.light[0] - P[0]) / w, -.6, .6), y = clamp((st.light[1] - P[1]) / h, -.6, .6); return [mix(.40, .16, n) * x, mix(-.34, -.12, n) * y]; }, la = look(L.a), lb = look(L.b), kh = ease(2.6);
    for (let i = 0; i < 2; i++) { st.ha[i] += (la[i] - st.ha[i]) * kh; st.hb[i] += (lb[i] - st.hb[i]) * kh; }
    // the world between them gets as small as the distance
    const r = Math.max(0, Math.min(L.gap * .36, h * .322) * (1 - step(.86, 1, st.p))), cy = L.eye + out - mix(V.tall ? 0 : .062 * h, 0, n), m = spin(-179 + (still ? 0 : Math.sin(st.t * .11) * 4), mix(-13, 8, n)), on = step(.30, .95, st.A) * swap * gone;
    if (r > .6) {
      air(cy, r, on * mix(.5, 1, clamp(r / 300))); earth(0, cy, r, m, on * mix(.85, 1, clamp(r / 300)), 0, clamp(r / 300, .72, 1.15) * 1.28, BLUE, DUSK);
      const big = clamp(r / 300, .3, 1); for (const [q, c] of [[HK, BLUE], [LA, DUSK]]) { const p = turned(m, q); for (const [s, k, f] of [[15, 1.5, 13], [54, .3, 14]]) put(p[0] * r, cy + p[1] * r, 1, s * big, c[0] * k * on, c[1] * k * on, c[2] * k * on, f); }
      // a message on its way: every few seconds a light crosses, first to him, then back to her
      const trip = st.t / 6.5, k = Math.floor(trip), f = clamp((trip - k) / .62), way = k % 2 ? 1 - f : f;
      for (let i = 0; i <= 240; i++) { const q = i / 240, p = turned(m, slerp(HK, LA, q)), lift = 1 + .23 * Math.sin(q * Math.PI), off = (k % 2 ? q - way : way - q), fly = !still && f > 0 && f < 1, near = fly ? Math.exp(-((off / .0065) ** 2)) : 0, tail = fly && off > 0 ? Math.exp(-off / .06) : 0, v = (.55 + near * 1.6 + tail * .9) * on * step(.0, .1, st.A - .6 - q * .3), c = [0, 1, 2].map(j => mix(BLUE[j], DUSK[j], q) * v + (near + tail * .3) * on); put(p[0] * r * lift, cy + p[1] * r * lift, 1, (2.2 + near * 7 + tail) * mix(.6, 1, big), c[0], c[1], c[2], near > .2 ? 14 : 9); }
    }
    people(L, out, gone * swap, n);
    // the number is the distance: it fills the gap and shrinks with it
    const txt = far(st.p > .997 ? 0 : KM * Math.pow(1 - st.p, 2.7)); if (kmText.textContent !== txt) kmText.textContent = txt;
    const em = (txt.match(/\d/g).length * .425 + (/[,.\s]\d/.test(txt) ? .2 : 0) + (txt.endsWith(T.km) ? 1.27 : .84)) * (T.km === 'km' ? 1 : 1.2), ks = V.tall ? Math.min(mix(w - 44, w * .34, n) / em, h * .16) : Math.min(L.gap * mix(.975, .66, n) / em, h * .37), open = still ? 1 : step(.08, .72, st.A), ky = V.tall ? mix(h * .185, h * .225, n) : h / 2 - L.eye + .012 * L.s, fy = mix(h / 2, ky, open), fs = mix(34, ks, open);
    kmBox.style.transform = `translate(${(w / 2).toFixed(1)}px,${fy.toFixed(1)}px) scale(${(fs / 200).toFixed(4)}) translate(-50%,-50%)`; kmBox.style.opacity = (1 - (still ? met : step(.625, .675, raw))) * swap;
    // and at 0 m it says what comes next
    const side = w / 2 - (GAP / 2 + REACH + .155) * L.s, wide = meet.map(e => e.offsetWidth / 200), mfs = V.tall ? Math.min((w - 48) / (wide[0] + wide[1] + .24), h * .17) : Math.min((side - 30) / Math.max(...wide), h * .40), mw = wide.map(x => x * mfs), my = V.tall ? h * .205 : h * .375, gapW = mfs * .24, x0 = w / 2 - (mw[0] + mw[1] + gapW) / 2, slide = still ? 1 : met;
    const mx = V.tall ? [x0, x0 + mw[0] + gapW] : [mix(w / 2 - mw[0] * .9, side + .004 * L.s - mw[0], slide), mix(w / 2 - mw[1] * .1, w - side - .044 * L.s, slide)];
    meet.forEach((e, i) => { e.style.transform = `translate(${mx[i].toFixed(1)}px,${(my + (V.tall ? (1 - slide) * 24 : 0)).toFixed(1)}px) scale(${(mfs / 200).toFixed(4)}) translate(0,-50%)`; e.style.opacity = (still ? met : step(.65, .74, raw)) * swap; });
    const begin = (1 - step(.12, .34, st.p)) * (st.A > .55 ? 1 : 0); say.style.opacity = begin; pull.style.opacity = (1 - step(.0, .06, st.p)) * step(.98, 1, st.A); what.style.opacity = still ? met : step(.76, .88, raw);
    who.forEach((e, i) => { e.style.transform = V.tall ? '' : `translate(${(w / 2 + (i ? L.b : L.a)[0]).toFixed(1)}px,0) translate(-50%,0)`; e.style.opacity = begin * step(.9, 1, st.A); });
  }

  // ---- two places: the night opens in dots, then one place slides over the other along the slant of the letters
  if (bp.top < h && bp.bottom > 0) {
    const q = clamp(-bp.top / Math.max(1, bp.h - h)), wipe = still ? (q > .5 ? 1 : 0) : step(.30, .78, q), slant = h * .1228, x = mix(w + 2, -slant - 2, wipe);
    mk.style.clipPath = wipe >= 1 ? 'none' : `polygon(${(x + slant).toFixed(1)}px 0, 101% 0, 101% 100%, ${x.toFixed(1)}px 100%)`; mk.style.visibility = wipe > 0 ? 'visible' : 'hidden';
    sm.style.setProperty('--slide', `${(-wipe * .7).toFixed(2)}%`); mk.style.setProperty('--slide', `${((1 - wipe) * 4).toFixed(2)}%`);
    veil(bp, w, h);
  }

  // ---- what you do there
  if (wall.classList.contains('fly')) { const b = box(wall); if (b.top < h && b.bottom > 0) facade(b, w, h); else wins.forEach((_, k) => reel(k, false)); }
  { const b = box(find); if (b.top < h && b.bottom > 0) veil(b, w, h); }

  // ---- the world: the words rise behind the horizon while lights go on; then the whole Earth draws back into the ring round the sign-up
  const ringY = h / 2 - (bj.top + bj.h * .5), ringR = V.tall ? bj.h * .5 + 44 : Math.max(bj.h * .78, 380);
  if (bw.top < h && bj.bottom > -h * .2) {
    const q = clamp(-bw.top / Math.max(1, bw.h - h)), enter = clamp(1 - bw.top / h), e = step(.02, 1, (h - bw.bottom) / h), r0 = V.tall ? w * 1.02 : Math.max(w * .56, h * .80), y0 = h / 2 - (V.tall ? h * .50 : h * .47) - r0 - Math.max(0, bw.top) * .6, r = mix(r0, ringR * .97, e), cy = mix(y0, ringY, e), go = still ? 1 : step(.02, .55, q);
    if (e < 1) night(1, u => { gl.uniform4f(u.uDisc, 0, cy, r, (still ? 1 : step(.05, .8, q)) * (1 - e)); gl.uniform1f(u.uOpen, 1 - e); }, [-w / 2, -h / 2, w / 2, h / 2]);
    const m = still ? spin(182, -20) : spin(120 + q * 150 + 4 * Math.sin(st.t * .07), mix(-16, 16, e)), on = step(.05, .5, enter);
    air(cy, r, on * mix(.5, .28, e)); earth(0, cy, r, m, on * mix(1, .62, e), still ? 1 : .05 + clamp((q - .46) / .5), mix(V.tall ? 1.2 : 1.6, 1.15, e), BLUE, DUSK, e);
    // Mong Kok is on, a line runs across the sea, Santa Monica goes on, then the others
    const run = still ? 1 : step(.04, .44, q), here = on * (1 - e);
    for (let i = 0; i <= 460 * run; i++) { const f = i / 460, p = turned(m, slerp(HK, LA, f)), lift = 1 + .045 * Math.sin(f * Math.PI); if (p[2] < 0 && Math.hypot(p[0], p[1]) * lift < 1) continue; const tip = run < 1 ? Math.exp(-(((f - run) / .005) ** 2)) : 0, v = (.78 + tip * 1.5) * here; put(p[0] * r * lift, cy + p[1] * r * lift, 1, 2.5 + tip * 7, ...[0, 1, 2].map(j => mix(BLUE[j], DUSK[j], f) * v + tip * here), 9); }
    [[HK, BLUE, 1], [LA, DUSK, still ? 1 : step(.42, .47, q)]].forEach(([city, c, lit], i) => {
      const p = turned(m, city), v = lit * here * step(-.02, .16, p[2]), x = p[0] * r, y = p[1] * r + cy, pop = i && !still ? lit * (1 - step(.47, .62, q)) : 0;
      if (v > .01) for (const [size, k, f] of [[13, 1.9, 13], [46 + pop * 50, .42, 14], [150 + pop * 160, .10 + pop * .12, 15]]) put(x, y, 1, size, c[0] * k * v, c[1] * k * v, c[2] * k * v, f);
      pins[i].style.opacity = v; if (v > .01) pins[i].style.transform = `translate(${Math.min(w / 2 + x, w - pins[i].offsetWidth - 12).toFixed(1)}px,${(h / 2 - y).toFixed(1)}px)`;      // never cut off at the edge
    });
    rise.style.transform = `translate(0,${((1 - go) * 78).toFixed(1)}%)`; under.style.opacity = still ? 1 : step(.44, .58, q);
  }

  // ---- sign-up: the ring from the beginning is back
  if (bj.top < h * 1.05 && bj.bottom > -h * .2) {
    const cy = ringY, r = ringR, inn = step(.0, .55, clamp((h * 1.05 - bj.top) / h)), N = V.tall ? 768 : 1344;
    for (let i = 0; i < N; i++) { const q = i / N, bead = i % (N / 96) === 0, a = q * 6.28318531 + (still ? 0 : st.t * .012), j = Math.sin(i * 91.7) * 43758.5, f = j - Math.floor(j), sweep = still ? 0 : Math.exp(-((((q - st.t * .045) % 1 + 1) % 1) * 9)), k = (bead ? .95 : .20 + f * .28) + sweep * (bead ? 1.1 : .55), x = Math.sin(a), rr = r * (1 + (f - .5) * (bead ? 0 : .055 * f)) * mix(1.5, 1, inn), c = [0, 1, 2].map(m => (mix(BLUE[m], DUSK[m], x * .5 + .5) * k + sweep * .25) * inn); put(x * rr, cy + Math.cos(a) * rr, 0, bead ? 6.4 : 1.9 + f * 1.3, c[0], c[1], c[2], bead ? 13 : 9); }
    if (sparks.length) { sparks = sparks.filter(p => p.life > 0); for (const p of sparks) { if (p.wait > 0) { p.wait -= st.dt; continue; } p.life -= st.dt * p.v; p.vx *= 1 - st.dt * 1.1; p.vy = p.vy * (1 - st.dt * 1.1) - 60 * st.dt; p.x += p.vx * st.dt; p.y += p.vy * st.dt; const k = Math.max(0, p.life) ** 1.3 * (p.life < .4 ? .55 + .45 * Math.sin(st.t * 38 + p.s * 40) : 1) * 1.5; for (let i = 0; i < 4; i++) { const f = k * [1, .5, .28, .13][i]; put(p.x - p.vx * .022 * i, p.y - p.vy * .022 * i, 0, p.s * (1 - i * .16), p.c[0] * f, p.c[1] * f, p.c[2] * f, 11); } } }
  }

  // ---- snow everywhere, and the light
  add(); { const u = use(pSnow); gl.uniform1f(u.uOn, step(.3, 1, st.A) * mix(1, .5, step(h * .9, h * .2, bj.top))); gl.uniform1f(u.uWind, 0); gl.bindVertexArray(S.snow); gl.drawArrays(gl.POINTS, 0, still ? 500 : Math.round(S.flakes * clamp(w * h / 1.3e6, .35, 1))); }
  if (!V.tall || !free) { const lo = step(.5, 1, st.A), z = st.light; put(z[0], z[1], 0, 11, lo, lo, lo, 15); put(z[0], z[1], 0, 210, .16 * lo, .155 * lo, .20 * lo, 17); }
  if (fn) { use(pFree); gl.bindVertexArray(S.free); gl.bindBuffer(gl.ARRAY_BUFFER, fb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, F, 0, fn * 8); gl.drawArrays(gl.POINTS, 0, fn); }
  gl.bindVertexArray(null);
};

/* a small firework for everybody who signs up: motion that answers */
onJoin = () => {
  if (still) return; const { W: w, H: h, tall } = V; sparks = [];
  // on both sides of the ring; on a phone above it
  (tall ? [[-.24, .34, 0], [.27, .27, .30], [.02, .38, .75], [-.28, .22, 1.15], [.22, .36, 1.45]] : [[-.37, .14, 0], [.36, .24, .30], [-.33, .33, .75], [.39, .02, 1.15], [-.41, -.04, 1.45]]).forEach(([x, y, wait], k) => { const c = [BLUE, DUSK, [1, .95, .9], DUSK, BLUE][k]; for (let i = 0; i < 170; i++) { const a = seed() * 6.283, z = seed() * 2 - 1, q = Math.sqrt(1 - z * z), v = (tall ? 190 : 270) * (.74 + .26 * seed()); sparks.push({ x: x * w, y: y * h, vx: Math.cos(a) * q * v, vy: Math.sin(a) * q * v + 46, life: 1, v: .40 + seed() * .28, s: 2.8 + seed() * 2.6, c, wait }); } });
};

/* ---------------------------------------------------------------- start */
let slow = 0, seen = 0, prev = 0, run = false;
const loop = now => {
  if (!run) return; frame(now);
  if (!frame.test && prev) { const d = now - prev; if (d < 200) { slow = slow * .95 + d * .05; if (++seen > 90 && slow > 21 && (quality > .55 || share > .6)) { if (quality * Math.min(devicePixelRatio || 1, 2) > 1.05) quality *= .8; else share = Math.max(.55, share - .2); seen = 0; slow = 16; size(); } } } prev = now;
  requestAnimationFrame(loop);
};
const play = on => { if (on === run) return; run = on; prev = 0; if (on) { last = performance.now() / 1000; requestAnimationFrame(loop); } };
document.addEventListener('visibilitychange', () => { if (t0) play(!document.hidden); });
addEventListener('resize', size);
for (const ev of ['pointermove', 'pointerdown']) addEventListener(ev, e => { pointer = [e.clientX, e.clientY]; touchT = e.pointerType === 'touch' ? performance.now() / 1000 : 0; }, { passive: true });
document.addEventListener('pointerleave', () => { pointer = null; });
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); play(false); flat(); });

(async () => {
  size();
  const show = p => { ring.setAttribute('aria-valuenow', Math.round(p * 100)); beads.forEach((b, i) => b.classList.toggle('on', i / 96 < p)); kmText.textContent = far(Math.max(10, KM * p)); kmBox.style.transform = `translate(${V.W / 2}px,${V.H / 2}px) scale(.17) translate(-50%,-50%)`; };
  try {
    show(0);
    let buf;
    if (window.LMV_DOTS) buf = Uint8Array.from(atob(window.LMV_DOTS), c => c.charCodeAt(0)).buffer;       // the single-file build carries its dots with it
    else {
      const r = await fetch(new URL('assets/home/dots.bin', HERE)); if (!r.ok) throw new Error('dots ' + r.status);
      const rd = r.body.getReader(), parts = []; let got = 0, all = 1.5e6;
      for (;;) { const { done, value } = await rd.read(); if (done) break; if (!got && value.length > 36) { const c = counts(value.slice(0, 36).buffer); all = 36 + [c.f, c.m].reduce((a, q) => a + q.n * 10 + q.sv * 8 + q.st * 6, 0) + c.land[0] * c.land[1]; } parts.push(value); got += value.length; show(Math.min(.99, got / all)); }
      const u = new Uint8Array(got); let o = 0; for (const p of parts) { u.set(p, o); o += p.length; } buf = u.buffer;
    }
    await Promise.race([document.fonts ? document.fonts.load('italic 800 200px "Barlow Condensed"') : 0, new Promise(r => setTimeout(r, 2500))]);
    build(buf); show(1); if (!still) await new Promise(r => setTimeout(r, 380));
    t0 = last = performance.now() / 1000; st.light = [-.2 * V.W, .12 * V.H, .3 * V.H];
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__site = { st, frame, view: () => V, join: () => onJoin(), play };
    play(!document.hidden);
  } catch (e) { console.error(e); flat(); }
})();
})();
