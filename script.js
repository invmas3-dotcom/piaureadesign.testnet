
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// ===============================
// 1. Language dictionaries
// ===============================

const translations = {
  ar: {
    home:"الرئيسية", studio:"استوديو التصميم", gallery:"معرض التصاميم", plans:"الاشتراكات",
    login:"تسجيل الدخول",
    heroEyebrow:"✦ منصة التصميم الإبداعي بالذكاء الاصطناعي",
    heroTitle:"حوّل أفكارك إلى<br><span>إبداعات استثنائية</span>",
    heroDesc:"اكتشف عالم التصميم الذكي. أنشئ الصور والشعارات والتصاميم الاحترافية واجعل أفكارك واقعاً.",
    start:"ابدأ التصميم الآن ✦", explore:"اكتشف التصاميم",
    featuresEyebrow:"أدواتنا الإبداعية", featuresTitle:"كل أدوات الإبداع في مكان واحد",
    featuresDesc:"منصة واحدة لإطلاق العنان لخيالك.",
    f1:"إنشاء الصور والأعمال الفنية باستخدام الذكاء الاصطناعي.",
    f2:"ابتكار شعارات وهويات بصرية احترافية.",
    f3:"تعديل الصور والتصاميم وتخصيصها.",
    f4:"حفظ أعمالك وتنظيم مكتبتك الإبداعية.",
    studioEyebrow:"مساحتك الإبداعية", studioTitle:"استوديو التصميم",
    studioDesc:"ابدأ بكتابة فكرتك أو ارفع صورة للعمل عليها.",
    promptLabel:"صف التصميم الذي تريد إنشاءه",
    promptPlaceholder:"مثلاً: تصميم إعلان احترافي بألوان بنفسجية وذهبية...",
    upload:"ارفع صورة من جهازك", formats:"PNG أو JPG أو WEBP",
    generate:"✦ إنشاء التصميم بالذكاء الاصطناعي",
    studioNotice:"سيتم تفعيل التوليد بعد ربط محرك الذكاء الاصطناعي.",
    galleryEyebrow:"إلهام إبداعي", galleryTitle:"معرض الإبداع",
    galleryDesc:"مساحة لاكتشاف الأفكار والأعمال الفنية.",
    plansEyebrow:"خطط العضوية", plansTitle:"اختر خطتك الإبداعية",
    plansDesc:"ابدأ مجاناً وانتقل إلى أدوات أكثر تقدماً.",
    free:"مجاني", soon:"قريباً",
    account:"حساب شخصي", basic:"أدوات أساسية", library:"مكتبة التصاميم", limited:"استخدام محدود",
    advanced:"أدوات تصميم متقدمة", moreImages:"توليد صور أكثر",
    templates:"قوالب احترافية", quality:"جودة تحميل عالية",
    allPro:"جميع مزايا PRO", higher:"حدود استخدام أعلى",
    advancedTools:"أدوات متقدمة", storage:"مساحة تخزين أكبر",
    freePlan:"الخطة المجانية", details:"تفاصيل الاشتراك",
    paymentNotice:"سيتم تفعيل الاشتراكات والمدفوعات عبر Pi Network بعد دمج نظام الدفع والتحقق الآمن.",
    privacy:"سياسة الخصوصية", privacyDesc:"نحترم خصوصيتك ونعمل على حماية بياناتك.",
    terms:"شروط الاستخدام", termsDesc:"يرجى قراءة الشروط قبل استخدام المنصة.",
    p1h:"1. المعلومات التي نجمعها", p1:"قد نجمع بيانات الحساب ومعلومات الاستخدام والتصاميم التي تختار رفعها أو حفظها داخل المنصة.",
    p2h:"2. استخدام المعلومات", p2:"نستخدم المعلومات لتشغيل الخدمات وتحسين تجربة المستخدم وإدارة الحسابات والاشتراكات.",
    p3h:"3. حماية البيانات", p3:"نعمل على تطبيق تدابير أمنية مناسبة لحماية بيانات المستخدمين ومنع الوصول غير المصرح به.",
    p4h:"4. المدفوعات", p4:"تتم معالجة مدفوعات الاشتراكات عبر نظام Pi Network بعد دمج نظام الدفع والتحقق من العمليات.",
    p5h:"5. حقوق المستخدم", p5:"يمكن للمستخدم طلب الاطلاع على بياناته أو تصحيحها أو حذفها وفق القوانين المعمول بها.",
    p6h:"6. التواصل", p6:"للاستفسارات المتعلقة بالخصوصية، يرجى التواصل مع فريق الدعم.",
    t1h:"1. قبول الشروط", t1:"باستخدام PI Aurea Design فإنك توافق على شروط الاستخدام وسياسة الخصوصية.",
    t2h:"2. استخدام المنصة", t2:"تلتزم باستخدام أدوات التصميم بطريقة قانونية وعدم نشر محتوى ينتهك حقوق الآخرين.",
    t3h:"3. حقوق التصاميم", t3:"يتحمل المستخدم مسؤولية التأكد من امتلاكه الحقوق اللازمة للصور والمواد التي يرفعها.",
    t4h:"4. الاشتراكات", t4:"تتوفر خطة مجانية وخطط مدفوعة. يتم تفعيل الخطط المدفوعة بعد التحقق من الدفع عبر Pi Network.",
    t5h:"5. الاستخدام الممنوع", t5:"يمنع استخدام المنصة لإنشاء أو نشر محتوى غير قانوني أو ضار أو ينتهك حقوق الملكية الفكرية.",
    t6h:"6. تحديث الشروط", t6:"قد يتم تحديث هذه الشروط عند تطوير الخدمات، وسيتم نشر النسخة المحدثة على هذه الصفحة.",
    support:"الدعم والتواصل", welcome:"مرحباً بك",
    modalDesc:"تسجيل الدخول إلى PI Aurea Design",
    email:"البريد الإلكتروني", password:"كلمة المرور",
    authNotice:"سيتم تفعيل الحسابات بعد إعداد نظام المصادقة الآمن.",
    emptyPrompt:"يرجى كتابة وصف التصميم أولاً.",
    received:"استقبلنا وصفك. سيتم تفعيل التوليد الحقيقي بعد ربط خدمة الذكاء الاصطناعي.",
    imageError:"حجم الصورة يجب ألا يتجاوز 5MB",
    freeAlert:"الخطة المجانية متاحة. سيتم تفعيل الحسابات بعد إعداد نظام التسجيل.",
    paidAlert:"سيتم تفعيل هذه الخطة بعد ربط الاشتراكات ونظام الدفع عبر Pi Network."
  },

  en: {
    home:"Home", studio:"Design Studio", gallery:"Design Gallery", plans:"Plans",
    login:"Log in",
    heroEyebrow:"✦ AI CREATIVE DESIGN PLATFORM",
    heroTitle:"Turn your ideas into<br><span>extraordinary creations</span>",
    heroDesc:"Discover intelligent design. Create professional images, logos and designs and bring your ideas to life.",
    start:"Start designing now ✦", explore:"Explore designs",
    featuresEyebrow:"OUR CREATIVE TOOLS", featuresTitle:"All your creative tools in one place",
    featuresDesc:"One platform to unleash your imagination.",
    f1:"Create images and artwork using artificial intelligence.",
    f2:"Create professional logos and visual identities.",
    f3:"Edit and customize images and designs.",
    f4:"Save your work and organize your creative library.",
    studioEyebrow:"YOUR CREATIVE SPACE", studioTitle:"Design Studio",
    studioDesc:"Write your idea or upload an image to work on.",
    promptLabel:"Describe the design you want to create",
    promptPlaceholder:"Example: A professional advertisement in purple and gold...",
    upload:"Upload an image from your device", formats:"PNG, JPG or WEBP",
    generate:"✦ Generate with AI",
    studioNotice:"Generation will be enabled after connecting the AI engine.",
    galleryEyebrow:"CREATIVE INSPIRATION", galleryTitle:"Creative Gallery",
    galleryDesc:"Discover ideas and artistic creations.",
    plansEyebrow:"MEMBERSHIP PLANS", plansTitle:"Choose your creative plan",
    plansDesc:"Start for free and upgrade to more advanced tools.",
    free:"Free", soon:"Coming soon",
    account:"Personal account", basic:"Basic tools", library:"Design library", limited:"Limited usage",
    advanced:"Advanced design tools", moreImages:"More image generation",
    templates:"Professional templates", quality:"High-quality downloads",
    allPro:"All PRO features", higher:"Higher usage limits",
    advancedTools:"Advanced tools", storage:"More storage space",
    freePlan:"Free plan", details:"Subscription details",
    paymentNotice:"Subscriptions and Pi Network payments will be enabled after secure payment integration.",
    privacy:"Privacy Policy", privacyDesc:"We respect your privacy and work to protect your data.",
    terms:"Terms of Service", termsDesc:"Please read these terms before using the platform.",
    p1h:"1. Information We Collect", p1:"We may collect account details, usage information and designs you choose to upload or save.",
    p2h:"2. Use of Information", p2:"We use information to operate services, improve the experience and manage accounts and subscriptions.",
    p3h:"3. Data Protection", p3:"We work to apply appropriate security measures to protect user data from unauthorized access.",
    p4h:"4. Payments", p4:"Subscription payments will be processed through Pi Network after payment integration and verification.",
    p5h:"5. User Rights", p5:"Users may request access, correction or deletion of their data under applicable laws.",
    p6h:"6. Contact", p6:"For privacy questions, please contact the support team.",
    t1h:"1. Acceptance", t1:"By using PI Aurea Design, you agree to these terms and the privacy policy.",
    t2h:"2. Use of the Platform", t2:"You agree to use design tools lawfully and not publish content that violates others' rights.",
    t3h:"3. Design Rights", t3:"Users are responsible for ensuring they have the necessary rights to uploaded materials.",
    t4h:"4. Subscriptions", t4:"Free and paid plans are available. Paid plans activate after Pi Network payment verification.",
    t5h:"5. Prohibited Use", t5:"You may not create or publish unlawful, harmful or infringing content.",
    t6h:"6. Updates", t6:"These terms may be updated as services develop. Updated versions will appear here.",
    support:"Support and Contact", welcome:"Welcome",
    modalDesc:"Log in to PI Aurea Design",
    email:"Email address", password:"Password",
    authNotice:"Accounts will be enabled after secure authentication is configured.",
    emptyPrompt:"Please enter a design description first.",
    received:"Your description has been received. AI generation will be enabled after connecting the AI service.",
    imageError:"Image size must not exceed 5MB",
    freeAlert:"The free plan is available. Accounts will be enabled after registration is configured.",
    paidAlert:"This plan will be enabled after Pi Network subscriptions and payments are integrated."
  },

  fr: {
    home:"Accueil", studio:"Studio de création", gallery:"Galerie", plans:"Abonnements",
    login:"Connexion",
    heroEyebrow:"✦ PLATEFORME DE CRÉATION PAR IA",
    heroTitle:"Transformez vos idées en<br><span>créations exceptionnelles</span>",
    heroDesc:"Découvrez le design intelligent. Créez des images, logos et designs professionnels.",
    start:"Commencer à créer ✦", explore:"Découvrir les créations",
    featuresEyebrow:"NOS OUTILS CRÉATIFS", featuresTitle:"Tous vos outils créatifs au même endroit",
    featuresDesc:"Une plateforme pour libérer votre imagination.",
    f1:"Créez des images et des œuvres avec l'intelligence artificielle.",
    f2:"Créez des logos et identités visuelles professionnels.",
    f3:"Modifiez et personnalisez vos images et créations.",
    f4:"Enregistrez vos travaux et organisez votre bibliothèque.",
    studioEyebrow:"VOTRE ESPACE CRÉATIF", studioTitle:"Studio de création",
    studioDesc:"Décrivez votre idée ou téléchargez une image.",
    promptLabel:"Décrivez le design que vous souhaitez créer",
    promptPlaceholder:"Exemple : publicité professionnelle en violet et or...",
    upload:"Télécharger une image", formats:"PNG, JPG ou WEBP",
    generate:"✦ Générer avec l'IA",
    studioNotice:"La génération sera activée après la connexion du moteur IA.",
    galleryEyebrow:"INSPIRATION CRÉATIVE", galleryTitle:"Galerie créative",
    galleryDesc:"Découvrez des idées et des créations artistiques.",
    plansEyebrow:"FORMULES D'ABONNEMENT", plansTitle:"Choisissez votre formule",
    plansDesc:"Commencez gratuitement et passez à des outils avancés.",
    free:"Gratuit", soon:"Bientôt",
    account:"Compte personnel", basic:"Outils de base", library:"Bibliothèque", limited:"Utilisation limitée",
    advanced:"Outils de création avancés", moreImages:"Plus de génération d'images",
    templates:"Modèles professionnels", quality:"Téléchargements haute qualité",
    allPro:"Toutes les fonctions PRO", higher:"Limites d'utilisation supérieures",
    advancedTools:"Outils avancés", storage:"Plus d'espace de stockage",
    freePlan:"Formule gratuite", details:"Détails de l'abonnement",
    paymentNotice:"Les abonnements et paiements Pi Network seront activés après intégration sécurisée.",
    privacy:"Politique de confidentialité", privacyDesc:"Nous respectons votre vie privée et protégeons vos données.",
    terms:"Conditions d'utilisation", termsDesc:"Veuillez lire ces conditions avant d'utiliser la plateforme.",
    p1h:"1. Informations collectées", p1:"Nous pouvons collecter les données du compte, l'utilisation et les créations téléchargées ou enregistrées.",
    p2h:"2. Utilisation des informations", p2:"Nous utilisons ces informations pour fournir les services et gérer les comptes et abonnements.",
    p3h:"3. Protection des données", p3:"Nous appliquons des mesures de sécurité appropriées contre les accès non autorisés.",
    p4h:"4. Paiements", p4:"Les paiements seront traités via Pi Network après intégration et vérification.",
    p5h:"5. Droits des utilisateurs", p5:"Vous pouvez demander l'accès, la correction ou la suppression de vos données selon la loi.",
    p6h:"6. Contact", p6:"Pour toute question relative à la confidentialité, contactez l'assistance.",
    t1h:"1. Acceptation", t1:"En utilisant PI Aurea Design, vous acceptez ces conditions et la politique de confidentialité.",
    t2h:"2. Utilisation de la plateforme", t2:"Utilisez les outils légalement et ne publiez pas de contenu portant atteinte aux droits d'autrui.",
    t3h:"3. Droits sur les créations", t3:"L'utilisateur doit disposer des droits nécessaires sur les éléments téléchargés.",
    t4h:"4. Abonnements", t4:"Des formules gratuites et payantes sont proposées. Les formules payantes nécessitent une vérification Pi Network.",
    t5h:"5. Utilisation interdite", t5:"La création de contenu illégal, nuisible ou portant atteinte aux droits est interdite.",
    t6h:"6. Mise à jour", t6:"Ces conditions peuvent être mises à jour et la nouvelle version sera publiée ici.",
    support:"Assistance et contact", welcome:"Bienvenue",
    modalDesc:"Connexion à PI Aurea Design",
    email:"Adresse e-mail", password:"Mot de passe",
    authNotice:"Les comptes seront activés après la configuration de l'authentification sécurisée.",
    emptyPrompt:"Veuillez d'abord décrire votre création.",
    received:"Description reçue. La génération sera activée après connexion du service IA.",
    imageError:"La taille de l'image ne doit pas dépasser 5 Mo",
    freeAlert:"La formule gratuite sera activée après la configuration des inscriptions.",
    paidAlert:"Cette formule sera activée après l'intégration des paiements Pi Network."
  }
};

