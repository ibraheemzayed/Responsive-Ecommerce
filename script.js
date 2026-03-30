const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");

bar.addEventListener("click", () => {
    nav.classList.add("active");
});

close.addEventListener("click", () => {
    nav.classList.remove("active");
});


const mainImg = document.getElementById("MainImg");
const smallImg = document.querySelectorAll(".small-img");

smallImg.forEach((img) => {
    img.onclick = () => {
        mainImg.src = img.src;
    }
});


function increase(btn){
  let input = btn.parentElement.querySelector("input");
  input.value = parseInt(input.value) + 1;
}

function decrease(btn){
  let input = btn.parentElement.querySelector("input");
  if(input.value > 1){
    input.value = parseInt(input.value) - 1;
  }
}

