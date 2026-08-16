
const galleryItems = document.querySelector(".gallery-items").children;
console.log(galleryItems);
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const page = document.querySelector(".page-no");
const pageNo = document.querySelector(".page-no").innerHTML;
console.log(pageNo);
const maxItem = 12;
let index = 1;

const pagination = Math.ceil(galleryItems.length / maxItem);
console.log(pagination)

prev.addEventListener("click", function () {
	index--;
	check();
	showItems();
})
next.addEventListener("click", function () {
	index++;
	check();
	showItems();
})

function check() {
	if (index == pagination) {
		next.classList.add("disabled");
	}
	else {
		next.classList.remove("disabled");
	}

	if (index == 1) {
		prev.classList.add("disabled");
	}
	else {
		prev.classList.remove("disabled");
	}
}

function showItems() {
	for (let i = 0; i < galleryItems.length; i++) {
		galleryItems[i].classList.remove("show");
		galleryItems[i].classList.add("hide");


		if (i >= (index * maxItem) - maxItem && i < index * maxItem) {
			// if i greater than and equal to (index*maxItem)-maxItem;
			// means  (1*8)-8=0 if index=2 then (2*8)-8=8
			galleryItems[i].classList.remove("hide");
			galleryItems[i].classList.add("show");
		}
		page.innerHTML = index;
	}


}

window.onload = function () {
	showItems();
	check();
}


/*
 .questions-category .mb-2.hide{
   display: none;
 }
 .questions-category .mb-2.show{
   display: block;
   animation: show .5s ease;
 }
 --------------------------------------
  css needs to add to the css file

 .gallery .gallery-items .item.hide{
   display: none;
}
.gallery .gallery-items .item.show{
   display: block;
   animation: show .5s ease;
}
@keyframes show{
   0%{
	   opacity:0;
	   transform: scale(0.9);
   }
   100%{
	   opacity:1;
	   transform: scale(1);
   }
}

*/







