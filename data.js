/* Content lifted verbatim from the nine print PDFs. Item names are the kitchen's
   own wording; prices are shared across languages, exactly as in print.

   The DAY card is fully trilingual (all three PDFs extracted). MORNING and
   EVENING carry Russian here — their Kazakh and English strings exist in
   ТАҢ.pdf / BREAKFAST.pdf / КЕШ.pdf / DINNER_.pdf and must be imported before
   launch. Publication is all-or-nothing: three languages or none. */

const UI = {
  ru: {
    descriptor: 'food / bakery / coffee / wine',
    nav: { menu: 'Меню', place: 'Место', contacts: 'Контакты' },
    times: { morning: 'УТРО', day: 'ДЕНЬ', evening: 'ВЕЧЕР' },
    search: 'Что ищем?',
    serviceNote: 'Цены указаны без учета обслуживания 10%',
    allergenNote: 'Пожалуйста, сообщите нам о наличии аллергии',
    bakeryNote: 'Каждое утро мы готовим свежую выпечку — уточните у официанта, что есть на витрине',
    wineHeading: 'Вино по бокалам',
    empty: 'Такого у нас нет. Но есть тартар.',
    emptyAction: 'Показать всё',
    seeMenu: 'Смотреть меню',
    hours: '8:00 – 23:00, каждый день',
    address: 'Кабанбай батыра, 104',
    hall: 'Зал',
    terrace: 'Летняя терраса',
    work: 'Поработать',
    workBody: 'Вайфай, розетки у стены с книгами, тихо до одиннадцати. Утром за большим столом обычно кто-то уже работает.',
    hallBody: 'Бетон, терраццо, оригинальная лепнина 1953 года и стрельчатые ниши. Синяя плитка, шахматка на столах, тёплое дерево у пекарни.',
    terraceBody: 'Кремовые зонты с фестончатым краем, металл, белый фасад. Монохром — совсем другое место, чем внутри.',
    seasonal: 'Сезонное',
    guests: 'Снято гостями',
    guestsNote: 'Вы снимаете нас лучше, чем мы сами. Спасибо.',
    call: 'Позвонить',
    instagram: 'Инстаграм',
    route: 'Проложить маршрут',
    interiorCredit: 'Дамир Отеген',
    foodCredit: '@buro.thebed'
  },
  kk: {
    descriptor: 'food / bakery / coffee / wine',
    nav: { menu: 'Мәзір', place: 'Орын', contacts: 'Байланыс' },
    times: { morning: 'ТАҢ', day: 'КҮН', evening: 'КЕШ' },
    search: 'Не іздеп жүрміз?',
    serviceNote: 'Бағалар 10% қызмет көрсету есебінсіз көрсетілген',
    allergenNote: 'Егер аллергияңыз болса, бұл туралы даяршыға хабарлаңыз',
    bakeryNote: 'Біз әр таң сайын жаңа пісірілген нан пісіреміз — даяршыдан сұраңыз',
    wineHeading: 'Бокалдағы шарап',
    empty: 'Ондай бізде жоқ. Бірақ тартар бар.',
    emptyAction: 'Барлығын көрсету',
    seeMenu: 'Мәзірді көру',
    hours: '8:00 – 23:00, күн сайын',
    address: 'Қабанбай батыр, 104',
    hall: 'Зал',
    terrace: 'Жазғы терраса',
    work: 'Жұмыс істеу',
    workBody: 'Вайфай, кітап қоятын қабырғадағы розеткалар, он бірге дейін тыныш. Таңертең үлкен үстелде әрдайым біреу жұмыс істеп отырады.',
    hallBody: 'Бетон, терраццо, 1953 жылғы түпнұсқа сылақ және стрелка тәрізді қуыстар. Көк плитка, үстелдердегі шахмат, пекарня жанындағы жылы ағаш.',
    terraceBody: 'Кремді қолшатырлар, металл, ақ қасбет. Монохром — ішкі жағынан мүлдем басқа орын.',
    seasonal: 'Маусымдық',
    guests: 'Қонақтар түсірген',
    guestsNote: 'Сіздер бізді өзімізден жақсы түсіресіздер. Рахмет.',
    call: 'Қоңырау шалу',
    instagram: 'Инстаграм',
    route: 'Бағыт салу',
    interiorCredit: 'Дамир Өтеген',
    foodCredit: '@buro.thebed'
  },
  en: {
    descriptor: 'food / bakery / coffee / wine',
    nav: { menu: 'Menu', place: 'Place', contacts: 'Contacts' },
    times: { morning: 'MORNING', day: 'LUNCH', evening: 'DINNER' },
    search: 'Looking for what?',
    serviceNote: 'Please note that these prices do not include 10% service charge',
    allergenNote: 'Please let your waiter know if you have any allergies',
    bakeryNote: 'We bake fresh every morning — ask your waiter what is on the counter',
    wineHeading: 'Wine by the glass',
    empty: 'We do not have that. We do have tartare.',
    emptyAction: 'Show everything',
    seeMenu: 'See the menu',
    hours: '8:00 – 23:00, every day',
    address: 'Kabanbay Batyra 104',
    hall: 'Inside',
    terrace: 'Summer terrace',
    work: 'Working here',
    workBody: 'Wifi, sockets by the bookshelf wall, quiet until eleven. Mornings, someone is usually already working at the big table.',
    hallBody: 'Concrete, terrazzo, the original 1953 mouldings and pointed niches. Blue tile, checked cloth on the tables, warm wood by the bakery.',
    terraceBody: 'Cream scallop-edged umbrellas, metal, a white facade. Monochrome — a different place entirely from the room inside.',
    seasonal: 'Seasonal',
    guests: 'Shot by guests',
    guestsNote: 'You shoot us better than we do. Thank you.',
    call: 'Call',
    instagram: 'Instagram',
    route: 'Directions',
    interiorCredit: 'Damir Otegen',
    foodCredit: '@buro.thebed'
  }
};

