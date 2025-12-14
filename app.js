// ============================================
// BƯỚC 2: KHAI BÁO MẢNG CARDS
// ============================================
// Tạo mảng cards chứa thông tin về tên và ảnh của từng card
// Mỗi card là một object có 2 thuộc tính: name (tên) và img (đường dẫn ảnh)
// Mỗi card được lặp lại 2 lần để tạo thành các cặp (tổng cộng 12 cards = 6 cặp)
const cards = [
  // Cặp 1: Pizza
  {
    name: "pizza",
    img: "images/pizza.png",
  },
  // Cặp 2: Burger
  {
    name: "burger",
    img: "images/cheeseburger.png",
  },
  // Cặp 3: Hotdog
  {
    name: "hotdog",
    img: "images/hotdog.png",
  },
  // Cặp 4: Ice cream
  {
    name: "icecream",
    img: "images/icecream.png",
  },
  // Cặp 5: Milkshake
  {
    name: "milkshake",
    img: "images/milkshake.png",
  },
  // Cặp 6: Fries
  {
    name: "fries",
    img: "images/fries.png",
  },

  // Lặp lại các card để tạo thành cặp (mỗi card xuất hiện 2 lần)
  {
    name: "pizza",
    img: "images/pizza.png",
  },
  // Cặp 2: Burger
  {
    name: "burger",
    img: "images/cheeseburger.png",
  },
  // Cặp 3: Hotdog
  {
    name: "hotdog",
    img: "images/hotdog.png",
  },
  // Cặp 4: Ice cream
  {
    name: "icecream",
    img: "images/icecream.png",
  },
  // Cặp 5: Milkshake
  {
    name: "milkshake",
    img: "images/milkshake.png",
  },
  // Cặp 6: Fries
  {
    name: "fries",
    img: "images/fries.png",
  },
];

// Tạo biến cardArray để giữ tương thích với code hiện tại
const cardArray = cards;

// ============================================
// LẤY CÁC PHẦN TỬ DOM CẦN THIẾT
// ============================================
// Lấy phần tử grid (lưới) từ HTML để hiển thị các card
const grid = document.getElementById("game-grid");
// Lấy phần tử hiển thị kết quả điểm số từ HTML
const resultDisplay = document.getElementById("result");

// ============================================
// KHAI BÁO CÁC BIẾN ĐỂ QUẢN LÝ TRẠNG THÁI GAME
// ============================================
// Mảng lưu tên của 2 card đang được chọn (để so sánh)
let cardsChosen = [];
// Mảng lưu ID (vị trí) của 2 card đang được chọn
let cardsChosenIds = [];
// Mảng lưu các cặp card đã được tìm thấy (đã match)
let cardsWon = [];
// Biến lưu điểm số của người chơi
let score = 0;

// ============================================
// BƯỚC 3: SẮP XẾP NGẪU NHIÊN MẢNG CARDS
// ============================================
// Sử dụng hàm .sort() kết hợp với Math.random() để xáo trộn thứ tự các card
// Cách hoạt động: 
// - Math.random() trả về số ngẫu nhiên từ 0 đến 1
// - 0.5 - Math.random() sẽ trả về số âm hoặc dương ngẫu nhiên
// - Hàm sort() sẽ sắp xếp lại mảng dựa trên giá trị này, tạo ra thứ tự ngẫu nhiên
cardArray.sort(() => 0.5 - Math.random());

