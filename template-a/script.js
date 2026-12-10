// ハンバーガーボタン押したら、ナビにis-open クラスを付け外しする
const buger = document.querySelector(".header__burger");
const nav = document.querySelector(".header__nav");

buger.addEventListener("click", () => {
  nav.classList.toggle("is-open");
});