// ===============================
// 2. Additional language support
// ===============================

const extraLanguages = {
  es: {
    home:"Inicio",studio:"Estudio de diseño",gallery:"Galería",plans:"Planes",
    login:"Iniciar sesión",heroTitle:"Convierte tus ideas en<br><span>creaciones extraordinarias</span>",
    heroDesc:"Descubre el diseño inteligente. Crea imágenes, logotipos y diseños profesionales.",
    start:"Empieza a diseñar ✦",explore:"Descubrir diseños",
    featuresTitle:"Todas tus herramientas creativas en un solo lugar",
    featuresDesc:"Una plataforma para liberar tu imaginación.",
    studioTitle:"Estudio de diseño",studioDesc:"Escribe tu idea o sube una imagen.",
    promptLabel:"Describe el diseño que quieres crear",
    promptPlaceholder:"Ejemplo: anuncio profesional en tonos morados y dorados...",
    upload:"Subir una imagen",formats:"PNG, JPG o WEBP",generate:"✦ Generar con IA",
    galleryTitle:"Galería creativa",galleryDesc:"Descubre ideas y obras artísticas.",
    plansTitle:"Elige tu plan creativo",free:"Gratis",soon:"Próximamente",
    privacy:"Política de privacidad",terms:"Términos de servicio",
    support:"Soporte y contacto",welcome:"Bienvenido",
    emptyPrompt:"Escribe primero una descripción del diseño.",
    imageError:"La imagen no debe superar los 5 MB",
    
received:"Hemos recibido tu descripción. La generación se activará al conectar la IA.",

p1h:"1. Información que recopilamos",
p1:"Podemos recopilar datos de la cuenta, información de uso y diseños que elijas subir o guardar en la plataforma.",
p2h:"2. Uso de la información",
p2:"Utilizamos la información para ofrecer los servicios, mejorar la experiencia del usuario y gestionar cuentas y suscripciones.",
p3h:"3. Protección de datos",
p3:"Aplicamos medidas de seguridad adecuadas para proteger los datos de los usuarios y evitar accesos no autorizados.",
p4h:"4. Pagos",
p4:"Los pagos de las suscripciones se procesarán mediante Pi Network después de integrar el sistema de pago y verificar las transacciones.",
p5h:"5. Derechos del usuario",
p5:"Los usuarios pueden solicitar el acceso, la corrección o la eliminación de sus datos conforme a las leyes aplicables.",
p6h:"6. Contacto",
p6:"Para consultas relacionadas con la privacidad, ponte en contacto con el equipo de soporte.",
t1h:"1. Aceptación de los términos",
t1:"Al utilizar PI Aurea Design, aceptas estos términos de servicio y la política de privacidad.",
t2h:"2. Uso de la plataforma",
t2:"Debes utilizar las herramientas de diseño de forma legal y no publicar contenido que infrinja los derechos de otras personas.",
t3h:"3. Derechos sobre los diseños",
t3:"El usuario es responsable de asegurarse de tener los derechos necesarios sobre las imágenes y los materiales que sube.",
t4h:"4. Suscripciones",
t4:"Hay un plan gratuito y planes de pago. Los planes de pago se activarán después de verificar el pago mediante Pi Network.",
t5h:"5. Usos prohibidos",
t5:"Está prohibido utilizar la plataforma para crear o publicar contenido ilegal, perjudicial o que infrinja los derechos de propiedad intelectual.",
t6h:"6. Actualización de los términos",
t6:"Estos términos pueden actualizarse a medida que evolucionen los servicios. La versión actualizada se publicará en esta página."

  },
  de: {
    home:"Startseite",studio:"Designstudio",gallery:"Galerie",plans:"Tarife",
    login:"Anmelden",heroTitle:"Verwandle deine Ideen in<br><span>außergewöhnliche Kreationen</span>",
    heroDesc:"Entdecke intelligentes Design. Erstelle professionelle Bilder, Logos und Designs.",
    start:"Jetzt gestalten ✦",explore:"Designs entdecken",
    featuresTitle:"Alle Kreativwerkzeuge an einem Ort",
    featuresDesc:"Eine Plattform für deine Kreativität.",
    studioTitle:"Designstudio",studioDesc:"Beschreibe deine Idee oder lade ein Bild hoch.",
    promptLabel:"Beschreibe dein gewünschtes Design",
    promptPlaceholder:"Beispiel: professionelle Anzeige in Lila und Gold...",
    upload:"Bild hochladen",formats:"PNG, JPG oder WEBP",generate:"✦ Mit KI erstellen",
    galleryTitle:"Kreativgalerie",galleryDesc:"Entdecke Ideen und Kunstwerke.",
    plansTitle:"Wähle deinen Kreativtarif",free:"Kostenlos",soon:"Demnächst",
    privacy:"Datenschutz",terms:"Nutzungsbedingungen",
    support:"Support und Kontakt",welcome:"Willkommen",
    emptyPrompt:"Bitte beschreibe zuerst dein Design.",
    imageError:"Das Bild darf höchstens 5 MB groß sein",
    
received:"Deine Beschreibung wurde empfangen. Die Generierung wird nach der Verbindung mit der KI aktiviert.",

p1h:"1. Erhobene Informationen",
p1:"Wir können Kontodaten, Nutzungsinformationen und Designs erfassen, die du auf die Plattform hochlädst oder dort speicherst.",
p2h:"2. Verwendung der Informationen",
p2:"Wir verwenden die Informationen, um unsere Dienste bereitzustellen, die Benutzererfahrung zu verbessern und Konten sowie Abonnements zu verwalten.",
p3h:"3. Datenschutz",
p3:"Wir setzen angemessene Sicherheitsmaßnahmen ein, um Benutzerdaten zu schützen und unbefugten Zugriff zu verhindern.",
p4h:"4. Zahlungen",
p4:"Abonnementzahlungen werden nach Integration des Zahlungssystems und Überprüfung der Transaktionen über Pi Network abgewickelt.",
p5h:"5. Benutzerrechte",
p5:"Benutzer können gemäß den geltenden Gesetzen Auskunft, Berichtigung oder Löschung ihrer Daten verlangen.",
p6h:"6. Kontakt",
p6:"Bei Fragen zum Datenschutz wende dich bitte an unser Support-Team.",
t1h:"1. Zustimmung zu den Bedingungen",
t1:"Durch die Nutzung von PI Aurea Design stimmst du diesen Nutzungsbedingungen und der Datenschutzrichtlinie zu.",
t2h:"2. Nutzung der Plattform",
t2:"Du verpflichtest dich, die Designwerkzeuge rechtmäßig zu nutzen und keine Inhalte zu veröffentlichen, die Rechte anderer verletzen.",
t3h:"3. Rechte an Designs",
t3:"Der Benutzer ist dafür verantwortlich, sicherzustellen, dass er die erforderlichen Rechte an hochgeladenen Bildern und Materialien besitzt.",
t4h:"4. Abonnements",
t4:"Es gibt einen kostenlosen Tarif und kostenpflichtige Tarife. Kostenpflichtige Tarife werden nach Überprüfung der Zahlung über Pi Network aktiviert.",
t5h:"5. Verbotene Nutzung",
t5:"Die Nutzung der Plattform zur Erstellung oder Veröffentlichung illegaler, schädlicher oder rechtsverletzender Inhalte ist untersagt.",
t6h:"6. Aktualisierung der Bedingungen",
t6:"Diese Bedingungen können bei Weiterentwicklung der Dienste aktualisiert werden. Die neue Version wird auf dieser Seite veröffentlicht."

  },
  it: {
    home:"Home",studio:"Studio di design",gallery:"Galleria",plans:"Piani",
    login:"Accedi",heroTitle:"Trasforma le tue idee in<br><span>creazioni straordinarie</span>",
    heroDesc:"Scopri il design intelligente. Crea immagini, loghi e progetti professionali.",
    start:"Inizia a creare ✦",explore:"Scopri i design",
    featuresTitle:"Tutti gli strumenti creativi in un unico posto",
    featuresDesc:"Una piattaforma per liberare la tua immaginazione.",
    studioTitle:"Studio di design",studioDesc:"Scrivi la tua idea o carica un'immagine.",
    promptLabel:"Descrivi il design che vuoi creare",
    promptPlaceholder:"Esempio: pubblicità professionale viola e oro...",
    upload:"Carica un'immagine",formats:"PNG, JPG o WEBP",generate:"✦ Genera con IA",
    galleryTitle:"Galleria creativa",galleryDesc:"Scopri idee e opere artistiche.",
    plansTitle:"Scegli il tuo piano creativo",free:"Gratis",soon:"Prossimamente",
    privacy:"Informativa sulla privacy",terms:"Termini di servizio",
    support:"Supporto e contatti",welcome:"Benvenuto",
    emptyPrompt:"Descrivi prima il design.",
    imageError:"L'immagine non deve superare 5 MB",
    
received:"Abbiamo ricevuto la tua descrizione. La generazione sarà attivata dopo la connessione dell'IA.",

p1h:"1. Informazioni raccolte",
p1:"Possiamo raccogliere dati dell'account, informazioni sull'utilizzo e design che scegli di caricare o salvare sulla piattaforma.",
p2h:"2. Utilizzo delle informazioni",
p2:"Utilizziamo le informazioni per fornire i servizi, migliorare l'esperienza degli utenti e gestire account e abbonamenti.",
p3h:"3. Protezione dei dati",
p3:"Adottiamo misure di sicurezza adeguate per proteggere i dati degli utenti e impedire accessi non autorizzati.",
p4h:"4. Pagamenti",
p4:"I pagamenti degli abbonamenti saranno elaborati tramite Pi Network dopo l'integrazione del sistema di pagamento e la verifica delle transazioni.",
p5h:"5. Diritti dell'utente",
p5:"Gli utenti possono richiedere l'accesso, la correzione o la cancellazione dei propri dati secondo le leggi applicabili.",
p6h:"6. Contatti",
p6:"Per domande relative alla privacy, contatta il team di assistenza.",
t1h:"1. Accettazione dei termini",
t1:"Utilizzando PI Aurea Design, accetti questi termini di servizio e l'informativa sulla privacy.",
t2h:"2. Utilizzo della piattaforma",
t2:"Ti impegni a utilizzare gli strumenti di design in modo legale e a non pubblicare contenuti che violino i diritti altrui.",
t3h:"3. Diritti sui design",
t3:"L'utente è responsabile di verificare di possedere i diritti necessari sulle immagini e sui materiali caricati.",
t4h:"4. Abbonamenti",
t4:"È disponibile un piano gratuito e piani a pagamento. I piani a pagamento saranno attivati dopo la verifica del pagamento tramite Pi Network.",
t5h:"5. Usi vietati",
t5:"È vietato utilizzare la piattaforma per creare o pubblicare contenuti illegali, dannosi o che violino i diritti di proprietà intellettuale.",
t6h:"6. Aggiornamento dei termini",
t6:"Questi termini possono essere aggiornati con lo sviluppo dei servizi. La versione aggiornata sarà pubblicata su questa pagina."

  },
  ja: {
    home:"ホーム",studio:"デザインスタジオ",gallery:"ギャラリー",plans:"プラン",
    login:"ログイン",heroTitle:"アイデアを<br><span>素晴らしい作品に</span>",
    heroDesc:"AIデザインの世界へ。プロ品質の画像、ロゴ、デザインを作成しましょう。",
    start:"デザインを始める ✦",explore:"作品を見る",
    featuresTitle:"すべてのクリエイティブツールを一か所に",
    featuresDesc:"想像力を解き放つプラットフォーム。",
    studioTitle:"デザインスタジオ",studioDesc:"アイデアを入力するか画像をアップロードしてください。",
    promptLabel:"作成したいデザインを説明してください",
    promptPlaceholder:"例：紫と金色を使ったプロ仕様の広告...",
    upload:"画像をアップロード",formats:"PNG、JPG、WEBP",generate:"✦ AIで作成",
    galleryTitle:"クリエイティブギャラリー",galleryDesc:"アイデアやアート作品を発見しましょう。",
    plansTitle:"プランを選択",free:"無料",soon:"近日公開",
    privacy:"プライバシーポリシー",terms:"利用規約",
    support:"サポートとお問い合わせ",welcome:"ようこそ",
    emptyPrompt:"最初にデザインの説明を入力してください。",
    imageError:"画像サイズは5MB以下にしてください",
    
received:"説明を受け取りました。AI接続後に生成機能が有効になります。",

p1h:"1. 収集する情報",
p1:"アカウント情報、利用状況、およびプラットフォームにアップロードまたは保存することを選択したデザインを収集する場合があります。",
p2h:"2. 情報の利用",
p2:"サービスの提供、ユーザー体験の向上、アカウントやサブスクリプションの管理に情報を使用します。",
p3h:"3. データの保護",
p3:"ユーザーデータを保護し、不正アクセスを防ぐため、適切なセキュリティ対策を実施します。",
p4h:"4. お支払い",
p4:"決済システムの統合と取引の確認後、サブスクリプションの支払いはPi Networkを通じて処理されます。",
p5h:"5. ユーザーの権利",
p5:"ユーザーは適用される法律に従って、自分のデータへのアクセス、訂正、削除を請求できます。",
p6h:"6. お問い合わせ",
p6:"プライバシーに関するお問い合わせは、サポートチームまでご連絡ください。",
t1h:"1. 利用規約への同意",
t1:"PI Aurea Designを利用することで、本利用規約およびプライバシーポリシーに同意したものとみなされます。",
t2h:"2. プラットフォームの利用",
t2:"デザインツールを合法的に使用し、他者の権利を侵害するコンテンツを公開しないものとします。",
t3h:"3. デザインの権利",
t3:"アップロードする画像や素材について、必要な権利を保有していることを確認する責任はユーザーにあります。",
t4h:"4. サブスクリプション",
t4:"無料プランと有料プランを提供します。有料プランはPi Networkによる支払い確認後に有効になります。",
t5h:"5. 禁止事項",
t5:"違法、有害、または知的財産権を侵害するコンテンツの作成や公開にプラットフォームを使用することは禁止されています。",
t6h:"6. 規約の更新",
t6:"サービスの発展に伴い、本規約を更新する場合があります。更新版はこのページに掲載されます。"

  },
  pt: {
    home:"Início",studio:"Estúdio de design",gallery:"Galeria",plans:"Planos",
    login:"Entrar",heroTitle:"Transforme suas ideias em<br><span>criações extraordinárias</span>",
    heroDesc:"Descubra o design inteligente. Crie imagens, logotipos e designs profissionais.",
    start:"Começar a criar ✦",explore:"Explorar designs",
    featuresTitle:"Todas as ferramentas criativas em um só lugar",
    featuresDesc:"Uma plataforma para liberar sua imaginação.",
    studioTitle:"Estúdio de design",studioDesc:"Escreva sua ideia ou envie uma imagem.",
    promptLabel:"Descreva o design que deseja criar",
    promptPlaceholder:"Exemplo: anúncio profissional em roxo e dourado...",
    upload:"Enviar uma imagem",formats:"PNG, JPG ou WEBP",generate:"✦ Gerar com IA",
    galleryTitle:"Galeria criativa",galleryDesc:"Descubra ideias e obras artísticas.",
    plansTitle:"Escolha seu plano criativo",free:"Grátis",soon:"Em breve",
    privacy:"Política de privacidade",terms:"Termos de serviço",
    support:"Suporte e contato",welcome:"Bem-vindo",
    emptyPrompt:"Descreva o design primeiro.",
    imageError:"A imagem não pode exceder 5 MB",
    
  },
received:"Recebemos sua descrição. A geração será ativada após a conexão da IA.",

p1h:"1. Informações que coletamos",
p1:"Podemos coletar dados da conta, informações de uso e designs que você escolher enviar ou salvar na plataforma.",
p2h:"2. Uso das informações",
p2:"Utilizamos as informações para fornecer serviços, melhorar a experiência do usuário e gerenciar contas e assinaturas.",
p3h:"3. Proteção de dados",
p3:"Adotamos medidas de segurança adequadas para proteger os dados dos usuários e impedir acessos não autorizados.",
p4h:"4. Pagamentos",
p4:"Os pagamentos das assinaturas serão processados pela Pi Network após a integração do sistema de pagamento e a verificação das transações.",
p5h:"5. Direitos do usuário",
p5:"Os usuários podem solicitar acesso, correção ou exclusão de seus dados de acordo com as leis aplicáveis.",
p6h:"6. Contato",
p6:"Para dúvidas relacionadas à privacidade, entre em contato com a equipe de suporte.",
t1h:"1. Aceitação dos termos",
t1:"Ao utilizar o PI Aurea Design, você concorda com estes termos de serviço e com a política de privacidade.",
t2h:"2. Uso da plataforma",
t2:"Você concorda em utilizar as ferramentas de design de forma legal e não publicar conteúdo que viole os direitos de terceiros.",
t3h:"3. Direitos sobre os designs",
t3:"O usuário é responsável por garantir que possui os direitos necessários sobre as imagens e os materiais enviados.",
t4h:"4. Assinaturas",
t4:"Há um plano gratuito e planos pagos. Os planos pagos serão ativados após a verificação do pagamento pela Pi Network.",
t5h:"5. Usos proibidos",
t5:"É proibido utilizar a plataforma para criar ou publicar conteúdo ilegal, prejudicial ou que viole direitos de propriedade intelectual.",
t6h:"6. Atualização dos termos",
t6:"Estes termos podem ser atualizados conforme os serviços evoluírem. A versão atualizada será publicada nesta página."

  zh: {
    home:"首页",studio:"设计工作室",gallery:"作品画廊",plans:"订阅计划",
    login:"登录",heroTitle:"将您的想法变成<br><span>非凡的创意作品</span>",
    heroDesc:"探索智能设计。创建专业图片、标志和设计作品。",
    start:"立即开始设计 ✦",explore:"探索作品",
    featuresTitle:"所有创意工具尽在一处",
    featuresDesc:"释放想象力的一站式平台。",
    studioTitle:"设计工作室",studioDesc:"输入您的想法或上传图片。",
    promptLabel:"描述您想创建的设计",
    promptPlaceholder:"例如：紫色和金色的专业广告设计...",
    upload:"从设备上传图片",formats:"PNG、JPG 或 WEBP",generate:"✦ 使用 AI 生成",
    galleryTitle:"创意画廊",galleryDesc:"探索创意和艺术作品。",
    plansTitle:"选择您的创意计划",free:"免费",soon:"即将推出",
    privacy:"隐私政策",terms:"服务条款",
    support:"支持与联系",welcome:"欢迎",
    emptyPrompt:"请先输入设计描述。",
    imageError:"图片大小不能超过 5MB",
    
received:"我们已收到您的描述。连接人工智能后将启用生成服务。",

p1h:"1. 我们收集的信息",
p1:"我们可能会收集账户数据、使用信息，以及您选择上传或保存在平台中的设计作品。",
p2h:"2. 信息的使用",
p2:"我们使用这些信息来提供服务、改善用户体验，并管理账户和订阅。",
p3h:"3. 数据保护",
p3:"我们采取适当的安全措施来保护用户数据，防止未经授权的访问。",
p4h:"4. 付款",
p4:"在支付系统集成并完成交易验证后，订阅付款将通过 Pi Network 处理。",
p5h:"5. 用户权利",
p5:"用户可以根据适用法律请求访问、更正或删除自己的数据。",
p6h:"6. 联系方式",
p6:"如有隐私相关问题，请联系支持团队。",
t1h:"1. 接受条款",
t1:"使用 PI Aurea Design 即表示您同意本服务条款和隐私政策。",
t2h:"2. 平台使用",
t2:"您必须合法使用设计工具，不得发布侵犯他人权利的内容。",
t3h:"3. 设计作品权利",
t3:"用户有责任确保自己拥有上传图片和材料所需的权利。",
t4h:"4. 订阅",
t4:"平台提供免费计划和付费计划。付费计划将在通过 Pi Network 验证付款后启用。",
t5h:"5. 禁止的使用方式",
t5:"禁止使用本平台创建或发布非法、有害或侵犯知识产权的内容。",
t6h:"6. 条款更新",
t6:"随着服务的发展，这些条款可能会更新。更新后的版本将在本页面发布。"

  },
  tr: {
    home:"Ana Sayfa",studio:"Tasarım Stüdyosu",gallery:"Galeri",plans:"Planlar",
    login:"Giriş yap",
    heroTitle:"Fikirlerini<br><span>olağanüstü tasarımlara dönüştür</span>",
    heroDesc:"Akıllı tasarımı keşfet. Profesyonel görseller, logolar ve tasarımlar oluştur.",
    start:"Tasarıma başla ✦",explore:"Tasarımları keşfet",
    featuresTitle:"Tüm yaratıcı araçlar tek yerde",
    featuresDesc:"Hayal gücünü özgür bırak.",
    studioTitle:"Tasarım Stüdyosu",studioDesc:"Fikrini yaz veya üzerinde çalışmak için görsel yükle.",
    promptLabel:"Oluşturmak istediğin tasarımı açıkla",
    promptPlaceholder:"Örnek: mor ve altın renklerde profesyonel reklam...",
    upload:"Cihazından görsel yükle",formats:"PNG, JPG veya WEBP",generate:"✦ Yapay zekâ ile oluştur",
    galleryTitle:"Yaratıcı Galeri",galleryDesc:"Fikirleri ve sanat eserlerini keşfet.",
    plansTitle:"Yaratıcı planını seç",free:"Ücretsiz",soon:"Yakında",
    privacy:"Gizlilik Politikası",terms:"Kullanım Koşulları",
    support:"Destek ve İletişim",welcome:"Hoş geldin",
    emptyPrompt:"Lütfen önce tasarım açıklaması yaz.",
    imageError:"Görsel boyutu 5 MB'ı aşmamalıdır",
    
received:"Açıklamanız alındı. Yapay zekâ bağlantısı kurulduktan sonra görsel oluşturma etkinleştirilecektir.",

p1h:"1. Topladığımız bilgiler",
p1:"Hesap verilerini, kullanım bilgilerini ve platforma yüklemeyi veya kaydetmeyi seçtiğiniz tasarımları toplayabiliriz.",
p2h:"2. Bilgilerin kullanımı",
p2:"Bilgileri hizmetleri sunmak, kullanıcı deneyimini geliştirmek ve hesapları ve abonelikleri yönetmek için kullanırız.",
p3h:"3. Verilerin korunması",
p3:"Kullanıcı verilerini korumak ve yetkisiz erişimi önlemek için uygun güvenlik önlemleri uygularız.",
p4h:"4. Ödemeler",
p4:"Abonelik ödemeleri, ödeme sistemi entegre edildikten ve işlemler doğrulandıktan sonra Pi Network üzerinden işlenir.",
p5h:"5. Kullanıcı hakları",
p5:"Kullanıcılar, yürürlükteki yasalara uygun olarak verilerine erişim, düzeltme veya silme talebinde bulunabilir.",
p6h:"6. İletişim",
p6:"Gizlilikle ilgili sorularınız için lütfen destek ekibiyle iletişime geçin.",
t1h:"1. Şartların kabulü",
t1:"PI Aurea Design'ı kullanarak bu hizmet şartlarını ve gizlilik politikasını kabul etmiş olursunuz.",
t2h:"2. Platformun kullanımı",
t2:"Tasarım araçlarını yasalara uygun kullanmayı ve başkalarının haklarını ihlal eden içerikler yayınlamamayı kabul edersiniz.",
t3h:"3. Tasarımların hakları",
t3:"Yüklediğiniz görseller ve materyaller için gerekli haklara sahip olduğunuzdan emin olmak kullanıcının sorumluluğundadır.",
t4h:"4. Abonelikler",
t4:"Ücretsiz ve ücretli planlar sunulur. Ücretli planlar, Pi Network üzerinden ödeme doğrulandıktan sonra etkinleştirilir.",
t5h:"5. Yasaklanan kullanımlar",
t5:"Platformun yasa dışı, zararlı veya fikri mülkiyet haklarını ihlal eden içerikler oluşturmak ya da yayınlamak için kullanılması yasaktır.",
t6h:"6. Şartların güncellenmesi",
t6:"Hizmetler geliştikçe bu şartlar güncellenebilir. Güncel sürüm bu sayfada yayınlanacaktır."

  }
};

