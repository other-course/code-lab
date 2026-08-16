// 'js/mian.js'

var slider_img = document.querySelector('.slider-img');
var images = ['a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg'];
var i = 0;

function prev(){
	// Here images.length is 5 so it will decrease until last image and so on, on clicking backbutton last image will display first
	if(i <= 0) i = images.length;
	i--;
	return setImg();
}

function next(){
	// Here images.length - 1 meant 4th image, on clicking nextbutton first  image will display first, we will not get the first image after reaching at last image if we don't write images.length-1

	if(i >= images.length-1) i = -1;
	i++;
	return setImg();
}

function setImg(){
	return slider_img.setAttribute('src', "images/"+images[i]);

}