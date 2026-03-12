const form = document.getElementById("registerForm");
const successMessage = document.getElementById("successMessage");

const fullnameEl = document.getElementById("fullname");
const passwordEl = document.getElementById("password");
const confirmPasswordEl = document.getElementById("confirmPassword");

const nameCharCount = document.getElementById("nameCharCount");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const togglePassBtn = document.getElementById("togglePasswordBtn");
const toggleConfPassBtn = document.getElementById("toggleConfirmPasswordBtn");

const fullnameError = document.getElementById("fullnameError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

const MAX_NAME_LEN = 50;

function showErr(inputEl, baseId, msg) {
  const errEl = document.getElementById(baseId + "Error");
  errEl.textContent = msg;
  errEl.style.display = "block";
  inputEl.classList.remove("is-valid");
  inputEl.classList.add("is-invalid");
}

function clearErr(inputEl, baseId) {
  const errEl = document.getElementById(baseId + "Error");
  errEl.textContent = "";
  errEl.style.display = "none";

  if (inputEl.value.trim() !== "") {
    inputEl.classList.remove("is-invalid");
    inputEl.classList.add("is-valid");
  } else {
    inputEl.classList.remove("is-invalid", "is-valid");
  }
}

fullnameEl.addEventListener("input", function () {
  clearErr(fullnameEl, "fullname");

  let val = fullnameEl.value;

  nameCharCount.textContent = `${val.length}/${MAX_NAME_LEN}`;

  if (val.length > MAX_NAME_LEN) {
    nameCharCount.classList.add("limit-reached");
    showErr(
      fullnameEl,
      "fullname",
      `Họ tên không được vượt quá ${MAX_NAME_LEN} ký tự.`,
    );
  } else {
    nameCharCount.classList.remove("limit-reached");
  }
});

function valFullname() {
  const val = fullnameEl.value.trim();
  if (val === "") {
    showErr(fullnameEl, "fullname", "Họ tên là bắt buộc.");
    return false;
  }
  if (val.length > MAX_NAME_LEN) {
    showErr(fullnameEl, "fullname", `Quá ${MAX_NAME_LEN} ký tự.`);
    return false;
  }
  clearErr(fullnameEl, "fullname");
  return true;
}

function attachToggle(btn, inputTarget) {
  btn.addEventListener("click", function () {
    if (inputTarget.type === "password") {
      inputTarget.type = "text";
      btn.textContent = "🙈";
    } else {
      inputTarget.type = "password";
      btn.textContent = "👁️";
    }
  });
}
attachToggle(togglePassBtn, passwordEl);
attachToggle(toggleConfPassBtn, confirmPasswordEl);

passwordEl.addEventListener("input", function () {
  clearErr(passwordEl, "password");

  const val = passwordEl.value;

  strengthBar.className = "strength-bar";

  if (val.length === 0) {
    strengthText.textContent = "Độ mạnh: Chưa nhập";
  } else if (val.length < 6) {
    strengthBar.classList.add("strength-weak");
    strengthText.textContent = "Độ mạnh: Yếu ❌";
    strengthText.style.color = "#ff4757";
  } else {
    const hasUpper = /[A-Z]/.test(val);
    const hasLower = /[a-z]/.test(val);
    const hasNumber = /[0-9]/.test(val);

    if (val.length >= 8 && hasUpper && hasLower && hasNumber) {
      strengthBar.classList.add("strength-strong");
      strengthText.textContent = "Độ mạnh: Rất Mạnh ✅";
      strengthText.style.color = "#2ed573";
    } else {
      strengthBar.classList.add("strength-medium");
      strengthText.textContent = "Độ mạnh: Trung Bình ⚠️";
      strengthText.style.color = "#ffa502";
    }
  }
});

function valPassword() {
  const val = passwordEl.value;
  const regexFull = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  if (val === "") {
    showErr(passwordEl, "password", "Mật khẩu không được để trống.");
    return false;
  } else if (!regexFull.test(val)) {
    showErr(
      passwordEl,
      "password",
      "Mật khẩu chưa đủ MẠNH (Cần 8 ký tự, 1 HOA, 1 thường, 1 số).",
    );
    return false;
  }
  clearErr(passwordEl, "password");
  return true;
}

confirmPasswordEl.addEventListener("input", function () {
  clearErr(confirmPasswordEl, "confirmPassword");
});

function valConfirmPassword() {
  const val = confirmPasswordEl.value;
  if (val === "") {
    showErr(
      confirmPasswordEl,
      "confirmPassword",
      "Vui lòng nhập lại mật khẩu.",
    );
    return false;
  } else if (val !== passwordEl.value) {
    showErr(confirmPasswordEl, "confirmPassword", "Mật khẩu không khớp.");
    return false;
  }
  clearErr(confirmPasswordEl, "confirmPassword");
  return true;
}

fullnameEl.addEventListener("blur", valFullname);
passwordEl.addEventListener("blur", valPassword);
confirmPasswordEl.addEventListener("blur", valConfirmPassword);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isV1 = valFullname();
  let isV2 = valPassword();
  let isV3 = valConfirmPassword();

  if (isV1 & isV2 & isV3) {
    form.style.display = "none";
    successMessage.style.display = "block";
  }
});