/* Category keys are technical so anchors and filters survive a language switch.
   The three names are localisations, not mechanical translations — print adapted
   them (RU "Закуски / к вину" became KZ "Жеңіл тағамдар / шарапқа", EN just
   "Appetizers"). */
const CATEGORIES = {
  appetizers: { ru: 'Закуски', kk: 'Жеңіл тағамдар', en: 'Appetizers' },
  appetizersWine: { ru: 'Закуски / к вину', kk: 'Жеңіл тағамдар / шарапқа', en: 'Appetizers' },
  salads: { ru: 'Салаты', kk: 'Салаттар', en: 'Salads' },
  soups: { ru: 'Супы', kk: 'Сорпалар', en: 'Soups' },
  main: { ru: 'Горячее', kk: 'Ыстық тағамдар', en: 'Main' },
  pasta: { ru: 'Паста', kk: 'Паста', en: 'Pasta' },
  eggs: { ru: 'Яйца', kk: 'Жұмыртқа', en: 'Eggs' },
  builder: { ru: 'Завтрак-конструктор', kk: 'Таңғы ас — құрастырғыш', en: 'Build your breakfast' },
  healthy: { ru: 'Healthy', kk: 'Healthy', en: 'Healthy' },
  grains: { ru: 'Злаки', kk: 'Дәнді дақылдар', en: 'Grains' },
  sweet: { ru: 'Сладкие', kk: 'Тәтті', en: 'Sweet' },
  bread: { ru: 'На нашем хлебе и выпечке', kk: 'Біздің нанымызда', en: 'On our bread' },
  coffee: { ru: 'Чёрный кофе', kk: 'Қара кофе', en: 'Black coffee' },
  coffeeMilk: { ru: 'Кофе с молоком', kk: 'Сүтпен кофе', en: 'Coffee with milk' },
  matcha: { ru: 'Matcha', kk: 'Matcha', en: 'Matcha' },
  sparkling: { ru: 'Игристые', kk: 'Газдалған', en: 'Sparkling' },
  white: { ru: 'Белые', kk: 'Ақ', en: 'White' },
  rose: { ru: 'Розовые и Оранжевые', kk: 'Қызғылт және сарғылт', en: 'Rosé and Orange' },
  red: { ru: 'Красные', kk: 'Қызыл', en: 'Red' }
};

