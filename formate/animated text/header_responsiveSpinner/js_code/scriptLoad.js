const menuToggle = document.querySelector('.spinner');
const menuList = document.querySelector('.menu');
const top1 = document.querySelector('.spinner-bar.top');
const middle1 = document.querySelector('.spinner-bar.middle');
const bottom1 = document.querySelector('.spinner-bar.bottom');


menuToggle.addEventListener('click', function(){
   menuList.classList.toggle('toggleMenu');
   top1.classList.toggle('toggleTop');
   middle1.classList.toggle('toggleMdl');
   bottom1.classList.toggle('toggleBtm');
})
