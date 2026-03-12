const fullnameEl = document.getElementById("fullname");
const dobEl = document.getElementById("dob");
const genderEls = document.getElementsByName("gender");

const emailEl = document.getElementById("email");
const passwordEl = document.getElementById("password");
const confirmPasswordEl = document.getElementById("confirmPassword");

const errs = {
  fullname: document.getElementById("fullnameError"),
  dob: document.getElementById("dobError"),
  gender: document.getElementById("genderError"),
  email: document.getElementById("emailError"),
  password: document.getElementById("passwordError"),
  confirmPassword: document.getElementById("confirmPasswordError"),
};

const sumFullname = document.getElementById("sumFullname");
const sumDob = document.getElementById("sumDob");
const sumGender = document.getElementById("sumGender");
const sumEmail = document.getElementById("sumEmail");

let currentStep = 1;

function showErr(inputEl, baseId, msg) {
  errs[baseId].textContent = msg;
  errs[baseId].style.display = "block";
  if (inputEl) {
    inputEl.classList.add("is-invalid");
  }
}
function clearErr(inputEl, baseId) {
  errs[baseId].textContent = "";
  errs[baseId].style.display = "none";
  if (inputEl) {
    inputEl.classList.remove("is-invalid");
  }
}

function autoClearErr(inputEl, baseId) {
  inputEl.addEventListener("input", () => clearErr(inputEl, baseId));
}
autoClearErr(fullnameEl, "fullname");
autoClearErr(dobEl, "dob");
autoClearErr(emailEl, "email");
autoClearErr(passwordEl, "password");
autoClearErr(confirmPasswordEl, "confirmPassword");
Array.from(genderEls).forEach((r) =>
  r.addEventListener("change", () => clearErr(null, "gender")),
);

function validateStep1() {
  let isValid = true;

  if (fullnameEl.value.trim() === "") {
    showErr(fullnameEl, "fullname", "Họ tên không được trống.");
    isValid = false;
  }

  if (dobEl.value === "") {
    showErr(dobEl, "dob", "Ngày sinh không được trống.");
    isValid = false;
  }

  const isGenderChecked = Array.from(genderEls).some((r) => r.checked);
  if (!isGenderChecked) {
    showErr(null, "gender", "Vui chọn giới tính.");
    isValid = false;
  }

  return isValid;
}

function validateStep2() {
  let isValid = true;

  const emailVal = emailEl.value.trim();
  if (emailVal === "") {
    showErr(emailEl, "email", "Email không được trống.");
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    showErr(emailEl, "email", "Định dạng email không hợp lệ.");
    isValid = false;
  }

  const passVal = passwordEl.value;
  if (passVal === "") {
    showErr(passwordEl, "password", "Mật khẩu không được trống.");
    isValid = false;
  } else if (passVal.length < 8) {
    showErr(passwordEl, "password", "Mật khẩu quá ngắn (>= 8 ký tự).");
    isValid = false;
  }

  const cPassVal = confirmPasswordEl.value;
  if (cPassVal === "") {
    showErr(
      confirmPasswordEl,
      "confirmPassword",
      "Vui lòng nhập lại mật khẩu.",
    );
    isValid = false;
  } else if (cPassVal !== passVal) {
    showErr(
      confirmPasswordEl,
      "confirmPassword",
      "Mật khẩu xác nhận không khớp.",
    );
    isValid = false;
  }

  return isValid;
}

function showStep(stepNum) {
  document.querySelectorAll(".form-step").forEach((el) => {
    el.style.display = "none";
    el.classList.remove("active");
  });

  const targetStep = document.getElementById("step" + stepNum);
  if (targetStep) {
    targetStep.style.display = "block";
  }

  for (let i = 1; i <= 3; i++) {
    const ind = document.getElementById("indicator" + i);
    if (i <= stepNum) {
      ind.classList.add("active");
    } else {
      ind.classList.remove("active");
    }
  }
}

function nextStep(stepIdx) {
  let isValid = false;

  if (stepIdx === 1) {
    isValid = validateStep1();
  } else if (stepIdx === 2) {
    isValid = validateStep2();
  }

  if (isValid) {
    if (stepIdx === 2) {
      sumFullname.textContent = fullnameEl.value;
      sumDob.textContent = dobEl.value;
      sumEmail.textContent = emailEl.value;

      const selectedGender = document.querySelector(
        'input[name="gender"]:checked',
      );
      sumGender.textContent = selectedGender ? selectedGender.value : "";
    }

    currentStep++;
    showStep(currentStep);
  }
}

function prevStep(stepIdx) {
  currentStep--;
  showStep(currentStep);
}

const finalForm = document.getElementById("multiStepForm");
finalForm.addEventListener("submit", function (e) {
  e.preventDefault();

  document.querySelector(".stepper").style.display = "none";
  finalForm.style.display = "none";

  document.getElementById("stepSuccess").style.display = "block";
});

showStep(1);