/* DAY — 24 items, one narrow sheet, fits a phone screen. Fully trilingual. */
const DAY = [
  { cat: 'appetizers', price: 4100, name: { ru: 'Парфе из куриной печени, фрукты', kk: 'Тауық бауырынан парфе, жемістер', en: 'Chicken liver parfait, fruits' } },
  { cat: 'appetizers', price: 4200, name: { ru: 'Крем из феты, ташкентские томаты, печёный перец', kk: 'Фетадан крем, ташкенттік қызанақтар, көмештелген бұрыш', en: 'Feta cream, Tashkent tomatoes, baked peppers' } },
  { cat: 'appetizers', price: 1800, name: { ru: 'Фри с травами, розмариновая соль, пармезан', kk: 'Фри, розмарин тұзы және пармезан', en: 'Fries with herbs, rosemary salt and parmesan' } },
  { cat: 'appetizers', price: 5400, markers: ['new'], name: { ru: 'Тартар из коня, грибиш, каттама', kk: 'Жылқы етінен тартар, грибиш соусы, қаттама', en: 'Horse tartare, gribiche, katlama' } },
  { cat: 'appetizers', price: 6200, name: { ru: 'Тартар из форели, квашеный апельсин', kk: 'Форель тартары, ашытылған апельсин', en: 'Trout tartare, fermented orange' } },
  { cat: 'salads', price: 3900, markers: ['veg'], name: { ru: 'Салат из свежих овощей, фета', kk: 'Балғын көкөністер, фета қосылған салат', en: 'Fresh vegetables, feta cheese' } },
  { cat: 'salads', price: 4300, name: { ru: 'Романо, хрустящий цыпленок, пармезан', kk: 'Романо, қытырлақ балапан, пармезан', en: 'Romano, crusted chicken, parmesan' } },
  { cat: 'salads', price: 4400, markers: ['veg'], name: { ru: 'Салат с фалафелем', kk: 'Фалафельмен салат', en: 'Salad with falafel' } },
  { cat: 'salads', price: 4900, name: { ru: 'Салат с белыми персиками, камамбер', kk: 'Ақ шабдалы мен камамбер ірімшігі қосылған салат', en: 'White peach and camembert salad' } },
  { cat: 'soups', price: 2800, name: { ru: 'Окрошка', kk: 'Окрошка', en: 'Okroshka' } },
  { cat: 'soups', price: 4500, name: { ru: 'Говяжий бульон, крапива, жая, маринованное яйцо', kk: 'Сиыр етінің сорпасы, қалақай, жая, маринадталған жұмыртқа', en: 'Beef broth, nettle, zhaya, pickled egg' } },
  { cat: 'soups', price: 3100, name: { ru: 'Куриный бульон, аньолотти', kk: 'Тауық сорпасы, аньолотти', en: 'Chicken broth with agnolotti' } },
  { cat: 'soups', price: 4700, markers: ['new'], name: { ru: 'Щавелевый суп, ньокки, креветки', kk: 'Қымыздық сорпасы, ньокки, асшаян', en: 'Sorrel soup, gnocchi, shrimp' } },
  { cat: 'main', price: 6300, name: { ru: 'Бургер FIKA, джусай-майо, чеддер, грибной дюксель', kk: 'FIKA бургері, джусай-майо, чеддер, саңырауқұлақтан дюксель', en: 'FIKA burger, jusai-mayo, cheddar, duxelles' } },
  { cat: 'main', price: 4900, modifiers: [{ label: '* копченая жая', price: 1800 }], name: { ru: 'Ньокки, грибы, копченая жая', kk: 'Саңырауқұлақтар мен ысталған жая қосылған ньокки', en: 'Gnocchi with mushrooms and smoked zhaya' } },
  { cat: 'main', price: 5900, name: { ru: 'Хумус, куриная котлета, салат', kk: 'Хумус, тауық котлеті, салат', en: 'Hummus, chicken cutlet, salad' } },
  { cat: 'main', price: 7700, name: { ru: 'Копченая форель, бейби картофель, луковый крем', kk: 'Ысталған форель, бейби картоп, пияз кремі', en: 'Smoked trout, baby potatoes, onion cream' } },
  { cat: 'main', price: 5300, markers: ['new'], name: { ru: 'Папарделле, луковый крем, креветки', kk: 'Папарделле, пияз кремі, асшаян', en: 'Pappardelle, onion cream, shrimp' } },
  { cat: 'main', price: 6600, markers: ['new'], name: { ru: 'Перловая каша, сердце быка', kk: 'Арпа ботқасы, сиыр жүрегі', en: 'Pearl barley porridge, beef heart' } }
];

