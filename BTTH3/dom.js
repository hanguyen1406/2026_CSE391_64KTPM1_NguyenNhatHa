// ----- HOẠT ĐỘNG 3 -----

const statusEl = document.getElementById("status");
const btnHello = document.getElementById("btnHello");
const btnRed = document.getElementById("btnRed");

const nameInput = document.getElementById("nameInput");
const greeting = document.getElementById("greeting");
const runBtn = document.getElementById("runBtn");
const welcome = document.getElementById("welcome");


runBtn.addEventListener("click", function () {
    welcome.textContent = "Bạn đã chạy JavaScript! Hãy mở DevTools (F12) -> Console tab để xem log nhé.";
    welcome.style.color = "green";
    welcome.style.fontWeight = "bold";
});

btnHello.addEventListener("click", function () {
    statusEl.textContent = "Xin chào! Đây là nội dung được thay đổi bằng JavaScript.";
    statusEl.style.color = "blue";
});

btnRed.addEventListener("click", function () {
    document.body.style.backgroundColor = "red";
    // document.body.style.backgroundColor = "lightblue";
});

nameInput.addEventListener("input", function () {
    const value = nameInput.value;
    if (value.trim() !== "") {
        greeting.textContent = "Xin chào, " + value + "!";
    } else {
        greeting.textContent = "";
    }
});
