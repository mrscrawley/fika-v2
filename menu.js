/* Full menu, transcribed from the nine print PDFs (УТРО/ТАҢ/BREAKFAST, ДЕНЬ/КҮН/LUNCH, ВЕЧЕР/КЕШ/DINNER).
   Item names are the kitchen's wording in each language, taken verbatim from print. Prices in tenge. */

const T = (ru,kk,en) => ({ru,kk:kk||ru,en:en||ru});
const I = (name, price, extra) => Object.assign({name, price}, extra||{});
const M = (ru,kk,en,price) => price!=null ? {label:T(ru,kk,en),price} : T(ru,kk,en);

const CAT = {
  builder:T('Завтрак-конструктор','Таңғы ас конструкторы','Breakfast constructor'),
  bread:T('На нашем хлебе и выпечке','Өзіміз пісірген нан өнімдерімен','On our bread and pastries'),
  eggs:T('Яйца','Жұмыртқа','Eggs'),
  healthy:T('Healthy'),
  sweet:T('Сладкие','Тәтті','Sweet'),
  grains:T('Злаки','Дәнді дақылдар','Cereals'),
  appetizers:T('Закуски','Жеңіл тағамдар','Appetizers'),
  appetizersWine:T('Закуски / к вину','Жеңіл тағамдар / шарапқа','Appetizers'),
  salads:T('Салаты','Салаттар','Salads'),
  soups:T('Супы','Сорпалар','Soups'),
  main:T('Горячее','Ыстық тағамдар','Main'),
  pasta:T('Паста','Паста','Pasta'),
  coffee:T('Чёрный кофе','Қара кофе','Black coffee'),
  coffeeMilk:T('Кофе с молоком','Сүтті кофе','Coffee with milk'),
  coffeeDrinks:T('Кофейные напитки','Кофе сусындары','Coffee drinks'),
  spring:T('Весна','Көктем','Spring'),
  matcha:T('Matcha'),
  healthyDrinks:T('Healthy'),
  smoothie:T('Смузи','Смузи','Smoothies'),
  ferment:T('Ферментация','Ферментация','Fermentation'),
  fresh:T('Фреши','Фрештар','Fresh juice'),
  tea:T('Горячий чай','Ыстық чай','Hot tea'),
  lemonade:T('Лимонады','Лимонадтар','Lemonades'),
  soft:T('Soft drinks'),
  morningBar:T('Morning bar'),
  cocktails:T('Cocktails'),
  mocktail:T('Mocktail N/A'),
  rum:T('Rum'),
  beer:T('Beer'),
  tequila:T('Tequila'),
  whiskey:T('Whiskey'),
  liqueurs:T('Liqueurs / Bitters / Vermouth'),
  sparkling:T('Игристые','Шымырлы','Sparkling'),
  white:T('Белые','Ақ','White'),
  rose:T('Розовые и Оранжевые','Қызғылт және қызғылт-сары','Rosé and Orange'),
  red:T('Красные','Қызыл','Red')
};

const ALT_MILK_950 = M('* на альтернативном молоке 950','* балама сүті 950','* plant-based milk 950');

