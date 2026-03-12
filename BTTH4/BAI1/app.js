let students = [];

let sortDirection = 1;

const nameInput = document.getElementById("nameInput");
const scoreInput = document.getElementById("scoreInput");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const sortScoreBtn = document.getElementById("sortScoreBtn");
const sortIcon = document.getElementById("sortIcon");
const studentTableBody = document.getElementById("studentTableBody");
const noDataMessage = document.getElementById("noDataMessage");
const totalCountEl = document.getElementById("totalCount");
const averageScoreEl = document.getElementById("averageScore");

function getRank(score) {
  if (score >= 8.5) return "Giỏi";
  if (score >= 7.0) return "Khá";
  if (score >= 5.0) return "Trung bình";
  return "Yếu";
}

function renderTable(dataToRender) {
  studentTableBody.innerHTML = "";

  if (dataToRender.length === 0) {
    noDataMessage.style.display = "block";
  } else {
    noDataMessage.style.display = "none";

    dataToRender.forEach((student, index) => {
      const tr = document.createElement("tr");

      if (student.score < 5.0) {
        tr.classList.add("row-weak");
      }

      tr.innerHTML = `
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.score.toFixed(1)}</td>
                <td>${student.rank}</td>
                <td>
                    <!-- Lưu ID (trong trường hợp này mượn Timestamp làm ID duy nhất) -->
                    <button class="btn-delete" data-id="${student.id}">Xóa</button>
                </td>
            `;
      studentTableBody.appendChild(tr);
    });
  }

  updateStats();
}

function updateStats() {
  totalCountEl.textContent = students.length;

  if (students.length === 0) {
    averageScoreEl.textContent = "0.0";
    return;
  }

  const totalScore = students.reduce((sum, stu) => sum + stu.score, 0);
  const avg = totalScore / students.length;
  averageScoreEl.textContent = avg.toFixed(1);
}

function applyFilters() {
  const keyword = searchInput.value.toLowerCase().trim();
  const filterRank = filterSelect.value;
  let filteredStudents = students.filter((student) => {
    const matchName = student.name.toLowerCase().includes(keyword);
    const matchRank = filterRank === "all" || student.rank === filterRank;
    return matchName && matchRank;
  });

  filteredStudents.sort((a, b) => {
    return (a.score - b.score) * sortDirection;
  });
  renderTable(filteredStudents);
}

function addStudent() {
  const nameStr = nameInput.value.trim();
  const scoreStr = scoreInput.value.trim();
  if (!nameStr) {
    alert("Vui lòng nhập họ tên sinh viên!");
    return;
  }

  if (!scoreStr || isNaN(scoreStr)) {
    alert("Vui lòng nhập điểm hợp lệ!");
    return;
  }

  const score = parseFloat(scoreStr);
  if (score < 0 || score > 10) {
    alert("Điểm số phải nằm trong khoảng từ 0 đến 10!");
    return;
  }

  const newStudent = {
    id: Date.now(),
    name: nameStr,
    score: score,
    rank: getRank(score),
  };

  students.push(newStudent);

  nameInput.value = "";
  scoreInput.value = "";
  nameInput.focus();
  applyFilters();
}

addBtn.addEventListener("click", addStudent);

scoreInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addStudent();
  }
});

nameInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    scoreInput.focus();
  }
});

studentTableBody.addEventListener("click", function (e) {
  if (e.target.classList.contains("btn-delete")) {
    const idToDelete = parseInt(e.target.getAttribute("data-id"));
    students = students.filter((student) => student.id !== idToDelete);

    applyFilters();
  }
});
searchInput.addEventListener("input", applyFilters);
filterSelect.addEventListener("change", applyFilters);

sortScoreBtn.addEventListener("click", function () {
  sortDirection *= -1;

  if (sortDirection === 1) {
    sortIcon.textContent = "▲";
  } else {
    sortIcon.textContent = "▼";
  }

  applyFilters();
});

applyFilters();
