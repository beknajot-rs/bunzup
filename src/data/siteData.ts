import classicHotdogImg from '../assets/images/menu_classic_hotdog_1796797613501.jpg';
import cheeseBombImg from '../assets/images/menu_cheese_bomb_1796797614607.jpg';
import spicyBunzImg from '../assets/images/menu_spicy_bunz_1796797614174.jpg';
import komboMealImg from '../assets/images/menu_kombo_meal_1796797614916.jpg';
import crispyFriesImg from '../assets/images/menu_crispy_fries_1796797615158.jpg';

export type Lang = 'uz' | 'ru';

export type MenuCategoryId = 'all' | 'hotdogs' | 'combo' | 'snacks' | 'drinks';

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategoryId, 'all'>;
  price: number;
  image?: string;
  artworkType?: 'double-sausage' | 'cola' | 'lemonade';
  tag?: {
    uz: string;
    ru: string;
  };
  name: {
    uz: string;
    ru: string;
  };
  description: {
    uz: string;
    ru: string;
  };
}

export interface FeatureItem {
  id: string;
  icon: 'fresh' | 'fast' | 'price' | 'delivery';
  accent: 'mustard' | 'ketchup';
  title: {
    uz: string;
    ru: string;
  };
  description: {
    uz: string;
    ru: string;
  };
}

export interface ReviewItem {
  id: string;
  name: string;
  role: {
    uz: string;
    ru: string;
  };
  rating: number;
  text: {
    uz: string;
    ru: string;
  };
}

/**
 * Editable business configuration for Bunz Up.
 * Replace placeholder values below with your real details.
 */
export const BRAND_CONFIG = {
  brandName: 'Bunz Up',
  telegramUsername: 'bunzup_uz', // Replace with real Telegram username (without @)
  instagramHandle: '@bunzup.uz',
  instagramUrl: 'https://instagram.com/bunzup.uz',
  telegramUrl: 'https://t.me/bunzup_uz',
  phoneDisplay: '+998 90 123 45 67',
  phoneHref: 'tel:+998901234567',
  address: {
    uz: "Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi, 15 (Namuna manzil)",
    ru: 'г. Ташкент, Чиланзарский район, ул. Бунёдкор, 15 (Пример адреса)',
  },
  hours: {
    uz: 'Har kuni: 10:00 – 23:00',
    ru: 'Ежедневно: 10:00 – 23:00',
  },
  mapEmbedUrl:
    'https://www.google.com/maps?q=Tashkent,+Uzbekistan&output=embed',
};