const planTranslations = {
  ar: {
    account:"حساب شخصي",
    basic:"أدوات أساسية",
    library:"مكتبة التصاميم",
    limited:"استخدام محدود",
    advanced:"أدوات تصميم متقدمة",
    moreImages:"توليد صور أكثر",
    templates:"قوالب احترافية",
    quality:"جودة تحميل عالية",
    allPro:"جميع مزايا PRO",
    higher:"حدود استخدام أعلى",
    advancedTools:"أدوات متقدمة",
    storage:"مساحة تخزين أكبر",
    freeButton:"الخطة المجانية",
    details:"تفاصيل الاشتراك",
    payment:"سيتم تفعيل الاشتراكات والمدفوعات عبر Pi Network بعد دمج نظام الدفع والتحقق الآمن."
  },
  en: {
    account:"Personal account",
    basic:"Basic tools",
    library:"Design library",
    limited:"Limited usage",
    advanced:"Advanced design tools",
    moreImages:"More image generation",
    templates:"Professional templates",
    quality:"High-quality downloads",
    allPro:"All PRO features",
    higher:"Higher usage limits",
    advancedTools:"Advanced tools",
    storage:"More storage space",
    freeButton:"Free plan",
    details:"Subscription details",
    payment:"Subscriptions and Pi Network payments will be enabled after secure payment integration and verification."
  },
  fr: {
    account:"Compte personnel",
    basic:"Outils de base",
    library:"Bibliothèque de créations",
    limited:"Utilisation limitée",
    advanced:"Outils de conception avancés",
    moreImages:"Génération d’images supplémentaire",
    templates:"Modèles professionnels",
    quality:"Téléchargements haute qualité",
    allPro:"Tous les avantages PRO",
    higher:"Limites d’utilisation plus élevées",
    advancedTools:"Outils avancés",
    storage:"Espace de stockage supplémentaire",
    freeButton:"Formule gratuite",
    details:"Détails de l’abonnement",
    payment:"Les abonnements et paiements via Pi Network seront activés après l’intégration et la vérification sécurisée du système de paiement."
  },
  es: {
    account:"Cuenta personal",
    basic:"Herramientas básicas",
    library:"Biblioteca de diseños",
    limited:"Uso limitado",
    advanced:"Herramientas de diseño avanzadas",
    moreImages:"Más generación de imágenes",
    templates:"Plantillas profesionales",
    quality:"Descargas de alta calidad",
    allPro:"Todas las ventajas PRO",
    higher:"Límites de uso más altos",
    advancedTools:"Herramientas avanzadas",
    storage:"Más espacio de almacenamiento",
    freeButton:"Plan gratuito",
    details:"Detalles de la suscripción",
    payment:"Las suscripciones y los pagos mediante Pi Network se activarán tras integrar y verificar el sistema de pago seguro."
  },
  de: {
    account:"Persönliches Konto",
    basic:"Grundlegende Werkzeuge",
    library:"Designbibliothek",
    limited:"Begrenzte Nutzung",
    advanced:"Erweiterte Designwerkzeuge",
    moreImages:"Mehr Bildgenerierung",
    templates:"Professionelle Vorlagen",
    quality:"Downloads in hoher Qualität",
    allPro:"Alle PRO-Funktionen",
    higher:"Höhere Nutzungslimits",
    advancedTools:"Erweiterte Werkzeuge",
    storage:"Mehr Speicherplatz",
    freeButton:"Kostenloser Tarif",
    details:"Abonnementdetails",
    payment:"Abonnements und Pi-Network-Zahlungen werden nach der sicheren Integration und Überprüfung des Zahlungssystems aktiviert."
  },
  it: {
    account:"Account personale",
    basic:"Strumenti di base",
    library:"Libreria dei design",
    limited:"Utilizzo limitato",
    advanced:"Strumenti di design avanzati",
    moreImages:"Maggiore generazione di immagini",
    templates:"Modelli professionali",
    quality:"Download ad alta qualità",
    allPro:"Tutti i vantaggi PRO",
    higher:"Limiti di utilizzo più elevati",
    advancedTools:"Strumenti avanzati",
    storage:"Più spazio di archiviazione",
    freeButton:"Piano gratuito",
    details:"Dettagli dell'abbonamento",
    payment:"Gli abbonamenti e i pagamenti tramite Pi Network saranno attivati dopo l'integrazione e la verifica sicura del sistema di pagamento."
  },
  ja: {
    account:"個人アカウント",
    basic:"基本ツール",
    library:"デザインライブラリ",
    limited:"利用制限あり",
    advanced:"高度なデザインツール",
    moreImages:"画像生成回数の追加",
    templates:"プロ仕様のテンプレート",
    quality:"高画質ダウンロード",
    allPro:"PROの全機能",
    higher:"利用上限の拡大",
    advancedTools:"高度なツール",
    storage:"追加ストレージ",
    freeButton:"無料プラン",
    details:"サブスクリプションの詳細",
    payment:"安全な決済システムの統合と確認後、Pi Networkによるサブスクリプションと支払いが有効になります。"
  },
  pt: {
    account:"Conta pessoal",
    basic:"Ferramentas básicas",
    library:"Biblioteca de designs",
    limited:"Uso limitado",
    advanced:"Ferramentas de design avançadas",
    moreImages:"Mais geração de imagens",
    templates:"Modelos profissionais",
    quality:"Downloads de alta qualidade",
    allPro:"Todos os recursos PRO",
    higher:"Limites de uso maiores",
    advancedTools:"Ferramentas avançadas",
    storage:"Mais espaço de armazenamento",
    freeButton:"Plano gratuito",
    details:"Detalhes da assinatura",
    payment:"As assinaturas e os pagamentos via Pi Network serão ativados após a integração e verificação segura do sistema de pagamento."
  },
  zh: {
    account:"个人账户",
    basic:"基础工具",
    library:"设计作品库",
    limited:"使用次数有限",
    advanced:"高级设计工具",
    moreImages:"更多图像生成次数",
    templates:"专业模板",
    quality:"高清下载",
    allPro:"PRO 全部功能",
    higher:"更高的使用限额",
    advancedTools:"高级工具",
    storage:"更多存储空间",
    freeButton:"免费计划",
    details:"订阅详情",
    payment:"安全支付系统完成集成和验证后，将启用订阅及 Pi Network 支付。"
  },
  tr: {
    account:"Kişisel hesap",
    basic:"Temel araçlar",
    library:"Tasarım kütüphanesi",
    limited:"Sınırlı kullanım",
    advanced:"Gelişmiş tasarım araçları",
    moreImages:"Daha fazla görsel oluşturma",
    templates:"Profesyonel şablonlar",
    quality:"Yüksek kaliteli indirmeler",
    allPro:"Tüm PRO özellikleri",
    higher:"Daha yüksek kullanım limitleri",
    advancedTools:"Gelişmiş araçlar",
    storage:"Daha fazla depolama alanı",
    freeButton:"Ücretsiz plan",
    details:"Abonelik detayları",
    payment:"Abonelikler ve Pi Network ödemeleri, güvenli ödeme sistemi entegre edilip doğrulandıktan sonra etkinleştirilecektir."
  }
};

