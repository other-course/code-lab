// The given code will block the UI, we have commented it.

/*
document.querySelector(".more_data").addEventListener('click', () => {
    // this.alert("loaded");
    for (var i = 0; i <= 1000000000; i++) {
        j = i;
    }
    alert("completed " + j + " iterations");
})

document.querySelector(".less_data").addEventListener('click', () => {
    this.alert("loaded");

})
*/



// To use the web worker, follow the give code:-
/* Modernizr.webworkers will check if the browser is compatible with web worker, it will compatible with the latest
	browser if using and that time no need to use the modernizr.min.js script under the head tag */

function bigLoop() {
    if (Modernizr.webworkers) {
        var worker = new Worker('web_file.js');
        worker.onmessage = function (event) {
            alert("completed " + event.data + " iterations")
        }


    }
    else {
        alert("web worker not supported")
    }
};


document.querySelector(".less_data").addEventListener('click', () => {
    this.alert("loaded");

});


// To check if browser supports worker


/*
if(window.Worker !== undefined){
    document.write('worker is supported');
}else{
    document.write('worker is not supported');

}

*/