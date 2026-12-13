import {table} from './copy.mjs';
export const forms = table(`
email|Email address|电子邮箱|電子郵件地址|Correo electrónico|メールアドレス|이메일 주소|Электронная почта|Adresse e-mail
password|Password|密码|密碼|Contraseña|パスワード|비밀번호|Пароль|Mot de passe
welcome|Welcome back|欢迎回来|歡迎回來|Qué bien verte de nuevo|おかえりなさい|다시 만나 반가워요|С возвращением|Bon retour parmi nous
forgot|Forgot your password?|忘记密码了？|忘記密碼了嗎？|¿Olvidaste la contraseña?|パスワードをお忘れですか？|비밀번호를 잊으셨나요?|Забыли пароль?|Mot de passe oublié ?
code|Invite code|邀请码|邀請碼|Código de invitación|招待コード|초대 코드|Код приглашения|Code d’invitation
account|Account|账号|帳號|Cuenta|アカウント|계정|Аккаунт|Compte
got|Got an invite?|收到邀请了？|收到邀請了嗎？|¿Tienes una invitación?|招待が届きましたか？|초대를 받으셨나요?|Уже есть приглашение?|Vous avez une invitation ?
instructions|Enter your Early Access code to create a LetsMeetVerse account.|输入抢先体验邀请码，创建 LetsMeetVerse 账号。|輸入搶先體驗邀請碼，建立 LetsMeetVerse 帳號。|Introduce tu código de acceso anticipado para crear una cuenta de LetsMeetVerse.|早期アクセスの招待コードで LetsMeetVerse のアカウントを作成できます。|얼리 액세스 초대 코드를 입력해 LetsMeetVerse 계정을 만드세요.|Введите код раннего доступа, чтобы создать аккаунт LetsMeetVerse.|Saisissez votre code d’accès anticipé pour créer un compte LetsMeetVerse.
rules|I agree to the community rules. Dating is restricted to players aged 18 and over.|我同意遵守社区守则。约会功能仅限年满 18 岁的玩家。|我同意遵守社群規範。約會功能僅限年滿 18 歲的玩家。|Acepto las normas de la comunidad. Las citas requieren tener 18 años o más.|コミュニティ規約に同意します。デート機能は18歳以上の方に限られます。|커뮤니티 규칙에 동의합니다. 데이트 기능은 만 18세 이상만 이용할 수 있습니다.|Я принимаю правила сообщества. Свидания доступны только с 18 лет.|J’accepte les règles de la communauté. Les rencontres amoureuses sont réservées aux personnes de 18 ans et plus.
details|Account details|账号信息|帳號資料|Datos de tu cuenta|アカウント情報|계정 정보|Данные аккаунта|Informations du compte
user|Username|用户名|使用者名稱|Nombre de usuario|ユーザー名|사용자 이름|Имя пользователя|Nom d’utilisateur
display|Display name|显示名称|顯示名稱|Nombre visible|表示名|표시 이름|Отображаемое имя|Nom affiché
nextStep|Continue|继续|繼續|Continuar|次へ|계속|Далее|Poursuivre
create|Create my account|创建账号|建立帳號|Crear mi cuenta|アカウントを作成|계정 만들기|Создать аккаунт|Créer mon compte
logout|Sign out on this device|在此设备上退出|在這台裝置登出|Cerrar sesión en este dispositivo|この端末からログアウト|이 기기에서 로그아웃|Выйти на этом устройстве|Se déconnecter sur cet appareil
busy|Please wait…|请稍候……|請稍候……|Un momento…|お待ちください…|잠시만 기다려 주세요…|Подождите…|Veuillez patienter…
signed|You’re signed in. LetsMeetVerse is in development.|登录成功。LetsMeetVerse 正在开发中。|已登入。LetsMeetVerse 正在開發中。|Has iniciado sesión. LetsMeetVerse está en desarrollo.|ログインしました。LetsMeetVerse は開発中です。|로그인했습니다. LetsMeetVerse는 개발 중입니다.|Вы вошли в аккаунт. LetsMeetVerse в разработке.|Vous êtes connecté. LetsMeetVerse est en développement.
created|Account created. You’re signed in.|账号已创建，登录成功。|已建立帳號並登入。|Cuenta creada. Ya has iniciado sesión.|アカウントを作成し、ログインしました。|계정을 만들고 로그인했습니다.|Аккаунт создан. Вы вошли в систему.|Votre compte est créé et la session est ouverte.
bad|Check your email address and password.|请检查邮箱和密码。|請確認電子郵件地址和密碼。|Revisa tu correo y tu contraseña.|メールアドレスとパスワードをご確認ください。|이메일과 비밀번호를 확인하세요.|Проверьте адрес почты и пароль.|Vérifiez votre adresse e-mail et votre mot de passe.
eacode|Check the invite code and try again.|请检查邀请码后重试。|請確認邀請碼後再試一次。|Revisa el código de invitación e inténtalo de nuevo.|招待コードを確認して、もう一度お試しください。|초대 코드를 확인하고 다시 시도하세요.|Проверьте код приглашения и повторите попытку.|Vérifiez le code d’invitation et réessayez.
eawait|Too many attempts. Please try again later.|尝试次数过多，请稍后再试。|嘗試次數過多，請稍後再試。|Demasiados intentos. Vuelve a intentarlo más tarde.|試行回数が上限に達しました。しばらくしてからお試しください。|시도 횟수를 초과했습니다. 나중에 다시 시도하세요.|Слишком много попыток. Попробуйте позже.|Trop de tentatives. Réessayez plus tard.
taken|That username is taken.|该用户名已被使用。|此使用者名稱已有人使用。|Ese nombre de usuario ya existe.|このユーザー名は使用されています。|이미 사용 중인 사용자 이름입니다.|Это имя пользователя уже занято.|Ce nom d’utilisateur est déjà pris.
emailtaken|This email is registered. Use the login tab.|该邮箱已注册，请切换到登录。|此信箱已註冊，請切換至登入頁籤。|Ese correo ya está registrado. Ve a Iniciar sesión.|このメールアドレスは登録済みです。ログイン画面にお進みください。|이미 등록된 이메일입니다. 로그인 탭을 이용하세요.|Эта почта уже зарегистрирована. Перейдите на вкладку входа.|Cette adresse est déjà enregistrée. Ouvrez l’onglet de connexion.
nametaken|That display name is taken.|该显示名称已被使用。|此顯示名稱已有人使用。|Ese nombre visible ya existe.|この表示名は使用されています。|이미 사용 중인 표시 이름입니다.|Это отображаемое имя уже занято.|Ce nom affiché est déjà pris.
username|Use 3–16 Latin letters, digits or underscores.|请输入 3 至 16 个英文字母、数字或下划线。|請輸入 3 到 16 個英文字母、數字或底線。|Usa de 3 a 16 letras latinas sin acentos, números o guiones bajos.|半角英数字とアンダースコアで3～16文字にしてください。|영문, 숫자, 밑줄을 사용해 3~16자로 입력하세요.|От 3 до 16 латинских букв, цифр или знаков подчёркивания.|Utilisez de 3 à 16 lettres latines sans accent, chiffres ou traits de soulignement.
name|Enter a display name of up to 12 characters.|显示名称不能超过 12 个字符。|顯示名稱不得超過 12 個字元。|El nombre visible admite hasta 12 caracteres.|表示名は12文字以内で入力してください。|표시 이름은 12자 이내로 입력하세요.|В отображаемом имени не более 12 символов.|Le nom affiché est limité à 12 caractères.
pwLength|Use a password of 6–64 characters.|密码长度为 6 至 64 个字符。|密碼長度須為 6 至 64 個字元。|La contraseña debe tener entre 6 y 64 caracteres.|パスワードは6～64文字で入力してください。|비밀번호는 6~64자로 입력하세요.|Пароль должен содержать от 6 до 64 символов.|Le mot de passe doit comporter entre 6 et 64 caractères.
failed|The service is unavailable. Please try again later.|暂时无法连接服务，请稍后再试。|暫時無法連線，請稍後再試。|El servicio no está disponible. Inténtalo más tarde.|現在サービスを利用できません。後ほどお試しください。|서비스에 연결할 수 없습니다. 나중에 다시 시도하세요.|Сервис недоступен. Попробуйте позже.|Service indisponible. Réessayez plus tard.
sending|Saving your spot…|正在为你预约……|正在為你預約……|Guardando tu plaza…|事前登録中…|사전 등록 중…|Оформляем заявку…|Inscription en cours…
done|You’re on the list! We’ll email you when access opens.|预约成功！开放体验时我们会发邮件通知你。|預約成功！開放體驗時會寄信通知你。|¡Ya estás en la lista! Te avisaremos por correo cuando se abra el acceso.|事前登録が完了しました。公開時にメールでお知らせします。|사전 등록이 완료됐어요. 입장이 가능해지면 이메일로 알려 드릴게요.|Вы в списке! Мы напишем, когда откроется доступ.|Votre préinscription est confirmée ! Nous vous préviendrons par e-mail dès l’ouverture.
already|You’re already on the list. We’ll be in touch!|你已预约，我们会发邮件通知你。|你已經預約了，我們會寄信通知你。|Ya estás en la lista. ¡Te avisaremos!|すでに登録済みです。お知らせをお待ちください。|이미 사전 등록하셨어요. 곧 소식을 전해 드릴게요.|Вы уже в списке. Мы свяжемся с вами!|Vous êtes déjà sur la liste. Nous vous tiendrons au courant !
invalid|Enter a valid email address.|请输入有效的邮箱地址。|請輸入有效的電子郵件地址。|Escribe una dirección de correo válida.|正しいメールアドレスを入力してください。|올바른 이메일 주소를 입력하세요.|Укажите действительный адрес почты.|Saisissez une adresse e-mail valide.
missing|Please complete this field.|请填写此项。|請填寫此欄位。|Completa este campo.|この項目を入力してください。|이 항목을 입력하세요.|Заполните это поле.|Remplissez ce champ.
check|Please accept the community rules to continue.|请先同意社区守则。|請先同意社群規範。|Acepta las normas de la comunidad para continuar.|コミュニティ規約への同意が必要です。|계속하려면 커뮤니티 규칙에 동의하세요.|Примите правила сообщества, чтобы продолжить.|Acceptez les règles de la communauté pour continuer.
provider|We couldn’t verify your account. Try your email instead.|无法验证账号，请用邮箱预约。|無法驗證帳號，請改用電子郵件預約。|No pudimos verificar tu cuenta. Prueba con tu correo.|アカウントを確認できませんでした。メールでお試しください。|계정을 확인할 수 없습니다. 이메일로 시도하세요.|Не удалось подтвердить аккаунт. Укажите почту.|Impossible de vérifier le compte. Essayez avec votre adresse e-mail.
total|Pre-registrations|预约人数|預約人數|Personas inscritas|事前登録者数|사전 등록 인원|Подано заявок|Préinscriptions
lost|Page not found|找不到页面|找不到網頁|Página no encontrada|ページが見つかりません|페이지를 찾을 수 없습니다|Страница не найдена|Page introuvable
lostBody|This link may be out of date. Find the latest places on the home page.|链接可能已失效，请回到首页查看最新地点。|連結可能已失效，請回首頁查看最新地點。|Es posible que el enlace haya caducado. Descubre los nuevos lugares en la página de inicio.|リンクが古い可能性があります。最新のエリアはホームからご覧ください。|오래된 링크일 수 있어요. 홈에서 새로운 장소를 확인하세요.|Возможно, ссылка устарела. Новые места ждут на главной странице.|Le lien a peut-être expiré. Retrouvez les nouveaux lieux sur la page d’accueil.
home|Back to home|返回首页|回到首頁|Volver al inicio|ホームに戻る|홈으로 돌아가기|На главную|Retour à l’accueil
`);
