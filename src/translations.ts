import { Language, TranslationSchema, MenuItem } from "./types";

export const translations: Record<Language, TranslationSchema> = {
  RU: {
    nav: {
      home: "Главная",
      menu: "Меню",
      about: "О нас",
      contacts: "Контакты",
      book: "Забронировать",
    },
    hero: {
      title: "ANDALUS",
      subtitle: "Премиальный ресторан турецкой кухни • Джалал-Абад",
      viewMenu: "Посмотреть меню",
      bookWhatsApp: "Забронировать через WhatsApp",
    },
    menu: {
      title: "Наше Меню",
      breakfasts: "Завтраки",
      desserts: "Десерты",
      mainCourses: "Основные блюда",
      drinks: "Напитки",
    },
    about: {
      title: "О Ресторане",
      description: "ANDALUS — это место, где гастрономия встречается с искусством. Мы создали атмосферу уюта и роскоши в самом сердце Джалал-Абада, чтобы каждое ваше посещение стало особенным.",
    },
    contacts: {
      title: "Контакты",
      address: "Кыргызстан, г. Джалал-Абад, ул. Ленина 142",
      hours: "08:00 – 00:00",
      landmark: "Ориентир: ЦУМ",
      whatsapp: "Связаться в WhatsApp",
      socials: "Наши соц сети",
      instagram: "Instagram",
    },
  },
  KG: {
    nav: {
      home: "Башкы",
      menu: "Меню",
      about: "Биз жөнүндө",
      contacts: "Байланыш",
      book: "Ээлеп коюу",
    },
    hero: {
      title: "ANDALUS",
      subtitle: "Түрк ашканасынын премиалдык рестораны • Жалал-Абад",
      viewMenu: "Менюну көрүү",
      bookWhatsApp: "WhatsApp аркылуу ээлөө",
    },
    menu: {
      title: "Биздин Меню",
      breakfasts: "Эртең мененки тамак",
      desserts: "Десерттер",
      mainCourses: "Негизги тамактар",
      drinks: "Суусундуктар",
    },
    about: {
      title: "Ресторан Жөнүндө",
      description: "ANDALUS — бул гастрономия искусство менен айкалышкан жай. Жалал-Абаддын чок ортосунда ар бир келүүңүз өзгөчө болушу үчүн жайлуулук жана люкс атмосферасын түздүк.",
    },
    contacts: {
      title: "Байланышуу",
      address: "Кыргызстан, Жалал-Абад ш., Ленин көч. 142",
      hours: "08:00 – 00:00",
      landmark: "Багыт: ЦУМ",
      whatsapp: "WhatsApp аркылуу байланышуу",
      socials: "Биздин соц тармактар",
      instagram: "Instagram",
    },
  },
  EN: {
    nav: {
      home: "Home",
      menu: "Menu",
      about: "About",
      contacts: "Contacts",
      book: "Book a Table",
    },
    hero: {
      title: "ANDALUS",
      subtitle: "Premium Turkish Cuisine Restaurant • Jalal-Abad",
      viewMenu: "View Menu",
      bookWhatsApp: "Book via WhatsApp",
    },
    menu: {
      title: "Our Menu",
      breakfasts: "Breakfast",
      desserts: "Desserts",
      mainCourses: "Main Courses",
      drinks: "Drinks",
    },
    about: {
      title: "About Us",
      description: "ANDALUS is where gastronomy meets art. We have created an atmosphere of comfort and luxury in the heart of Jalal-Abad, making every visit special.",
    },
    contacts: {
      title: "Contacts",
      address: "Kyrgyzstan, Jalal-Abad, Lenin str. 142",
      hours: "08:00 – 00:00",
      landmark: "Landmark: TSUM",
      whatsapp: "Contact via WhatsApp",
      socials: "Our Social Media",
      instagram: "Instagram",
    },
  },
};

