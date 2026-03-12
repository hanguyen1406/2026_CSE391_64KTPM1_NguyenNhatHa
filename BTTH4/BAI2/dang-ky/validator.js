const form = document.getElementById("registerForm");
const successMessage = document.getElementById("successMessage");
const successName = document.getElementById("successName");

const fullnameEl = document.getElementById("fullname");
const emailEl = document.getElementById("email");
const phoneEl = document.getElementById("phone");
const passwordEl = document.getElementById("password");
const confirmPasswordEl = document.getElementById("confirmPassword");
const termsEl = document.getElementById("terms");

const errorElements = {
  fullname: document.getElementById("fullnameError"),
  email: document.getElementById("emailError"),
  phone: document.getElementById("phoneError"),
  password: document.getElementById("passwordError"),
  confirmPassword: document.getElementById("confirmPasswordError"),
  gender: document.getElementById("genderError"),
  terms: document.getElementById("termsError"),
};

function showError(inputEl, baseId, message) {
  const errorEl = errorElements[baseId];
  errorEl.textContent = message;
  errorEl.style.display = "block";

  if (inputEl) {
    inputEl.classList.remove("is-valid");
    inputEl.classList.add("is-invalid");
  }
}

function clearError(inputEl, baseId) {
  const errorEl = errorElements[baseId];
  errorEl.textContent = "";
  errorEl.style.display = "none";

  if (inputEl) {
    inputEl.classList.remove("is-invalid");
    inputEl.classList.add("is-valid");
  }
}

function validateFullname() {
  const val = fullnameEl.value.trim();
  const regexChr = /^[a-zA-ZÀ-ỹ\s]+$/;

  if (val === "") {
    showError(fullnameEl, "fullname", "Họ và tên không được để trống.");
    return false;
  } else if (val.length < 3) {
    showError(fullnameEl, "fullname", "Họ và tên phải có ít nhất 3 ký tự.");
    return false;
  } else if (!regexChr.test(val)) {
    showError(
      fullnameEl,
      "fullname",
      "Họ và tên chỉ được chứa chữ cái và khoảng trắng.",
    );
    return false;
  }

  clearError(fullnameEl, "fullname");
  return true;
}

function validateEmail() {
  const val = emailEl.value.trim();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (val === "") {
    showError(emailEl, "email", "Email không được để trống.");
    return false;
  } else if (!regexEmail.test(val)) {
    showError(emailEl, "email", "Email không đúng định dạng.");
    return false;
  }

  clearError(emailEl, "email");
  return true;
}

function validatePhone() {
  const val = phoneEl.value.trim();
  const regexPhone = /^0[0-9]{9}$/;

  if (val === "") {
    showError(phoneEl, "phone", "Số điện thoại không được để trống.");
    return false;
  } else if (!regexPhone.test(val)) {
    showError(phoneEl, "phone", "SĐT phải gồm 10 chữ số và bắt đầu bằng số 0.");
    return false;
  }

  clearError(phoneEl, "phone");
  return true;
}

function validatePassword() {
  const val = passwordEl.value;
  const regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  if (val === "") {
    showError(passwordEl, "password", "Mật khẩu không được để trống.");
    return false;
  } else if (!regexPassword.test(val)) {
    showError(
      passwordEl,
      "password",
      "Mật khẩu phải từ 8 ký tự, có ít nhất 1 Hoa, 1 thường, 1 số.",
    );
    return false;
  }

  clearError(passwordEl, "password");

  if (confirmPasswordEl.value.trim() !== "") {
    validateConfirmPassword();
  }
  return true;
}

function validateConfirmPassword() {
  const val = confirmPasswordEl.value;

  if (val === "") {
    showError(
      confirmPasswordEl,
      "confirmPassword",
      "Vui lòng xác nhận mật khẩu.",
    );
    return false;
  } else if (val !== passwordEl.value) {
    showError(
      confirmPasswordEl,
      "confirmPassword",
      "Mật khẩu xác nhận không khớp.",
    );
    return false;
  }

  clearError(confirmPasswordEl, "confirmPassword");
  return true;
}

function validateGender() {
  const genderChecked = document.querySelector('input[name="gender"]:checked');
  if (!genderChecked) {
    showError(null, "gender", "Vui lòng chọn giới tính.");
    return false;
  }

  clearError(null, "gender");
  return true;
}

function validateTerms() {
  if (!termsEl.checked) {
    showError(termsEl, "terms", "Bạn phải đồng ý với điều khoản dịch vụ.");
    return false;
  }

  clearError(termsEl, "terms");
  return true;
}

fullnameEl.addEventListener("blur", validateFullname);
fullnameEl.addEventListener("input", function () {
  clearError(fullnameEl, "fullname");
});

emailEl.addEventListener("blur", validateEmail);
emailEl.addEventListener("input", function () {
  clearError(emailEl, "email");
});

phoneEl.addEventListener("blur", validatePhone);
phoneEl.addEventListener("input", function () {
  clearError(phoneEl, "phone");
});

passwordEl.addEventListener("blur", validatePassword);
passwordEl.addEventListener("input", function () {
  clearError(passwordEl, "password");
});

confirmPasswordEl.addEventListener("blur", validateConfirmPassword);
confirmPasswordEl.addEventListener("input", function () {
  clearError(confirmPasswordEl, "confirmPassword");
});

const radioInputs = document.querySelectorAll('input[name="gender"]');
radioInputs.forEach((radio) => {
  radio.addEventListener("change", function () {
    clearError(null, "gender");
  });
});

termsEl.addEventListener("change", function () {
  clearError(termsEl, "terms");
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isV1 = validateFullname();
  let isV2 = validateEmail();
  let isV3 = validatePhone();
  let isV4 = validatePassword();
  let isV5 = validateConfirmPassword();
  let isV6 = validateGender();
  let isV7 = validateTerms();

  let isFormValid = isV1 && isV2 && isV3 && isV4 && isV5 && isV6 && isV7;

  if (isFormValid) {
    form.style.display = "none";

    successName.textContent = fullnameEl.value.trim();
    successMessage.style.display = "block";
  }
});
