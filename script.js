window.addEventListener("load", () => {
    document.body.classList.add("loaded");
  });

  // плавный уход при переходе
  document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");

      if (href && !href.startsWith("#")) {
        e.preventDefault();
        document.body.classList.remove("loaded");
        setTimeout(() => {
          window.location.href = href;
        }, 600);
      }
    });
  });

  function goToPayment() {
    window.location.href = "payment request.html";
  }



const translations = {
  en: {
    contact_title: "Contact Us",
    contact_subtitle: "We are always ready to help you choose your dream car",
    get_in_touch: "Get in Touch",
    contact_desc: "Have questions about a car, pricing, or delivery? Contact us and our manager will respond as soon as possible",
    address: "Address"
  },

  ru: {
    contact_title: "Контакты",
    contact_subtitle: "Мы всегда готовы помочь вам выбрать автомобиль мечты",
    get_in_touch: "Связаться с нами",
    contact_desc: "Есть вопросы о машине, цене или доставке? Свяжитесь с нами, и наш менеджер ответит вам в ближайшее время",
    address: "Адрес"
  },

  kg: {
    contact_title: "Байланыш",
    contact_subtitle: "Биз сизге кыялыңыздагы автоунааны тандоого ар дайым жардам берүүгө даярбыз",
    get_in_touch: "Биз менен байланышуу",
    contact_desc: "Унаа, баа же жеткирүү боюнча суроолоруңуз барбы? Биз менен байланышыңыз, менеджерибиз жакын арада жооп берет",
    address: "Дарек"
  }
};

function setLang(lang) {
  document.querySelectorAll("[data-key]").forEach(el => {
    el.textContent = translations[lang][el.dataset.key];
  });

  document.querySelectorAll(".lang-switch button")
    .forEach(btn => btn.classList.remove("active"));

  event.target.classList.add("active");
}

// язык по умолчанию
setLang("en");