export const menuItems: MenuItem[] = [
  // BREAKFAST
  {
    id: "b1",
    name: { RU: "Турецкий завтрак (на 3-х)", KG: "Түрк эртең мененки тамагы (3 кишиге)", EN: "Turkish Breakfast (for 3)" },
    description: { 
      RU: "Огромный сет: сыры, оливки, овощи, мед и горячие лепешки.", 
      KG: "Чоң сет: сырлар, зайтун, жашылчалар, бал жана ысык нан.", 
      EN: "Huge set: cheeses, olives, vegetables, honey and hot flatbreads." 
    },
    price: "600 KGS",
    category: "breakfast",
  },
  {
    id: "b2",
    name: { RU: "Завтрак «Андалус»", KG: "«Андалус» эртең мененки тамагы", EN: "\"Andalus\" Breakfast" },
    description: { 
      RU: "Фирменный микс: колбаски, картофель, яйцо и свежие овощи.", 
      KG: "Фирмалык микс: колбасалар, картошка, жумуртка жана жаңы жашылчалар.", 
      EN: "Signature mix: sausages, potatoes, egg and fresh vegetables." 
    },
    price: "240 KGS",
    category: "breakfast",
  },
  {
    id: "b3",
    name: { RU: "Менемен", KG: "Менемен", EN: "Menemen" },
    description: { 
      RU: "Традиционная турецкая яичница с помидорами и перцем.", 
      KG: "Помидор жана калемпир менен салттуу түрк жумурткасы.", 
      EN: "Traditional Turkish scrambled eggs with tomatoes and peppers." 
    },
    price: "200 KGS",
    category: "breakfast",
  },
  {
    id: "b4",
    name: { RU: "Сырники", KG: "Быштактан жасалган сырниктер", EN: "Syrniki" },
    description: { 
      RU: "Нежный домашний творог с золотистой корочкой.", 
      KG: "Алтын түстүү кабыгы бар назик үй быштагы.", 
      EN: "Delicate homemade curd cheese with a golden crust." 
    },
    price: "140 KGS",
    category: "breakfast",
  },
  // MAIN COURSES
  {
    id: "m1",
    name: { RU: "Искандер кебаб", KG: "Искандер кебаб", EN: "Iskander Kebab" },
    description: { 
      RU: "Говядина на лепешке под томатным соусом и маслом. С йогуртом.", 
      KG: "Томат соусу жана май кошулган нандагы уй эти. Йогурт менен.", 
      EN: "Beef on flatbread with tomato sauce and butter. Served with yogurt." 
    },
    price: "600 KGS",
    category: "main",
  },
  {
    id: "m2",
    name: { RU: "Стейк Рибай", KG: "Рибай стейки", EN: "Ribeye Steak" },
    description: { 
      RU: "Сочный премиальный стейк из говядины на гриле.", 
      KG: "Грильде бышырылган ширелүү премиум уй эти.", 
      EN: "Juicy premium grilled beef steak." 
    },
    price: "850 KGS",
    category: "main",
  },
  {
    id: "m3",
    name: { RU: "Семга на гриле", KG: "Грильде бышырылган жилинди", EN: "Grilled Salmon" },
    description: { 
      RU: "Нежное филе лосося с лимоном и специями.", 
      KG: "Лимон жана татымалдар менен назик лосось филеси.", 
      EN: "Tender salmon fillet with lemon and spices." 
    },
    price: "800 KGS",
    category: "main",
  },
  {
    id: "m4",
    name: { RU: "Паста «Итальянский роман»", KG: "«Италиялык роман» пастасы", EN: "\"Italian Romance\" Pasta" },
    description: { 
      RU: "Лапша с говяжьим фаршем, черри и моцареллой.", 
      KG: "Уй этинин фаршы, черри жана моцарелла менен лапша.", 
      EN: "Noodles with minced beef, cherry tomatoes and mozzarella." 
    },
    price: "440 KGS",
    category: "main",
  },
  {
    id: "m5",
    name: { RU: "Мясо по-швейцарски", KG: "Швейцарияча эт", EN: "Swiss Style Meat" },
    description: { 
      RU: "Говядина в сливочно-грибном соусе с грецким орехом.", 
      KG: "Грек жаңгагы кошулган каймактуу козу карын соусундагы уй эти.", 
      EN: "Beef in a creamy mushroom sauce with walnuts." 
    },
    price: "490 KGS",
    category: "main",
  },
  // DESSERTS
  {
    id: "d1",
    name: { RU: "Пахлава турецкая", KG: "Түрк пахлавасы", EN: "Turkish Baklava" },
    description: { 
      RU: "Слоеное тесто, много орехов и сладкий сироп.", 
      KG: "Катмарлуу камыр, көп жаңгак жана таттуу сироп.", 
      EN: "Phyllo pastry, lots of nuts and sweet syrup." 
    },
    price: "200 KGS",
    category: "dessert",
  },
  {
    id: "d2",
    name: { RU: "Брауни с мороженым", KG: "Балмуздак менен брауни", EN: "Brownie with Ice Cream" },
    description: { 
      RU: "Теплый шоколадный кекс с холодным шариком пломбира.", 
      KG: "Муздак пломбир шары менен жылуу шоколад кеги.", 
      EN: "Warm chocolate cake with a cold scoop of ice cream." 
    },
    price: "260 KGS",
    category: "dessert",
  },
  {
    id: "d3",
    name: { RU: "Тирамису", KG: "Тирамису", EN: "Tiramisu" },
    description: { 
      RU: "Кофейная пропитка и нежный крем маскарпоне.", 
      KG: "Кофе сиңирилген жана назик маскарпоне креми.", 
      EN: "Coffee-soaked ladyfingers with delicate mascarpone cream." 
    },
    price: "240 KGS",
    category: "dessert",
  },
  // DRINKS
  {
    id: "dr1",
    name: { RU: "Лимонад домашний (1л)", KG: "Үй лимонады (1л)", EN: "Homemade Lemonade (1L)" },
    description: { 
      RU: "Натуральный цитрус и мята. Свежесть в графине.", 
      KG: "Табигый цитрус жана жалбыз. Графиндеги сергүү.", 
      EN: "Natural citrus and mint. Freshness in a carafe." 
    },
    price: "350 KGS",
    category: "drinks",
  },
  {
    id: "dr2",
    name: { RU: "Кофе по-турецки", KG: "Түрк кофеси", EN: "Turkish Coffee" },
    description: { 
      RU: "Крепкий, бодрящий, сваренный в турке.", 
      KG: "Туркада бышырылган күчтүү, сергитүүчү кофе.", 
      EN: "Strong, invigorating, brewed in a cezve." 
    },
    price: "120 KGS",
    category: "drinks",
  },
  {
    id: "dr3",
    name: { RU: "Айран", KG: "Айран", EN: "Ayran" },
    description: { 
      RU: "Классический кисломолочный напиток к мясу.", 
      KG: "Этке арналган классикалык ачытылган сүт ичимдиги.", 
      EN: "Classic yogurt drink to accompany meat dishes." 
    },
    price: "60 KGS",
    category: "drinks",
  }
];
