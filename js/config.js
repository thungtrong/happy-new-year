/*
 * Toàn bộ nội dung của tấm thiệp nằm ở file này.
 * Muốn đổi tên, ngày, lời chúc, ảnh... chỉ cần sửa ở đây, không cần đụng vào file khác.
 *
 * Ảnh: bỏ file vào thư mục assets/photos/ rồi ghi đúng tên file ở "photo"/"src".
 * Ảnh nào chưa có file thì web tự ẩn khung ảnh đó, nên cứ thêm dần cũng được.
 */
window.LOVE_CONFIG = {
  herName: "em yêu",
  signature: "Anh yêu của em",

  // Ngày bắt đầu yêu nhau và thời khắc giao thừa (giờ Việt Nam, +07:00)
  startDate: "2026-06-01T00:00:00+07:00",
  newYear: "2027-01-01T00:00:00+07:00",
  newYearLabel: "2027",

  // Nhạc nền (tuỳ chọn). Để trống "" nếu không dùng.
  music: "assets/music/our-song.mp3",
  // Bắt đầu phát từ giây thứ mấy của bài (ví dụ 45 để vào thẳng điệp khúc)
  musicStart: 0,

  intro: {
    title: "Gửi em yêu",
    hint: "Chạm vào lá thư để mở nhé"
  },

  letter: {
    greeting: "Em yêu của anh,",
    paragraphs: [
      "Như vậy là chúng ta đã đi cùng với nhau được hơn nửa năm rồi, và đây là lần đầu tiên anh cùng với bé yêu đón năm mới cùng với nhau. Năm nay cùng là năm đầu tiên anh cùng với em đi xem pháo hoa, cũng là lần đầu tiên anh xem pháo hoa cùng với người anh thương nhất.",
      "Em cũng đã biết rồi. Đây là lần đầu tiên anh yêu một người nhiều như vậy, anh muốn gắn bó với một người nhiều đến vậy. Anh muốn cùng với em đồng hành thật là lâu, những năm mới sau này anh và bé yêu đều ở bên nhau nhớ.",
      "Ngày hôm nay là một khởi đầu của một năm mới rồi. Những muộn phiền của năm cũ hãy trôi đi, mình cùng nhau hướng đến một năm mới thật là vui vẻ, hạnh phúc. Anh sẽ làm tốt hơn năm cũ, hông để em phải buồn nhiều nữa. Chúc em yêu sẽ có một năm thật hạnh phúc, tuyệt vời cùng anh yêu nhá. Năm mới bình an, rực rỡ và luôn có nhau. Anh lúc nào cũng ở bên cạnh em, yêu thương em hết.",
      "Chúc cho tình yêu của chúng mình sẽ mãi mãi vững bền, những điều tốt đẹp, hạnh phúc sẽ đến với anh và em. Anh và em sẽ bên nhau đến khi tóc bạc trắng.",
      "Anh yêu em nhiều lắm."
    ]
  },

  // Hành trình theo từng tháng. Sửa lại "text" bằng kỷ niệm thật của hai người nhé.
  journey: [
    {
      date: "01.06.2026",
      title: "Ngày đầu tiên",
      text: "Ngày anh chính thức được nắm tay em. Từ hôm đó, ngày nào của anh cũng có em.",
      photo: "assets/photos/journey-01.jpg"
    },
    {
      date: "Tháng 7",
      title: "Một tháng yêu nhau",
      text: "Những buổi hẹn còn ngại ngùng, những tin nhắn chúc ngủ ngon chưa bao giờ bỏ lỡ.",
      photo: "assets/photos/journey-02.jpg"
    },
    {
      date: "Tháng 8",
      title: "Hiểu nhau thêm một chút",
      text: "Anh học thuộc dần em thích gì, ghét gì, và điều gì làm em cười tít mắt.",
      photo: "assets/photos/journey-03.jpg"
    },
    {
      date: "Tháng 9",
      title: "Những ngày bình yên",
      text: "Những bữa ăn vội, những cơn mưa bất chợt, những cuộc gọi kéo dài tới khuya. Có em là đủ.",
      photo: "assets/photos/journey-04.jpg"
    },
    {
      date: "Tháng 10",
      title: "Vẫn chọn nhau",
      text: "Có lúc giận hờn, có lúc vụng về, nhưng mình vẫn luôn chọn nắm tay nhau đi tiếp.",
      photo: "assets/photos/journey-05.jpg"
    },
    {
      date: "Tháng 11",
      title: "Quen có em bên cạnh",
      text: "Anh nhận ra mình đã quen có em đến mức không tưởng tượng nổi một ngày thiếu em.",
      photo: "assets/photos/journey-06.jpg"
    },
    {
      date: "Tháng 12",
      title: "Khép lại năm 2026",
      text: "Năm 2026 là năm đẹp nhất của anh, vì đó là năm anh có em.",
      photo: "assets/photos/journey-07.jpg"
    },
    {
      date: "01.01.2027",
      title: "Năm mới đầu tiên của chúng mình",
      text: "Tròn 7 tháng yêu nhau, và cũng là cái Tết dương lịch đầu tiên bên nhau. Còn thật nhiều năm mới nữa phía trước.",
      photo: "assets/photos/journey-08.jpg",
      waiting: "Tấm ảnh đầu tiên của năm 2027 đang đợi hai đứa mình. Sau hôm nay, khung ảnh này sẽ không còn trống nữa."
    }
  ],

  // Album ảnh dạng polaroid. Thêm/bớt dòng tuỳ ý.
  // "waiting": khi chưa có file ảnh thì hiện lời nhắn này thay cho ảnh; có ảnh rồi thì ảnh tự hiện.
  photos: [
    { src: "assets/photos/moment-01.jpg", caption: "Nụ cười anh thích nhất" },
    { src: "assets/photos/moment-02.jpg", caption: "Những bữa ăn ngon cùng nhau" },
    { src: "assets/photos/moment-03.jpg", caption: "Đi đâu cũng được, miễn là có em" },
    { src: "assets/photos/moment-04.jpg", caption: "Ngày mình đi chơi xa" },
    { src: "assets/photos/moment-05.jpg", caption: "Em đáng yêu nhất thế giới" },
    { src: "assets/photos/moment-06.jpg", caption: "Hai đứa mình" },
    { src: "assets/photos/moment-07.jpg", caption: "Sinh nhật anh, có em bên cạnh" },
    {
      src: "assets/photos/moment-08.jpg",
      caption: "Giao thừa đầu tiên",
      waiting: "Khung ảnh này đang đợi hai đứa mình. Sau đêm nay, mình sẽ có thêm khoảnh khắc này."
    }
  ],

  promises: [
    "Nói \"anh yêu em\" với em mỗi ngày, kể cả những ngày mình giận nhau.",
    "Luôn lắng nghe em, kể cả khi em chỉ muốn than thở cho nhẹ lòng.",
    "Nắm tay em thật chặt mỗi khi mình đi qua đường.",
    "Đưa em đi ăn thật nhiều món ngon em thích.",
    "Cùng em đi du lịch một chuyến thật xa.",
    "Đón tất cả những cái năm mới sau này cùng em."
  ],

  question: {
    text: "Năm 2027, em có muốn tiếp tục yêu anh không?",
    yes: "Có chứ!",
    no: "Không",
    noTexts: [
      "Không",
      "Chắc chưa?",
      "Nghĩ lại đi mà",
      "Em bấm nhầm rồi",
      "Anh buồn lắm đó",
      "Bấm \"Có\" đi em",
      "Anh dỗi đó nha",
      "Nút này hỏng rồi",
      "Anh mua trà sữa nè",
      "Thương anh đi mà",
      "Đừng làm anh khóc",
      "Nút Có đẹp hơn kìa",
      "Em không bấm được đâu",
      "Anh chờ em nghĩ lại"
    ],
    answerTitle: "Anh biết mà!",
    answerText: "Cảm ơn em đã đến bên anh. Hẹn em ở tất cả những cái năm mới sau nữa nhé. Anh yêu em nhiều lắm!"
  }
};