export const MENU_CATEGORIES: { id: MenuCategoryId; label: { uz: string; ru: string } }[] = [
  { id: 'all', label: { uz: 'Barchasi', ru: 'Все' } },
  { id: 'hotdogs', label: { uz: 'Hot-doglar', ru: 'Хот-доги' } },
  { id: 'combo', label: { uz: 'Kombo', ru: 'Комбо' } },
  { id: 'snacks', label: { uz: 'Gazaklar', ru: 'Закуски' } },
  { id: 'drinks', label: { uz: 'Ichimliklar', ru: 'Напитки' } },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'classic-hot-dog',
    category: 'hotdogs',
    price: 22000,
    image: classicHotdogImg,
    tag: { uz: 'Klassika', ru: 'Классика' },
    name: {
      uz: 'Classic Hot Dog',
      ru: 'Classic Hot Dog',
    },
    description: {
      uz: "Grilda pishgan mol go'shtli sosiska, xantal, ketchup va qarsildoq tuzlangan bodring.",
      ru: 'Сочная говяжья сосиска на гриле, горчица, кетчуп и хрустящие маринованные огурчики.',
    },
  },
  {
    id: 'cheese-bomb',
    category: 'hotdogs',
    price: 28000,
    image: cheeseBombImg,
    tag: { uz: 'Xit savdo', ru: 'Хит продаж' },
    name: {
      uz: 'Cheese Bomb',
      ru: 'Cheese Bomb',
    },
    description: {
      uz: "Issiq eritilgan chedder pishloq sousi, karamellashgan piyoz va yumshoq briosh bulochka.",
      ru: 'Горячий соус из плавленого чеддера, карамелизированный лук и нежная булочка бриошь.',
    },
  },
  {
    id: 'spicy-bunz',
    category: 'hotdogs',
    price: 27000,
    image: spicyBunzImg,
    tag: { uz: 'Achchiq', ru: 'Острый' },
    name: {
      uz: 'Spicy Bunz',
      ru: 'Spicy Bunz',
    },
    description: {
      uz: "Yangi halapenyo qalampiri, achchiq chili sousi, qizil piyoz va dudlangan sosiska.",
      ru: 'Свежий перец халапеньо, огненный соус чили, красный лук и подкопчённая сосиска.',
    },
  },
  {
    id: 'double-sausage',
    category: 'hotdogs',
    price: 34000,
    artworkType: 'double-sausage',
    tag: { uz: '2x Sosiska', ru: '2x Сосиски' },
    name: {
      uz: 'Double Sausage',
      ru: 'Double Sausage',
    },
    description: {
      uz: "Ikki hissa gril sosiska, barbekyu sousi, pishloq va qovurilgan piyoz bo'laklari.",
      ru: 'Двойная порция сосисок на гриле, соус барбекю, сыр и хрустящий жареный лук.',
    },
  },
  {
    id: 'kombo-meal',
    category: 'combo',
    price: 42000,
    image: komboMealImg,
    tag: { uz: 'Foydali', ru: 'Выгодно' },
    name: {
      uz: 'Kombo (Hot-dog + Fri + Ichimlik)',
      ru: 'Комбо (Хот-дог + Фри + Напиток)',
    },
    description: {
      uz: "Classic Hot Dog, o'rta porsiya qarsildoq fri kartoshka va muzdek Coca-Cola.",
      ru: 'Classic Hot Dog, средняя порция хрустящей картошки фри и охлаждённая Coca-Cola.',
    },
  },
  {
    id: 'fri-kartoshka',
    category: 'snacks',
    price: 16000,
    image: crispyFriesImg,
    tag: { uz: 'Qarsildoq', ru: 'Хрустящая' },
    name: {
      uz: 'Fri kartoshka',
      ru: 'Картошка фри',
    },
    description: {
      uz: "Tilla rang qarsildoq fri kartoshka, dengiz tuzi va 2 xil sevimli sous bilan.",
      ru: 'Золотистая хрустящая картошка фри с морской солью и двумя соусами на выбор.',
    },
  },
  {
    id: 'coca-cola',
    category: 'drinks',
    price: 10000,
    artworkType: 'cola',
    tag: { uz: '0.5 L', ru: '0.5 Л' },
    name: {
      uz: 'Coca-Cola',
      ru: 'Coca-Cola',
    },
    description: {
      uz: "Muzdek gazlangan klassik ichimlik — issiq hot-dog bilan eng zo'r juftlik.",
      ru: 'Ледяной газированный напиток — идеальная пара к горячему хот-догу.',
    },
  },
  {
    id: 'limonad',
    category: 'drinks',
    price: 14000,
    artworkType: 'lemonade',
    tag: { uz: 'Yangi', ru: 'Свежий' },
    name: {
      uz: 'Limonad',
      ru: 'Лимонад',
    },
    description: {
      uz: "Yangi siqilgan limon, yalpiz barglari va muz bo'laklari bilan uy limonadi.",
      ru: 'Домашний лимонад со свежевыжатым лимоном, листьями мяты и льдом.',
    },
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: 'fresh',
    icon: 'fresh',
    accent: 'mustard',
    title: {
      uz: 'Yangi mahsulotlar',
      ru: 'Свежие продукты',
    },
    description: {
      uz: "Har tong yangi pishirilgan yumshoq bulochkalar va 100% halol mol go'shtidan tayyorlangan sosiskalar.",
      ru: 'Каждое утро свежая выпечка и сосиски из 100% отборной халяльной говядины.',
    },
  },
  {
    id: 'fast',
    icon: 'fast',
    accent: 'ketchup',
    title: {
      uz: 'Tez tayyorlash',
      ru: 'Быстрое приготовление',
    },
    description: {
      uz: "Buyurtmangiz atigi 5–7 daqiqada issiq va shirali holda qo'lingizda bo'ladi.",
      ru: 'Ваш заказ будет готов всего за 5–7 минут — горячим и сочным.',
    },
  },
  {
    id: 'price',
    icon: 'price',
    accent: 'mustard',
    title: {
      uz: 'Hamyonbop narxlar',
      ru: 'Доступные цены',
    },
    description: {
      uz: "Talabalar va do'stlar davrasi uchun qulay narxlar hamda foydali kombo takliflar.",
      ru: 'Приятные цены для студентов и дружеских компаний, плюс выгодные комбо-наборы.',
    },
  },
  {
    id: 'delivery',
    icon: 'delivery',
    accent: 'ketchup',
    title: {
      uz: 'Yetkazib berish',
      ru: 'Быстрая доставка',
    },
    description: {
      uz: "Shahar bo'ylab 30–40 daqiqada maxsus termopaketda issiq holda yetkazamiz.",
      ru: 'Доставим по городу за 30–40 минут в термосумке, чтобы всё осталось горячим.',
    },
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Sardorbek A.',
    role: { uz: 'Talaba · Namuna izoh', ru: 'Студент · Пример отзыва' },
    rating: 5,
    text: {
      uz: "Darsdan keyin do'stlar bilan tez-tez kiramiz. Cheese Bomb sousi juda mazali va to'yimli!",
      ru: 'Часто заходим с друзьями после пар. Cheese Bomb с сырным соусом просто пушка!',
    },
  },
  {
    id: 'rev-2',
    name: 'Madina K.',
    role: { uz: 'Dizayner · Namuna izoh', ru: 'Дизайнер · Пример отзыва' },
    rating: 5,
    text: {
      uz: "Spicy Bunz haqiqiy achchiq ta'm ishqibozlari uchun ekan. Yetkazib berish ham juda tez ishladi.",
      ru: 'Spicy Bunz — находка для любителей острого. Доставка приехала даже быстрее обещанного.',
    },
  },
  {
    id: 'rev-3',
    name: 'Jasur T.',
    role: { uz: 'Dasturchi · Namuna izoh', ru: 'Разработчик · Пример отзыва' },
    rating: 5,
    text: {
      uz: "Kombo narxi hamyonbop, fri esa qarsildoq keladi. Seshanba aksiyasini doim kutaman!",
      ru: 'Отличная цена на комбо, картошка приезжает хрустящей. Всегда ждём акцию во вторник!',
    },
  },
];

