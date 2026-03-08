
const minusBtn = document.querySelector(".btn-minus");
const plusBtn = document.querySelector(".btn-plus");
const counter = document.getElementById("betValue");

let value = 1500;

plusBtn.addEventListener("click", function () {
    value += 100;
    counter.textContent = value;
});

minusBtn.addEventListener("click", function () {
    if (value > 0) {
        value -= 100;
        counter.textContent = value;
    }
});


const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const modalOverlay = document.getElementById("modalOverlay");

openModal.addEventListener("click", () => {
modalOverlay.classList.add("active");
});

closeModal.addEventListener("click", closeModalFunc);

modalOverlay.addEventListener("click", (e) => {
if(e.target === modalOverlay){
closeModalFunc();
}
});

function closeModalFunc(){
modalOverlay.classList.remove("active");
}