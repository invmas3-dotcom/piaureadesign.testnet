
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

document.querySelectorAll("#navigation a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

// Login interface
const loginModal = document.getElementById("loginModal");

document.getElementById("loginBtn").addEventListener("click", () => {
  loginModal.classList.add("show");
});

document.getElementById("closeModal").addEventListener("click", () => {
  loginModal.classList.remove("show");
});

loginModal.addEventListener("click", event => {
  if (event.target === loginModal) {
    loginModal.classList.remove("show");
  }
});

// Image preview
const imageUpload = document.getElementById("imageUpload");
const imagePreview = document.getElementById("imagePreview");

let currentImageUrl = null;

imageUpload.addEventListener("change", event => {
  const file = event.target.files[0];

  if (!file) return;

  if (file.size > 5 * 1024 * 1024) {
    alert("حجم الصورة يجب ألا يتجاوز 5MB");
    imageUpload.value = "";
    return;
  }

  if (currentImageUrl) {
    URL.revokeObjectURL(currentImageUrl);
  }

  currentImageUrl = URL.createObjectURL(file);

  imagePreview.innerHTML = "";

  const img = document.createElement("img");
  img.src = currentImageUrl;
  img.alt = "Image preview";

  imagePreview.appendChild(img);
});

// AI generation placeholder
document.getElementById("generateBtn").addEventListener("click", () => {
  const prompt = document.getElementById("designPrompt").value.trim();
  const message = document.getElementById("studioMessage");

  if (!prompt) {
    message.textContent = "يرجى كتابة وصف التصميم أولاً.";
    return;
  }

  message.textContent =
    "استقبلنا وصفك. سيتم تفعيل التوليد الحقيقي بعد ربط خدمة الذكاء الاصطناعي.";
});

// Subscription buttons
document.querySelectorAll(".plan-btn").forEach(button => {
  button.addEventListener("click", () => {
    const plan = button.dataset.plan;

    if (plan === "FREE") {
      alert("الخطة المجانية متاحة. سيتم تفعيل الحسابات بعد إعداد نظام التسجيل.");
    } else {
      alert("سيتم تفعيل هذه الخطة بعد ربط الاشتراكات ونظام الدفع عبر Pi Network.");
    }
  });
});

// Language translations
const translations = {
  ar: {
    home: "الرئيسية",
    studio: "استوديو التصميم",
    gallery: "معرض التصاميم",
    plans: "الاشتراكات"
  },
  en: {
    home: "Home",
    studio: "Design Studio",
    gallery: "Design Gallery",
    plans: "Plans"
  },
  fr: {
    home: "Accueil",
    studio: "Studio Design",
    gallery: "Galerie",
    plans: "Abonnements"
  },
  es: {
    home: "Inicio",
    studio: "Estudio de diseño",
    gallery: "Galería",
    plans: "Suscripciones"
  }
};

document.getElementById("language").addEventListener("change", event => {
  const lang = event.target.value;
  const dictionary = translations[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });
});