export const UI_COPY = {
  uz: {
    nav: {
      menu: 'Menyu',
      about: 'Biz haqimizda',
      promos: 'Aksiyalar',
      location: 'Manzil',
      orderBtn: 'Buyurtma berish',
      cartLabel: 'Savat',
    },
    hero: {
      eyebrow: 'Toshkent ko‘cha taomlari · Har kuni 10:00–23:00',
      headline: 'Shahardagi eng mazali hot-dog!',
      subheadline:
        "Issiq briosh bulochka, grilda pishgan shirali sosiska va maxsus mualliflik souslari — har bir tishlamda haqiqiy street-food kayfiyati.",
      ctaMenu: "Menyuni ko'rish",
      ctaOrder: 'Hozir buyurtma ber',
      heroImageAlt: 'Bunz Up maxsus xantal va ketchupli issiq hot-dog',
      highlightPrice: '22 000 so‘mdan',
      highlightPrep: '5–7 daqiqada tayyor',
    },
    menu: {
      heading: 'Bizning Menyu',
      subheading: "O'zingizga yoqqan hot-dog, qarsildoq fri va salqin ichimliklarni tanlang.",
      addToCart: 'Savatga',
      added: "Qo'shildi",
      currency: "so'm",
    },
    promo: {
      kicker: 'Haftalik aksiya',
      headline: 'Har seshanba — 2 ta hot-dog 1 tasining narxiga!',
      subtext: "Do'stingizni olib keling yoki ikkitasini birdan buyurtma qiling. Classic Hot Dog uchun amal qiladi.",
      cta: 'Aksiya bo‘yicha buyurtma',
    },
    features: {
      heading: 'Nega aynan Bunz Up?',
      subheading: "Biz tez tayyorlanadigan taomni ham sifatli, ham unutilmas qilishga ishonamiz.",
    },
    reviews: {
      heading: 'Mijozlarimiz fikri',
      subheading: "Eslatma: quyidagi fikrlar namuna sifatida keltirilgan — haqiqiy mijoz izohlari bilan almashtiring.",
      sampleBadge: 'Namuna kontent',
    },
    location: {
      heading: 'Manzil va ish vaqti',
      subheading: "Bizni shahar markazida toping yoki uyingizga issiq holda buyurtma bering.",
      addressLabel: 'Manzil',
      hoursLabel: 'Ish vaqti',
      phoneLabel: 'Telefon',
      callNow: "Qo'ng'iroq qilish",
      orderDelivery: 'Yetkazib berishga buyurtma',
      mapTitle: 'Bunz Up xaritadagi manzili',
    },
    footer: {
      tagline: "Haqiqiy ko'cha taomlari va do'stona muhit. Har kuni siz uchun issiq hot-doglar!",
      navTitle: "Bo'limlar",
      contactTitle: 'Aloqa',
      copyright: '© 2026 Bunz Up. Barcha huquqlar himoyalangan.',
    },
    cart: {
      title: 'Sizning savatingiz',
      emptyTitle: "Savatingiz hozircha bo'sh",
      emptyText: "Menyudan mazali hot-dog yoki kombo tanlab savatga qo'shing.",
      browseMenu: 'Menyuga o‘tish',
      total: 'Jami:',
      checkout: 'Buyurtma berish',
      clear: 'Tozalash',
      remove: "O'chirish",
    },
    orderModal: {
      title: 'Buyurtma berish',
      subtitle: "Ma'lumotlaringizni kiriting — buyurtmangizni Telegram orqali darhol qabul qilamiz.",
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan: Sardor',
      phoneLabel: 'Telefon raqamingiz',
      phonePlaceholder: '+998 90 123 45 67',
      addressLabel: 'Yetkazib berish manzili',
      addressPlaceholder: "Ko'cha, uy, mo'ljal (yoki olib ketish)",
      noteLabel: 'Izoh (ixtiyoriy)',
      notePlaceholder: "Souslar, achchiqlik darajasi yoki qo'shimcha istaklar...",
      cartSummaryTitle: 'Savatdagi mahsulotlar',
      noItemsNote: 'Savat bo‘sh — umumiy buyurtma yoki savol sifatida yuboriladi.',
      submitBtn: 'Telegram orqali yuborish',
      validationError: "Iltimos, ismingiz va telefon raqamingizni to'g'ri kiriting.",
      readyTitle: 'Buyurtma xabari tayyor!',
      readyDesc: "Quyidagi tugmani bosib Telegramda tayyor xabarni yuboring. Operatorimiz tez orada bog'lanadi.",
      openTelegramBtn: 'Telegramda ochish',
      editOrder: "Ma'lumotlarni tahrirlash",
      close: 'Yopish',
    },
  },
  ru: {
    nav: {
      menu: 'Меню',
      about: 'О нас',
      promos: 'Акции',
      location: 'Адрес',
      orderBtn: 'Заказать',
      cartLabel: 'Корзина',
    },
    hero: {
      eyebrow: 'Уличная еда Ташкента · Каждый день 10:00–23:00',
      headline: 'Самые вкусные хот-доги в городе!',
      subheadline:
        'Тёплая булочка бриошь, сочная сосиска на гриле и фирменные соусы — настоящий вкус стрит-фуда в каждом укусе.',
      ctaMenu: 'Смотреть меню',
      ctaOrder: 'Заказать сейчас',
      heroImageAlt: 'Фирменный горячий хот-дог Bunz Up с горчицей и кетчупом',
      highlightPrice: 'от 22 000 сум',
      highlightPrep: 'Готовим за 5–7 минут',
    },
    menu: {
      heading: 'Наше Меню',
      subheading: 'Выбирайте любимые хот-доги, хрустящую картошку фри и освежающие напитки.',
      addToCart: 'В корзину',
      added: 'Добавлено',
      currency: 'сум',
    },
    promo: {
      kicker: 'Акция недели',
      headline: 'Каждый вторник — 2 хот-дога по цене 1!',
      subtext: 'Приходите с другом или заказывайте два сразу. Акция действует на Classic Hot Dog.',
      cta: 'Заказать по акции',
    },
    features: {
      heading: 'Почему именно Bunz Up?',
      subheading: 'Мы доказываем, что быстрая уличная еда может быть свежей, качественной и яркой.',
    },
    reviews: {
      heading: 'Отзывы гостей',
      subheading: 'Примечание: тексты ниже — демонстрационные примеры, замените их реальными отзывами клиентов.',
      sampleBadge: 'Пример контента',
    },
    location: {
      heading: 'Адрес и режим работы',
      subheading: 'Заглядывайте к нам перекусить или оформляйте горячую доставку на дом.',
      addressLabel: 'Адрес',
      hoursLabel: 'Режим работы',
      phoneLabel: 'Телефон',
      callNow: 'Позвонить',
      orderDelivery: 'Заказать доставку',
      mapTitle: 'Местоположение Bunz Up на карте',
    },
    footer: {
      tagline: 'Настоящий стрит-фуд и дружеская атмосфера. Горячие хот-доги каждый день!',
      navTitle: 'Разделы',
      contactTitle: 'Контакты',
      copyright: '© 2026 Bunz Up. Все права защищены.',
    },
    cart: {
      title: 'Ваша корзина',
      emptyTitle: 'Корзина пока пуста',
      emptyText: 'Выберите сочный хот-дог или комбо из меню, чтобы добавить в заказ.',
      browseMenu: 'Перейти к меню',
      total: 'Итого:',
      checkout: 'Оформить заказ',
      clear: 'Очистить',
      remove: 'Удалить',
    },
    orderModal: {
      title: 'Оформление заказа',
      subtitle: 'Укажите ваши данные — мы мгновенно примем заказ через Telegram.',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например: Сардор',
      phoneLabel: 'Номер телефона',
      phonePlaceholder: '+998 90 123 45 67',
      addressLabel: 'Адрес доставки',
      addressPlaceholder: 'Улица, дом, ориентир (или самовывоз)',
      noteLabel: 'Комментарий (необязательно)',
      notePlaceholder: 'Соусы, острота или дополнительные пожелания...',
      cartSummaryTitle: 'Товары в корзине',
      noItemsNote: 'Корзина пуста — сообщение будет отправлено как быстрый заказ или вопрос.',
      submitBtn: 'Отправить через Telegram',
      validationError: 'Пожалуйста, введите ваше имя и корректный номер телефона.',
      readyTitle: 'Заказ сформирован!',
      readyDesc: 'Нажмите кнопку ниже, чтобы отправить готовое сообщение в Telegram. Оператор скоро свяжется с вами.',
      openTelegramBtn: 'Открыть в Telegram',
      editOrder: 'Изменить данные',
      close: 'Закрыть',
    },
  },
};

export function formatPrice(amount: number): string {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}
