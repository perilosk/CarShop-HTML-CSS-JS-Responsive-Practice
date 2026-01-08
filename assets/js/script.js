// JavaScript Here

function hambergertoggle(element) {
  element.classList.toggle("change");
}

// ----------- Mobile menu when toggle hambergerIcon ---------- //

let clickhamberger = document.getElementById("clickhamberger");

if (clickhamberger) {
    clickhamberger.addEventListener("click", function() {
        let mobilemenu = document.getElementById("mobilemenu");
        if (mobilemenu) {
            if (mobilemenu.style.display === "block") {
                mobilemenu.style.display = "none";
            } else {
                mobilemenu.style.display = "block";
            }
        }else {
            console.error("Error do not have element that class is 'mobilemenu'");
        }
    }
)}else {
    console.error("Error do not have element that class is 'clickhamberger'");
}


// ----------- Slide show banner ---------- //

let slideIndex = 1;

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function showSlides(n) {
    let slides = document.getElementsByClassName("banner-wrapper");

    if (n > slides.length) {
        slideIndex = 1;
    }

    if (n < 1) {
        slideIndex = slides.length;
    }

    for (let i=0; i<slides.length; i++) {
        slides[i].style.display = "none";
    }

    slides[slideIndex-1].style.display = "flex";
}

showSlides(slideIndex);

// ----------- Modal car script ---------- //

let myModal = document.getElementById("myModal");
let modalImg = document.getElementById("img01");
let img = document.getElementsByClassName("myImg");
let close = document.getElementById("closeModal");

for (let i = 0; i < img.length; i++) {
    img[i].addEventListener("click", function() {
        myModal.style.display = "block";
        modalImg.src = this.src;
    })
}

close.addEventListener("click", function() {
    myModal.style.display = "none";
})

// ----------- Car info script ---------- //

let carDesc = document.getElementsByClassName("cars-grid-item-desc");
let carDescBtn = document.getElementsByClassName("cars-grid-item-btn");
let carCloseDescBtn = document.getElementsByClassName("cars-grid-item-desc-x");

for (let i = 0; i < carDescBtn.length; i++) {
    carDescBtn[i].addEventListener("click", function() {
        carDesc[i].style.display = "block";
    })
}

for (let i = 0; i < carCloseDescBtn.length; i++) {
    carCloseDescBtn[i].addEventListener("click", function() {
        carDesc[i].style.display = "none";
    })
}

// ----------- Accordion script ---------- //

let acc = document.getElementsByClassName("accordion-btn");
let panel = document.getElementsByClassName("accordion-panel");

for (let i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function () {
        this.classList.toggle("active");

        if (panel[i].style.display === "block") {
            panel[i].style.display = "none";
        } else {
            panel[i].style.display = "block";
        }
    })
}

// ----------- Back to Top script ---------- //

let myBtt = document.getElementById("myBtt");

function scrollFunction() {
    if (document.body.scrollTop > 500 || document.documentElement.scrollTop > 500) {
        myBtt.style.display = "block";
    } else {
        myBtt.style.display = "none";
    }
}

function backtoTop() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}

window.onscroll = function() {
    scrollFunction();
}