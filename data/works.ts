export type WorkItem = {
  id: string;
  src: string;
  thumb: string;
  title: string;
  alt: string;
  /** категория для фильтра на /raboty */
  category: "doma" | "balkony" | "dveri" | "laminaciya";
  /** slug услуги из data/services.ts; пусто — если фото честно не относится к какой-то услуге */
  serviceSlug?: string;
};

export const WORKS: WorkItem[] = [
  {
    id: "panorama-fasad-doma",
    category: "doma",
    serviceSlug: "okna-v-dom",
    src: "/works/01-panorama-fasad-doma.jpg",
    thumb: "/works/thumbs/01-panorama-fasad-doma.jpg",
    title: "Панорамный фасад",
    alt: "Панорамное остекление фасада частного дома зимой, Красноярск",
  },
  {
    id: "dveri-laminaciya-kirpich",
    category: "laminaciya",
    serviceSlug: "laminaciya-okon",
    src: "/works/02-dveri-laminaciya-kirpich.jpg",
    thumb: "/works/thumbs/02-dveri-laminaciya-kirpich.jpg",
    title: "Двери с ламинацией",
    alt: "Двери ПВХ с ламинацией под дерево в кирпичном доме, Красноярск",
  },
  {
    id: "vhodnaya-gruppa-laminaciya",
    category: "dveri",
    serviceSlug: "vhodnye-gruppy",
    src: "/works/03-vhodnaya-gruppa-laminaciya.jpg",
    thumb: "/works/thumbs/03-vhodnaya-gruppa-laminaciya.jpg",
    title: "Входная группа с порталом",
    alt: "Входная группа с раздвижным порталом и ламинацией под дерево, Красноярск",
  },
  {
    id: "vhodnye-dveri-mnogosekcionnye",
    category: "dveri",
    serviceSlug: "vhodnye-gruppy",
    src: "/works/04-vhodnye-dveri-mnogosekcionnye.jpg",
    thumb: "/works/thumbs/04-vhodnye-dveri-mnogosekcionnye.jpg",
    title: "Двустворчатая входная дверь",
    alt: "Тёмная двустворчатая входная дверь ПВХ со светопрозрачными вставками, Красноярск",
  },
  {
    id: "okna-derevyannyi-dom",
    category: "doma",
    serviceSlug: "okna-v-dom",
    src: "/works/05-okna-derevyannyi-dom.jpg",
    thumb: "/works/thumbs/05-okna-derevyannyi-dom.jpg",
    title: "Окна в доме из бруса",
    alt: "Окна в деревянном доме из бруса, Красноярск",
  },
  {
    id: "srub-zimnii-montazh",
    category: "doma",
    serviceSlug: "okna-v-dom",
    src: "/works/06-srub-zimnii-montazh.jpg",
    thumb: "/works/thumbs/06-srub-zimnii-montazh.jpg",
    title: "Сруб зимой",
    alt: "Остекление сруба зимой на винтовых сваях, Красноярский край",
  },
  {
    id: "okno-vnutri-sruba",
    category: "doma",
    serviceSlug: "okna-v-dom",
    src: "/works/07-okno-vnutri-sruba.jpg",
    thumb: "/works/thumbs/07-okno-vnutri-sruba.jpg",
    title: "Окно в срубе",
    alt: "Окно ПВХ с деревянными откосами в срубе, Красноярск",
  },
  {
    id: "okna-skat-kryshi",
    category: "doma",
    serviceSlug: "okna-v-dom",
    src: "/works/08-okna-skat-kryshi.jpg",
    thumb: "/works/thumbs/08-okna-skat-kryshi.jpg",
    title: "Окна под скатом",
    alt: "Окна под скатом крыши в деревянном доме, Красноярск",
  },
  {
    id: "balkon-pvh-penopleks",
    category: "doma",
    serviceSlug: "okna-v-dom",
    src: "/works/09-balkon-pvh-penopleks.jpg",
    thumb: "/works/thumbs/09-balkon-pvh-penopleks.jpg",
    title: "Панорамное остекление и дверь",
    alt: "Панорамное остекление и входная дверь ПВХ в доме из газоблока, Красноярск",
  },
  {
    id: "a-frame-panorama",
    category: "doma",
    serviceSlug: "okna-v-dom",
    src: "/works/10-a-frame-panorama.jpg",
    thumb: "/works/thumbs/10-a-frame-panorama.jpg",
    title: "A-frame остекление",
    alt: "Панорамное остекление A-frame дома, Красноярск",
  },
  {
    id: "vhodnaya-gruppa-kirpich",
    category: "dveri",
    serviceSlug: "vhodnye-gruppy",
    src: "/works/11-vhodnaya-gruppa-kirpich.jpg",
    thumb: "/works/thumbs/11-vhodnaya-gruppa-kirpich.jpg",
    title: "Вход в кирпичном фасаде",
    alt: "Входная группа с боковыми окнами в кирпичном фасаде, Красноярск",
  },
  {
    id: "karkas-chernye-okna",
    category: "doma",
    src: "/works/12-karkas-chernye-okna.jpg",
    thumb: "/works/thumbs/12-karkas-chernye-okna.jpg",
    title: "Витражное остекление вечером",
    alt: "Панорамное витражное остекление ПВХ, вечерняя съёмка, Красноярск",
  },
  {
    id: "dver-derevyannyi-fasad",
    category: "dveri",
    serviceSlug: "vhodnye-gruppy",
    src: "/works/13-dver-derevyannyi-fasad.jpg",
    thumb: "/works/thumbs/13-dver-derevyannyi-fasad.jpg",
    title: "Дверь в деревянном фасаде",
    alt: "Входная дверь в деревянном фасаде, Красноярск",
  },
  {
    id: "panorama-veranda",
    category: "doma",
    serviceSlug: "okna-v-dom",
    src: "/works/14-panorama-veranda.jpg",
    thumb: "/works/thumbs/14-panorama-veranda.jpg",
    title: "Панорамные окна в каркаснике",
    alt: "Чёрные панорамные окна в каркасном доме на этапе отделки, Красноярск",
  },
  {
    id: "okna-mansarda-derevo",
    category: "doma",
    serviceSlug: "okna-v-dom",
    src: "/works/15-okna-mansarda-derevo.jpg",
    thumb: "/works/thumbs/15-okna-mansarda-derevo.jpg",
    title: "Панорамное остекление террасы",
    alt: "Тёмное панорамное остекление террасы деревянного дома, Красноярск",
  },
];