const sectionTranslations = {
  ar: {
    tools: ["استوديو الصور بالذكاء الاصطناعي", "صانع الشعارات", "محرر التصاميم", "مكتبة التصاميم"],
    gallery: ["فن إبداعي", "هوية العلامة التجارية", "تصميم رقمي"]
  },
  en: {
    tools: ["AI Image Studio", "Logo Maker", "Design Editor", "Design Library"],
    gallery: ["Creative Art", "Brand Identity", "Digital Design"]
  },
  fr: {
    tools: ["Studio d’images IA", "Créateur de logos", "Éditeur de designs", "Bibliothèque de designs"],
    gallery: ["Art créatif", "Identité de marque", "Design numérique"]
  },
  es: {
    tools: ["Estudio de imágenes IA", "Creador de logotipos", "Editor de diseños", "Biblioteca de diseños"],
    gallery: ["Arte creativo", "Identidad de marca", "Diseño digital"]
  },
  de: {
    tools: ["KI-Bildstudio", "Logo-Ersteller", "Design-Editor", "Designbibliothek"],
    gallery: ["Kreative Kunst", "Markenidentität", "Digitales Design"]
  },
  it: {
    tools: ["Studio immagini IA", "Creatore di loghi", "Editor di design", "Libreria di design"],
    gallery: ["Arte creativa", "Identità del marchio", "Design digitale"]
  },
  ja: {
    tools: ["AI画像スタジオ", "ロゴメーカー", "デザインエディター", "デザインライブラリ"],
    gallery: ["クリエイティブアート", "ブランドアイデンティティ", "デジタルデザイン"]
  },
  pt: {
    tools: ["Estúdio de imagens IA", "Criador de logotipos", "Editor de designs", "Biblioteca de designs"],
    gallery: ["Arte criativa", "Identidade da marca", "Design digital"]
  },
  zh: {
    tools: ["AI图像工作室", "Logo制作工具", "设计编辑器", "设计作品库"],
    gallery: ["创意艺术", "品牌形象", "数字设计"]
  },
  tr: {
    tools: ["Yapay Zeka Görsel Stüdyosu", "Logo Oluşturucu", "Tasarım Düzenleyici", "Tasarım Kütüphanesi"],
    gallery: ["Yaratıcı Sanat", "Marka Kimliği", "Dijital Tasarım"]
  }
};