/* ---------- MORNING food ---------- */
const MORNING_FOOD = {
  builder: [
    I(T('Яйца 2 шт','Жұмыртқа 2 дана','2 eggs'),900,{mods:[M('6-ти минутка / скрэмбл / омлет','6-минуттық / скрэмбл / омлет','soft-boiled / scrambled / omelette')]}),
    I(T('Хлеб с маслом','Нан мен май','Buttered bread'),1200,{mods:[M('тартин / ржаной / хоккайдо / безглютеновый / багет','тартин / қарабидай / хоккайдо / глютенсіз / багет','tartine / rye / hokkaido / gluten-free / baguette')]}),
    I(T('Сыр','Ірімшік','Cheese'),1400,{mods:[M('эдам / эмменталь','эдам / эмменталь','edam / emmental')]}),
    I(T('Халуми','Халуми','Halloumi'),1200),
    I(T('Крем из рикотты','Рикотта кремі','Ricotta cream'),1100),
    I(T('Хумус','Хумус','Hummus'),2000),
    I(T('Фалафель','Фалафель','Falafel'),1200),
    I(T('Лосось','Албырт','Salmon'),2700,{mods:[M('гравлакс / слабосоленый','гравлакс / аз тұздалған','gravlax / slightly salted')]}),
    I(T('Креветки','Асшаян','Shrimp'),2500),
    I(T('Пастрами из индейки','Күрке тауық пастрамиі','Turkey pastrami'),1600),
    I(T('Колбаски','Шұжықтар','Sausages'),2700,{mods:[M('куриные / говяжьи','тауық етінен / сиыр етінен','chicken / beef')]}),
    I(T('Авокадо','Авокадо','Avocado'),2200),
    I(T('Красная капуста нашей ферментации','Өзіміз ферменттеген қызыл қырыққабат','Red cabbage of our fermentation'),700),
    I(T('Кимчи нашей ферментации','Өзіміз ферменттеген кимчи','Kimchi of our fermentation'),1000),
    I(T('Томаты ташкентские','Ташкент қызанақтары','Tashkent tomatoes'),1300),
    I(T('Огурцы','Қияр','Cucumber'),600),
    I(T('Пиклз','Пикльдер','Pickles'),1100),
    I(T('Микс салата','Салат миксі','Salad mix'),800)
  ],
  bread: [
    I(T('Кацу с сельдереем','Сельдерей қосылған кацу','Katsu with celery'),4100),
    I(T('Кацу сендвич, вырезка коня','Кацу-сэндвич, жылқының жұмсақ еті','Katsu sandwich, horse tenderloin'),6700,{markers:['new']}),
    I(T('Сендвич с томленой кониной, кимчи','Баяу піскен жылқы еті мен кимчи қосылған сендвич','Sandwich with slow-cooked horse meat, kimchi'),4900),
    I(T('Утренний бургер с курицей','Таңғы тауық бургері','Morning chicken burger'),4900),
    I(T('Сендвич с копченой форелью, песто, халапенью','Қақталған форель, песто және халапеньо қосылған сендвич','Sandwich with smoked trout, pesto and jalapeño'),4300)
  ],
  eggs: [
    I(T('Завтрак FIKA','FIKA таңғы асы','FIKA breakfast'),4500,{mods:[M('фермерское яйцо, сыр, сезонные фрукты','фермерлік жұмыртқа, ірімшік, маусымдық жемістер','farm egg, cheese, seasonal fruit')]}),
    I(T('Английский завтрак','Ағылшын таңғы асы','English breakfast'),6100),
    I(T('Steak’n’eggs'),6900),
    I(T('Яйца Бенедикт с лососем на хоккайдо','Хоккайдодағы албырт қосылған Бенедикт жұмыртқалары','Eggs Benedict with salmon on hokkaido'),5800),
    I(T('Завтрак с хумусом, яйца 6 минутки, тахини йогурт, травы, пита','Хумус қосылған таңғы ас, 6 мин пісірілетін жұмыртқа, тахини йогурты, асшөптер, пита','Hummus breakfast, soft-boiled eggs, tahini yogurt, herbs, pita'),null,{markers:['veg'],mods:[M('с фалафелем','фалафельмен','with falafel',4900),M('с колбасками','шұжықшалармен','with sausages',6100)]}),
    I(T('Омлет с креветками, фета','Асшаян мен фета қосылған омлет','Omelette with shrimp, feta'),5600),
    I(T('Финский завтрак','Фин таңғы асы','Finnish breakfast'),null,{mods:[M('копченая талгарская форель','ысталған талғар форелі','smoked talgar trout',5900),M('пастрами из индейки','күрке тауық пастрамиі','turkey pastrami',4100)]})
  ],
  healthy: [
    I(T('Лосось гравлакс, микс салата, скрэмбл, ржаной тост, взбитая рикотта, ташкентские томаты','Гравлакс албырты, салат миксі, скрэмбл, қарабидай тосты, көпіршітілген рикотта, Ташкент қызанақтары','Salmon gravlax, salad mix, scrambled eggs, rye toast, whipped ricotta, Tashkent tomatoes'),5900),
    I(T('Авокадо тост на тартине','Тартиндегі авокадо тосты','Avocado toast on tartine'),2900,{markers:['veg'],mods:[M('дополнительно:','қосымша:','additionally:'),M('яйцо-пашот','пашот жұмыртқасы','poached egg',450),M('слабосолёный лосось','аз тұздалған албырт','slightly salted salmon',2700)]}),
    I(T('Зелёная гречка, сезонные овощи, яйцо 6 минутка, мятый авокадо','Көкқұмық, маусымдық көкөністер, 6 мин пісірілетін жұмыртқа, мыжылған авокадо','Green buckwheat, seasonal vegetables, soft-boiled egg, mashed avocado'),4700,{markers:['veg']}),
    I(T('Боул FIKA','FIKA боулы','FIKA bowl'),null,{mods:[M('с копченой талгарской форелью','ысталған талғар форелі','with smoked talgar trout',5900),M('с пастрами из индейки','күрке тауық пастрамиі','with turkey pastrami',5700),M('с халуми','халуми ірімшігімен','with halloumi cheese',5600)]}),
    I(T('High protein cottage cheese pudding','Жоғары ақуызды сүзбе пудингі','High protein cottage cheese pudding'),4200),
    I(T('Гора масла с копчёной солью и хлебной корзиной','Ысталған тұзбен және нан себетімен бір тау май','Mountain butter with smoked salt and breadbasket'),2500,{hero:true})
  ],
  sweet: [
    I(T('Сырники, сезонные фрукты, взбитая сметана','Сүзбелі құймақ, маусымдық жемістер, көпіршітілген қаймақ','Syrniki, seasonal fruit, whipped sour cream'),4100),
    I(T('Оладьи, черная смородина, ванильный крем','Құймақ, қарақат, ванильді крем','Fluffy pancakes, blackcurrant, vanilla cream'),3400),
    I(T('Френч тост, фрукты','Француз тосты, маусымдық жемістер','French toast, seasonal fruits'),4600,{markers:['new']}),
    I(T('Фермерский творог, фрукты','Фермерлік сүзбе маусымдық жемістермен','Farm cottage cheese with seasonal fruits'),3600)
  ],
  grains: [
    I(T('Овсяная каша, сезонные фрукты, гранола','Сұлы ботқасы, маусымдық жемістер, гранола','Oatmeal porridge, seasonal fruits, granola'),3000),
    I(T('Зеленая гречка, щавель, фета','Жасыл қарақұмық, қымыздық, фета','Green buckwheat, sorrel, feta'),3200),
    I(T('Гранола, йогурт, сезонные фрукты','Гранола, йогурт, маусымдық жемістер','Granola, yogurt, seasonal fruits'),4100),
    I(T('Перловая каша, копченый сельдерей, грибы','Арпа ботқасы, ысталған балдыркөк, саңырауқұлақтар','Pearl barley porridge, smoked celery, mushrooms'),4200,{markers:['new']})
  ]
};

