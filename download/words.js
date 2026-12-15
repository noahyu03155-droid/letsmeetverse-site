export const languages = ['en','zh-Hans','zh-Hant','es','ja','ko','ru','fr'];
export const native = ['English','简体中文','繁體中文','Español','日本語','한국어','Русский','Français'];
export const words = Object.fromEntries(languages.map(l=>[l,{}]));
for (const row of `
webLater|Web version coming after the playtest.|网页版将在本次试玩结束后推出。|網頁版將於本次試玩結束後推出。|La versión web llegará después de la prueba.|ブラウザ版は今回のプレイテスト終了後に公開予定です。|웹 버전은 이번 플레이 테스트가 끝난 후 공개됩니다.|Веб-версия появится после игрового теста.|La version web sera disponible après le test.
language|Language|语言|語言|Idioma|言語|언어|Язык|Langue
download|Download for PC|下载电脑版|下載電腦版|Descargar para PC|パソコン版をダウンロード|PC 버전 다운로드|Скачать для ПК|Télécharger sur PC
test|Playtest 1|首次试玩|首次試玩|Prueba 1|第1回プレイテスト|첫 플레이 테스트|Первый игровой тест|Premier test
single|Single player|单人模式|單人模式|Un jugador|シングルプレイ|싱글 플레이|Для одного игрока|En solo
pcTitle|Play on|下载电脑版|下載電腦版|Juega en|パソコン版|PC 버전|Версия для|Jouez sur
pcText|Choose the installer or unzip the portable version. You’ll need an invite code when you start the game.|选择安装程序，或直接解压便携版。启动游戏时需要邀请码。|選擇安裝程式，或直接解壓縮免安裝版。啟動遊戲時需要邀請碼。|Usa el instalador o descomprime la versión portátil. Necesitarás tu código de invitación al iniciar el juego.|インストーラーを使うか、携帯版のファイルを展開してください。ゲームの起動時に招待コードが必要です。|설치 프로그램을 실행하거나 무설치 버전의 압축을 푸세요. 게임을 시작할 때 초대 코드가 필요해요.|Запустите установщик или распакуйте архив с портативной версией. Для запуска игры нужен код приглашения.|Lancez le programme d’installation ou décompressez la version portable. Il vous faudra un code d’invitation au démarrage.
install|Installer|安装程序|安裝程式|Instalador|インストーラー|설치 프로그램|Установщик|Programme d’installation
unsigned|The installer is unsigned. Verify its SHA-256 first or choose the ZIP. Windows may show “Windows protected your PC” → More info → Run anyway.|安装程序未签名。请先核对 SHA-256，或选择压缩包。若出现“Windows 已保护你的电脑”，可选择“更多信息”→“仍要运行”。|安裝程式未簽署。請先核對 SHA-256，或改用壓縮檔。若出現「Windows 已保護您的電腦」，可選擇「其他資訊」→「仍要執行」。|El instalador no está firmado. Comprueba primero su SHA-256 o elige el ZIP. Si ves «Windows protegió su PC», selecciona «Más información» → «Ejecutar de todas formas».|インストーラーは未署名です。先に SHA-256 を確認するか、圧縮版を選んでください。「Windows によって PC が保護されました」と表示された場合は「詳細情報」→「実行」を選べます。|설치 프로그램에 서명이 없어요. 먼저 SHA-256을 확인하거나 압축 파일을 선택하세요. ‘Windows의 PC 보호’가 표시되면 ‘추가 정보’ → ‘실행’을 선택할 수 있어요.|Установщик без подписи. Сначала сверьте SHA-256 или выберите ZIP. Если появится сообщение «Система Windows защитила ваш компьютер», выберите «Подробнее» → «Выполнить в любом случае».|L’installeur n’est pas signé. Vérifiez d’abord son empreinte SHA-256 ou choisissez le ZIP. Si « Windows a protégé votre ordinateur » apparaît, sélectionnez « Informations complémentaires » → « Exécuter quand même ».
zip|Portable ZIP|便携版压缩包|免安裝壓縮檔|ZIP portátil|インストール不要の圧縮版|무설치 압축 파일|Архив без установки|Archive ZIP portable
private|Downloads require a GitHub account with access to the private release.|请登录有权访问此私有版本的 GitHub 账号下载。|請登入有權存取此私人版本的 GitHub 帳號下載。|Para descargar, inicia sesión en GitHub con acceso a la versión privada.|ダウンロードには、この非公開版にアクセスできる GitHub アカウントが必要です。|비공개 버전에 접근할 수 있는 GitHub 계정으로 로그인해 주세요.|Для скачивания войдите в аккаунт GitHub с доступом к закрытому выпуску.|Connectez-vous à GitHub avec un compte autorisé à accéder à cette version privée.
release|Release notes and checksums|版本说明和校验值|版本說明與校驗碼|Notas de la versión y sumas de verificación|リリース情報とチェックサム|출시 정보 및 체크섬|Описание выпуска и контрольные суммы|Notes de version et sommes de contrôle
move|Move|移动|移動|Moverse|移動|이동|Движение|Se déplacer
cross|Cross at Ocean Avenue|在海洋大道过街|在海洋大道過街|Cruzar en Ocean Avenue|オーシャンアベニューで道を渡る|오션 애비뉴에서 길 건너기|Перейти улицу на Оушен-авеню|Traverser à Ocean Avenue
mouse|Mouse|鼠标|滑鼠|Ratón|マウス|마우스|Мышь|Souris
look|Look around|环顾四周|環顧四周|Mirar alrededor|視点操作|둘러보기|Обзор|Regarder autour
menu|Menu|菜单|選單|Menú|メニュー|메뉴|Меню|Menu du jeu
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
