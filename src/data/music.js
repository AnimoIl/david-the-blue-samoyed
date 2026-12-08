// Local artist logos and their public sources. Optional owner images take priority.
export const music = {
  title: "David’s Playlist",
  subtitle: "My heart beats in music.",
  eyebrow: "THE SOUNDTRACK TO MY COZY LITTLE WORLD",
  intro:
    "Một góc để sìn idol, nghe nhạc và vui cả ngày. Gu nhạc trải từ Mỹ sang Hàn, còn trái tim thì có mấy chỗ dành riêng…",
  collectionLabel: "ON MY RECORD SHELF",
  artists: [
    {
      id: "exo",
      name: "EXO",
      note: "a little cosmic energy",
      image: "",
      logo: "images/music/exo-logo.svg",
      logoSource: "https://www.exo-jp.net/en/",
    },
    {
      id: "nct",
      name: "NCT",
      note: "neo in my little world",
      image: "",
      logo: "images/music/nct-logo.svg",
      logoSource: "https://nct-jp.net/",
    },
    {
      id: "pandas",
      name: "Produce Pandas",
      coverLines: ["Produce", "Pandas"],
      note: "soft spot, big love",
      image: "",
      logo: "images/music/produce-pandas-logo.png",
      logoSource: "https://www.producepandas.net/",
    },
    {
      id: "taylor",
      name: "Taylor Swift",
      coverLines: ["Taylor", "Swift"],
      note: "forever a Swiftie",
      image: "",
      logo: "images/music/taylor-swift-logo.png",
      logoSource: "https://www.taylorswift.com/",
    },
  ],
  biasTitle: "The bias collection",
  biasNote: "a special place in my heart ♡",
  biasLabel: "Ultimate Bias",
  biasIntro:
    "Mình mê bias của mình lắm, khom phải cứ thích một nhóm là sìn tất cả thành viên đâu nha.",
  // Group labels are deliberately optional; no extra personal preferences are assumed.
  biases: ["Sehun", "Kai", "Jaehyun", "Mark", "Johnny", "Jeno", "KARINA"].map(
    (name, index) => ({
      id: name.toLowerCase(),
      name,
      image: "",
      color: ["blue", "pink", "mint", "lavender"][index % 4],
    }),
  ),
  previous: "Xem các photocard trước",
  next: "Xem các photocard tiếp theo",
  collectionAria: "Bộ sưu tập ultimate bias, có thể cuộn ngang",
  swiftTitle: "Swiftie Corner",
  swiftText:
    "Đu gái mẹ Taylor Swift bằng cả tâm và tính mạng. Ai là Swifties giống tui thì cứ mạnh dạn chat nhaaaa!",
  bracelet: "SWIFTIE",
  vinylTitle: "a few of my favorite people",
  vinylNote: "A collection of love. No skips.",
  recordLabel: ["DAVID’S", "COLLECTION"],
  sleeveLabel: "THE COZY COLLECTION",
  sleeveNote: ["with love,", "David"],
  // Configure real owner-approved links, e.g. { label: 'My playlist', url: 'https://…' }.
  links: [],
};
