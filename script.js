const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
let incompletePiPayment = null;

// PI Aurea Design — complete 10-language interface
// AI generation, authentication and Pi payments remain placeholders until securely connected.

const translations = {
  ar: {
    home:"الرئيسية", studio:"استوديو التصميم", gallery:"معرض التصاميم", plans:"الاشتراكات", login:"تسجيل الدخول",
    support:"الدعم والتواصل",
    heroEyebrow:"✦ منصة التصميم الإبداعي بالذكاء الاصطناعي", heroTitle:"حوّل أفكارك إلى<br><span>إبداعات استثنائية</span>",
    heroDesc:"اكتشف عالم التصميم الذكي. أنشئ الصور والشعارات والتصاميم الاحترافية واجعل أفكارك واقعاً.",
    start:"ابدأ التصميم الآن ✦", explore:"اكتشف التصاميم", featuresEyebrow:"أدواتنا الإبداعية",
    featuresTitle:"كل أدوات الإبداع في مكان واحد", featuresDesc:"منصة واحدة لإطلاق العنان لخيالك.",
    f1h:"استوديو الصور بالذكاء الاصطناعي",
    f1:"أنشئ صوراً وأعمالاً فنية إبداعية باستخدام الذكاء الاصطناعي.",
    f2h:"منشئ الشعارات",
    f2:"صمّم شعارات وهويات بصرية احترافية للعلامات التجارية.",
    f3h:"محرر التصاميم",
    f3:"عدّل الصور والتصاميم وخصصها وفق رؤيتك الإبداعية.",
    f4h:"مكتبة التصاميم",
    f4:"احفظ إبداعاتك ونظّم مكتبتك التصميمية بسهولة.",
    studioEyebrow:"مساحتك الإبداعية",
    studioTitle:"استوديو التصميم",
    studioDesc:"ابدأ بكتابة فكرتك أو ارفع صورة للعمل عليها.", promptLabel:"صف التصميم الذي تريد إنشاءه",
    promptPlaceholder:"مثلاً: تصميم إعلان احترافي لعلامة تجارية بألوان بنفسجية وذهبية...",
    upload:"ارفع صورة من جهازك", formats:"PNG أو JPG أو WEBP", generate:"✦ إنشاء التصميم بالذكاء الاصطناعي",
    studioNotice:"سيتم تفعيل التوليد بعد ربط محرك الذكاء الاصطناعي.", galleryEyebrow:"إلهام إبداعي",
    galleryTitle:"معرض الإبداع", galleryDesc:"مساحة لاكتشاف الأفكار والأعمال الفنية.",
    g1:"فن إبداعي", g2:"هوية العلامة التجارية", g3:"تصميم رقمي",
    plansEyebrow:"خطط العضوية", plansTitle:"اختر خطتك الإبداعية", plansDesc:"ابدأ مجاناً وانتقل إلى أدوات أكثر تقدماً.",
    free:"مجاني", soon:"قريباً", account:"حساب شخصي", basic:"أدوات أساسية", library:"مكتبة التصاميم",
    limited:"استخدام محدود", advanced:"أدوات تصميم متقدمة", moreImages:"توليد صور أكثر",
    templates:"قوالب احترافية", quality:"جودة تحميل عالية", allPro:"جميع مزايا PRO",
    higher:"حدود استخدام أعلى", advancedTools:"أدوات متقدمة", storage:"مساحة تخزين أكبر",
    freePlan:"الخطة المجانية", details:"تفاصيل الاشتراك",
    paymentNotice:"سيتم تفعيل الاشتراكات والمدفوعات عبر Pi Network بعد دمج نظام الدفع والتحقق الآمن.",
    privacy:"سياسة الخصوصية", privacyDesc:"نحترم خصوصيتك ونعمل على حماية بياناتك.",
    terms:"شروط الاستخدام", termsDesc:"يرجى قراءة الشروط قبل استخدام المنصة.",
    p1h:"1. المعلومات التي نجمعها", p1:"قد نجمع بيانات الحساب ومعلومات الاستخدام والتصاميم التي تختار رفعها أو حفظها داخل المنصة.",
    p2h:"2. استخدام المعلومات", p2:"نستخدم المعلومات لتشغيل الخدمات وتحسين تجربة المستخدم وإدارة الحسابات والاشتراكات.",
    p3h:"3. حماية البيانات", p3:"نعمل على تطبيق تدابير أمنية مناسبة لحماية بيانات المستخدمين ومنع الوصول غير المصرح به.",
    p4h:"4. ملفات تعريف الارتباط", p4:"قد نستخدم تقنيات التخزين الضرورية لحفظ تفضيلاتك مثل اللغة وتحسين تجربة الاستخدام.",
    p5h:"5. حقوق المستخدم", p5:"يمكنك طلب الوصول إلى بياناتك أو تصحيحها أو حذفها وفقاً للقوانين المعمول بها.",
    p6h:"6. التواصل", p6:"للاستفسارات المتعلقة بالخصوصية، يرجى التواصل مع فريق الدعم.",
    t1h:"1. قبول الشروط", t1:"باستخدامك منصة PI Aurea Design فإنك توافق على شروط الاستخدام وسياسة الخصوصية.",
    t2h:"2. استخدام المنصة", t2:"يجب استخدام أدوات التصميم بطريقة قانونية وعدم نشر محتوى ينتهك حقوق الآخرين.",
    t3h:"3. حقوق التصاميم", t3:"يتحمل المستخدم مسؤولية امتلاك الحقوق اللازمة للمواد التي يرفعها إلى المنصة.",
    t4h:"4. الاشتراكات", t4:"قد تتوفر خطط مجانية ومدفوعة. ولا يتم تفعيل الخطط المدفوعة إلا بعد دمج نظام الدفع والتحقق منه.",
    t5h:"5. الاستخدام المحظور", t5:"يُمنع إنشاء أو نشر محتوى غير قانوني أو ضار أو ينتهك حقوق الملكية الفكرية.",
    t6h:"6. تحديث الشروط", t6:"قد نقوم بتحديث هذه الشروط عند تطوير الخدمات، وسيتم نشر النسخة المحدّثة في هذه الصفحة.",
    support:"الدعم والتواصل", welcome:"مرحباً بك", modalDesc:"سجّل الدخول إلى PI Aurea Design",
    email:"البريد الإلكتروني", password:"كلمة المرور", authNotice:"سيتم تفعيل الحسابات بعد إعداد نظام المصادقة الآمن.",
    emptyPrompt:"يرجى كتابة وصف التصميم أولاً.", received:"تم استلام وصفك. سيتم تفعيل الإنشاء بعد ربط خدمة الذكاء الاصطناعي.",
    imageError:"يجب ألا يتجاوز حجم الصورة 5 ميغابايت.", invalidImage:"يرجى اختيار ملف صورة صالح.",
    freeAlert:"سيتم تفعيل الخطة المجانية بعد إعداد نظام التسجيل.",
    paidAlert:"سيتم تفعيل هذه الخطة بعد دمج نظام الاشتراك والدفع عبر Pi Network.",
    languageLabel:"اختر اللغة", menuLabel:"فتح القائمة", slogan:"ابتكر. صمّم. ألهم."
  },

  en: {
    home:"Home", studio:"Design Studio", gallery:"Gallery", plans:"Plans", login:"Login",
    support:"Support & Contact",
    heroEyebrow:"✦ AI-Powered Creative Design Platform", heroTitle:"Turn your ideas into<br><span>extraordinary creations</span>",
    heroDesc:"Explore intelligent design. Create professional images, logos and designs, and bring your ideas to life.",
    start:"Start Designing ✦", explore:"Explore Designs", featuresEyebrow:"Our Creative Tools",
    featuresTitle:"Everything Creative in One Place", featuresDesc:"One platform to unleash your imagination.",
    f1h:"AI Image Studio", f1:"Create images and artwork using artificial intelligence.",
    f2h:"Logo Maker", f2:"Create professional logos and visual identities.",
    f3h:"Design Editor", f3:"Edit, customize and enhance images and designs.", f4h:"Design Library",
    f4:"Save your work and organize your creative library.", studioEyebrow:"Your Creative Space", studioTitle:"Design Studio",
    studioDesc:"Describe your idea or upload an image to get started.", promptLabel:"Describe the design you want to create",
    promptPlaceholder:"Example: A professional brand advertisement in purple and gold...",
    upload:"Upload an image from your device", formats:"PNG, JPG or WEBP", generate:"✦ Generate with AI",
    studioNotice:"Generation will be enabled after connecting the AI engine.", galleryEyebrow:"Creative Inspiration",
    galleryTitle:"Creative Gallery", galleryDesc:"Discover ideas and artistic creations.",
    g1:"Creative Art", g2:"Brand Identity", g3:"Digital Design",
    plansEyebrow:"Membership Plans", plansTitle:"Choose Your Creative Plan", plansDesc:"Start for free and upgrade to more advanced tools.",
    free:"Free", soon:"Coming Soon", account:"Personal account", basic:"Basic tools", library:"Design library",
    limited:"Limited usage", advanced:"Advanced design tools", moreImages:"More image generations",
    templates:"Professional templates", quality:"High-quality downloads", allPro:"All PRO features",
    higher:"Higher usage limits", advancedTools:"Advanced tools", storage:"More storage space",
    freePlan:"Free Plan", details:"Plan Details",
    paymentNotice:"Subscriptions and Pi Network payments will be enabled after secure payment integration.",
    privacy:"Privacy Policy", privacyDesc:"We respect your privacy and work to protect your data.",
    terms:"Terms of Use", termsDesc:"Please read these terms before using the platform.",
    p1h:"1. Information We Collect", p1:"We may collect account details, usage information and designs you choose to upload or save on the platform.",
    p2h:"2. Use of Information", p2:"We use information to operate services, improve user experience and manage accounts and subscriptions.",
    p3h:"3. Data Protection", p3:"We work to apply appropriate security measures to protect user data and prevent unauthorized access.",
    p4h:"4. Cookies and Storage", p4:"We may use necessary storage technologies to save preferences such as language and improve your experience.",
    p5h:"5. User Rights", p5:"You may request access to, correction or deletion of your data in accordance with applicable laws.",
    p6h:"6. Contact", p6:"For privacy-related questions, please contact our support team.",
    t1h:"1. Acceptance of Terms", t1:"By using PI Aurea Design, you agree to these Terms of Use and the Privacy Policy.",
    t2h:"2. Platform Use", t2:"Use design tools lawfully and do not publish content that violates the rights of others.",
    t3h:"3. Design Rights", t3:"Users are responsible for having the necessary rights to materials they upload.",
    t4h:"4. Subscriptions", t4:"Free and paid plans may be offered. Paid plans will only be activated after payment integration and verification.",
    t5h:"5. Prohibited Use", t5:"Creating or publishing illegal, harmful or intellectual-property-infringing content is prohibited.",
    t6h:"6. Updates to Terms", t6:"These terms may be updated as services evolve. The latest version will be published on this page.",
    support:"Support & Contact", welcome:"Welcome", modalDesc:"Sign in to PI Aurea Design",
    email:"Email address", password:"Password", authNotice:"Accounts will be enabled after secure authentication is configured.",
    emptyPrompt:"Please enter a design description first.", received:"Your description has been received. Generation will be enabled after the AI service is connected.",
    imageError:"Image size must not exceed 5 MB.", invalidImage:"Please select a valid image file.",
    freeAlert:"The free plan will be enabled after the registration system is configured.",
    paidAlert:"This plan will be enabled after Pi Network subscription and payment integration.",
    languageLabel:"Choose language", menuLabel:"Open menu", slogan:"CREATE. DESIGN. INSPIRE."
  },

  fr: {
    home:"Accueil", studio:"Studio de création", gallery:"Galerie", plans:"Abonnements", login:"Connexion",
    support:"Assistance et contact",
    heroEyebrow:"✦ Plateforme de création avec l’IA", heroTitle:"Transformez vos idées en<br><span>créations extraordinaires</span>",
    heroDesc:"Découvrez le design intelligent. Créez des images, des logos et des designs professionnels.",
    start:"Commencer à créer ✦", explore:"Découvrir les créations", featuresEyebrow:"Nos outils créatifs",
    featuresTitle:"Tous les outils créatifs au même endroit", featuresDesc:"Une seule plateforme pour libérer votre imagination.",
    f1h:"Studio d’images IA",
   f1:"Créez des images et des œuvres d’art grâce à l’intelligence artificielle.",
   f2h:"Créateur de logos",
   f2:"Créez des logos et des identités visuelles professionnels.",
   f3h:"Éditeur de design",
   f3:"Modifiez et personnalisez vos images et vos créations.",
   f4h:"Bibliothèque de créations",
   f4:"Enregistrez vos créations et organisez votre bibliothèque.",
   studioEyebrow:"Votre espace créatif",
   studioTitle:"Studio de création",
   studioDesc:"Décrivez votre idée ou importez une image pour commencer.", promptLabel:"Décrivez le design que vous souhaitez créer",
    promptPlaceholder:"Exemple : une publicité professionnelle pour une marque en violet et or...",
    upload:"Importer une image depuis votre appareil", formats:"PNG, JPG ou WEBP", generate:"✦ Générer avec l’IA",
    studioNotice:"La génération sera activée après la connexion du moteur d’IA.", galleryEyebrow:"Inspiration créative",
    galleryTitle:"Galerie créative", galleryDesc:"Découvrez des idées et des créations artistiques.",
    g1:"Art créatif", g2:"Identité de marque", g3:"Design numérique",
    plansEyebrow:"Formules d’abonnement", plansTitle:"Choisissez votre formule créative", plansDesc:"Commencez gratuitement et passez à des outils plus avancés.",
    free:"Gratuit", soon:"Bientôt", account:"Compte personnel", basic:"Outils de base", library:"Bibliothèque de designs",
    limited:"Utilisation limitée", advanced:"Outils de création avancés", moreImages:"Plus de générations d’images",
    templates:"Modèles professionnels", quality:"Téléchargements haute qualité", allPro:"Toutes les fonctionnalités PRO",
    higher:"Limites d’utilisation plus élevées", advancedTools:"Outils avancés", storage:"Plus d’espace de stockage",
    freePlan:"Formule gratuite", details:"Détails de la formule",
    paymentNotice:"Les abonnements et paiements via Pi Network seront activés après l’intégration d’un système de paiement sécurisé.",
    privacy:"Politique de confidentialité", privacyDesc:"Nous respectons votre vie privée et nous nous efforçons de protéger vos données.",
    terms:"Conditions d’utilisation", termsDesc:"Veuillez lire ces conditions avant d’utiliser la plateforme.",
    p1h:"1. Informations collectées", p1:"Nous pouvons collecter les informations du compte, les données d’utilisation et les créations que vous choisissez d’importer ou d’enregistrer.",
    p2h:"2. Utilisation des informations", p2:"Nous utilisons ces informations pour fournir les services, améliorer l’expérience et gérer les comptes et abonnements.",
    p3h:"3. Protection des données", p3:"Nous appliquons des mesures de sécurité appropriées pour protéger les données et empêcher tout accès non autorisé.",
    p4h:"4. Cookies et stockage", p4:"Nous pouvons utiliser des technologies de stockage nécessaires pour conserver vos préférences, comme la langue.",
    p5h:"5. Droits des utilisateurs", p5:"Vous pouvez demander l’accès, la rectification ou la suppression de vos données conformément aux lois applicables.",
    p6h:"6. Contact", p6:"Pour toute question concernant la confidentialité, veuillez contacter notre équipe d’assistance.",
    t1h:"1. Acceptation des conditions", t1:"En utilisant PI Aurea Design, vous acceptez les présentes conditions et la politique de confidentialité.",
    t2h:"2. Utilisation de la plateforme", t2:"Utilisez les outils légalement et ne publiez aucun contenu portant atteinte aux droits d’autrui.",
    t3h:"3. Droits sur les créations", t3:"Les utilisateurs sont responsables des droits nécessaires sur les contenus qu’ils importent.",
    t4h:"4. Abonnements", t4:"Des formules gratuites et payantes peuvent être proposées. Les formules payantes seront activées après intégration et vérification du paiement.",
    t5h:"5. Utilisations interdites", t5:"Il est interdit de créer ou publier du contenu illégal, nuisible ou portant atteinte à la propriété intellectuelle.",
    t6h:"6. Mise à jour des conditions", t6:"Ces conditions peuvent être mises à jour à mesure que les services évoluent. La dernière version sera publiée ici.",
    support:"Assistance et contact", welcome:"Bienvenue", modalDesc:"Connectez-vous à PI Aurea Design",
    email:"Adresse e-mail", password:"Mot de passe", authNotice:"Les comptes seront activés après la configuration d’une authentification sécurisée.",
    emptyPrompt:"Veuillez d’abord décrire votre création.", received:"Votre description a été reçue. La génération sera activée après la connexion du service d’IA.",
    imageError:"La taille de l’image ne doit pas dépasser 5 Mo.", invalidImage:"Veuillez sélectionner un fichier image valide.",
    freeAlert:"La formule gratuite sera activée après la configuration du système d’inscription.",
    paidAlert:"Cette formule sera activée après l’intégration des abonnements et paiements via Pi Network.",
    languageLabel:"Choisir la langue", menuLabel:"Ouvrir le menu", slogan:"CRÉEZ. CONCEVEZ. INSPIREZ."
  },

  es: {
    home:"Inicio", studio:"Estudio de diseño", gallery:"Galería", plans:"Planes", login:"Iniciar sesión",
    support:"Soporte y contacto",
    heroEyebrow:"✦ Plataforma creativa con inteligencia artificial", heroTitle:"Convierte tus ideas en<br><span>creaciones extraordinarias</span>",
    heroDesc:"Descubre el diseño inteligente. Crea imágenes, logotipos y diseños profesionales.",
    start:"Empieza a diseñar ✦", explore:"Descubrir diseños", featuresEyebrow:"Nuestras herramientas creativas",
    featuresTitle:"Todas las herramientas creativas en un solo lugar", featuresDesc:"Una plataforma para liberar tu imaginación.",
    f1h:"Estudio de imágenes con IA",
    f1:"Crea imágenes y obras artísticas con inteligencia artificial.",
    f2h:"Creador de logotipos",
    f2:"Crea logotipos e identidades visuales profesionales.",
    f3h:"Editor de diseño",
    f3:"Edita y personaliza imágenes y diseños.",
    f4h:"Biblioteca de diseños",
    f4:"Guarda tus trabajos y organiza tu biblioteca creativa.",
    studioEyebrow:"Tu espacio creativo",
    studioTitle:"Estudio de diseño",
    studioDesc:"Describe tu idea o sube una imagen para empezar.", promptLabel:"Describe el diseño que quieres crear",
    promptPlaceholder:"Ejemplo: un anuncio profesional para una marca en tonos morados y dorados...",
    upload:"Subir una imagen desde tu dispositivo", formats:"PNG, JPG o WEBP", generate:"✦ Generar con IA",
    studioNotice:"La generación se activará después de conectar el motor de IA.", galleryEyebrow:"Inspiración creativa",
    galleryTitle:"Galería creativa", galleryDesc:"Descubre ideas y creaciones artísticas.",
    g1:"Arte creativo", g2:"Identidad de marca", g3:"Diseño digital",
    plansEyebrow:"Planes de membresía", plansTitle:"Elige tu plan creativo", plansDesc:"Empieza gratis y accede a herramientas más avanzadas.",
    free:"Gratis", soon:"Próximamente", account:"Cuenta personal", basic:"Herramientas básicas", library:"Biblioteca de diseños",
    limited:"Uso limitado", advanced:"Herramientas de diseño avanzadas", moreImages:"Más generaciones de imágenes",
    templates:"Plantillas profesionales", quality:"Descargas de alta calidad", allPro:"Todas las funciones PRO",
    higher:"Límites de uso más altos", advancedTools:"Herramientas avanzadas", storage:"Más espacio de almacenamiento",
    freePlan:"Plan gratuito", details:"Detalles del plan",
    paymentNotice:"Las suscripciones y los pagos mediante Pi Network se activarán después de integrar un sistema de pago seguro.",
    privacy:"Política de privacidad", privacyDesc:"Respetamos tu privacidad y trabajamos para proteger tus datos.",
    terms:"Términos de uso", termsDesc:"Lee estos términos antes de utilizar la plataforma.",
    p1h:"1. Información que recopilamos", p1:"Podemos recopilar datos de la cuenta, información de uso y diseños que decidas subir o guardar.",
    p2h:"2. Uso de la información", p2:"Utilizamos la información para operar los servicios, mejorar la experiencia y gestionar cuentas y suscripciones.",
    p3h:"3. Protección de datos", p3:"Aplicamos medidas de seguridad adecuadas para proteger los datos y evitar accesos no autorizados.",
    p4h:"4. Cookies y almacenamiento", p4:"Podemos utilizar tecnologías de almacenamiento necesarias para guardar preferencias como el idioma.",
    p5h:"5. Derechos del usuario", p5:"Puedes solicitar acceso, corrección o eliminación de tus datos conforme a las leyes aplicables.",
    p6h:"6. Contacto", p6:"Para preguntas sobre privacidad, ponte en contacto con nuestro equipo de soporte.",
    t1h:"1. Aceptación de los términos", t1:"Al utilizar PI Aurea Design, aceptas estos términos de uso y la política de privacidad.",
    t2h:"2. Uso de la plataforma", t2:"Utiliza las herramientas legalmente y no publiques contenido que infrinja los derechos de otras personas.",
    t3h:"3. Derechos sobre los diseños", t3:"Los usuarios son responsables de tener los derechos necesarios sobre los materiales que suben.",
    t4h:"4. Suscripciones", t4:"Se podrán ofrecer planes gratuitos y de pago. Los planes de pago se activarán tras integrar y verificar el sistema de pagos.",
    t5h:"5. Usos prohibidos", t5:"Está prohibido crear o publicar contenido ilegal, dañino o que infrinja la propiedad intelectual.",
    t6h:"6. Actualizaciones de los términos", t6:"Estos términos pueden actualizarse a medida que evolucionen los servicios. La versión vigente se publicará aquí.",
    support:"Soporte y contacto", welcome:"Bienvenido", modalDesc:"Inicia sesión en PI Aurea Design",
    email:"Correo electrónico", password:"Contraseña", authNotice:"Las cuentas se habilitarán después de configurar la autenticación segura.",
    emptyPrompt:"Primero escribe una descripción del diseño.", received:"Hemos recibido tu descripción. La generación se activará cuando se conecte el servicio de IA.",
    imageError:"La imagen no debe superar los 5 MB.", invalidImage:"Selecciona un archivo de imagen válido.",
    freeAlert:"El plan gratuito se habilitará después de configurar el sistema de registro.",
    paidAlert:"Este plan se habilitará después de integrar las suscripciones y los pagos mediante Pi Network.",
    languageLabel:"Seleccionar idioma", menuLabel:"Abrir menú", slogan:"CREA. DISEÑA. INSPIRA."
  },

  de: {
    home:"Startseite", studio:"Designstudio", gallery:"Galerie", plans:"Abonnements", login:"Anmelden",
    support:"Support und Kontakt",
    heroEyebrow:"✦ Kreative Designplattform mit KI", heroTitle:"Verwandle deine Ideen in<br><span>außergewöhnliche Kreationen</span>",
    heroDesc:"Entdecke intelligentes Design. Erstelle professionelle Bilder, Logos und Designs.",
    start:"Jetzt gestalten ✦", explore:"Designs entdecken", featuresEyebrow:"Unsere kreativen Werkzeuge",
    featuresTitle:"Alle Kreativwerkzeuge an einem Ort", featuresDesc:"Eine Plattform, um deiner Fantasie freien Lauf zu lassen.",
    f1h:"KI-Bildstudio",
    f1:"Erstelle Bilder und Kunstwerke mit künstlicher Intelligenz.",
    f2h:"Logo-Ersteller",
    f2:"Gestalte professionelle Logos und visuelle Markenidentitäten.",
    f3h:"Design-Editor",
    f3:"Bearbeite und personalisiere Bilder und Designs.",
    f4h:"Design-Bibliothek",
    f4:"Speichere deine Arbeiten und organisiere deine kreative Bibliothek.",
    studioEyebrow:"Dein kreativer Bereich",
    studioTitle:"Designstudio",
    studioDesc:"Beschreibe deine Idee oder lade ein Bild hoch, um zu beginnen.", promptLabel:"Beschreibe das Design, das du erstellen möchtest",
    promptPlaceholder:"Beispiel: Eine professionelle Markenwerbung in Violett und Gold...",
    upload:"Bild von deinem Gerät hochladen", formats:"PNG, JPG oder WEBP", generate:"✦ Mit KI erstellen",
    studioNotice:"Die Erstellung wird nach der Verbindung der KI-Engine aktiviert.", galleryEyebrow:"Kreative Inspiration",
    galleryTitle:"Kreativgalerie", galleryDesc:"Entdecke Ideen und künstlerische Kreationen.",
    g1:"Kreative Kunst", g2:"Markenidentität", g3:"Digitales Design",
    plansEyebrow:"Mitgliedschaftspläne", plansTitle:"Wähle deinen Kreativplan", plansDesc:"Beginne kostenlos und nutze fortgeschrittene Werkzeuge.",
    free:"Kostenlos", soon:"Demnächst", account:"Persönliches Konto", basic:"Grundlegende Werkzeuge", library:"Designbibliothek",
    limited:"Begrenzte Nutzung", advanced:"Erweiterte Designwerkzeuge", moreImages:"Mehr Bildgenerierungen",
    templates:"Professionelle Vorlagen", quality:"Downloads in hoher Qualität", allPro:"Alle PRO-Funktionen",
    higher:"Höhere Nutzungslimits", advancedTools:"Erweiterte Werkzeuge", storage:"Mehr Speicherplatz",
    freePlan:"Kostenloser Plan", details:"Plandetails",
    paymentNotice:"Abonnements und Pi-Network-Zahlungen werden nach der Integration eines sicheren Zahlungssystems aktiviert.",
    privacy:"Datenschutzrichtlinie", privacyDesc:"Wir respektieren deine Privatsphäre und setzen uns für den Schutz deiner Daten ein.",
    terms:"Nutzungsbedingungen", termsDesc:"Bitte lies diese Bedingungen, bevor du die Plattform nutzt.",
    p1h:"1. Erhobene Informationen", p1:"Wir können Kontodaten, Nutzungsinformationen und Designs erfassen, die du hochlädst oder speicherst.",
    p2h:"2. Verwendung der Informationen", p2:"Wir verwenden Informationen zum Betrieb der Dienste, zur Verbesserung der Nutzungserfahrung und zur Verwaltung von Konten und Abonnements.",
    p3h:"3. Datenschutz", p3:"Wir setzen geeignete Sicherheitsmaßnahmen ein, um Nutzerdaten zu schützen und unbefugten Zugriff zu verhindern.",
    p4h:"4. Cookies und Speicherung", p4:"Wir können notwendige Speichertechnologien verwenden, um Einstellungen wie die Sprache zu speichern.",
    p5h:"5. Nutzerrechte", p5:"Du kannst gemäß den geltenden Gesetzen Zugriff, Berichtigung oder Löschung deiner Daten beantragen.",
    p6h:"6. Kontakt", p6:"Bei Fragen zum Datenschutz wende dich bitte an unser Support-Team.",
    t1h:"1. Zustimmung zu den Bedingungen", t1:"Durch die Nutzung von PI Aurea Design stimmst du diesen Nutzungsbedingungen und der Datenschutzrichtlinie zu.",
    t2h:"2. Nutzung der Plattform", t2:"Nutze die Designwerkzeuge rechtmäßig und veröffentliche keine Inhalte, die Rechte anderer verletzen.",
    t3h:"3. Rechte an Designs", t3:"Nutzer sind dafür verantwortlich, die erforderlichen Rechte an hochgeladenen Materialien zu besitzen.",
    t4h:"4. Abonnements", t4:"Es können kostenlose und kostenpflichtige Pläne angeboten werden. Kostenpflichtige Pläne werden erst nach Integration und Überprüfung der Zahlung aktiviert.",
    t5h:"5. Verbotene Nutzung", t5:"Das Erstellen oder Veröffentlichen illegaler, schädlicher oder das geistige Eigentum verletzender Inhalte ist untersagt.",
    t6h:"6. Änderungen der Bedingungen", t6:"Diese Bedingungen können mit der Weiterentwicklung der Dienste aktualisiert werden. Die aktuelle Version wird hier veröffentlicht.",
    support:"Support und Kontakt", welcome:"Willkommen", modalDesc:"Melde dich bei PI Aurea Design an",
    email:"E-Mail-Adresse", password:"Passwort", authNotice:"Konten werden aktiviert, sobald eine sichere Authentifizierung eingerichtet ist.",
    emptyPrompt:"Bitte gib zuerst eine Designbeschreibung ein.", received:"Deine Beschreibung wurde empfangen. Die Erstellung wird nach Verbindung des KI-Dienstes aktiviert.",
    imageError:"Die Bildgröße darf 5 MB nicht überschreiten.", invalidImage:"Bitte wähle eine gültige Bilddatei aus.",
    freeAlert:"Der kostenlose Plan wird aktiviert, sobald das Registrierungssystem eingerichtet ist.",
    paidAlert:"Dieser Plan wird nach der Integration von Abonnements und Zahlungen über Pi Network aktiviert.",
    languageLabel:"Sprache auswählen", menuLabel:"Menü öffnen", slogan:"ERSCHAFFEN. GESTALTEN. INSPIRIEREN."
  },
  
  it: {
    home:"Home", studio:"Studio di design", gallery:"Galleria", plans:"Abbonamenti", login:"Accedi",
    support:"Assistenza e contatti",
    heroEyebrow:"✦ Piattaforma creativa di design con IA", heroTitle:"Trasforma le tue idee in<br><span>creazioni straordinarie</span>",
    heroDesc:"Scopri il design intelligente. Crea immagini, loghi e progetti professionali.",
    start:"Inizia a progettare ✦", explore:"Esplora i progetti", featuresEyebrow:"I nostri strumenti creativi",
    featuresTitle:"Tutti gli strumenti creativi in un unico posto", featuresDesc:"Una piattaforma per liberare la tua immaginazione.",
    f1h:"Studio di immagini IA",
    f1:"Crea immagini e opere artistiche con l'intelligenza artificiale.",
    f2h:"Creatore di loghi",
    f2:"Crea loghi e identità visive professionali.",
    f3h:"Editor di design",
    f3:"Modifica e personalizza immagini e progetti.",
    f4h:"Libreria di design",
    f4:"Salva i tuoi lavori e organizza la tua biblioteca creativa.",
    studioEyebrow:"Il tuo spazio creativo",
    studioTitle:"Studio di design",
    studioDesc:"Descrivi la tua idea oppure carica un'immagine per iniziare.", promptLabel:"Descrivi il progetto che vuoi creare",
    promptPlaceholder:"Esempio: una pubblicità professionale per un marchio nei colori viola e oro...",
    upload:"Carica un'immagine dal tuo dispositivo", formats:"PNG, JPG o WEBP", generate:"✦ Genera con IA",
    studioNotice:"La generazione sarà attivata dopo il collegamento del motore IA.", galleryEyebrow:"Ispirazione creativa",
    galleryTitle:"Galleria creativa", galleryDesc:"Scopri idee e creazioni artistiche.",
    g1:"Arte creativa", g2:"Identità del marchio", g3:"Design digitale",
    plansEyebrow:"Piani di abbonamento", plansTitle:"Scegli il tuo piano creativo", plansDesc:"Inizia gratuitamente e passa a strumenti più avanzati.",
    free:"Gratuito", soon:"Prossimamente", account:"Account personale", basic:"Strumenti di base", library:"Libreria dei design",
    limited:"Utilizzo limitato", advanced:"Strumenti di design avanzati", moreImages:"Più generazioni di immagini",
    templates:"Modelli professionali", quality:"Download ad alta qualità", allPro:"Tutte le funzionalità PRO",
    higher:"Limiti di utilizzo più elevati", advancedTools:"Strumenti avanzati", storage:"Più spazio di archiviazione",
    freePlan:"Piano gratuito", details:"Dettagli del piano",
    paymentNotice:"Gli abbonamenti e i pagamenti tramite Pi Network saranno attivati dopo l'integrazione di un sistema di pagamento sicuro.",
    privacy:"Informativa sulla privacy", privacyDesc:"Rispettiamo la tua privacy e lavoriamo per proteggere i tuoi dati.",
    terms:"Termini di utilizzo", termsDesc:"Leggi questi termini prima di utilizzare la piattaforma.",
    p1h:"1. Informazioni raccolte", p1:"Possiamo raccogliere dati dell'account, informazioni sull'utilizzo e progetti che scegli di caricare o salvare.",
    p2h:"2. Utilizzo delle informazioni", p2:"Utilizziamo le informazioni per fornire i servizi, migliorare l'esperienza e gestire account e abbonamenti.",
    p3h:"3. Protezione dei dati", p3:"Adottiamo misure di sicurezza adeguate per proteggere i dati degli utenti e impedire accessi non autorizzati.",
    p4h:"4. Cookie e archiviazione", p4:"Possiamo utilizzare tecnologie di archiviazione necessarie per salvare preferenze come la lingua.",
    p5h:"5. Diritti dell'utente", p5:"Puoi richiedere l'accesso, la correzione o la cancellazione dei tuoi dati secondo le leggi applicabili.",
    p6h:"6. Contatti", p6:"Per domande sulla privacy, contatta il nostro team di assistenza.",
    t1h:"1. Accettazione dei termini", t1:"Utilizzando PI Aurea Design, accetti questi termini di utilizzo e l'informativa sulla privacy.",
    t2h:"2. Utilizzo della piattaforma", t2:"Utilizza gli strumenti in modo legale e non pubblicare contenuti che violano i diritti altrui.",
    t3h:"3. Diritti sui design", t3:"Gli utenti sono responsabili di possedere i diritti necessari sui materiali che caricano.",
    t4h:"4. Abbonamenti", t4:"Potranno essere disponibili piani gratuiti e a pagamento. I piani a pagamento saranno attivati dopo l'integrazione e la verifica del pagamento.",
    t5h:"5. Utilizzi vietati", t5:"È vietato creare o pubblicare contenuti illegali, dannosi o che violano la proprietà intellettuale.",
    t6h:"6. Aggiornamenti dei termini", t6:"Questi termini possono essere aggiornati con l'evoluzione dei servizi. La versione aggiornata sarà pubblicata qui.",
    support:"Assistenza e contatti", welcome:"Benvenuto", modalDesc:"Accedi a PI Aurea Design",
    email:"Indirizzo e-mail", password:"Password", authNotice:"Gli account saranno attivati dopo la configurazione di un sistema di autenticazione sicuro.",
    emptyPrompt:"Inserisci prima una descrizione del progetto.", received:"La tua descrizione è stata ricevuta. La generazione sarà attivata dopo il collegamento del servizio IA.",
    imageError:"L'immagine non deve superare i 5 MB.", invalidImage:"Seleziona un file immagine valido.",
    freeAlert:"Il piano gratuito sarà attivato dopo la configurazione del sistema di registrazione.",
    paidAlert:"Questo piano sarà attivato dopo l'integrazione degli abbonamenti e dei pagamenti tramite Pi Network.",
    languageLabel:"Seleziona la lingua", menuLabel:"Apri il menu", slogan:"CREA. PROGETTA. ISPIRA."
  },

  ja: {
    home:"ホーム", studio:"デザインスタジオ", gallery:"ギャラリー", plans:"プラン", login:"ログイン",
    support:"サポート・お問い合わせ",
    heroEyebrow:"✦ AIクリエイティブデザインプラットフォーム", heroTitle:"あなたのアイデアを<br><span>素晴らしい作品に</span>",
    heroDesc:"スマートなデザインを体験しましょう。プロ品質の画像、ロゴ、デザインを作成できます。",
    start:"デザインを始める ✦", explore:"デザインを見る", featuresEyebrow:"クリエイティブツール",
    featuresTitle:"すべてのクリエイティブツールを一か所に", featuresDesc:"想像力を自由に広げるためのプラットフォーム。",
    f1h:"AI画像スタジオ",
    f1:"人工知能を使って画像やアート作品を作成します。",
    f2h:"ロゴメーカー",
    f2:"プロフェッショナルなロゴとビジュアルアイデンティティを作成します。",
    f3h:"デザインエディター",
    f3:"画像やデザインを編集してカスタマイズします。",
    f4h:"デザインライブラリ",
    f4:"作品を保存し、クリエイティブライブラリを整理します。",
    studioEyebrow:"あなたのクリエイティブ空間",
    studioTitle:"デザインスタジオ",
    studioDesc:"アイデアを入力するか、画像をアップロードして始めましょう。", promptLabel:"作成したいデザインを説明してください",
    promptPlaceholder:"例：紫と金を基調としたブランド向けのプロフェッショナルな広告...",
    upload:"デバイスから画像をアップロード", formats:"PNG、JPG、WEBP", generate:"✦ AIでデザインを生成",
    studioNotice:"AIエンジン接続後に生成機能が有効になります。", galleryEyebrow:"クリエイティブなインスピレーション",
    galleryTitle:"クリエイティブギャラリー", galleryDesc:"アイデアやアート作品を発見しましょう。",
    g1:"クリエイティブアート", g2:"ブランドアイデンティティ", g3:"デジタルデザイン",
    plansEyebrow:"メンバーシッププラン", plansTitle:"クリエイティブプランを選択", plansDesc:"無料で始めて、より高度なツールへアップグレードしましょう。",
    free:"無料", soon:"近日公開", account:"個人アカウント", basic:"基本ツール", library:"デザインライブラリ",
    limited:"利用制限あり", advanced:"高度なデザインツール", moreImages:"画像生成回数の追加",
    templates:"プロ仕様のテンプレート", quality:"高画質ダウンロード", allPro:"すべてのPRO機能",
    higher:"利用上限の引き上げ", advancedTools:"高度なツール", storage:"ストレージ容量の追加",
    freePlan:"無料プラン", details:"プランの詳細",
    paymentNotice:"安全な決済システムの統合後、Pi Networkによるサブスクリプションと支払いが有効になります。",
    privacy:"プライバシーポリシー", privacyDesc:"お客様のプライバシーを尊重し、データの保護に努めます。",
    terms:"利用規約", termsDesc:"プラットフォームを利用する前に、以下の規約をお読みください。",
    p1h:"1. 収集する情報", p1:"アカウント情報、利用情報、お客様がアップロードまたは保存することを選択したデザインを収集する場合があります。",
    p2h:"2. 情報の利用", p2:"サービスの運営、ユーザー体験の向上、アカウントおよびサブスクリプションの管理に情報を使用します。",
    p3h:"3. データの保護", p3:"ユーザーデータを保護し、不正アクセスを防ぐために適切なセキュリティ対策を実施します。",
    p4h:"4. Cookieと保存機能", p4:"言語などの設定を保存するために必要な保存技術を使用する場合があります。",
    p5h:"5. ユーザーの権利", p5:"適用される法律に従って、データへのアクセス、訂正、削除を請求できます。",
    p6h:"6. お問い合わせ", p6:"プライバシーに関するご質問は、サポートチームまでお問い合わせください。",
    t1h:"1. 規約への同意", t1:"PI Aurea Designを利用することで、本利用規約およびプライバシーポリシーに同意したものとみなされます。",
    t2h:"2. プラットフォームの利用", t2:"デザインツールは合法的に使用し、他者の権利を侵害するコンテンツを公開しないでください。",
    t3h:"3. デザインの権利", t3:"アップロードする素材に必要な権利を保有する責任はユーザーにあります。",
    t4h:"4. サブスクリプション", t4:"無料プランと有料プランが提供される場合があります。有料プランは決済システムの統合と確認後に有効になります。",
    t5h:"5. 禁止事項", t5:"違法、有害、または知的財産権を侵害するコンテンツの作成や公開は禁止されています。",
    t6h:"6. 規約の更新", t6:"サービスの進化に伴い、本規約を更新する場合があります。最新版はこのページに掲載されます。",
    support:"サポート・お問い合わせ", welcome:"ようこそ", modalDesc:"PI Aurea Designにログイン",
    email:"メールアドレス", password:"パスワード", authNotice:"安全な認証システムの設定後にアカウント機能が有効になります。",
    emptyPrompt:"最初にデザインの説明を入力してください。", received:"説明を受け付けました。AIサービス接続後に生成機能が有効になります。",
    imageError:"画像サイズは5MB以下にしてください。", invalidImage:"有効な画像ファイルを選択してください。",
    freeAlert:"登録システムの設定後に無料プランが有効になります。",
    paidAlert:"Pi Networkによるサブスクリプションと決済の統合後に、このプランが有効になります。",
    languageLabel:"言語を選択", menuLabel:"メニューを開く", slogan:"創造する。デザインする。ひらめきを。"
  },

  pt: {
    home:"Início", studio:"Estúdio de Design", gallery:"Galeria", plans:"Planos", login:"Entrar",
    support:"Suporte e contato",
    heroEyebrow:"✦ Plataforma criativa de design com IA", heroTitle:"Transforme suas ideias em<br><span>criações extraordinárias</span>",
    heroDesc:"Descubra o design inteligente. Crie imagens, logotipos e designs profissionais.",
    start:"Comece a criar ✦", explore:"Explorar designs", featuresEyebrow:"Nossas ferramentas criativas",
    featuresTitle:"Todas as ferramentas criativas em um só lugar", featuresDesc:"Uma plataforma para liberar sua imaginação.",
    f1h:"Estúdio de Imagens com IA",
    f1:"Crie imagens e obras de arte usando inteligência artificial.",
    f2h:"Criador de Logotipos",
    f2:"Crie logotipos e identidades visuais profissionais.",
    f3h:"Editor de Design",
    f3:"Edite e personalize imagens e designs.",
    f4h:"Biblioteca de Designs",
    f4:"Salve seus trabalhos e organize sua biblioteca criativa.",
    studioEyebrow:"Seu espaço criativo",
    studioTitle:"Estúdio de Design",
    studioDesc:"Descreva sua ideia ou envie uma imagem para começar.", promptLabel:"Descreva o design que deseja criar",
    promptPlaceholder:"Exemplo: um anúncio profissional para uma marca nas cores roxo e dourado...",
    upload:"Enviar uma imagem do seu dispositivo", formats:"PNG, JPG ou WEBP", generate:"✦ Gerar com IA",
    studioNotice:"A geração será ativada após a conexão do mecanismo de IA.", galleryEyebrow:"Inspiração criativa",
    galleryTitle:"Galeria criativa", galleryDesc:"Descubra ideias e criações artísticas.",
    g1:"Arte criativa", g2:"Identidade da marca", g3:"Design digital",
    plansEyebrow:"Planos de assinatura", plansTitle:"Escolha seu plano criativo", plansDesc:"Comece gratuitamente e tenha acesso a ferramentas mais avançadas.",
    free:"Grátis", soon:"Em breve", account:"Conta pessoal", basic:"Ferramentas básicas", library:"Biblioteca de designs",
    limited:"Uso limitado", advanced:"Ferramentas avançadas de design", moreImages:"Mais gerações de imagens",
    templates:"Modelos profissionais", quality:"Downloads em alta qualidade", allPro:"Todos os recursos PRO",
    higher:"Limites de uso maiores", advancedTools:"Ferramentas avançadas", storage:"Mais espaço de armazenamento",
    freePlan:"Plano gratuito", details:"Detalhes do plano",
    paymentNotice:"As assinaturas e os pagamentos pela Pi Network serão ativados após a integração de um sistema de pagamento seguro.",
    privacy:"Política de privacidade", privacyDesc:"Respeitamos sua privacidade e trabalhamos para proteger seus dados.",
    terms:"Termos de uso", termsDesc:"Leia estes termos antes de utilizar a plataforma.",
    p1h:"1. Informações coletadas", p1:"Podemos coletar dados da conta, informações de uso e designs que você escolher enviar ou salvar na plataforma.",
    p2h:"2. Uso das informações", p2:"Utilizamos as informações para operar os serviços, melhorar a experiência e gerenciar contas e assinaturas.",
    p3h:"3. Proteção de dados", p3:"Aplicamos medidas de segurança adequadas para proteger os dados dos usuários e impedir acessos não autorizados.",
    p4h:"4. Cookies e armazenamento", p4:"Podemos utilizar tecnologias de armazenamento necessárias para salvar preferências, como o idioma.",
    p5h:"5. Direitos do usuário", p5:"Você pode solicitar acesso, correção ou exclusão dos seus dados conforme as leis aplicáveis.",
    p6h:"6. Contato", p6:"Para dúvidas sobre privacidade, entre em contato com nossa equipe de suporte.",
    t1h:"1. Aceitação dos termos", t1:"Ao utilizar PI Aurea Design, você concorda com estes termos de uso e com a política de privacidade.",
    t2h:"2. Uso da plataforma", t2:"Utilize as ferramentas legalmente e não publique conteúdo que viole os direitos de outras pessoas.",
    t3h:"3. Direitos sobre os designs", t3:"Os usuários são responsáveis por possuir os direitos necessários sobre os materiais enviados.",
    t4h:"4. Assinaturas", t4:"Planos gratuitos e pagos poderão ser oferecidos. Os planos pagos serão ativados após a integração e verificação do pagamento.",
    t5h:"5. Usos proibidos", t5:"É proibido criar ou publicar conteúdo ilegal, prejudicial ou que viole a propriedade intelectual.",
    t6h:"6. Atualizações dos termos", t6:"Estes termos poderão ser atualizados conforme os serviços evoluírem. A versão atualizada será publicada nesta página.",
    support:"Suporte e contato", welcome:"Bem-vindo", modalDesc:"Entre no PI Aurea Design",
    email:"Endereço de e-mail", password:"Senha", authNotice:"As contas serão ativadas após a configuração de um sistema de autenticação seguro.",
    emptyPrompt:"Digite primeiro uma descrição do design.", received:"Sua descrição foi recebida. A geração será ativada após a conexão do serviço de IA.",
    imageError:"A imagem não pode ultrapassar 5 MB.", invalidImage:"Selecione um arquivo de imagem válido.",
    freeAlert:"O plano gratuito será ativado após a configuração do sistema de cadastro.",
    paidAlert:"Este plano será ativado após a integração das assinaturas e dos pagamentos pela Pi Network.",
    languageLabel:"Selecionar idioma", menuLabel:"Abrir menu", slogan:"CRIE. DESENHE. INSPIRE."
  },

  zh: {
    home:"首页", studio:"设计工作室", gallery:"作品画廊", plans:"订阅计划", login:"登录",
    support:"支持与联系",
    heroEyebrow:"✦ AI智能创意设计平台", heroTitle:"将您的想法变成<br><span>非凡的创意作品</span>",
    heroDesc:"体验智能设计。创建专业图片、标志和设计作品，让创意成为现实。",
    start:"立即开始设计 ✦", explore:"探索设计作品", featuresEyebrow:"创意工具",
    featuresTitle:"所有创意工具尽在一处", featuresDesc:"释放想象力的一站式创意平台。",
    f1h:"AI 图像工作室",
    f1:"使用人工智能创建图片和艺术作品。",
    f2h:"标志设计工具",
    f2:"设计专业标志和品牌视觉形象。",
    f3h:"设计编辑器",
    f3:"编辑图片和设计，并进行个性化定制。",
    f4h:"设计作品库",
    f4:"保存作品并整理您的创意图库。",
    studioEyebrow:"您的创意空间",
    studioTitle:"设计工作室",
    studioDesc:"描述您的创意，或上传图片以开始设计。", promptLabel:"描述您想要创建的设计",
    promptPlaceholder:"例如：以紫色和金色为主色调的专业品牌广告...",
    upload:"从设备上传图片", formats:"PNG、JPG 或 WEBP", generate:"✦ 使用 AI 生成设计",
    studioNotice:"连接 AI 引擎后将启用生成服务。", galleryEyebrow:"创意灵感",
    galleryTitle:"创意作品画廊", galleryDesc:"探索创意灵感和艺术作品。",
    g1:"创意艺术", g2:"品牌形象", g3:"数字设计",
    plansEyebrow:"会员计划", plansTitle:"选择您的创意计划", plansDesc:"免费开始，升级即可使用更高级的工具。",
    free:"免费", soon:"即将推出", account:"个人账户", basic:"基础工具", library:"设计图库",
    limited:"使用次数有限", advanced:"高级设计工具", moreImages:"更多图片生成次数",
    templates:"专业模板", quality:"高清下载", allPro:"全部 PRO 功能",
    higher:"更高的使用额度", advancedTools:"高级工具", storage:"更多存储空间",
    freePlan:"免费计划", details:"计划详情",
    paymentNotice:"完成安全支付系统集成后，将启用 Pi Network 订阅和付款功能。",
    privacy:"隐私政策", privacyDesc:"我们尊重您的隐私，并致力于保护您的数据。",
    terms:"使用条款", termsDesc:"使用本平台前，请阅读以下条款。",
    p1h:"1. 我们收集的信息", p1:"我们可能收集账户信息、使用数据，以及您选择上传或保存在平台上的设计作品。",
    p2h:"2. 信息的使用", p2:"我们使用相关信息来运营服务、改善用户体验，并管理账户和订阅。",
    p3h:"3. 数据保护", p3:"我们采取适当的安全措施来保护用户数据，并防止未经授权的访问。",
    p4h:"4. Cookie 与存储", p4:"我们可能使用必要的存储技术来保存语言等偏好设置。",
    p5h:"5. 用户权利", p5:"您可以根据适用法律请求访问、更正或删除您的个人数据。",
    p6h:"6. 联系我们", p6:"如有隐私相关问题，请联系我们的支持团队。",
    t1h:"1. 接受条款", t1:"使用 PI Aurea Design 即表示您同意本使用条款和隐私政策。",
    t2h:"2. 平台使用", t2:"请合法使用设计工具，不得发布侵犯他人权利的内容。",
    t3h:"3. 设计作品权利", t3:"用户有责任确保自己拥有上传材料所需的相关权利。",
    t4h:"4. 订阅服务", t4:"平台可能提供免费和付费计划。付费计划将在支付系统集成并验证后启用。",
    t5h:"5. 禁止行为", t5:"禁止创建或发布非法、有害或侵犯知识产权的内容。",
    t6h:"6. 条款更新", t6:"随着服务的发展，我们可能更新本条款。最新版本将在此页面发布。",
    support:"支持与联系", welcome:"欢迎", modalDesc:"登录 PI Aurea Design",
    email:"电子邮箱", password:"密码", authNotice:"安全身份验证系统配置完成后，将启用账户功能。",
    emptyPrompt:"请先输入设计描述。", received:"已收到您的描述。连接 AI 服务后将启用设计生成功能。",
    imageError:"图片大小不得超过 5 MB。", invalidImage:"请选择有效的图片文件。",
    freeAlert:"注册系统配置完成后将启用免费计划。",
    paidAlert:"集成 Pi Network 订阅和支付功能后，将启用此计划。",
    languageLabel:"选择语言", menuLabel:"打开菜单", slogan:"创造。设计。启发。"
  },

  tr: {
    home:"Ana Sayfa", studio:"Tasarım Stüdyosu", gallery:"Galeri", plans:"Planlar", login:"Giriş Yap",
    support:"Destek ve İletişim",
    heroEyebrow:"✦ Yapay Zeka Destekli Yaratıcı Tasarım Platformu", heroTitle:"Fikirlerini<br><span>olağanüstü tasarımlara dönüştür</span>",
    heroDesc:"Akıllı tasarımı keşfet. Profesyonel görseller, logolar ve tasarımlar oluştur.",
    start:"Tasarlamaya Başla ✦", explore:"Tasarımları Keşfet", featuresEyebrow:"Yaratıcı Araçlarımız",
    featuresTitle:"Tüm Yaratıcı Araçlar Tek Bir Yerde", featuresDesc:"Hayal gücünü özgür bırakabileceğin tek bir platform.",
    f1h:"Yapay Zekâ Görsel Stüdyosu",
    f1:"Yapay zekâ ile görseller ve sanat eserleri oluştur.",
    f2h:"Logo Oluşturucu",
    f2:"Profesyonel logolar ve görsel marka kimlikleri oluştur.",
    f3h:"Tasarım Düzenleyici",
    f3:"Görselleri ve tasarımları düzenle ve kişiselleştir.",
    f4h:"Tasarım Kütüphanesi",
    f4:"Çalışmalarını kaydet ve yaratıcı kütüphaneni düzenle.",
    studioEyebrow:"Yaratıcı Alanın",
    studioTitle:"Tasarım Stüdyosu",
    studioDesc:"Fikrini açıkla veya başlamak için bir görsel yükle.", promptLabel:"Oluşturmak istediğin tasarımı açıkla",
    promptPlaceholder:"Örnek: Mor ve altın renklerde profesyonel bir marka reklamı...",
    upload:"Cihazından görsel yükle", formats:"PNG, JPG veya WEBP", generate:"✦ Yapay Zeka ile Oluştur",
    studioNotice:"Yapay zeka motoru bağlandıktan sonra görsel oluşturma etkinleştirilecektir.", galleryEyebrow:"Yaratıcı İlham",
    galleryTitle:"Yaratıcı Galeri", galleryDesc:"Fikirleri ve sanatsal çalışmaları keşfet.",
    g1:"Yaratıcı Sanat", g2:"Marka Kimliği", g3:"Dijital Tasarım",
    plansEyebrow:"Üyelik Planları", plansTitle:"Yaratıcı Planını Seç", plansDesc:"Ücretsiz başla ve daha gelişmiş araçlara geç.",
    free:"Ücretsiz", soon:"Çok Yakında", account:"Kişisel hesap", basic:"Temel araçlar", library:"Tasarım kütüphanesi",
    limited:"Sınırlı kullanım", advanced:"Gelişmiş tasarım araçları", moreImages:"Daha fazla görsel oluşturma",
    templates:"Profesyonel şablonlar", quality:"Yüksek kaliteli indirmeler", allPro:"Tüm PRO özellikleri",
    higher:"Daha yüksek kullanım limitleri", advancedTools:"Gelişmiş araçlar", storage:"Daha fazla depolama alanı",
    freePlan:"Ücretsiz Plan", details:"Plan Detayları",
    paymentNotice:"Güvenli ödeme sistemi entegre edildikten sonra Pi Network abonelikleri ve ödemeleri etkinleştirilecektir.",
    privacy:"Gizlilik Politikası", privacyDesc:"Gizliliğine saygı duyuyor ve verilerini korumak için çalışıyoruz.",
    terms:"Kullanım Koşulları", termsDesc:"Platformu kullanmadan önce lütfen bu koşulları oku.",
    p1h:"1. Toplanan Bilgiler", p1:"Hesap bilgilerini, kullanım verilerini ve platforma yüklemeyi veya kaydetmeyi seçtiğin tasarımları toplayabiliriz.",
    p2h:"2. Bilgilerin Kullanımı", p2:"Bilgileri hizmetleri sunmak, kullanıcı deneyimini geliştirmek ve hesapları ve abonelikleri yönetmek için kullanırız.",
    p3h:"3. Veri Koruması", p3:"Kullanıcı verilerini korumak ve yetkisiz erişimi önlemek için uygun güvenlik önlemleri uygularız.",
    p4h:"4. Çerezler ve Depolama", p4:"Dil gibi tercihlerini kaydetmek için gerekli depolama teknolojilerini kullanabiliriz.",
    p5h:"5. Kullanıcı Hakları", p5:"Yürürlükteki yasalara uygun olarak verilerine erişim, düzeltme veya silme talebinde bulunabilirsin.",
    p6h:"6. İletişim", p6:"Gizlilikle ilgili soruların için lütfen destek ekibimizle iletişime geç.",
    t1h:"1. Koşulların Kabulü", t1:"PI Aurea Design platformunu kullanarak bu kullanım koşullarını ve gizlilik politikasını kabul etmiş olursun.",
    t2h:"2. Platformun Kullanımı", t2:"Tasarım araçlarını yasalara uygun kullan ve başkalarının haklarını ihlal eden içerikler yayınlama.",
    t3h:"3. Tasarım Hakları", t3:"Kullanıcılar, yükledikleri materyaller için gerekli haklara sahip olmaktan sorumludur.",
    t4h:"4. Abonelikler", t4:"Ücretsiz ve ücretli planlar sunulabilir. Ücretli planlar, ödeme sistemi entegre edilip doğrulandıktan sonra etkinleştirilir.",
    t5h:"5. Yasaklanan Kullanım", t5:"Yasa dışı, zararlı veya fikri mülkiyet haklarını ihlal eden içerik oluşturmak ya da yayınlamak yasaktır.",
    t6h:"6. Koşulların Güncellenmesi", t6:"Hizmetler geliştikçe bu koşullar güncellenebilir. Güncel sürüm bu sayfada yayınlanacaktır.",
    support:"Destek ve İletişim", welcome:"Hoş Geldin", modalDesc:"PI Aurea Design hesabına giriş yap",
    email:"E-posta adresi", password:"Şifre", authNotice:"Hesaplar, güvenli kimlik doğrulama sistemi yapılandırıldıktan sonra etkinleştirilecektir.",
    emptyPrompt:"Lütfen önce bir tasarım açıklaması yaz.", received:"Açıklaman alındı. Yapay zeka hizmeti bağlandıktan sonra oluşturma etkinleştirilecektir.",
    imageError:"Görsel boyutu 5 MB'ı geçmemelidir.", invalidImage:"Lütfen geçerli bir görsel dosyası seç.",
    freeAlert:"Ücretsiz plan, kayıt sistemi yapılandırıldıktan sonra etkinleştirilecektir.",
    paidAlert:"Bu plan, Pi Network abonelik ve ödeme entegrasyonundan sonra etkinleştirilecektir.",
    languageLabel:"Dil seç", menuLabel:"Menüyü aç", slogan:"YARAT. TASARLA. İLHAM VER."
  },
  
};

