const modal = document.getElementById("modal");
const loginBtn = document.getElementById("loginBtn");
const closeBtn = document.querySelector(".close");
const body = document.body;

// Функция для открытия модального окна
function openModal() {
  modal.style.display = "flex";
  body.classList.add("modal-open");
}

// Функция для закрытия модального окна
function closeModal() {
  modal.style.display = "none";
  body.classList.remove("modal-open");
}

// Открыть модальное окно при клике на кнопку
loginBtn.addEventListener("click", openModal);

// Закрыть модальное окно при клике на X
closeBtn.addEventListener("click", closeModal);

// Закрыть модальное окно при клике вне его
window.addEventListener("click", function (e) {
  if (e.target === modal) {
    closeModal();
  }
});

function onClick() {
  alert("Кнопка басылды");
}
