const slides = document.querySelector(".slides");
const slide = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let counter = 0;

function showSlide() {
  slides.style.transform = `translateX(-${counter * 100}%)`;
}

  nextBtn.addEventListener("click", () => {
  counter++;
 if(counter>=slides.length)
  counter=0;
 showSlide();
});



prevBtn.addEventListener("click", () => {
  counter--;
if(counter<0)
  counter=slides.length-1
showSlide();
});

setInterval(()=>{
  counter++;
  if(counter>=slide.length)
    counter=0;
  showSlide();
},3000);