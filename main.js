const words = ["Developer", "Designer", "Freelancer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    typingElement.textContent = currentWord.slice(0, charIndex++);
    if (charIndex > currentWord.length) {
      isDeleting = true;
      setTimeout(() => {}, 1000);
    }
  } else {
    typingElement.textContent = currentWord.slice(0, charIndex--);
    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }
  setTimeout(typeEffect, isDeleting ? 60 : 120);
}
typeEffect();

const filters = document.querySelectorAll("#portfolio-filters li");
const items = document.querySelectorAll(".portfolio-item");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((el) => el.classList.remove("filter-active"));
    filter.classList.add("filter-active");

    const value = filter.getAttribute("data-filter");

    items.forEach((item) => {
      if (value === "*" || item.classList.contains(value.substring(1))) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// let theme=document.getElementById("theme");
// let nav=document.getElementById("nav");
// let li=document.getElementsByTagName("a");
// let section=document.getElementsByClassName('section1');
// let about=document.getElementById('about');
// let portfolio=document.getElementById('portfolio');
// let ser=document.getElementById("ser");
// let card=document.getElementsByClassName('card');
// let cards=document.getElementById('cards');
// // console.log(cards);

// theme.addEventListener("click",function(){
//     document.body.classList.toggle("dark");
//     nav.classList.toggle("dark");
//     li.classList.toggle("dark")
//     section.classList.toggle("dark")
//     about.classList.toggle('dark')
//     portfolio.classList.toggle('dark')
//     portfolio1.classList.toggle('dark')
//     ser.classList.toggle('dark')
//     cards.classList.toggle('dark')
// })

// let theme = document.getElementById("theme");
// let nav = document.getElementById("nav");
// let links = document.querySelectorAll("a");
// let sections = document.querySelectorAll("section");
// let cards = document.querySelectorAll(".card");

// theme.addEventListener("click", function () {
//   document.body.classList.toggle("dark");
//   nav.classList.toggle("dark");

//   links.forEach((link) => {
//     link.classList.toggle("dark");
//   });

//   sections.forEach((sec) => {
//     sec.classList.toggle("dark");
//   });

//   cards.forEach((card) => {
//     card.classList.toggle("dark");
//   });
// });

let btn = document.getElementById("darkModeBtn");

btn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});