/* ---------- DAY food ---------- */
const DAY_FOOD = {
  appetizers: [
    I(T('Парфе из куриной печени, фрукты','Тауық бауырынан парфе, жемістер','Chicken liver parfait, fruits'),4100),
    I(T('Крем из феты, ташкентские томаты, печёный перец','Фетадан крем, ташкенттік қызанақтар, көмештелген бұрыш','Feta cream, Tashkent tomatoes, baked peppers'),4200),
    I(T('Фри с травами, розмариновая соль, пармезан','Фри, розмарин тұзы және пармезан','Fries with herbs, rosemary salt and parmesan'),1800),
    I(T('Тартар из коня, грибиш, каттама','Жылқы етінен тартар, грибиш соусы, қаттама','Horse tartare, gribiche, katlama'),5400,{markers:['new']}),
    I(T('Тартар из форели, квашеный апельсин','Форель тартары, ашытылған апельсин','Trout tartare, fermented orange'),6200)
  ],
  salads: [
    I(T('Салат из свежих овощей, фета','Балғын көкөністер, фета қосылған салат','Fresh vegetables, feta cheese'),3900),
    I(T('Романо, хрустящий цыпленок, пармезан','Романо, қытырлақ балапан, пармезан','Romano, crusted chicken, parmesan'),4300),
    I(T('Салат с фалафелем','Фалафельмен салат','Salad with falafel'),4400,{markers:['veg']}),
    I(T('Салат с белыми персиками, камамбер','Ақ шабдалы мен камамбер ірімшігі қосылған салат','White peach and camembert salad'),4900,{markers:['new']})
  ],
  soups: [
    I(T('Окрошка','Окрошка','Okroshka'),2800,{mods:[M('* копченая жая','* ысталған жая','* smoked zhaya',1800)]}),
    I(T('Говяжий бульон, крапива, жая, маринованное яйцо','Сиыр етінің сорпасы, қалақай, жая, маринадталған жұмыртқа','Beef broth, nettle, zhaya, pickled egg'),4500),
    I(T('Куриный бульон, аньолотти','Тауық сорпасы, аньолотти','Chicken broth with agnolotti'),3100),
    I(T('Щавелевый суп, ньокки, креветки','Қымыздық сорпасы, ньокки, асшаян','Sorrel soup, gnocchi, shrimp'),4700)
  ],
  main: [
    I(T('Бургер FIKA, джусай-майо, чеддер, грибной дюксель','FIKA бургері, жусай-майо, чеддер, саңырауқұлақты дюксель','FIKA burger, jusai-mayo, cheddar, mushroom duxelles'),6300),
    I(T('Ньокки, грибы, копченая жая','Ньокки, саңырауқұлақтар, қақталған жая','Gnocchi, mushrooms, smoked zhaya'),4900),
    I(T('Хумус, куриная котлета, салат','Хумус, тауық котлеті, салат','Hummus, chicken cutlet, salad'),5900),
    I(T('Копченая форель, бейби картофель, луковый крем','Ысталған форель, бейби картоп, пияз кремі','Smoked trout, baby potatoes, onion cream'),7700),
    I(T('Папарделле, луковый крем, креветки','Папарделле, пияз кремі, асшаян','Pappardelle, onion cream, shrimp'),5300),
    I(T('Перловая каша, сердце быка','Арпа ботқасы, сиыр жүрегі','Pearl barley porridge, beef heart'),6600,{markers:['new']})
  ]
};

