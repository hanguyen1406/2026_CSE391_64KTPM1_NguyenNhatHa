
## BTTH03: JS nền tảng, DOM & Sự kiện

**Đối tượng:** Sinh viên chưa học lý thuyết JavaScript

---

## 1. MỤC TIÊU HỌC TẬP

Sau buổi lab, sinh viên có thể:

- Mô tả được JavaScript là gì, chạy ở đâu, khác HTML/CSS ở điểm nào.
- Viết được các đoạn JS đơn giản với:
  - Biến, kiểu dữ liệu cơ bản (number, string, boolean),
  - Cú pháp lệnh, toán tử đơn giản,
  - Cấu trúc điều khiển if/else, vòng lặp đơn giản,
  - Hàm (function) có tham số và giá trị trả về.
- Thao tác được với DOM:
  - Lấy phần tử bằng `document.getElementById`,
  - Thay đổi nội dung văn bản, kiểu dáng (style),
  - Lắng nghe và xử lý một số sự kiện cơ bản: `click`, `input`.
- Nhận biết jQuery là một thư viện hỗ trợ thao tác DOM/sự kiện (ở mức nhận diện, chưa cần sử dụng thành thạo).

---

## 2. CẤU TRÚC THỜI GIAN BUỔI LAB
- 03 tiết thực hành.

---

## 3. HOẠT ĐỘNG 1 (45’): GIỚI THIỆU JS & CÚ PHÁP CƠ BẢN

### 3.1. Chuẩn bị file HTML & JS

Tạo file `lab-js-basic.html`:

```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Lab JS Cơ bản</title>
</head>
<body>
  <h1>Khám phá JavaScript</h1>
  <p id="welcome">Chưa có JavaScript...</p>
  <button id="runBtn">Nhấn để chạy JS</button>

  <script src="main.js"></script>
</body>
</html>
```

Tạo file `main.js`:

```js
console.log("Hello from JavaScript!");
```


---

### 3.2. Nhiệm vụ cho sinh viên

#### Bước 1: Mở file \& Quan sát bằng Console

1. Mở `lab-js-basic.html` trong trình duyệt (Chrome/Edge/…).
2. Mở DevTools → tab **Console**.
3. Quan sát thông báo xuất hiện.

```markdown
> Câu hỏi:
> - Em thấy dòng thông báo nào trong console?
>   - Trả lời: Em thấy dòng chữ "Hello from JavaScript!".
> - Điều này cho em biết JavaScript đang làm gì khi trang web được tải?
>   - Trả lời: JavaScript đang được trình duyệt thực thi trực tiếp ngay khi trình duyệt đọc tới thẻ `<script>`, trước khi người dùng kịp tương tác.
```

---

#### Bước 2:  “JavaScript là gì?” (Tra cứu nhanh)
```markdown
> a) JavaScript chạy ở đâu? (Trình duyệt / Server / Cả hai?)
> **Trả lời:** Cả hai (Trình duyệt và Server thông qua môi trường như Node.js).
>
> b) HTML, CSS, JavaScript mỗi phần chịu trách nhiệm chính về điều gì?
>
> - HTML: Xây dựng cấu trúc và nội dung cơ bản của trang web.
> - CSS: Định dạng kiểu dáng, màu sắc và bố cục (giao diện) của trang web.
> - JavaScript: Tạo ra các hành vi tương tác và xử lý logic trên trang web.
```

---

#### Bước 3: Thử nghiệm biến \& kiểu dữ liệu trong Console

Trong tab Console, gõ từng dòng sau và ghi lại kết quả:

```js
let age = 20;
const name = "An";
let isStudent = true;

typeof age;
typeof name;
typeof isStudent;

1 + 2 * 3;
"Hello " + "world";
```

```markdown
> Câu hỏi:
> - Kết quả `typeof age` là gì? -> `number`
> - Kết quả `typeof name` là gì? -> `string`
> - Kết quả `typeof isStudent` là gì? -> `boolean`
> - Em hãy tự mô tả ngắn gọn:
>   - `number` là: kiểu dữ liệu số, dùng để tính toán (như số nguyên, số thập phân).
>   - `string` là: kiểu chuỗi văn bản, chứa các ký tự nằm trong dấu nháy `""` hoặc `''`.
>   - `boolean` là: kiểu luận lý, chỉ chứa đúng 2 giá trị `true` (đúng) hoặc `false` (sai).
```

---

#### Bước 4: Viết đoạn script tính tuổi

Mở file `main.js`, viết thêm:

```js
let name = "An";
let yearOfBirth = 2005;
let currentYear = 2026;
let age = currentYear - yearOfBirth;

console.log("Xin chào, mình là " + name + ", năm nay mình " + age + " tuổi.");
```

Sau đó:

