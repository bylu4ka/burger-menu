const btnBurger = document.querySelector(".burger");
const menu = document.querySelector(".menu");
const overlay = document.querySelector(".overlay");
const btnBurgerTwo = document.querySelector(".burgerTwo");

btnBurger.addEventListener("click", () => {
  menu.classList.toggle("active");
  overlay.classList.toggle("active");
  btnBurger.classList.toggle("active");
});
overlay.addEventListener("click", () => {
  menu.classList.remove("active");
  overlay.classList.remove("active");
  btnBurger.classList.remove("active");
});
btnBurgerTwo.addEventListener("click", () => {
  menu.classList.remove("active");
  overlay.classList.remove("active");
});