/* MORNING — the dense catalogue. Russian only in this kit; see the note above. */
const MORNING = [
  { cat: 'eggs', price: 4500, name: { ru: 'Завтрак FIKA' }, modifiers: ['фермерское яйцо, сыр, сезонные фрукты'] },
  { cat: 'eggs', price: 6100, name: { ru: 'Английский завтрак' } },
  { cat: 'eggs', price: 5800, name: { ru: 'Яйца Бенедикт с лососем на хоккайдо' } },
  { cat: 'eggs', price: 4900, markers: ['veg'], name: { ru: 'Завтрак с хумусом, яйца 6 минутки, тахини йогурт, травы, пита' }, modifiers: [{ label: 'с фалафелем', price: 1200 }, { label: 'с колбасками', price: 1300 }] },
  { cat: 'eggs', price: 6100, name: { ru: 'Омлет с креветками, фета' } },
  { cat: 'eggs', price: 5600, name: { ru: 'Финский завтрак' }, modifiers: ['гравлакс / слабосоленый'] },
  { cat: 'eggs', price: 6900, name: { ru: 'Steak’n’eggs' } },
  { cat: 'builder', price: 900, name: { ru: 'Яйца 2 шт' }, modifiers: ['6-ти минутка / скрэмбл / омлет'] },
  { cat: 'builder', price: 1200, name: { ru: 'Хлеб с маслом' }, modifiers: ['тартин / ржаной / хоккайдо / безглютеновый / багет'] },
  { cat: 'builder', price: 1400, name: { ru: 'Сыр' }, modifiers: ['эдам / эмменталь'] },
  { cat: 'builder', price: 1100, markers: ['veg'], name: { ru: 'Крем из рикотты' } },
  { cat: 'builder', price: 2000, markers: ['veg'], name: { ru: 'Хумус' } },
  { cat: 'builder', price: 2700, name: { ru: 'Лосось' } },
  { cat: 'builder', price: 1600, name: { ru: 'Пастрами из индейки' } },
  { cat: 'builder', price: 2700, name: { ru: 'Колбаски' }, modifiers: ['куриные / говяжьи'] },
  { cat: 'builder', price: 2200, markers: ['veg'], name: { ru: 'Авокадо' } },
  { cat: 'builder', price: 700, markers: ['veg'], name: { ru: 'Красная капуста нашей ферментации' } },
  { cat: 'builder', price: 1000, markers: ['veg'], name: { ru: 'Кимчи нашей ферментации' } },
  { cat: 'builder', price: 1300, markers: ['veg'], name: { ru: 'Томаты ташкентские' } },
  { cat: 'builder', price: 600, markers: ['veg'], name: { ru: 'Огурцы' } },
  { cat: 'builder', price: 1100, markers: ['veg'], name: { ru: 'Пиклз' } },
  { cat: 'builder', price: 800, markers: ['veg'], name: { ru: 'Микс салата' } },
  { cat: 'builder', price: 1200, markers: ['veg'], name: { ru: 'Халуми' } },
  { cat: 'builder', price: 2500, name: { ru: 'Креветки' } },
  { cat: 'builder', price: 1200, markers: ['veg'], name: { ru: 'Фалафель' } },
  { cat: 'healthy', price: 5900, name: { ru: 'Лосось гравлакс, микс салата, скрэмбл, ржаной тост, взбитая рикотта, ташкентские томаты' } },
  { cat: 'healthy', price: 2900, markers: ['veg'], name: { ru: 'Авокадо тост на тартине' }, modifiers: [{ label: 'яйцо-пашот', price: 450 }, { label: 'слабосолёный лосось', price: 2700 }] },
  { cat: 'healthy', price: 4700, markers: ['veg'], name: { ru: 'Зелёная гречка, сезонные овощи, яйцо 6 минутка, мятый авокадо' } },
  { cat: 'healthy', name: { ru: 'Боул FIKA' }, modifiers: [{ label: 'c копченой талгарской форелью', price: 5900 }, { label: 'с пастрами из индейки', price: 5700 }, { label: 'с халуми', price: 5600 }] },
  { cat: 'healthy', price: 4200, name: { ru: 'High protein cottage cheese pudding' } },
  { cat: 'grains', price: 3000, markers: ['veg'], name: { ru: 'Овсяная каша, сезонные фрукты, гранола' } },
  { cat: 'grains', price: 3200, markers: ['veg'], name: { ru: 'Зеленая гречка, щавель, фета' } },
  { cat: 'grains', price: 4100, markers: ['veg'], name: { ru: 'Гранола, йогурт, сезонные фрукты' } },
  { cat: 'grains', price: 4200, markers: ['new'], name: { ru: 'Перловая каша, копченый сельдерей, грибы' } },
  { cat: 'sweet', price: 4100, name: { ru: 'Сырники, сезонные фрукты, взбитая сметана' } },
  { cat: 'sweet', price: 3400, name: { ru: 'Оладьи, черная смородина, ванильный крем' } },
  { cat: 'sweet', price: 2500, name: { ru: 'Гора масла с копчёной солью и хлебной корзиной' }, hero: true },
  { cat: 'sweet', price: 4600, name: { ru: 'Френч тост, фрукты' } },
  { cat: 'sweet', price: 3600, name: { ru: 'Фермерский творог, фрукты' } },
  { cat: 'bread', price: 4100, name: { ru: 'Кацу с сельдереем' } },
  { cat: 'bread', price: 4900, name: { ru: 'Кацу сендвич, вырезка коня' } },
  { cat: 'bread', price: 4300, name: { ru: 'Сендвич с томленой кониной, кимчи' } },
  { cat: 'bread', price: 4100, name: { ru: 'Утренний бургер с курицей' } },
  { cat: 'bread', price: 6700, name: { ru: 'Сендвич с копченой форелью, песто, халапенью' } },
  { cat: 'coffee', price: 1000, name: { ru: 'Эспрессо' } },
  { cat: 'coffee', price: 1200, name: { ru: 'Доппио' } },
  { cat: 'coffee', price: 1400, name: { ru: 'Американо' } },
  { cat: 'coffee', price: '2400/2600', name: { ru: 'Фильтр кофе' }, modifiers: ['V-60 / AeroPress · зерно на выбор, уточните у официанта', { label: '* Colombia Geisha', price: 1400 }, { label: '* Ethiopia Guji — Natural', price: 1400 }] },
  { cat: 'coffeeMilk', price: 2000, name: { ru: 'Флэт Уайт' } },
  { cat: 'coffeeMilk', price: 2100, name: { ru: 'Капучино' } },
  { cat: 'coffeeMilk', price: 2400, name: { ru: 'Латте' } },
  { cat: 'coffeeMilk', price: 2400, name: { ru: 'Раф' }, modifiers: ['* на альтернативном молоке 950'] },
  { cat: 'matcha', price: 1700, name: { ru: 'Matcha standart grade shot' } },
  { cat: 'matcha', price: 2200, name: { ru: 'Matcha premium grade shot' } },
  { cat: 'matcha', price: 2700, name: { ru: 'Matcha ceremony grade shot' } },
  { cat: 'matcha', price: 2800, name: { ru: 'Матча cloud черника' } },
  { cat: 'matcha', price: 2800, name: { ru: 'Матча-маракуйя' } }
];