1. Đổi giá trị `name`, `yearOfBirth` thành thông tin của chính em.
2. Reload trang \& quan sát console.

```markdown
> Câu hỏi:
> - Dòng log hiển thị gì sau khi em sửa thông tin?
>   - Trả lời: Ví dụ hiển thị "Xin chào, mình là An, năm nay mình 21 tuổi." (tùy thông tin cá nhân).
> - Nếu em quên dấu `;` hoặc quên dấu `+`, điều gì xảy ra? Trình duyệt báo lỗi thế nào?
>   - Trả lời: Nếu quên `;`, phần lớn trường hợp trình duyệt tự sửa ngầm (JS Automatic Semicolon Insertion). Nếu quên dấu `+`, Console sẽ báo lỗi cú pháp kiểu màu đỏ (SyntaxError), chương trình sẽ ngừng chạy.
```

---

#### Bước 5: Phản tư nhanh (Reflection)

```markdown
> Trả lời:
> - Điều thú vị nhất em vừa khám phá được về console là gì?
>   - Console cho phép ta viết và test code trực tiếp luôn trên trình duyệt mà không cần phải gõ trong IDE rồi mới tải lại file.
> - Em gặp lỗi cú pháp nào? Em đã xử lý bằng cách nào (tự sửa, hỏi bạn, đọc lỗi, tìm Google, …)?
>   - Lỗi quên đóng dấu nháy kép `"` hoặc quên dấu `+`. Xử lý bằng cách bấm vào dòng code lỗi trên Console để xem lại chính xác vị trí bị lỗi ở đâu, sau đó về IDE sửa lại.
```

---

## 4. HOẠT ĐỘNG 2 (40’): CẤU TRÚC ĐIỀU KHIỂN \& HÀM

### 4.1. Chuẩn bị file logic (hoặc viết tiếp trong main.js)

Ví dụ đoạn mã:

```js
// TODO: Đổi giá trị score và quan sát kết quả
let score = 7.5;

// TODO: Dự đoán điều kiện if/else đang làm gì, rồi chạy thử
if (score >= 8) {
  console.log("Giỏi");
} else if (score >= 6.5) {
  console.log("Khá");
} else if (score >= 5) {
  console.log("Trung bình");
} else {
  console.log("Yếu");
}

// TODO: Viết hàm tính điểm trung bình 3 môn
function tinhDiemTrungBinh(m1, m2, m3) {
  let avg = (m1 + m2 + m3) / 3;
  return avg;
}

// Gợi ý dùng thử hàm trong console:
// tinhDiemTrungBinh(8, 7, 9);
```


---

### 4.2. Nhiệm vụ cho sinh viên

#### Bước 1: Đoán trước – chạy sau

```markdown
> a) Nếu `score = 9`, em dự đoán console sẽ in: "Giỏi"
> b) Nếu `score = 6`, em dự đoán console sẽ in: "Trung bình"

Sau đó:

1. Thay `score = 9`, reload trang hoặc chạy file và kiểm tra console.
2. Thay `score = 6`, kiểm tra lại.

