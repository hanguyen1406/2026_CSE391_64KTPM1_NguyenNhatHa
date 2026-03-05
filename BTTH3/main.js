console.log("Hello from JavaScript!");

// ----- HOẠT ĐỘNG 1 -----

// Bước 3: Thử nghiệm biến & kiểu dữ liệu
let age = 20;
const name = "An";
let isStudent = true;

console.log("typeof age:", typeof age);        
console.log("typeof name:", typeof name);          
console.log("typeof isStudent:", typeof isStudent); 

console.log("1 + 2 * 3 = ", 1 + 2 * 3);           
console.log('"Hello " + "world" = ', "Hello " + "world"); 

// Bước 4: Viết đoạn script tính tuổi (đã thay bằng thông tin cá nhân)
let studentName = "Nguyễn Nhật Hà";
let yearOfBirth = 2004; 
let currentYear = 2026;
let calculatedAge = currentYear - yearOfBirth;

console.log("Xin chào, mình là " + studentName + ", năm nay mình " + calculatedAge + " tuổi.");


// ----- HOẠT ĐỘNG 2 -----

// Bước 1: Điều kiện if/else
let score = 7.5;
console.log("\n=== Kiểm tra điểm số: " + score + " ===");

if (score >= 8) {
    console.log("Giỏi");
} else if (score >= 6.5) {
    console.log("Khá");
} else if (score >= 5) {
    console.log("Trung bình");
} else {
    console.log("Yếu");
}

// Bước 3: Viết hàm tính điểm trung bình
function tinhDiemTrungBinh(m1, m2, m3) {
    let avg = (m1 + m2 + m3) / 3;
    return avg;
}

// Hàm Xếp Loại
function xepLoai(avg) {
    if (avg >= 8) {
        return "Giỏi";
    } else if (avg >= 6.5) {
        return "Khá";
    } else if (avg >= 5) {
        return "Trung bình";
    } else {
        return "Yếu";
    }
}

// Gọi thử hàm
let myAvg = tinhDiemTrungBinh(8, 7, 9);
let myRank = xepLoai(myAvg);
console.log("Điểm TB: " + myAvg + " - Xếp loại: " + myRank);


// Bước 4: Viết hàm kiemTraTuoi(age)
function kiemTraTuoi(age) {
    if (age >= 18) {
        console.log("Đủ 18 tuổi");
    } else {
        console.log("Chưa đủ 18 tuổi");
    }
}

console.log("\n=== Kiểm tra tuổi ===");
kiemTraTuoi(16);
kiemTraTuoi(20);