const legalTranslations = {
  es: {
    p1h:"1. Información que recopilamos",
    p1:"Podemos recopilar datos de la cuenta, información de uso y diseños que elijas subir o guardar en la plataforma.",
    p2h:"2. Uso de la información",
    p2:"Utilizamos la información para ofrecer los servicios, mejorar la experiencia del usuario y gestionar cuentas y suscripciones.",
    p3h:"3. Protección de datos",
    p3:"Aplicamos medidas de seguridad adecuadas para proteger los datos de los usuarios y evitar accesos no autorizados.",
    p4h:"4. Pagos",
    p4:"Los pagos de las suscripciones se procesarán mediante Pi Network después de integrar el sistema de pago y verificar las transacciones.",
    p5h:"5. Derechos del usuario",
    p5:"Los usuarios pueden solicitar el acceso, la corrección o la eliminación de sus datos conforme a las leyes aplicables.",
    p6h:"6. Contacto",
    p6:"Para consultas relacionadas con la privacidad, ponte en contacto con el equipo de soporte.",
    t1h:"1. Aceptación de los términos",
    t1:"Al utilizar PI Aurea Design, aceptas estos términos de servicio y la política de privacidad.",
    t2h:"2. Uso de la plataforma",
    t2:"Debes utilizar las herramientas de diseño de forma legal y no publicar contenido que infrinja los derechos de otras personas.",
    t3h:"3. Derechos sobre los diseños",
    t3:"El usuario es responsable de asegurarse de tener los derechos necesarios sobre las imágenes y los materiales que sube.",
    t4h:"4. Suscripciones",
    t4:"Hay un plan gratuito y planes de pago. Los planes de pago se activarán después de verificar el pago mediante Pi Network.",
    t5h:"5. Usos prohibidos",
    t5:"Está prohibido utilizar la plataforma para crear o publicar contenido ilegal, perjudicial o que infrinja los derechos de propiedad intelectual.",
    t6h:"6. Actualización de los términos",
    t6:"Estos términos pueden actualizarse a medida que evolucionen los servicios. La versión actualizada se publicará en esta página."
  },
  de: {
    p1h:"1. Erhobene Informationen",
    p1:"Wir können Kontodaten, Nutzungsinformationen und Designs erfassen, die du auf die Plattform hochlädst oder dort speicherst.",
    p2h:"2. Verwendung der Informationen",
    p2:"Wir verwenden die Informationen, um unsere Dienste bereitzustellen, die Benutzererfahrung zu verbessern und Konten sowie Abonnements zu verwalten.",
    p3h:"3. Datenschutz",
    p3:"Wir setzen angemessene Sicherheitsmaßnahmen ein, um Benutzerdaten zu schützen und unbefugten Zugriff zu verhindern.",
    p4h:"4. Zahlungen",
    p4:"Abonnementzahlungen werden nach Integration des Zahlungssystems und Überprüfung der Transaktionen über Pi Network abgewickelt.",
    p5h:"5. Benutzerrechte",
    p5:"Benutzer können gemäß den geltenden Gesetzen Auskunft, Berichtigung oder Löschung ihrer Daten verlangen.",
    p6h:"6. Kontakt",
    p6:"Bei Fragen zum Datenschutz wende dich bitte an unser Support-Team.",
    t1h:"1. Zustimmung zu den Bedingungen",
    t1:"Durch die Nutzung von PI Aurea Design stimmst du diesen Nutzungsbedingungen und der Datenschutzrichtlinie zu.",
    t2h:"2. Nutzung der Plattform",
    t2:"Du verpflichtest dich, die Designwerkzeuge rechtmäßig zu nutzen und keine Inhalte zu veröffentlichen, die Rechte anderer verletzen.",
    t3h:"3. Rechte an Designs",
    t3:"Der Benutzer ist dafür verantwortlich, sicherzustellen, dass er die erforderlichen Rechte an hochgeladenen Bildern und Materialien besitzt.",
    t4h:"4. Abonnements",
    t4:"Es gibt einen kostenlosen Tarif und kostenpflichtige Tarife. Kostenpflichtige Tarife werden nach Überprüfung der Zahlung über Pi Network aktiviert.",
    t5h:"5. Verbotene Nutzung",
    t5:"Die Nutzung der Plattform zur Erstellung oder Veröffentlichung illegaler, schädlicher oder rechtsverletzender Inhalte ist untersagt.",
    t6h:"6. Aktualisierung der Bedingungen",
    t6:"Diese Bedingungen können bei Weiterentwicklung der Dienste aktualisiert werden. Die neue Version wird auf dieser Seite veröffentlicht."
  },
  it: {
    p1h:"1. Informazioni raccolte",
    p1:"Possiamo raccogliere dati dell'account, informazioni sull'utilizzo e design che scegli di caricare o salvare sulla piattaforma.",
    p2h:"2. Utilizzo delle informazioni",
    p2:"Utilizziamo le informazioni per fornire i servizi, migliorare l'esperienza degli utenti e gestire account e abbonamenti.",
    p3h:"3. Protezione dei dati",
    p3:"Adottiamo misure di sicurezza adeguate per proteggere i dati degli utenti e impedire accessi non autorizzati.",
    p4h:"4. Pagamenti",
    p4:"I pagamenti degli abbonamenti saranno elaborati tramite Pi Network dopo l'integrazione del sistema di pagamento e la verifica delle transazioni.",
    p5h:"5. Diritti dell'utente",
    p5:"Gli utenti possono richiedere l'accesso, la correzione o la cancellazione dei propri dati secondo le leggi applicabili.",
    p6h:"6. Contatti",
    p6:"Per domande relative alla privacy, contatta il team di assistenza.",
    t1h:"1. Accettazione dei termini",
    t1:"Utilizzando PI Aurea Design, accetti questi termini di servizio e l'informativa sulla privacy.",
    t2h:"2. Utilizzo della piattaforma",
    t2:"Ti impegni a utilizzare gli strumenti di design in modo legale e a non pubblicare contenuti che violino i diritti altrui.",
    t3h:"3. Diritti sui design",
    t3:"L'utente è responsabile di verificare di possedere i diritti necessari sulle immagini e sui materiali caricati.",
    t4h:"4. Abbonamenti",
    t4:"È disponibile un piano gratuito e piani a pagamento. I piani a pagamento saranno attivati dopo la verifica del pagamento tramite Pi Network.",
    t5h:"5. Usi vietati",
    t5:"È vietato utilizzare la piattaforma per creare o pubblicare contenuti illegali, dannosi o che violino i diritti di proprietà intellettuale.",
    t6h:"6. Aggiornamento dei termini",
    t6:"Questi termini possono essere aggiornati con lo sviluppo dei servizi. La versione aggiornata sarà pubblicata su questa pagina."
  },
  ja: {
    p1h:"1. 収集する情報",
    p1:"アカウント情報、利用状況、およびプラットフォームにアップロードまたは保存することを選択したデザインを収集する場合があります。",
    p2h:"2. 情報の利用",
    p2:"サービスの提供、ユーザー体験の向上、アカウントやサブスクリプションの管理に情報を使用します。",
    p3h:"3. データの保護",
    p3:"ユーザーデータを保護し、不正アクセスを防ぐため、適切なセキュリティ対策を実施します。",
    p4h:"4. お支払い",
    p4:"決済システムの統合と取引の確認後、サブスクリプションの支払いはPi Networkを通じて処理されます。",
    p5h:"5. ユーザーの権利",
    p5:"ユーザーは適用される法律に従って、自分のデータへのアクセス、訂正、削除を請求できます。",
    p6h:"6. お問い合わせ",
    p6:"プライバシーに関するお問い合わせは、サポートチームまでご連絡ください。",
    t1h:"1. 利用規約への同意",
    t1:"PI Aurea Designを利用することで、本利用規約およびプライバシーポリシーに同意したものとみなされます。",
    t2h:"2. プラットフォームの利用",
    t2:"デザインツールを合法的に使用し、他者の権利を侵害するコンテンツを公開しないものとします。",
    t3h:"3. デザインの権利",
    t3:"アップロードする画像や素材について、必要な権利を保有していることを確認する責任はユーザーにあります。",
    t4h:"4. サブスクリプション",
    t4:"無料プランと有料プランを提供します。有料プランはPi Networkによる支払い確認後に有効になります。",
    t5h:"5. 禁止事項",
    t5:"違法、有害、または知的財産権を侵害するコンテンツの作成や公開にプラットフォームを使用することは禁止されています。",
    t6h:"6. 規約の更新",
    t6:"サービスの発展に伴い、本規約を更新する場合があります。更新版はこのページに掲載されます。"
  },
  pt: {
    p1h:"1. Informações que coletamos",
    p1:"Podemos coletar dados da conta, informações de uso e designs que você escolher enviar ou salvar na plataforma.",
    p2h:"2. Uso das informações",
    p2:"Utilizamos as informações para fornecer serviços, melhorar a experiência do usuário e gerenciar contas e assinaturas.",
    p3h:"3. Proteção de dados",
    p3:"Adotamos medidas de segurança adequadas para proteger os dados dos usuários e impedir acessos não autorizados.",
    p4h:"4. Pagamentos",
    p4:"Os pagamentos das assinaturas serão processados pela Pi Network após a integração do sistema de pagamento e a verificação das transações.",
    p5h:"5. Direitos do usuário",
    p5:"Os usuários podem solicitar acesso, correção ou exclusão de seus dados de acordo com as leis aplicáveis.",
    p6h:"6. Contato",
    p6:"Para dúvidas relacionadas à privacidade, entre em contato com a equipe de suporte.",
    t1h:"1. Aceitação dos termos",
    t1:"Ao utilizar o PI Aurea Design, você concorda com estes termos de serviço e com a política de privacidade.",
    t2h:"2. Uso da plataforma",
    t2:"Você concorda em utilizar as ferramentas de design de forma legal e não publicar conteúdo que viole os direitos de terceiros.",
    t3h:"3. Direitos sobre os designs",
    t3:"O usuário é responsável por garantir que possui os direitos necessários sobre as imagens e os materiais enviados.",
    t4h:"4. Assinaturas",
    t4:"Há um plano gratuito e planos pagos. Os planos pagos serão ativados após a verificação do pagamento pela Pi Network.",
    t5h:"5. Usos proibidos",
    t5:"É proibido utilizar a plataforma para criar ou publicar conteúdo ilegal, prejudicial ou que viole direitos de propriedade intelectual.",
    t6h:"6. Atualização dos termos",
    t6:"Estes termos podem ser atualizados conforme os serviços evoluírem. A versão atualizada será publicada nesta página."
  },
  zh: {
    p1h:"1. 我们收集的信息",
    p1:"我们可能会收集账户数据、使用信息，以及您选择上传或保存在平台中的设计作品。",
    p2h:"2. 信息的使用",
    p2:"我们使用这些信息来提供服务、改善用户体验，并管理账户和订阅。",
    p3h:"3. 数据保护",
    p3:"我们采取适当的安全措施来保护用户数据，防止未经授权的访问。",
    p4h:"4. 付款",
    p4:"在支付系统集成并完成交易验证后，订阅付款将通过 Pi Network 处理。",
    p5h:"5. 用户权利",
    p5:"用户可以根据适用法律请求访问、更正或删除自己的数据。",
    p6h:"6. 联系方式",
    p6:"如有隐私相关问题，请联系支持团队。",
    t1h:"1. 接受条款",
    t1:"使用 PI Aurea Design 即表示您同意本服务条款和隐私政策。",
    t2h:"2. 平台使用",
    t2:"您必须合法使用设计工具，不得发布侵犯他人权利的内容。",
    t3h:"3. 设计作品权利",
    t3:"用户有责任确保自己拥有上传图片和材料所需的权利。",
    t4h:"4. 订阅",
    t4:"平台提供免费计划和付费计划。付费计划将在通过 Pi Network 验证付款后启用。",
    t5h:"5. 禁止的使用方式",
    t5:"禁止使用本平台创建或发布非法、有害或侵犯知识产权的内容。",
    t6h:"6. 条款更新",


// ===============================
// 3. Language application
// ===============================

const languageSelect = $("#language");

function applyLanguage(lang) {
  const dictionary = {
    ...(translations.en),
    ...(translations[lang] || {}),
    ...(extraLanguages[lang] || {})
  };
  
  const setText = (selector, key) => {
    const element = $(selector);
    if (element && dictionary[key]) element.textContent = dictionary[key];
  };

  const setHTML = (selector, key) => {
    const element = $(selector);
    if (element && dictionary[key]) element.innerHTML = dictionary[key];
  };

  document.documentElement.lang = lang;
  console.log("PI Aurea Language:", lang);
console.log("Translation:", dictionary.home);
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  if (languageSelect) languageSelect.value = lang;

  // Navigation
  ["home", "studio", "gallery", "plans"].forEach((key, i) => {
    const link = $$("#navigation a")[i];
    if (link) link.textContent = dictionary[key] || translations.en[key];
  });

  setText("#loginBtn", "login");

  // Hero
  setText(".hero .eyebrow", "heroEyebrow");
  setHTML(".hero h1", "heroTitle");
  setText(".hero-content > p", "heroDesc");
  setText(".hero-buttons .primary-btn", "start");
  setText(".hero-buttons .secondary-btn", "explore");

  // Features
  setText(".features .eyebrow", "featuresEyebrow");
  setText(".features h2", "featuresTitle");
  setText(".features .section-heading p", "featuresDesc");

  const featureDescriptions = ["f1", "f2", "f3", "f4"];
  $$(".feature-card p").forEach((el, i) => {
    if (dictionary[featureDescriptions[i]]) {
      el.textContent = dictionary[featureDescriptions[i]];
    }
  });

  // Studio
  setText(".studio .eyebrow", "studioEyebrow");
  setText(".studio h2", "studioTitle");
  setText(".studio .section-heading p", "studioDesc");
  setText('label[for="designPrompt"]', "promptLabel");

  const prompt = $("#designPrompt");
  if (prompt) prompt.placeholder = dictionary.promptPlaceholder || "";

  setText(".upload-label strong", "upload");
  setText(".upload-label small", "formats");
  setText("#generateBtn", "generate");
  setText("#studioMessage", "studioNotice");

  // Gallery
  setText(".gallery .eyebrow", "galleryEyebrow");
  setText(".gallery h2", "galleryTitle");
  setText(".gallery .section-heading p", "galleryDesc");

  // Tools and Gallery translations
  const sectionText = sectionTranslations[lang] || sectionTranslations.en;

  $$(".feature-card h3").forEach((item, index) => {
    if (sectionText.tools[index]) {
      item.textContent = sectionText.tools[index];
    }
  });

  $$(".gallery-item h3").forEach((item, index) => {
    if (sectionText.gallery[index]) {
      item.textContent = sectionText.gallery[index];
    }
  });


// Plans
setText(".plans .eyebrow", "plansEyebrow");
setText(".plans h2", "plansTitle");
setText(".plans .section-heading p", "plansDesc");

const planText = planTranslations[lang] || planTranslations.en;
  console.log("Selected language:", lang);
console.log("Gallery translations:", sectionText.gallery);
console.log("Gallery elements:", $$(".gallery-item h3").length);

const planItems = [
  ["account", "basic", "library", "limited"],
  ["advanced", "moreImages", "templates", "quality"],
  ["allPro", "higher", "advancedTools", "storage"]
];

$$(".plan-card").forEach((card, index) => {
  const price = card.querySelector(".price");
  const button = card.querySelector(".plan-btn");
  const items = card.querySelectorAll("li");

  items.forEach((item, itemIndex) => {
    const key = planItems[index]?.[itemIndex];
    if (key && planText[key]) {
      item.textContent = planText[key];
    }
  });

  if (price) {
    price.textContent = index === 0
      ? (planTranslations[lang]?.freeButton || planTranslations.en.freeButton)
      : (translations[lang]?.soon || extraLanguages[lang]?.soon || "Coming soon");
  }

  if (button) {
    button.textContent = index === 0
      ? planText.freeButton
      : planText.details;
  }
});

const paymentNotice = $(".plans > .notice");
if (paymentNotice) {
  paymentNotice.textContent = planText.payment;
}


  // Legal sections
  setText("#privacy h2", "privacy");
  setText("#privacy .section-heading p", "privacyDesc");
  setText("#terms h2", "terms");
  setText("#terms .section-heading p", "termsDesc");

  ["p1h","p1","p2h","p2","p3h","p3","p4h","p4","p5h","p5","p6h","p6",
   "t1h","t1","t2h","t2","t3h","t3","t4h","t4","t5h","t5","t6h","t6"]
    .forEach((key, index) => {
      const section = index < 12 ? "#privacy" : "#terms";
      const localIndex = index < 12 ? index : index - 12;
      const elements = $$(section + " .legal-content " + (localIndex % 2 === 0 ? "h3" : "p"));
      const target = elements[Math.floor(localIndex / 2)];
      if (target && dictionary[key]) target.textContent = dictionary[key];
    });

  // Footer
  const footerLinks = $$(".footer-links a");
  if (footerLinks[0]) footerLinks[0].textContent = dictionary.privacy;
  if (footerLinks[1]) footerLinks[1].textContent = dictionary.terms;
  if (footerLinks[2]) footerLinks[2].textContent = dictionary.support;

  // Login modal
  setText("#loginModal h2", "welcome");
  setText("#loginModal p", "modalDesc");

  const emailInput = $('#loginModal input[type="email"]');
  const passwordInput = $('#loginModal input[type="password"]');
  if (emailInput) emailInput.placeholder = dictionary.email || "Email";
  if (passwordInput) passwordInput.placeholder = dictionary.password || "Password";

  const modalButton = $("#loginModal .primary-btn");
  if (modalButton) modalButton.textContent = dictionary.login;

  setText("#loginModal small", "authNotice");

  localStorage.setItem("piaurea_language", lang);
}

// ===============================
// 4. Mobile navigation
// ===============================

const menuToggle = $("#menuToggle");
const navigation = $("#navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("open");
  });

  $$("#navigation a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
    });
  });
}