> So sánh dự đoán và kết quả thực tế:
> - Trường hợp `score = 9`: Dự đoán vs Thực tế: Khớp hoàn toàn.
> - Trường hợp `score = 6`: Dự đoán vs Thực tế: Khớp hoàn toàn.
```

---

#### Bước 2: Mô tả lại if/else bằng lời

```markdown
> - Khi nào chương trình in `"Giỏi"`?
>   - Trả lời: Khi biến `score` có giá trị lớn hơn hoặc bằng 8.
> - Khi nào chương trình in `"Yếu"`?
>   - Trả lời: Khi điểm không lọt vào bất kì điều kiện `if/else if` nào ở trên, tức là `score < 5`.
> - Em hãy mô tả cấu trúc `if/else` bằng lời của em (có thể ví von “ngã rẽ” trong đời sống):
>   - Trả lời: Giống như các ngã rẽ khi trời mưa. NẾU (if) trời đang mưa to, tôi lấy ô tô. NẾU KHÔNG CŨNG NẾU (else if) chỉ mưa phùn, tôi lấy áo mưa. CÒN LẠI (else) tức là trời tạnh ráo thì đi xe máy bình thường. Hệ thống sẽ kiểm tra tuần tự từ trên xuống dưới, đúng ở đâu thì rẻ vào đó và bỏ qua cái dưới.
```

---

#### Bước 3: Làm việc với hàm

1. Mở Console, gọi hàm:

tinhDiemTrungBinh(8, 7, 9);



> Em ghi lại giá trị hàm trả về: 8

2. Viết thêm hàm `xepLoai(avg)` trong file JS:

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


3. Gọi thử trong console:
```js
let avg = tinhDiemTrungBinh(8, 7, 9);
let loai = xepLoai(avg);
console.log("Điểm TB:", avg, " - Xếp loại:", loai);
```

```markdown
> Câu hỏi:
> - Một hàm gồm những phần chính nào?
>   - Tên hàm: Tên định danh dùng để gọi và thực thi khối lệnh của hàm.
>   - Tham số (parameters): Các biến nhận giá trị đầu vào được đặt trong cặp ngoặc đơn `()`.
>   - Thân hàm (body): Khối lệnh nằm trong cặp ngoặc nhọn `{}` chứa logic xử lý.
>   - Giá trị trả về (return): Kết quả mà hàm gửi lại sau khi thực hiện xong qua từ khóa `return`.
> - Ưu điểm của việc dùng hàm thay vì lặp lại cùng một đoạn code nhiều lần là gì?
>   - Giúp tái sử dụng mã nguồn, dễ dàng bảo trì, giảm thiểu sai sót và làm cho code gọn gàng, dễ đọc hơn.
```
---

#### Bước 4: Mở rộng nhỏ (tuỳ chọn)

Viết hàm `kiemTraTuoi(age)`:

```js
function kiemTraTuoi(age) {
  // TODO:
  // Nếu age >= 18 -> console.log("Đủ 18 tuổi");
  // Ngược lại -> console.log("Chưa đủ 18 tuổi");
}
```

Gọi thử: `kiemTraTuoi(16);`, `kiemTraTuoi(20);`.

---

#### Bước 5: Phản tư
```markdown
> Trả lời:
> - Phần khó hiểu nhất thường là việc xác định điều kiện logic trong `if/else` lồng nhau hoặc cách truyền tham số và nhận giá trị trả về từ hàm.
> - Em đã vượt qua bằng cách thử thay đổi các giá trị đầu vào, sử dụng `console.log` để kiểm tra luồng chạy của code và tham khảo thêm các ví dụ trên W3Schools.
```

---

## 5. HOẠT ĐỘNG 3 (40’): THAO TÁC DOM \& SỰ KIỆN

### 5.1. Chuẩn bị HTML

Thêm vào trang (hoặc tạo file mới):

```html
<section>
  <h2>DOM & Sự kiện</h2>
  <p id="status">Chưa có tương tác...</p>

  <button id="btnHello">Chào</button>
  <button id="btnRed">Đổi màu nền thành đỏ</button>

  <div style="margin-top: 20px;">
    <label>Nhập tên: </label>
    <input id="nameInput" type="text" />
    <p id="greeting"></p>
  </div>
</section>

<script src="dom.js"></script>
```

Tạo file `dom.js`:

```js
const statusEl = document.getElementById("status");
const btnHello = document.getElementById("btnHello");

btnHello.addEventListener("click", function () {
  statusEl.textContent = "Xin chào! Đây là nội dung được thay đổi bằng JavaScript.";
});
```


---

### 5.2. Nhiệm vụ cho sinh viên

#### Bước 1: Đọc \& giải thích

```markdown
> Câu hỏi:
> - `document.getElementById("status")` đang làm gì?
>   - Trả lời: Tìm và chọn phần tử HTML có thuộc tính `id` là `"status"` để JavaScript có thể thao tác với nó.
> - Sự kiện `"click"` xảy ra khi nào?
>   - Trả lời: Xảy ra khi người dùng nhấn chuột (hoặc chạm trên màn hình cảm ứng) vào phần tử được gán sự kiện (ở đây là nút `btnHello`).
> - Trong đoạn code trên, khi nhấn nút `btnHello`, điều gì thay đổi trên trang?
>   - Trả lời: Nội dung văn bản của phần tử có id `"status"` sẽ được thay đổi thành: "Xin chào! Đây là nội dung được thay đổi bằng JavaScript."
```
---

#### Bước 2: Thử nghiệm nút đổi màu nền

Hoàn thiện code:

```js
const btnRed = document.getElementById("btnRed");

btnRed.addEventListener("click", function () {
  // TODO: Đổi màu nền trang thành đỏ
  document.body.style.backgroundColor = "red";
});
```

```markdown
> - Em có thể đổi sang màu khác (vd. `lightblue`) không? Hãy thử.
> - Em hãy ghi lại 1 ví dụ khác mà JavaScript có thể làm với `document.body.style`.
> Trả lời:
> - Có, em có thể đổi sang màu khác bằng cách thay đổi giá trị chuỗi, ví dụ: `document.body.style.backgroundColor = "lightblue";`.
> - Ví dụ khác: `document.body.style.fontSize = "20px";` (thay đổi kích thước phông chữ của toàn bộ trang).
```

---

#### Bước 3: Xử lý sự kiện input – gõ tên, hiện lời chào

Hoàn thiện code:

```js
const nameInput = document.getElementById("nameInput");
const greeting = document.getElementById("greeting");

