export type OverlayPosition = {
  x: number;
  y: number;
  width: number;
};

export type Section = {
  id: string;
  label: string;
  type: "video" | "gallery" | "gift" | "rsvp";
  video?: string;
  background?: string;
  overlay?: "countdown" | "maps";
  overlayPosition?: OverlayPosition;
  aspectRatio?: number;
};

export type BankAccount = {
  bank: string;
  number: string;
  name: string;
};

export type NavigationIcon =
  | "home"
  | "couple"
  | "event"
  | "location"
  | "gallery"
  | "gift"
  | "rsvp";

export type NavigationItem = {
  id: string;
  label: string;
  icon: NavigationIcon;
};

export const wedding = {
  couple: "Ika & Andre",

  date: "27 - 28 Desember 2026",

  target: "2026-12-27T07:00:00+07:00",

  background: "/assets/images/background.png",

  cover: "/assets/images/share-cover.jpg",

  bride: {
    nickname: "Ika",
    name: "Zulaika, S.Kep., Ns",
    parents: "Bapak Suhermanto & Ibu Hilda",
    description: "Putri keempat",
  },

  groom: {
    nickname: "Andre",
    name: "Maelana Andri Yansah",
    parents:
      "Bapak Tasmin (Alm.) & Ibu Siti Umi Kalsum (Almh.)",
    description: "Putra pertama",
  },

  theme: {
    primary: "#490C1C",
    secondary: "#791B35",
    background: "#20070D",
    text: "#FFF4DF",
    accent: "#982D48",
    active: "#E8CD99",
    border: "#C9A66B",
    inputBackground: "#FFF8EA",
    inputText: "#38201E",
    navigation: "#490C1C",
    navigationText: "#FFF4DF",
    button: "#791B35",
    buttonText: "#FFF4DF",
    maxWidth: "480px",
  },

  opening: {
    enabled: true,

    video: "/assets/videos/IMG_01.mp4",

    aspectRatio: 9 / 16,

    guestPrefix: "Kepada Yth. Bapak/Ibu/Saudara/i",

    defaultGuest: "Tamu Undangan",

    buttonText: "Buka Undangan",

    position: {
      x: 50,
      y: 77,
      width: 86,
    },
  },

  music: {
    enabled: true,

    src: "/assets/audio/kasih-putih.mp3",

    title: "Kasih Putih - Orchestra Version",

    volume: 0.7,

    startAt: 0,

    loop: true,
  },

  event: {
    venue:
      "Gedung Vertical Convention Centre RSUP Dr. Rivai Abdullah",

    address:
      "Jl. Sungai Kundur, Kelurahan Mariana, Kecamatan Banyuasin 1, Kabupaten Banyuasin, Sumatera Selatan",

    akad: {
      date: "Minggu, 27 Desember 2026",
      time: "07.00 WIB",
    },

    reception: {
      date: "Senin, 28 Desember 2026",
      time: "10.00 WIB",
    },

    mapsUrl:
      "https://maps.app.goo.gl/GPLAvruFZ1w3fRRUA",

    mapsButtonText: "Lokasi Acara",
  },

  sections: [
    {
      id: "home",
      label: "Home",
      type: "video",
      video: "/assets/videos/IMG_02.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "quote",
      label: "Wedding Quote",
      type: "video",
      video: "/assets/videos/IMG_03.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "couple",
      label: "Bride",
      type: "video",
      video: "/assets/videos/IMG_04.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "groom",
      label: "Groom",
      type: "video",
      video: "/assets/videos/IMG_05.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "event",
      label: "Save the Date",
      type: "video",
      video: "/assets/videos/IMG_06.mp4",
      aspectRatio: 9 / 16,
      overlay: "countdown",
      overlayPosition: {
        x: 50,
        y: 81,
        width: 64,
      },
    },
    {
      id: "location",
      label: "Lokasi Akad & Resepsi",
      type: "video",
      video: "/assets/videos/IMG_07.mp4",
      aspectRatio: 9 / 16,
      overlay: "maps",
      overlayPosition: {
        x: 50,
        y: 77,
        width: 45,
      },
    },
    {
      id: "gallery",
      label: "Our Moments",
      type: "gallery",
    },
    {
      id: "gift",
      label: "Wedding Gift",
      type: "gift",
    },
    {
      id: "rsvp",
      label: "RSVP",
      type: "rsvp",
    },
    {
      id: "closing",
      label: "Closing",
      type: "video",
      video: "/assets/videos/IMG_08.mp4",
      aspectRatio: 9 / 16,
    },
  ] as Section[],

  navigation: {
    enabled: true,

    items: [
      {
        id: "home",
        label: "Home",
        icon: "home",
      },
      {
        id: "couple",
        label: "Couple",
        icon: "couple",
      },
      {
        id: "event",
        label: "Event",
        icon: "event",
      },
      {
        id: "location",
        label: "Map",
        icon: "location",
      },
      {
        id: "gallery",
        label: "Gallery",
        icon: "gallery",
      },
      {
        id: "gift",
        label: "Gift",
        icon: "gift",
      },
      {
        id: "rsvp",
        label: "RSVP",
        icon: "rsvp",
      },
    ] as NavigationItem[],

    aliases: {
      quote: "home",
      groom: "couple",
      closing: "rsvp",
    } as Record<string, string>,
  },

  gallery: [] as string[],

  accounts: [
    {
      bank: "BCA",
      number: "2290133745",
      name: "ZULAIKA",
    },
    {
      bank: "BRI",
      number: "575001011177533",
      name: "MAELANA ANDRI YANSAH",
    },
  ] as BankAccount[],

  gift: {
    title: "Wedding Gift",

    description:
      "Doa restu Anda merupakan hadiah terindah bagi kami. Bagi yang ingin berbagi tanda kasih, dapat melalui rekening berikut:",

    address:
      "Jl. Petaling 1 No. 44, RT. 09 RW. 02, Kelurahan Mariana, Kecamatan Banyuasin 1, Kabupaten Banyuasin, Sumatera Selatan",

    showAddress: true,

    defaultExpanded: false,
  },

  rsvp: {
    enabled: true,

    apiUrl: "https://script.google.com/macros/s/AKfycbxbnLu19Bq0VmnQlHPSZV83qD21uJFezHFQu9J-0K9tueZo_lvyAT98zIOLi7apkvVQnw/exec",

    title: "Konfirmasi Kehadiran dan Ucapan Doa",

    wishesTitle: "Ucapan Tamu",

    maxGuests: 5,

    submitText: "Kirim",
  },
};