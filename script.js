// Lời nhạc không dấu của bạn, mỗi chuỗi là một dòng hoặc một cụm từ
const lyrics = [
    "Co phai vi anh",
    "Van thuong vo y",
    "Chang suy nghi",
    "Vai lan khien em u sau",
    "Co phai vi anh",
    "Trot vai cau noi",
    "Cham vao noi niem dau",
    "Ma nguoi luon chon giau",
    "Vai cau noi",
    "Co khien nguoi thay doi?",
    "Co khien bo moi",
    "Am em?",
    "Nay chi con",
    "Trong noi nho"
];

const lyricsDisplay = document.getElementById('lyrics-display');
let currentLyricIndex = 0;

// Thời gian hiển thị mỗi dòng (tính bằng mili giây)
// Bạn phải tự điều chỉnh các giá trị này để khớp với nhịp điệu của bài nhạc
const timings = [
    1500, // Co phai vi anh
    1000, // Van thuong vo y
    1000, // Chang suy nghi
    2000, // Vai lan khien em u sau
    2000, // Co phai vi anh
    1500, // Trot vai cau noi
    2000, // Cham vao noi niem dau
    2500, // Ma nguoi luon chon giau
    1500, // Vai cau noi
    2500, // Co khien nguoi thay doi?
    1500, // Co khien bo moi
    1000, // Am em?
    1000, // Nay chi con
    3000  // Trong noi nho
];

function showNextLyric() {
    // Nếu đã hết lời nhạc, dừng lại
    if (currentLyricIndex >= lyrics.length) {
        lyricsDisplay.textContent = "";
        return;
    }

    // Hiển thị dòng lời nhạc hiện tại
    lyricsDisplay.textContent = lyrics[currentLyricIndex];

    // Lấy thời gian hiển thị của dòng tiếp theo
    const nextTiming = timings[currentLyricIndex];
    currentLyricIndex++;

    // Thiết lập hẹn giờ để hiển thị dòng tiếp theo
    setTimeout(showNextLyric, nextTiming);
}

// Bắt đầu hiển thị lời nhạc sau 1 giây
setTimeout(showNextLyric, 1000);