// =====================================
// 1. Supported languages
// =====================================

const supportedLanguages = [
  "ar", "en", "fr", "es", "de",
  "it", "ja", "pt", "zh", "tr"
];

const languageNames = {
  ar: "العربية",
  en: "English",
  fr: "Français",
  es: "Español",
  de: "Deutsch",
  it: "Italiano",
  ja: "日本語",
  pt: "Português",
  zh: "简体中文",
  tr: "Türkçe"
};

// =====================================
// 2. Translation helper
// =====================================

function setText(selector, value) {
  const element = $(selector);

  if (element && value !== undefined) {
    element.textContent = value;
  }
}

function setHTML(selector, value) {
  const element = $(selector);

  if (element && value !== undefined) {
    element.innerHTML = value;
  }
}

function setPlaceholder(selector, value) {
  const element = $(selector);

  if (element && value !== undefined) {
    element.placeholder = value;
  }
}

// =====================================
// 3. Apply selected language
// =====================================

const languageSelect = $("#language");
let currentPiUsername = "";
let currentPiAccessToken = "";
let currentPiWalletAddress = null;

let a2uPayoutInProgress = false;

const a2uPayoutBtn = document.getElementById("a2uPayoutBtn");

if (a2uPayoutBtn) {
  a2uPayoutBtn.addEventListener("click", async () => {
    if (a2uPayoutInProgress) return;

    if (!currentPiAccessToken) {
      alert("يرجى تسجيل الدخول بحساب Pi أولاً.");
      return;
    }

    const confirmed = confirm(
      "هل تريد استلام مكافأة 0.1 Pi من محفظة التطبيق على Testnet؟"
    );

    if (!confirmed) return;

    a2uPayoutInProgress = true;
    a2uPayoutBtn.disabled = true;

    const originalText = a2uPayoutBtn.textContent;
    a2uPayoutBtn.textContent = "جارٍ معالجة الطلب...";

    try {
      const response = await fetch("/api/a2u/payout", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${currentPiAccessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({})
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "تعذر إتمام عملية المكافأة."
        );
      }

      alert("تم إرسال مكافأة 0.1 Pi بنجاح.");

    } catch (error) {
      console.error("A2U payout error:", error);
      alert(error.message);

    } finally {
      a2uPayoutInProgress = false;
      a2uPayoutBtn.disabled = false;
      a2uPayoutBtn.textContent = originalText;
    }
  });
}