// ===============================
// 5. Login modal
// ===============================

const loginModal = $("#loginModal");
const loginBtn = $("#loginBtn");
const closeModal = $("#closeModal");

if (loginBtn && loginModal) {
  loginBtn.addEventListener("click", () => {
    loginModal.classList.add("show");
  });
}

if (closeModal && loginModal) {
  closeModal.addEventListener("click", () => {
    loginModal.classList.remove("show");
  });
}

if (loginModal) {
  loginModal.addEventListener("click", event => {
    if (event.target === loginModal) {
      loginModal.classList.remove("show");
    }
  });
}

// ===============================
// 6. Image preview
// ===============================

const imageUpload = $("#imageUpload");
const imagePreview = $("#imagePreview");
let currentImageUrl = null;

if (imageUpload && imagePreview) {
  imageUpload.addEventListener("change", event => {
    const file = event.target.files[0];
    if (!file) return;

    const lang = languageSelect?.value || "ar";
    const dictionary = {
      ...(translations.en),
      ...(translations[lang] || {}),
      ...(extraLanguages[lang] || {})
    };

    if (file.size > 5 * 1024 * 1024) {
      alert(dictionary.imageError || "Image must not exceed 5MB");
      imageUpload.value = "";
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      imageUpload.value = "";
      return;
    }

    if (currentImageUrl) URL.revokeObjectURL(currentImageUrl);

    currentImageUrl = URL.createObjectURL(file);
    imagePreview.innerHTML = "";

    const img = document.createElement("img");
    img.src = currentImageUrl;
    img.alt = "Image preview";

    imagePreview.appendChild(img);
  });
}