nameInput.addEventListener("input", function () {
  const value = nameInput.value;
  greeting.textContent = "Xin chào, " + value + "!";
});
```

```markdown
> Câu hỏi:
> - Sự kiện `"input"` khác gì so với `"click"`?
>   - Trả lời: Sự kiện `"input"` xảy ra ngay khi giá trị của phần tử thay đổi (mỗi khi gõ phím), còn `"click"` chỉ xảy ra khi người dùng nhấn chuột vào phần tử.
> - Khi em xoá hết nội dung ô input, dòng `greeting` hiển thị gì?
>   - Trả lời: Hiển thị "Xin chào, !".
```
---

#### Bước 4: Liên hệ khái niệm DOM

> DOM (Document Object Model) là mô hình biểu diễn trang HTML dưới dạng một **cây các đối tượng** mà JavaScript có thể truy cập và thay đổi.
>
```markdown
> Em hãy:
- Tự mô tả DOM bằng lời của em: DOM là một giao diện lập trình cho phép JavaScript truy cập và thay đổi cấu trúc, nội dung, và định dạng của tài liệu HTML dưới dạng một cây đối tượng.
- Nêu 1 ví dụ “thao tác DOM” trong bài: `document.body.style.backgroundColor = "red";`
```
---

#### Bước 5: Ảnh kết quả

Hãy chụp các ảnh màn hình:

1. Khi vừa tải trang (chưa tương tác).
2. Sau khi nhấn “Chào”.
3. Sau khi đổi nền sang màu đỏ.
4. Khi gõ tên và nhìn thấy lời chào xuất hiện.

*(Ảnh có thể được yêu cầu nộp cùng bài hoặc dán vào báo cáo)*

---

## 6. KẾT THÚC (15’): GIỚI THIỆU JQUERY \& PHẢN TƯ

### 6.1. Nhìn nhanh jQuery (so sánh với JS thuần)

Ví dụ:

```js
// JS thuần
document.getElementById("btnHello").addEventListener("click", function () {
  alert("Hello from JS!");
});

// jQuery (giả sử đã import jQuery)
$("#btnHello").on("click", function () {
  alert("Hello from jQuery!");
});
```

> Câu hỏi:
> - Điểm giống nhau về chức năng giữa 2 đoạn code trên là gì?
đều là khi nhấn nút thì hiện ra thông báo
> - Điểm khác nhau về cú pháp là gì (`document.getElementById` vs `$("#id")`, `addEventListener` vs `.on`)?
- `document.getElementById` là cú pháp JavaScript thuần (Vanilla JS) dài dòng hơn, trong khi `$("#id")` là cú pháp của jQuery sử dụng bộ chọn giống CSS, ngắn gọn và dễ viết hơn.
- `addEventListener` là phương thức tiêu chuẩn của trình duyệt để gán sự kiện, còn `.on` là phương thức của jQuery giúp tối giản code và hỗ trợ xử lý sự kiện linh hoạt hơn (như event delegation).

```markdown
>   1. Đơn giản hóa việc thao tác với DOM, xử lý sự kiện và tạo hiệu ứng trên trang web một cách nhanh chóng.
>   2. Cung cấp cú pháp ngắn gọn, dễ học và giải quyết các vấn đề tương thích giữa các trình duyệt khác nhau.
```

---

### 6.2. Tự đánh giá \& định hướng

> 1. Sau buổi lab, em tò mò nhất về phần nào của JavaScript/DOM?
chắc sẽ là phần chỉnh value của các thuộc tính element
> 2. Em muốn tự làm thêm tính năng gì trên trang web (vd: bộ đếm, đổi theme, pop-up, mini game, …)?
chắc sẽ là bộ đếm
> 3. Em đánh giá mức độ hiểu của mình về:
>    - Biến \& kiểu dữ liệu: [ ] Chưa hiểu  [x] Tạm ổn  [ ] Khá rõ
>    - If/else \& hàm:       [ ] Chưa hiểu  [x] Tạm ổn  [ ] Khá rõ
>    - DOM \& sự kiện:       [ ] Chưa hiểu  [x] Tạm ổn  [ ] Khá rõ

---

## 7. GHI CHÚ CHO GIẢNG VIÊN (NỘI BỘ)

- Có thể cho SV làm theo cặp/nhóm 2–3 để hỗ trợ nhau thử nghiệm, đọc lỗi, tra cứu.
- Tùy thời lượng thực tế, có thể:
    - Giảm bớt phần mở rộng (hàm `kiemTraTuoi`, tuỳ biến thêm hiệu ứng).
    - Hoặc tăng thêm bài tập DOM (ẩn/hiện một khối, đếm số lần click, v.v.).
- Phiếu học tập tiếp theo có thể chi tiết hóa từng hoạt động thành form trả lời, chỗ dán ảnh, và câu hỏi mini test trắc nghiệm.

```

---```

