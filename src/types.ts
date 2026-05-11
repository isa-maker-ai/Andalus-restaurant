export type Language = "RU" | "KG" | "EN";

export interface MenuItem {
  id: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  price: string;
  category: "breakfast" | "dessert" | "main" | "drinks";
}

export interface TranslationSchema {
  nav: {
    home: string;
    menu: string;
    about: string;
    contacts: string;
    book: string;
  };
  hero: {
    title: string;
    subtitle: string;
    viewMenu: string;
    bookWhatsApp: string;
  };
  menu: {
    title: string;
    breakfasts: string;
    desserts: string;
    mainCourses: string;
    drinks: string;
  };
  about: {
    title: string;
    description: string;
  };
  contacts: {
    title: string;
    address: string;
    hours: string;
    landmark: string;
    whatsapp: string;
    socials: string;
    instagram: string;
  };
}
