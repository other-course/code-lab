
// VARRIABLE£
const burgerBtn = document.querySelector("#burger");
const navMenu = document.querySelector(".nav")
const txtAnime = document.querySelector(".services");
//ecouteur d'évennement
burgerBtn.addEventListener('click', burgerClick);

//fonction

function burgerClick() {
    burgerBtn.classList.toggle("active");
    if(burgerBtn.classList.contains("active")){
        navMenu.classList.add("active")
    }else{
        navMenu.classList.remove("active")
    }
}

