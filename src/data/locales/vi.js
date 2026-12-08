// Vietnamese labels complement the shared Vietnamese prose in src/data/.
// David’s official name, signature greeting and artist names keep their spelling.
export default {
  character: {
    hero: {
      eyebrow: 'Chào mừng bạn đến chiếc góc nhỏ của mình!',
      ctas: ['Làm quen David', 'Khám phá góc nhỏ'],
      badge: 'Cục bông chính hiệu', badgeLabel: 'Chính hiệu', badgeTitle: 'Cục bông xù',
      scroll: 'Cứ tự nhiên như ở nhà nha',
      strip: ['một chút bông xù', 'thật nhiều yêu thương', 'nghe nhạc hoài thôi', 'trà sữa, luôn luôn'],
    },
    artwork: {
      label: 'một chút bông xù đang đến…', title: 'Chỗ của David',
      caption: 'Tranh chính thức sắp có nha', suppliedCaption: 'một chút bông xù, thật nhiều yêu thương ♡',
      sleepyCaption: 'ngủ thêm một xíu nha… ♡', sleepyPending: 'Ảnh David ngủ sắp có nha',
      stamp: 'XANH & TRẮNG · TOÀN LÀ BÔNG XÙ',
    },
    about: {
      title: 'Làm quen David', subtitle: 'Một cục bông, với những niềm vui nho nhỏ.', eyebrow: 'ĐẰNG SAU TIẾNG WOOF',
      profileTitle: 'giới thiệu xíu nha',
      fields: [
        ['Tên', 'David'], ['Loài', 'Samoyed'], ['Màu lông', 'Xanh & Trắng'],
        ['Tính cách'], ['Món yêu thích'], ['Đồ uống mê nhất'], ['Lịch mỗi ngày'],
      ],
      ownerTitle: 'Phía sau cục bông', ownerNote: 'chung sở thích, thêm bạn mới ♡',
    },
    interaction: { petLabel: 'Vuốt ve David', rub: 'Xoa bụng David', cheek: 'Nựng má David', hug: 'Gửi một cái ôm', sleepy: 'David buồn ngủ' },
    contact: {
      title: 'Woof với mình nha!', subtitle: 'Đừng ngại… hoặc ngại một xíu, giống mình.',
      eyebrow: 'LUÔN CÓ CHỖ CHO MỘT NGƯỜI BẠN MỚI', notesTitle: 'Vài lời nho nhỏ',
    },
  },
  ui: {
    nav: [ ['home', 'Đầu trang'], ['about', 'Giới thiệu'], ['food', 'Đồ ăn'], ['music', 'Âm nhạc'], ['movies', 'Phim ảnh'], ['gallery', 'Album'], ['contact', 'Kết nối'] ],
    theme: 'Góc ấm áp', footer: 'Làm từ bông xù, âm nhạc & trà sữa.', farewell: 'Hẹn gặp lại nha, woof!',
    language: 'Ngôn ngữ', navigation: 'Điều hướng chính',
  },
  food: {
    title: 'Trạm đồ ăn', subtitle: 'Ăn, ngủ, rồi lại ăn!', eyebrow: 'MỘT PHẦN RẤT QUAN TRỌNG CỦA MÌNH',
    menu: [
      { id: 'chicken', title: 'Mê Jollibee', note: 'niềm vui giòn rụm', label: 'MÓN ĂN ỦI AN' },
      { id: 'tea', title: 'Trà sữa Phúc Long', note: 'một ly hạnh phúc', label: 'NIỀM THƯƠNG NỖI NHỚ' },
    ],
    stickers: ['Chuyên gia ngủ nướng', 'Tín đồ đồ ăn', 'Chế độ bông xù', 'Ăn trước, tính sau'],
    sleepTitle: 'xin đừng làm phiền…',
  },
  music: {
    title: 'Góc âm nhạc của David', subtitle: 'Trái tim mình luôn có nhạc.', eyebrow: 'NHẠC NỀN CHO CHIẾC GÓC NHỎ NÀY',
    collectionLabel: 'TRÊN KỆ ĐĨA CỦA MÌNH',
    artists: [
      { id: 'exo', note: 'một chút năng lượng vũ trụ' }, { id: 'nct', note: 'neo trong thế giới nhỏ của mình' },
      { id: 'pandas', note: 'một chỗ mềm xíu trong tim' }, { id: 'taylor', note: 'mãi là một Swiftie' },
    ],
    biasTitle: 'Những chiếc bias chân ái', biasNote: 'một chỗ đặc biệt trong tim ♡', biasLabel: 'Bias chân ái',
    swiftTitle: 'Góc Swiftie', vinylTitle: 'những người mình yêu mến', vinylNote: 'Một bộ sưu tập đầy yêu thương.',
    recordLabel: ['BỘ SƯU TẬP', 'CỦA DAVID'], sleeveLabel: 'BỘ SƯU TẬP ẤM ÁP', sleeveNote: ['Thương,', 'David'],
  },
  movies: {
    title: 'Tối nay xem phim', subtitle: 'Mang đồ ăn và cuộn chăn vào nha!', eyebrow: 'THÊM MỘT TẬP NỮA THÔI…',
    genres: [ { title: 'Kinh dị' }, { title: 'Hành động' }, { title: 'Trinh thám & Bí ẩn' }, { title: 'Điều tra tội phạm' } ],
    extras: ['Phim Hàn Quốc', 'Phim điều tra TVB'], screen: 'RẠP PHIM ẤM ÁP',
    ticket: 'MỜI MỘT NGƯỜI BẠN BÔNG XÙ', note: 'Bạn mang chăn, mình mang đồ ăn nha.',
  },
  galleryCopy: {
    title: 'Những mảnh ký ức', subtitle: 'Gom một chút kỷ niệm bông xù vào đây.', eyebrow: 'DÁN LÊN CHIẾC TƯỜNG KỶ NIỆM NHỎ',
    all: 'Tất cả kỷ niệm',
    categoryLabels: { 'Reference Sheet': 'Bảng tham chiếu', 'Full Body': 'Toàn thân', Headshots: 'Chân dung', Commissions: 'Tranh đặt vẽ', Stickers: 'Nhãn dán', 'Other Artwork': 'Tranh khác' },
    emptyTitle: 'Kỷ niệm nhỏ, sắp có nha.', emptyNote: 'dành một góc nhỏ cho kỷ niệm ♡', credit: 'Tranh của',
  },
  metadata: {
    title: 'David — The Blue Samoyed | Góc nhỏ bông xù',
    description: 'Hi! Woof! Hewoo! Ghé chiếc góc nhỏ của David — một chú Samoyed xanh trắng mê âm nhạc, đồ ăn, phim ảnh và những người bạn mới.',
    socialDescription: 'Một chút bông xù, thật nhiều yêu thương. Chào mừng bạn đến chiếc góc nhỏ của David!',
    locale: 'vi_VN',
  },
}