/* ---------- EVENING food ---------- */
const BOWL_MODS=[M('с копченой талгарской форелью','ысталған талғар форелі','with smoked talgar trout',5900),M('с пастрами из индейки','күрке тауық еті','with turkey pastrami',5700),M('с халуми','халуми ірімшігімен','with halloumi',5600)];
const EVENING_FOOD = {
  appetizersWine: [
    I(T('Тарелка сыров','Ірімшік табағы','Cheese plate'),7200),
    I(T('Тартар из коня, грибиш, каттама','Жылқы етінен тартар, грибиш соусы, қаттама','Horse tartare, gribiche, katlama'),5400,{markers:['new']}),
    I(T('Тартар из форели, квашеный апельсин','Форель тартары, ашытылған апельсин','Trout tartare, fermented orange'),6200),
    I(T('Шницель из сельдерея, кимчи','Сельдерей шницелі, кимчи','Celery schnitzel, kimchi'),3600),
    I(T('Парфе из куриной печени, фрукты','Тауық бауырынан парфе, жемістер','Chicken liver parfait, fruits'),4100),
    I(T('Крем из феты, ташкентские томаты, печёный перец','Фетадан крем, ташкенттік қызанақтар, көмештелген бұрыш','Feta cream, Tashkent tomatoes, baked bell peppers'),4200),
    I(T('Брокколи, соус из копченой форели','Брокколи, ысталған форель соусы','Broccoli, smoked trout sauce'),3900),
    I(T('Фри с травами, розмариновая соль, пармезан','Көк қосылған фри, гүлшетен тұзы, пармезан','Fries with herbs, rosemary salt, parmesan'),1800)
  ],
  salads: [
    I(T('Салат из свежих овощей, фета','Балғын көкөністерден салат, фета','Fresh vegetables, feta cheese'),3900),
    I(T('Салат с фалафелем','Фалафель қосылған салат','Salad with falafel'),4400,{markers:['veg']}),
    I(T('Романо, хрустящий цыпленок, пармезан','Романо, қытырлақ балапан, пармезан','Romano, crusted chicken, parmesan'),4300),
    I(T('Зелёный салат с риетом из форели','Құйрықты форель риетімен жасыл салат','Green salad with trout rillettes'),4900),
    I(T('Салат с белыми персиками, камамбер','Ақ шабдалы мен камамбер ірімшігі қосылған салат','White peach and camembert salad'),4900,{markers:['new']})
  ],
  soups: [
    I(T('Говяжий бульон, крапива, жая, маринованное яйцо','Сиыр етінің сорпасы, қалақай, жая, маринадталған жұмыртқа','Beef broth, nettle, zhaya (cured horse meat), pickled egg'),4500),
    I(T('Куриный бульон, аньолотти','Тауық сорпасы, аньолотти','Chicken broth with agnolotti'),3100),
    I(T('Окрошка','Окрошка','Okroshka'),2800,{mods:[M('* копченая жая','* ысталған жая','* smoked zhaya',1800)]}),
    I(T('Щавелевый суп, ньокки, креветки','Қымыздық сорпасы, ньокки, асшаян','Sorrel soup, gnocchi, shrimp'),4700)
  ],
  main: [
    I(T('Боул FIKA','FIKA боулы','FIKA bowl'),null,{mods:BOWL_MODS}),
    I(T('Бургер FIKA, джусай-майо, чеддер, грибной дюксель','FIKA бургері, жусай-майо, чеддер, саңырауқұлақты дюксель','FIKA burger, jusai-mayo, cheddar, mushroom duxelles'),6300),
    I(T('Копченая форель, бейби картофель, луковый крем','Ысталған форель, бейби картоп, пияз кремі','Smoked trout, baby potatoes, onion cream'),7700),
    I(T('Хумус, куриная котлета, салат','Хумус, тауық котлеті, салат','Hummus, chicken cutlet, salad'),5900),
    I(T('Перловая каша, сердце быка','Арпа ботқасы, сиыр жүрегі','Pearl barley porridge, beef heart'),6600,{markers:['new']}),
    I(T('Фланк стейк, мясной соус, пахчой','Фланк стейкі, ет тұздығы, пахчой','Flank steak, meat sauce, pak choi'),7600),
    I(T('Зеленая гречка качо-э-пепе, колбаски из коня','Жасыл қарақұмық качо-э-пепе, жылқы шұжықтары','Green buckwheat cacio e pepe, horse sausages'),6200),
    I(T('Кумпир из батата, страчателла, томатная сальса','Бататтан кумпир, страчателла, томат сальсасы','Sweet potato kumpir, stracciatella, tomato salsa'),4400,{mods:[M('с томлёной говядиной','бұқтырылған сиыр етімен','with braised beef',6200)]})
  ],
  pasta: [
    I(T('Ньокки, грибы, копченая жая','Ньокки, саңырауқұлақтар, қақталған жая','Gnocchi, mushrooms, smoked zhaya'),4900),
    I(T('Лингвини, рагу из мяса, белпер кнолле','Лингвини, еттен рагу, белпер кнолле','Linguine, meat ragout, belper knolle cheese'),4900),
    I(T('Папарделле, луковый крем, креветки','Папарделле, пияз кремі, асшаян','Pappardelle, onion cream, shrimp'),5300)
  ]
};