function applyLanguage(lang) {
  if (!translations[lang]) {
    lang = "en";
  }

  const t = translations[lang];

  // Language direction
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  // Navigation
  const navigationItems = [
    t.home,
    t.studio,
    t.gallery,
    t.plans
  ];

  const navLinks = $$("#navigation a");

  navLinks.forEach((link, index) => {
    if (navigationItems[index] !== undefined) {
      link.textContent = navigationItems[index];
    }
  });

  setText("#loginBtnText", currentPiUsername || t.login);
  setText("#supportLink", t.support);
  

  // Hero section
  setText(".hero .eyebrow", t.heroEyebrow);
  setHTML(".hero h1", t.heroTitle);
  setText(".hero-content > p", t.heroDesc);
  setText(".hero-buttons .primary-btn", t.start);
  setText(".hero-buttons .secondary-btn", t.explore);

  // Features section
  setText(".features .eyebrow", t.featuresEyebrow);
  setText(".features h2", t.featuresTitle);
  setText(".features .section-heading p", t.featuresDesc);

  const featureTitles = [t.f1h, t.f2h, t.f3h, t.f4h];
  const featureDescriptions = [t.f1, t.f2, t.f3, t.f4];

  $$(".feature-card").forEach((card, index) => {
    const heading = card.querySelector("h3");
    const paragraph = card.querySelector("p");

    if (heading && featureTitles[index]) {
      heading.textContent = featureTitles[index];
    }

    if (paragraph && featureDescriptions[index]) {
      paragraph.textContent = featureDescriptions[index];
    }
  });

  // Studio section
  setText("#studio .eyebrow", t.studioEyebrow);
  setText("#studio h2", t.studioTitle);
  setText("#studio .section-heading p", t.studioDesc);
  setText('label[for="designPrompt"]', t.promptLabel);
  setPlaceholder("#designPrompt", t.promptPlaceholder);
  setText(".upload-label strong", t.upload);
  setText(".upload-label small", t.formats);
  setText("#generateBtn", t.generate);
  setText("#studioMessage", t.studioNotice);

  // Gallery section
  setText(".gallery .eyebrow", t.galleryEyebrow);
  setText(".gallery h2", t.galleryTitle);
  setText(".gallery .section-heading p", t.galleryDesc);

  const galleryTitles = [t.g1, t.g2, t.g3];

  $$(".gallery-item").forEach((item, index) => {
    const heading = item.querySelector("h3");

    if (heading && galleryTitles[index]) {
      heading.textContent = galleryTitles[index];
    }
  });

  // Plans section
  setText(".plans .eyebrow", t.plansEyebrow);
  setText(".plans h2", t.plansTitle);
  setText(".plans .section-heading p", t.plansDesc);
  
  // Translate plan prices
  const planPrices = [t.free, t.soon, t.soon];

  $$(".plan-card").forEach((card, index) => {
    const price = card.querySelector(".price");

    if (price && planPrices[index]) {
      price.textContent = planPrices[index];
    }
  });
  
  const planFeatures = [
    [t.account, t.basic, t.library, t.limited],
    [t.advanced, t.moreImages, t.templates, t.quality],
    [t.allPro, t.higher, t.advancedTools, t.storage]
  ];

  $$(".plan-card").forEach((card, index) => {
    const items = card.querySelectorAll("li");

    items.forEach((item, itemIndex) => {
      const translated = planFeatures[index]?.[itemIndex];

      if (translated) {
        item.textContent = translated;
      }
    });

    const button = card.querySelector(".plan-btn");

    if (button) {
      button.textContent = index === 0 ? t.freePlan : t.details;
    }
  });

  setText(".plans > .notice", t.paymentNotice);

  // Privacy policy
  setText("#privacy .eyebrow", t.privacy);
  setText("#privacy .section-heading h2", t.privacy);
  setText("#privacy .section-heading p", t.privacyDesc);

  const privacyHeadings = [
    t.p1h, t.p2h, t.p3h,
    t.p4h, t.p5h, t.p6h
  ];

  const privacyParagraphs = [
    t.p1, t.p2, t.p3,
    t.p4, t.p5, t.p6
  ];

  const privacyContent = $$("#privacy .legal-content");

  privacyContent.forEach((section) => {
    const headings = section.querySelectorAll("h3");
    const paragraphs = section.querySelectorAll("p");

    headings.forEach((heading, index) => {
      if (privacyHeadings[index]) {
        heading.textContent = privacyHeadings[index];
      }
    });

    paragraphs.forEach((paragraph, index) => {
      if (privacyParagraphs[index]) {
        paragraph.textContent = privacyParagraphs[index];
      }
    });
  });

  // Terms of use
  setText("#terms .eyebrow", t.terms);
  setText("#terms .section-heading h2", t.terms);
  setText("#terms .section-heading p", t.termsDesc);

  const termsHeadings = [
    t.t1h, t.t2h, t.t3h,
    t.t4h, t.t5h, t.t6h
  ];

  const termsParagraphs = [
    t.t1, t.t2, t.t3,
    t.t4, t.t5, t.t6
  ];

  const termsContent = $$("#terms .legal-content");

  termsContent.forEach((section) => {
    const headings = section.querySelectorAll("h3");
    const paragraphs = section.querySelectorAll("p");

    headings.forEach((heading, index) => {
      if (termsHeadings[index]) {
        heading.textContent = termsHeadings[index];
      }
    });

    paragraphs.forEach((paragraph, index) => {
      if (termsParagraphs[index]) {
        paragraph.textContent = termsParagraphs[index];
      }
    });
  });

  // Footer
  const footerLinks = $$(".footer-links a");

  if (footerLinks[0]) footerLinks[0].textContent = t.privacy;
  if (footerLinks[1]) footerLinks[1].textContent = t.terms;

  setText("footer p", t.slogan);

  // Login modal
  setText("#loginModal h2", t.welcome);
  setText("#loginModal p", t.modalDesc);
  setPlaceholder('#loginModal input[type="email"]', t.email);
  setPlaceholder('#loginModal input[type="password"]', t.password);

  // Language selector
  if (languageSelect) {
    languageSelect.value = lang;
  }

  // Save language preference
  try {
    localStorage.setItem("piAureaLanguage", lang);
  } catch (error) {
    console.warn("Language preference could not be saved.");
  }

  // Update accessibility
  if (languageSelect) {
    languageSelect.setAttribute("aria-label", t.languageLabel);
  }

  const menuToggle = $("#menuToggle");

  if (menuToggle) {
    menuToggle.setAttribute("aria-label", t.menuLabel);
  }
}