// ============================================
// BƯỚC 4: TẠO HÀM HIỂN THỊ CARDS LÊN GIAO DIỆN
// ============================================
// Hàm này sử dụng vòng lặp để tạo và hiển thị tất cả các card lên màn hình
function createBoard() {
  // Duyệt qua từng phần tử trong mảng cardArray
  for (let i = 0; i < cardArray.length; i++) {
    // Tạo một thẻ <div> mới để làm card
    const card = document.createElement("div");
    // Thêm class "card" vào div để áp dụng CSS
    card.classList.add("card");

    // Tạo thẻ <img> để hiển thị hình ảnh của card
    const cardImage = document.createElement("img");
    // Gán đường dẫn ảnh từ mảng cardArray vào thuộc tính src của img
    cardImage.setAttribute("src", cardArray[i].img);

    // Gán thuộc tính data-id để đánh dấu vị trí của card trong mảng
    // Giúp xác định card nào đang được click
    card.setAttribute("data-id", i);

    // Thêm event listener để lắng nghe sự kiện click vào card
    // Khi click, hàm flipCard sẽ được gọi
    card.addEventListener("click", flipCard);

    // Thêm hình ảnh vào trong card
    card.appendChild(cardImage);
    // Thêm card vào trong grid để hiển thị lên màn hình
    grid.appendChild(card);
  }
}
// ============================================
// BƯỚC 5: HÀM XỬ LÝ KHI CLICK VÀO CARD
// ============================================
// Hàm này được gọi mỗi khi người chơi click vào một card
function flipCard() {
  // Lấy ID (vị trí) của card vừa được click từ thuộc tính data-id
  const cardId = this.getAttribute("data-id");

  // Kiểm tra điều kiện: nếu card đã được match hoặc đã được chọn rồi thì không làm gì
  // - this.classList.contains("match"): card đã được tìm thấy cặp
  // - cardsChosenIds.includes(cardId): card đang nằm trong 2 card đang được chọn
  if (this.classList.contains("match") || cardsChosenIds.includes(cardId)) {
    return; // Thoát khỏi hàm, không thực hiện gì thêm
  }

  // Lưu tên của card vừa click vào mảng cardsChosen (để so sánh sau)
  cardsChosen.push(cardArray[cardId].name);
  // Lưu ID của card vừa click vào mảng cardsChosenIds (để thao tác với DOM sau)
  cardsChosenIds.push(cardId);

  // Thêm class "flipped" vào card để hiển thị hình ảnh (lật card lên)
  this.classList.add("flipped");

  // Kiểm tra nếu đã chọn đủ 2 card
  if (cardsChosen.length === 2) {
    // BƯỚC 6: Sử dụng setInterval để tạo delay trước khi kiểm tra match
    // (Theo yêu cầu đề bài: "Khi người dùng click vào card thứ 2 dùng hàm setInterval để delay")
    let delayCount = 0; // Biến đếm số lần setInterval chạy
    // Tạo interval chạy mỗi 500ms (0.5 giây)
    const intervalId = setInterval(() => {
      delayCount++; // Tăng biến đếm
      // Sau 1 lần chạy (500ms), dừng interval và gọi hàm kiểm tra
      if (delayCount >= 1) {
        clearInterval(intervalId); // Dừng interval
        checkForMatch(); // Gọi hàm kiểm tra xem 2 card có giống nhau không
      }
    }, 500); // Delay 500ms
  }
}
// ============================================
// BƯỚC 5 (tiếp): HÀM KIỂM TRA 2 CARD CÓ GIỐNG NHAU KHÔNG
// ============================================
// Hàm này được gọi sau khi người chơi đã chọn 2 card
function checkForMatch() {
  // Lấy tất cả các card đang có trên màn hình
  const cards = document.querySelectorAll(".card");
  // Lấy ID của card thứ nhất đã chọn
  const optionOneId = cardsChosenIds[0];
  // Lấy ID của card thứ hai đã chọn
  const optionTwoId = cardsChosenIds[1];

  // So sánh tên của 2 card đã chọn
  if (cardsChosen[0] === cardsChosen[1]) {
    // TRƯỜNG HỢP: 2 card GIỐNG NHAU (tìm thấy cặp)
    
    // Hiển thị thông báo chúc mừng
    alert("Chúc mừng! Bạn đã tìm thấy một cặp!");
    
    // Ẩn 2 card khi match (theo yêu cầu đề bài: "ẩn 2 card đó đi")
    cards[optionOneId].style.display = "none";
    cards[optionTwoId].style.display = "none";
    
    // Thêm class "match" vào 2 card để đánh dấu đã được tìm thấy
    cards[optionOneId].classList.add("match");
    cards[optionTwoId].classList.add("match");

    // Xóa event listener để không thể click vào 2 card này nữa
    cards[optionOneId].removeEventListener("click", flipCard);
    cards[optionTwoId].removeEventListener("click", flipCard);

    // Lưu cặp card đã tìm thấy vào mảng cardsWon
    cardsWon.push(cardsChosen);
    // Tăng điểm số lên 1
    score++;
  } else {
    // TRƯỜNG HỢP: 2 card KHÔNG GIỐNG NHAU
    
    // Xóa class "flipped" để lật úp 2 card lại (ẩn hình ảnh)
    cards[optionOneId].classList.remove("flipped");
    cards[optionTwoId].classList.remove("flipped");

    // Hiển thị thông báo thử lại (theo yêu cầu: "nếu không giống thì hiển thị thông báo")
    alert("Rất tiếc, hãy thử lại!");
  }

  // Cập nhật điểm số hiển thị trên màn hình
  resultDisplay.textContent = score;
  
  // Reset mảng cardsChosen và cardsChosenIds để chuẩn bị cho lần chọn tiếp theo
  cardsChosen = [];
  cardsChosenIds = [];
  
  // Kiểm tra điều kiện thắng: nếu số cặp đã tìm thấy = số cặp tổng cộng
  // (cardArray.length / 2 vì mỗi cặp có 2 card)
  if (cardsWon.length === cardArray.length / 2) {
    // Hiển thị thông báo chiến thắng
    resultDisplay.textContent = " Bạn đã thắng! Chơi lại?";
  }
}

// ============================================
// KHỞI TẠO GAME
// ============================================
// Gọi hàm createBoard() để tạo và hiển thị các card lên màn hình khi trang web được tải
createBoard();