// ===============================
// 7. AI generation placeholder
// ===============================

const generateBtn = $("#generateBtn");

if (generateBtn) {
  generateBtn.addEventListener("click", () => {
    const prompt = $("#designPrompt")?.value.trim();
    const message = $("#studioMessage");
    if (!message) return;

    const lang = languageSelect?.value || "ar";
    const dictionary = {
      ...(translations.en),
      ...(translations[lang] || {}),
      ...(extraLanguages[lang] || {})
    };

    if (!prompt) {
      message.textContent = dictionary.emptyPrompt || "Please enter a description.";
      return;
    }

    message.textContent = dictionary.received ||
      "Your description has been received. AI generation is not connected yet.";
  });
}

// ===============================
// 8. Subscription buttons
// ===============================

$$(".plan-btn").forEach(button => {
  button.addEventListener("click", () => {
    const lang = languageSelect?.value || "ar";
    const dictionary = {
      ...(translations.en),
      ...(translations[lang] || {}),
      ...(extraLanguages[lang] || {})
    };

    if (button.dataset.plan === "FREE") {
      alert(dictionary.freeAlert || "Free plan");
    } else {
      alert(dictionary.paidAlert || "Pi Network payments are not connected yet.");
    }
  });
});

// ===============================
// 9. Initialize language
// ===============================

if (languageSelect) {
  const savedLanguage = localStorage.getItem("piaurea_language");
  const supportedLanguages = [
    "ar", "en", "fr", "es", "de", "it", "ja", "pt", "zh", "tr"
  ];

  const initialLanguage = supportedLanguages.includes(savedLanguage)
    ? savedLanguage
    : "ar";

  applyLanguage(initialLanguage);

  languageSelect.addEventListener("change", event => {
    applyLanguage(event.target.value);
  });
}