// =====================================
// 4. Language selector
// =====================================


if (languageSelect) {
  languageSelect.addEventListener("change", (event) => {
    
    applyLanguage(event.target.value);
  });
}


// =====================================
// 5. Load saved language
// =====================================

let savedLanguage = "ar";

try {
  const storedLanguage = localStorage.getItem("piAureaLanguage");

  if (storedLanguage && supportedLanguages.includes(storedLanguage)) {
    savedLanguage = storedLanguage;
  }
} catch (error) {
  console.warn("Saved language could not be loaded.");
}

applyLanguage(savedLanguage);

// =====================================
// 6. Mobile navigation
// =====================================

const menuToggle = $("#menuToggle");
const navigation = $("#navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


// =====================================
// 7. Login and automatic Pi session
// =====================================

const loginModal = $("#loginModal");
const loginBtn = $("#loginBtn");

async function authenticatePiUser(showMessages = false) {
  if (!window.Pi || !loginBtn) {
    if (showMessages) {
      alert("Please open PI Aurea Design in Pi Browser.");
    }
    return;
  }

  if (loginBtn.disabled) return;

  loginBtn.disabled = true;

  try {
    const authResult = await window.Pi.authenticate(
      ["username", "payments", "wallet_address"],
      function (payment) {
        console.warn("Incomplete payment found:", payment.identifier);
        incompletePiPayment = payment;
      }
    );
alert(
  "Wallet Address Available: " +
  Boolean(authResult.user?.wallet_address)
);
    if (!authResult || !authResult.accessToken) {
      throw new Error("Pi authentication failed.");
    }

    const response = await fetch("/api/auth/verify", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${authResult.accessToken}`
      }
    });

    const result = await response.json();
alert(
  "Pi Auth Check\n" +
  "Success: " + result.success + "\n" +
  "Username: " + result.username + "\n" +
  "Wallet Address Available: " + Boolean(result.wallet_address)
);
    if (!response.ok || !result.success) {
      throw new Error("Pi account verification failed.");
    }

    currentPiUsername = result.username;
    currentPiAccessToken = authResult.accessToken;
    currentPiWalletAddress = null;

    if (loginModal) {
      loginModal.classList.remove("active");
    }

    $("#loginBtnText").textContent = currentPiUsername;

    if (incompletePiPayment) {
      try {
        const recoveryResponse = await fetch("/api/payments/recover", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${currentPiAccessToken}`
          },
          body: JSON.stringify({
            paymentId: incompletePiPayment.identifier,
            txid: incompletePiPayment.transaction?.txid
          })
        });

        const recoveryResult = await recoveryResponse.json();

        if (!recoveryResponse.ok || !recoveryResult.success) {
          throw new Error(
            recoveryResult.error || "Payment recovery failed."
          );
        }

        console.log("Incomplete payment recovered:", recoveryResult);
        incompletePiPayment = null;

      } catch (error) {
        console.error("Payment recovery error:", error);
      }
    }

    if (showMessages) {
      alert("Welcome, " + currentPiUsername + "!");
    }

  } catch (error) {
    currentPiAccessToken = "";
    currentPiUsername = "";

    console.error("Pi Login Error:", error);

    if (showMessages) {
      alert(error.message || "Pi login failed.");
    }

  } finally {
    loginBtn.disabled = false;
  }
}