/* EVENING wine block. Producer names are Latin in all three languages; only the
   heading and the group names localise. */
const WINE = [
  { cat: 'sparkling', producer: 'Cava Valformose Brut', origin: 'Spain, Catalunya', price: 4900 },
  { cat: 'sparkling', producer: 'Cremant de Bordeaux, Precious Day', price: 4500 },
  { cat: 'sparkling', producer: 'Prosecco Il Colle, “Vigna del Sole”, Extra Dry', price: 3800 },
  { cat: 'sparkling', producer: 'Pet-Nat of the week... Спроси нас!', pour: null, noPrice: true },
  { cat: 'white', producer: 'Barbadillo, "Alquezar" Blanco', price: 3600 },
  { cat: 'white', producer: 'Riesling, Bassermann-Jordan', price: 4100 },
  { cat: 'white', producer: 'Sauvignon Blanc, Tomtit', price: 5100 },
  { cat: 'white', producer: 'Tenuta Talamonti, Pinot Grigio delle Venezie', origin: 'Italy, Veneto', price: 3800 },
  { cat: 'white', producer: 'Albarino, Pazo Cilleiro', price: 3900 },
  { cat: 'rose', producer: 'orange MALVAZIJA by Korenika&Moskon', price: 5200 },
  { cat: 'rose', producer: 'El Sofre by Shukhrat', price: 4800 },
  { cat: 'rose', producer: 'Bodegas Barbadillo, Tempranillo Rosado', price: 3800 },
  { cat: 'red', producer: 'Primitivo, Masseria Li Veli Contrade', price: 4000 },
  { cat: 'red', producer: 'Bodegas Barbadillo, Temranillo Tinto', price: 3800 },
  { cat: 'red', producer: 'Granache Cicada, Domaine Chante Cigale', price: 3700 },
  { cat: 'red', producer: 'Tenuta Talamonti, Sangiovese', price: 3800 }
];

