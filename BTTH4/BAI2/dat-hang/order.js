const prices = {
  ao_thun: 150000,
  quan_jean: 200000,
  hoode: 300000,
  mu_luoi_trai: 50000,
};

const form = document.getElementById("orderForm");
const productEl = document.getElementById("product");
const quantityEl = document.getElementById("quantity");
const deliveryDateEl = document.getElementById("deliveryDate");
const addressEl = document.getElementById("address");
const notesEl = document.getElementById("notes");
const paymentEls = document.getElementsByName("payment");
const totalPriceEl = document.getElementById("totalPrice");
const charCountEl = document.getElementById("charCount");
const preSubmitBtn = document.getElementById("preSubmitBtn");

const confirmModal = document.getElementById("confirmModal");
const sumProduct = document.getElementById("sumProduct");
const sumQty = document.getElementById("sumQty");
const sumDate = document.getElementById("sumDate");
const sumTotal = document.getElementById("sumTotal");
const btnCancel = document.getElementById("btnCancel");
const btnConfirm = document.getElementById("btnConfirm");
const successMessage = document.getElementById("successMessage");

function showError(inputEl, baseId, message) {
  const errEl = document.getElementById(baseId + "Error");
  errEl.textContent = message;
  errEl.style.display = "block";
  if (inputEl) {
    inputEl.classList.add("is-invalid");
    inputEl.classList.remove("is-valid");
  }
}

function clearError(inputEl, baseId) {
  const errEl = document.getElementById(baseId + "Error");
  errEl.textContent = "";
  errEl.style.display = "none";
  if (inputEl && inputEl.value !== "" && baseId !== "notes") {
    inputEl.classList.add("is-valid");
    inputEl.classList.remove("is-invalid");
  } else if (inputEl) {
    inputEl.classList.remove("is-invalid");
  }
}

function valProduct() {
  if (!productEl.value) {
    showError(productEl, "product", "Vui lòng chọn 1 sản phẩm.");
    return false;
  }
  clearError(productEl, "product");
  return true;
}

function valQuantity() {
  const qty = parseInt(quantityEl.value);
  if (isNaN(qty) || qty < 1 || qty > 99) {
    showError(quantityEl, "quantity", "Số lượng phải từ 1 đến 99.");
    return false;
  }
  clearError(quantityEl, "quantity");
  return true;
}

function valDeliveryDate() {
  const dateVal = deliveryDateEl.value;
  if (!dateVal) {
    showError(deliveryDateEl, "deliveryDate", "Vui lòng chọn ngày giao hàng.");
    return false;
  }

  const selectedDate = new Date(dateVal);

  selectedDate.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const maxDate = new Date(today);
  maxDate.setDate(today.getDate() + 30);

  if (selectedDate < today) {
    showError(deliveryDateEl, "deliveryDate", "Không thể giao trong quá khứ.");
    return false;
  } else if (selectedDate > maxDate) {
    showError(
      deliveryDateEl,
      "deliveryDate",
      "Thời gian giao hàng tối đa là 30 ngày kể từ hôm nay.",
    );
    return false;
  }

  clearError(deliveryDateEl, "deliveryDate");
  return true;
}

function valAddress() {
  const address = addressEl.value.trim();
  if (!address) {
    showError(addressEl, "address", "Địa chỉ là bắt buộc.");
    return false;
  } else if (address.length < 10) {
    showError(addressEl, "address", "Địa chỉ phải dài ít nhất 10 ký tự.");
    return false;
  }

  clearError(addressEl, "address");
  return true;
}

function valNotes() {
  const notes = notesEl.value;
  if (notes.length > 200) {
    showError(notesEl, "notes", "Ghi chú không được dài quá 200 ký tự.");
    return false;
  }

  clearError(notesEl, "notes");
  return true;
}

function valPayment() {
  const isChecked = Array.from(paymentEls).some((radio) => radio.checked);
  if (!isChecked) {
    showError(null, "payment", "Vui lòng chọn 1 phương thức thanh toán.");
    return false;
  }

  clearError(null, "payment");
  return true;
}

function calcTotal() {
  const selectedProd = productEl.value;
  const qty = parseInt(quantityEl.value);

  if (selectedProd && prices[selectedProd] && !isNaN(qty) && qty > 0) {
    const total = prices[selectedProd] * qty;
    totalPriceEl.textContent = Number(total).toLocaleString("vi-VN") + " đ";
    return total;
  } else {
    totalPriceEl.textContent = "0 đ";
    return 0;
  }
}

productEl.addEventListener("change", function () {
  valProduct();
  calcTotal();
});

quantityEl.addEventListener("input", function () {
  valQuantity();
  calcTotal();
});

deliveryDateEl.addEventListener("blur", valDeliveryDate);
deliveryDateEl.addEventListener("input", function () {
  clearError(deliveryDateEl, "deliveryDate");
});

addressEl.addEventListener("blur", valAddress);
addressEl.addEventListener("input", function () {
  clearError(addressEl, "address");
});

Array.from(paymentEls).forEach((r) =>
  r.addEventListener("change", function () {
    clearError(null, "payment");
  }),
);

notesEl.addEventListener("input", function (e) {
  const len = notesEl.value.length;
  charCountEl.textContent = `${len}/200`;

  if (len > 200) {
    charCountEl.classList.add("limit-reached");
    valNotes();
  } else {
    charCountEl.classList.remove("limit-reached");
    clearError(notesEl, "notes");
  }
});

preSubmitBtn.addEventListener("click", function () {
  let isValid =
    (valProduct() &
      valQuantity() &
      valDeliveryDate() &
      valAddress() &
      valNotes() &
      valPayment()) ===
    1;

  if (isValid) {
    const ptSelect = productEl.options[productEl.selectedIndex].text;
    sumProduct.textContent = ptSelect;
    sumQty.textContent = quantityEl.value;
    sumDate.textContent = deliveryDateEl.value;

    const ttl = calcTotal();
    sumTotal.textContent = Number(ttl).toLocaleString("vi-VN") + " đ";

    confirmModal.style.display = "flex";
  }
});

btnCancel.addEventListener("click", function () {
  confirmModal.style.display = "none";
});

btnConfirm.addEventListener("click", function () {
  confirmModal.style.display = "none";
  form.style.display = "none";
  successMessage.style.display = "block";
});
