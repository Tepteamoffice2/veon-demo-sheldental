// All facts on the page come from veon/client.json (ids in comments). Nothing here is invented.

export const clinic = {
  name: "SHEL DENTAL CENTRE", // B-F001
  phoneDisplay: "+38 067 678 8855", // company.contacts.phones[0]
  phoneHref: "tel:+380676788855",
  telegram: "https://t.me/+380676788855", // company.contacts.messengers[0]
  viber: "viber://chat?number=%2B380676788855", // B-F006, corrected scheme
  email: "dentalcentree@gmail.com", // company.contacts.emails[0]
  city: "Івано-Франківськ",
  street: "вул. Івасюка, 7/177", // B-F004
  parking: "Доступна парковка для авто", // B-F004
  map: "https://maps.app.goo.gl/Z7LSfmkboAq9VMZd6", // the clinic's own map link (client.json)
  hours: [
    { days: "Пн–Пт", time: "09:00–18:00" }, // B-F007
    { days: "Сб", time: "10:00–18:00" },
  ],
  licence: "Ліцензія МОЗ України від 04.01.2018 №0401/02-М", // B-F003 (номер ліцензії — на сторінці після погодження)
  order: "Наказ МОЗ України №54 від 10.01.2018 р.", // B-F003
  instagram: "https://www.instagram.com/shel.dental.centre/", // socials[0]
  facebook: "https://www.facebook.com/Shel.dental.centre/", // socials[1]
  youtube: "https://www.youtube.com/@sheldentalcentre9868", // socials[2], footer + JSON-LD
  tiktok: "https://www.tiktok.com/@shel.dental.centre", // socials[4], JSON-LD only
} as const;

export interface PriceRow { name: string; price: string; }
export interface Direction { id: string; name: string; from: string; anchor?: string; rows: PriceRow[]; }

// company.business_lines + company.products_services
export const directions: Direction[] = [
  {
    id: "mikroskop",
    name: "Лікування зубів під мікроскопом",
    from: "від 1100 грн",
    rows: [
      { name: "Лікування карієсу", price: "від 1100 грн" },
      { name: "Ендодонтичне лікування (первинне)", price: "від 1900 грн" },
    ],
  },
  {
    id: "diahnostyka",
    name: "Діагностика та професійний догляд",
    from: "від 400 грн",
    rows: [
      { name: "Консультація", price: "400 грн" },
      { name: "Діагностика і план лікування", price: "800 грн" },
      { name: "Професійна гігієна", price: "від 2000 грн" },
      { name: "Відбілювання зубів системою Amazing White", price: "4000 грн" },
    ],
  },
  {
    id: "implantatsiya",
    name: "Імплантація зубів",
    from: "від 300 EU",
    anchor: "#implantation",
    rows: [],
  },
  {
    id: "khirurhiya",
    name: "Хірургічна стоматологія",
    from: "від 1000 грн",
    rows: [
      { name: "Видалення зуба", price: "від 1000 грн" },
      { name: "Видалення ретинованого зуба", price: "від 3000 грн" },
    ],
  },
  {
    id: "protezuvannya",
    name: "Протезування",
    from: "від 150 EU",
    rows: [
      { name: "Коронка металокерамічна", price: "від 150 EU" },
      { name: "Коронка на цирконієвому каркасі або прескерамічна", price: "від 250 EU" },
      { name: "Вінір прескерамічний", price: "від 300 EU" },
    ],
  },
  {
    id: "parodontolohiya",
    name: "Пародонтологія та пародонтальна хірургія",
    from: "від 800 грн",
    rows: [
      { name: "Пародонтальна карта", price: "800 грн" },
      { name: "SRP", price: "від 2000 грн" },
      { name: "Закриття рецесії, вестибулопластика", price: "від 5000 грн" },
    ],
  },
  {
    id: "ortodontiya",
    name: "Вирівнювання зубів: брекет-системи, елайнери",
    from: "від $450",
    rows: [
      { name: "Брекет-система металева", price: "від $450" },
      { name: "Брекет-система керамічна", price: "від $1400" },
    ],
  },
  {
    id: "dity",
    name: "Дитяча стоматологія",
    from: "від 400 грн",
    rows: [
      { name: "Адаптація (30 хв)", price: "від 400 грн" },
      { name: "Лікування карієсу тимчасового зуба", price: "від 600 грн" },
    ],
  },
];

// C-003, portraits from /team
export const doctors = [
  { id: "zahorodnyi", name: "Віталій Загородний", focus: "Терапія, ортопедія" },
  { id: "sonyk", name: "Мар’яна Соник", focus: "Ендодонтія, гігієна" },
  { id: "mykhailo", name: "Михайло Шелефонтюк", focus: "Хірургія, імплантація, ортопедія" },
  { id: "ivan", name: "Іван Шелефонтюк", focus: "Пародонтологія, імплантація, ортопедія" },
] as const;