if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    authenticatePiUser(true);
  });
}
// Automatic Pi authentication on app opening
authenticatePiUser(false);
// Automatic Pi authentication on app opening
authenticatePiUser(false);



const testPiPaymentBtn = document.getElementById("testPiPaymentBtn");

if (testPiPaymentBtn) {
  testPiPaymentBtn.addEventListener("click", async () => {
    const studioMessage = document.getElementById("studioMessage");

    if (!window.Pi || !currentPiAccessToken) {
      alert("Please sign in with Pi first.");
      return;
    }

    testPiPaymentBtn.disabled = true;

    try {
      if (studioMessage) {
        studioMessage.textContent = "Preparing Pi Testnet payment...";
      }

      window.Pi.createPayment(
        {
          amount: 0.1,
          memo: "PI Aurea Design - Testnet Payment",
          metadata: {
            purpose: "testnet_payment",
            app: "piaureadesign"
          }
        },
        {
          onReadyForServerApproval: async (paymentId) => {
            try {
              if (studioMessage) {
                studioMessage.textContent = "Approving Pi payment...";
              }

              const response = await fetch("/api/payments/approve", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "Authorization": `Bearer ${currentPiAccessToken}`
                },
                body: JSON.stringify({ paymentId })
              });

              const result = await response.json();

              if (!response.ok || !result.success) {
                throw new Error(
                  result.error || "Pi payment approval failed."
                );
              }

            } catch (error) {
              console.error("Pi approval error:", error);

              if (studioMessage) {
                studioMessage.textContent = error.message;
              }

              throw error;
            }
          },

          onReadyForServerCompletion: async (paymentId, txid) => {
            try {
              if (studioMessage) {
                studioMessage.textContent = "Completing Pi payment...";
              }

              const response = await fetch("/api/payments/complete", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "Authorization": `Bearer ${currentPiAccessToken}`
                },
                body: JSON.stringify({ paymentId, txid })
              });

              const result = await response.json();

              if (!response.ok || !result.success) {
                throw new Error(
                  result.error || "Pi payment completion failed."
                );
              }

              if (studioMessage) {
                studioMessage.textContent =
                  "Pi Testnet payment completed successfully!";
              }

              alert("Testnet payment successful!");
              testPiPaymentBtn.disabled = false;

            } catch (error) {
              console.error("Pi completion error:", error);

              if (studioMessage) {
                studioMessage.textContent = error.message;
              }

              throw error;
            }
          },

          onCancel: (paymentId) => {
            if (studioMessage) {
              studioMessage.textContent = "Payment cancelled.";
            }

            testPiPaymentBtn.disabled = false;
          },

          onError: (error) => {
            console.error("Pi payment error:", error);

            if (studioMessage) {
              studioMessage.textContent =
                "Payment error: " +
                (error.message || "Please try again.");
            }

            testPiPaymentBtn.disabled = false;
          }
        }
      );

    } catch (error) {
      console.error("Testnet payment error:", error);

      if (studioMessage) {
        studioMessage.textContent =
          error.message || "Payment could not start.";
      }

      testPiPaymentBtn.disabled = false;
    }
  });
}