const EVENING = [
  { cat: 'appetizersWine', price: 3900, name: { ru: 'Брокколи, соус из копченой форели' } },
  { cat: 'appetizersWine', price: 4200, name: { ru: 'Крем из феты, ташкентские томаты, печёный перец' } },
  { cat: 'appetizersWine', price: 3600, markers: ['veg'], name: { ru: 'Шницель из сельдерея, кимчи' } },
  { cat: 'appetizersWine', price: 7200, name: { ru: 'Тарелка сыров' } },
  { cat: 'appetizersWine', price: 5400, markers: ['new'], name: { ru: 'Тартар из коня, грибиш, каттама' } },
  { cat: 'main', price: 7600, name: { ru: 'Фланк стейк, мясной соус, пахчой' } },
  { cat: 'main', price: 6200, name: { ru: 'Зеленая гречка качо-э-пепе, колбаски из коня' } },
  { cat: 'main', price: 4400, markers: ['veg'], name: { ru: 'Кумпир из батата, страчателла, томатная сальса' }, modifiers: [{ label: 'с томлёной говядиной', price: 1800 }] },
  { cat: 'pasta', price: 4900, name: { ru: 'Ньокки, грибы, копченая жая' } },
  { cat: 'pasta', price: 4900, name: { ru: 'Лингвини, рагу из мяса, белпер кнолле' } }
];

const SEASONAL = {
  title: 'NAURYZ SPECIALS',
  dates: { ru: '18–24 марта', kk: '18–24 наурыз', en: '18–24 March' },
  items: [{ price: 5400, markers: ['new'], name: { ru: 'Тартар из коня, бауырсаки', kk: 'Жылқы етінен тартар, бауырсақ', en: 'Horse tartare, baursaks' } }]
};

const pick = (obj, lang) => (obj ? obj[lang] || obj.ru : '');

Object.assign(window, { UI, CATEGORIES, DAY, MORNING, WINE, EVENING, SEASONAL, pick });