/* ---------- BAR (identical in УТРО and ВЕЧЕР sheets; the DAY card carries no bar) ---------- */
const BAR = {
  coffee: [
    I(T('Эспрессо','Эспрессо','Espresso'),1500), I(T('Доппио','Доппио','Doppio'),1600),
    I(T('Американо','Американо','Americano'),1600,{mods:[T('* Colombia Geisha 1400')]}),
    I(T('Фильтр кофе','Фильтр кофе','Filter coffee'),1500),
    I(T('V-60 / AeroPress'),2800,{mods:[M('* зерно на выбор, уточните у официанта','* дән түрін таңдау үшін даяршыға айтыңыз','* choice of beans, please check with your waiter')]})
  ],
  coffeeMilk: [
    I(T('Флэт Уайт','Флэт Уайт','Flat White'),2000),
    I(T('Капучино','Капучино','Cappuccino'),'1800/2000/2100',{mods:[T('* Ethiopia Guji — Natural 1400')]}),
    I(T('Латте','Латте','Latte'),2000,{mods:[ALT_MILK_950]}),
    I(T('Раф','Раф','Raf'),2400)
  ],
  coffeeDrinks: [
    I(T('Латте мята-лайм','Латте жалбыз-лайм','Mint-lime latte'),2100),
    I(T('Cold brew клюква-грейпфрут','Cold brew мүкжидек-грейпфрут','Cranberry-grapefruit cold brew'),2400),
    I(T('Эспрессо тоник / рябина','Эспрессо тоник / шетен','Espresso tonic / aronia'),'2400/2600'),
    I(T('Вишнёвый фильтр','Шиелі фильтр','Cherry filter'),1800),
    I(T('Bumble coffee апельсин / грейпфрут','Bumble coffee апельсин / грейпфрут','Bumble coffee orange / grapefruit'),2600),
    I(T('Фисташковый раф','Пісте рафы','Pistachio raf'),2700),
    I(T('Decaf эспрессо','Decaf эспрессо','Decaf espresso'),1700,{mods:[ALT_MILK_950,M('* на коровьем молоке 850','* сиыр сүті 850','* whole milk 850')]})
  ],
  spring: [
    I(T('Ice hot chocolate'),2600),
    I(T('Жасмин-гранат','Жасмин-анар','Jasmine-pomegranate'),2600),
    I(T('Мате-базилик-малина','Мате-базилик-таңқурай','Mate-basil-raspberry'),2600),
    I(T('Чай с тары и жентом','Тары мен жент қосылған шай','Tea with tary and zhent'),2600)
  ],
  matcha: [
    I(T('Matcha standart grade shot'),1700), I(T('Matcha premium grade shot'),2200), I(T('Matcha ceremony grade shot'),2700),
    I(T('Ходжича shot','Ходжича shot','Hojicha shot'),1700,{mods:[M('добавьте к шоту:','шотқа қосыңыз:','add to shot:'),M('* альтернативное молоко 950','* балама сүті 950','* plant-based milk 950'),M('* коровье молоко 750','* сиыр сүті 750','* whole milk 750')]}),
    I(T('Ходжича-имбирь','Ходжича-зімбір','Hojicha-ginger'),2800),
    I(T('Матча cloud черника','Матча cloud көкжидек','Matcha cloud blueberry'),2800),
    I(T('Матча-маракуйя','Матча-маракуйя','Matcha-passion fruit'),2800)
  ],
  healthyDrinks: [
    I(T('Red Boost'),3800,{mods:[M('клубника, гранат, свекла, красное яблоко','құлпынай, анар, қызылша, қызыл алма','strawberry, pomegranate, beetroot, red apple')]}),
    I(T('Green energy'),3800,{mods:[M('шпинат, зеленое яблоко, сельдерей, огурец, топинамбур','шпинат, жасыл алма, балдыркөк, қияр, топинамбур','spinach, green apple, celery, cucumber, jerusalem artichoke')]}),
    I(T('Glow up'),3800,{mods:[M('ананас, куркума, апельсин, морковь','ананас, куркума, апельсин, сәбіз','pineapple, turmeric, orange, carrot')]})
  ],
  smoothie: [
    I(T('Белковый смузи','Ақуызды смузи','Protein smoothie'),3800),
    I(T('Шоколадный протеин','Шоколадты протеин','Chocolate protein'),3800,{mods:[M('* содержит 33 гр белка на порцию','* құрамында 33 г белок бар','* contains 33 g of protein')]}),
    I(T('Зелёный','Көк','Green'),3300),
    I(T('Черника-миндаль','Көкжидек-бадам','Blueberry-almond'),3300)
  ],
  ferment: [
    I(T('Яблоко, кардамон, жасмин','Алма, кардамон, жасмин','Apple, cardamom, jasmine'),3000),
    I(T('Виноград, лист смородины, фенхель','Жүзім, қарақат жапырағы, фенхель','Grape, currant leaf, fennel'),3000),
    I(T('Османтус, гранат, оливки','Османтус, анар, зәйтүн','Osmanthus, pomegranate, olives'),3000),
    I(T('Смородина, масло бернуазет, бергамот','Қарақат, бернуазет майы, бергамот','Currant, beurre noisette, bergamot'),3000),
    I(T('Квас домашний','Үй квасы','Homemade kvass'),1700)
  ],
  fresh: [
    I(T('Апельсин / грейпфрут / яблоко','Апельсин / грейпфрут / алма','Orange / grapefruit / apple'),2800),
    I(T('Морковь','Сәбіз','Carrot'),1800),
    I(T('Имбирный шот','Зімбір шоты','Ginger shot'),1000)
  ],
  tea: [
    I(T('Чай по-казахски','Қазақша шай','Kazakh tea'),'1000/3000'),
    I(T('Черника-горный сбор','Қаражидек-тау шөптерінің жиыны','Blueberry-mountain herbs'),'1000/3000'),
    I(T('Гречишный чай','Қарақұмық шай','Buckwheat tea'),'1000/3000'),
    I(T('Зелёный / зелёный с жасмином','Көк / жасмин қосылған көк шай','Green / green with jasmine'),2200),
    I(T('Черный / черный с бергамотом','Қара / бергамот қосылған қара шай','Black / black with bergamot'),2200)
  ],
  lemonade: [
    I(T('Базилик-лайм','Базилик-лайм','Basil-lime'),'1700/4500'),
    I(T('Малина-грейпфрут','Таңқурай-грейпфрут','Raspberry-grapefruit'),'1700/4500'),
    I(T('Шпинатный','Шпинатты','Spinach'),'1700/4500'),
    I(T('Груша-лун цзинь','Алмұрт-лун цзинь','Pear-longjing'),'1700/4500')
  ],
  soft: [ I(T('Cola / cola zero'),1400), I(T('Fanta / Sprite'),1400), I(T('Miglior 0,25 / 0,75'),'1200/3000'), I(T('S.Pellegrino'),2200), I(T('Schweppes'),1500), I(T('Pago'),2000) ],
  morningBar: [
    I(T('Cava Valformose Brut'),4900,{origin:'Spain, Catalunya'}),
    I(T('Cremant de Bordeaux, Precious Day'),4500,{mods:[M('пушистый и сливочный','үлпілдек және кремді','fluffy and creamy')]}),
    I(T('Prosecco Il Colle, “Vigna del Sole”, Extra Dry'),3800)
  ],
  cocktails: [ I(T('Martini Fiero Spritz'),3500), I(T('Martini Fiero & Tonic'),3500), I(T('Aperol Spritz'),3500), I(T('Espresso Martini'),3700), I(T('Nordic Power'),3700), I(T('Freyia'),3700), I(T('Elderflower-Osmanthus'),3700) ],
  mocktail: [ I(T('Clover Club'),3200), I(T('Old Cuban'),3200), I(T('Whiskey Collins'),3200) ],
  rum: [ I(T('BACARDI'),2500,{mods:[T('Carta Blanca / Carta Negra / Spiced')]}), I(T('BACARDI Reserva 8 Y.O'),3200) ],
  beer: [ I(T('La Estrella De Galicia'),3500,{pour:'0,33'}), I(T('Weihenstephan Hefe Weissbier'),4300,{pour:'0,5'}), I(T('Corona Extra'),2500,{pour:'0,33'}), I(T('Almaty wild apple cider semi'),4700,{pour:'0,5'}) ],
  tequila: [ I(T('PATRON Silver'),3500), I(T('PATRON Reposado'),4500) ],
  tequilaEvening: [ I(T('PATRON Silver'),3700), I(T('PATRON Reposado'),4700) ],
  whiskey: [ I(T('Aberfeldy 12 Y.O'),5200), I(T('Aultmore 12 Y.O'),5200), I(T('DEWAR’S White Label'),2600), I(T('DEWAR’S Caribbean 8 Y.O'),3700), I(T('DEWAR’S 12 Y.O'),4000), I(T('TEELING SINGLE GRAIN'),5000) ],
  liqueurs: [ I(T('Amaro Montenegro'),2500), I(T('Cynar'),2500), I(T('Becherovka'),2500), I(T('Jagermeister'),2500), I(T('Fernet Branca'),2500), I(T('Campari'),2200), I(T('MARTINI Fiero'),2200), I(T('MARTINI RISERVA'),2200,{mods:[T('Rubino / Ambrato')]}), I(T('MARTINI RISERVA bitter'),2200) ]
};