if (loginModal) {
  const closeModal = loginModal.querySelector(
    ".close-modal, .modal-close, .close"
  );

  if (closeModal) {
    closeModal.addEventListener("click", () => {
      loginModal.classList.remove("active");
    });
  }

  loginModal.addEventListener("click", (event) => {
    if (event.target === loginModal) {
      loginModal.classList.remove("active");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      loginModal.classList.remove("active");
    }
  });
}

// =====================================
// 8. Image upload and preview
// =====================================

const imageUpload = $("#imageUpload");
const imagePreview = $("#imagePreview");

if (imageUpload) {
  imageUpload.addEventListener("change", () => {
    const file = imageUpload.files[0];

    if (!file) return;

    const currentLanguage =
      translations[document.documentElement.lang] || translations.en;

    if (!file.type.startsWith("image/")) {
      alert(currentLanguage.invalidImage);
      imageUpload.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert(currentLanguage.imageError);
      imageUpload.value = "";
      return;
    }

    if (imagePreview) {
      imagePreview.innerHTML = "";

      const previewImage = document.createElement("img");

      previewImage.src = URL.createObjectURL(file);
      previewImage.alt = "Image preview";
      previewImage.style.maxWidth = "100%";
      previewImage.style.maxHeight = "250px";
      previewImage.style.objectFit = "contain";

      imagePreview.appendChild(previewImage);
    }
  });
}

// =====================================
// 9. Design generation placeholder
// =====================================

const generateButton = $("#generateBtn");

if (generateButton) {
  generateButton.addEventListener("click", () => {
    const currentLanguage =
      translations[document.documentElement.lang] || translations.en;

    const prompt = $("#designPrompt");

    if (!prompt || !prompt.value.trim()) {
      alert(currentLanguage.emptyPrompt);
      return;
    }

    alert(currentLanguage.received);
  });
}

// =====================================
// 10. Subscription buttons
// =====================================

$$(".plan-btn").forEach((button, index) => {
  button.addEventListener("click", () => {
    const currentLanguage =
      translations[document.documentElement.lang] || translations.en;

    if (index === 0) {
      alert(currentLanguage.freeAlert);
    } else {
      alert(currentLanguage.paidAlert);
    }
  });
});

// =====================================
// 11. Login form placeholder
// =====================================

if (loginModal) {
  const loginForm = loginModal.querySelector("form");

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const currentLanguage =
        translations[document.documentElement.lang] || translations.en;

      alert(currentLanguage.authNotice);
    });
  }
}

// =====================================
// PI Aurea Design — End of script
// =====================================