/* ---------- Wine by the glass (EVENING) ---------- */
const WINE_GLASS = {
  sparkling: [
    I(T('Cava Valformose Brut'),4900,{origin:'Spain, Catalunya',pour:'125 ml'}),
    I(T('Cremant de Bordeaux, Precious Day'),4500,{pour:'125 ml'}),
    I(T('Prosecco Il Colle, “Vigna del Sole”, Extra Dry'),3800,{pour:'125 ml'}),
    I(T('Pet-Nat of the week... Спроси нас!','Pet-Nat of the week... Бізден сұраңыз!','Pet-Nat of the week... Ask us!'),null,{pour:'125 ml'})
  ],
  white: [
    I(T('Barbadillo, "Alquezar" Blanco'),3600,{pour:'125 ml'}),
    I(T('Riesling, Bassermann-Jordan'),4100,{pour:'125 ml'}),
    I(T('Sauvignon Blanc, Tomtit'),5100,{pour:'125 ml'}),
    I(T('Tenuta Talamonti, Pinot Grigio delle Venezie'),3800,{origin:'Italy, Veneto',pour:'125 ml'}),
    I(T('Albarino, Pazo Cilleiro'),3900,{pour:'125 ml'})
  ],
  rose: [
    I(T('orange MALVAZIJA by Korenika & Moskon'),5200,{pour:'125 ml'}),
    I(T('El Sofre by Shukhrat'),4800,{pour:'125 ml'}),
    I(T('Bodegas Barbadillo, Tempranillo Rosado'),3800,{pour:'125 ml'})
  ],
  red: [
    I(T('Primitivo, Masseria Li Veli Contrade'),4000,{pour:'125 ml'}),
    I(T('Bodegas Barbadillo, Temranillo Tinto'),3800,{pour:'125 ml'}),
    I(T('Granache Cicada, Domaine Chante Cigale'),3700,{pour:'125 ml'}),
    I(T('Tenuta Talamonti, Sangiovese'),3800,{pour:'125 ml'})
  ]
};

const SOFT_BAR = ['coffee','coffeeMilk','coffeeDrinks','spring','matcha','healthyDrinks','smoothie','ferment','fresh','tea','lemonade','soft'];
const MENUS = {
  morning: { food: Object.keys(MORNING_FOOD).map(k=>[k,MORNING_FOOD[k]]),
             drinks: SOFT_BAR.concat(['morningBar','cocktails','mocktail','rum','beer','tequila']).map(k=>[k,BAR[k]]) },
  day:     { food: Object.keys(DAY_FOOD).map(k=>[k,DAY_FOOD[k]]),
             drinks: SOFT_BAR.concat(['cocktails','mocktail','rum','beer','tequila']).map(k=>[k,BAR[k]]) },
  evening: { food: Object.keys(EVENING_FOOD).map(k=>[k,EVENING_FOOD[k]]),
             wine: Object.keys(WINE_GLASS).map(k=>[k,WINE_GLASS[k]]),
             drinks: SOFT_BAR.concat(['cocktails','mocktail','whiskey','rum','liqueurs','beer','tequilaEvening']).map(k=>[k==='tequilaEvening'?'tequila':k,BAR[k]]) }
};
Object.assign(window,{CAT,MENUS});
