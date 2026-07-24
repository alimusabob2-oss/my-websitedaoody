/*==========================================================
DAOODY WORKSHOP
app.js
Main JavaScript File
==========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /*======================================================
    العناصر
    ======================================================*/

    const header = document.querySelector(".header");

    const backTop = document.querySelector(".back-top");

    const loader = document.querySelector(".loader");

    const menuButton = document.querySelector(".menu-btn");

    const mobileMenu = document.querySelector(".mobile-menu");

    const overlay = document.querySelector(".mobile-overlay");

    const mobileLinks = document.querySelectorAll(".mobile-menu a");



    /*======================================================
    LOADER
    ======================================================*/

    window.addEventListener("load", () => {

        if(loader){

            loader.classList.add("hidden");

        }

    });



    /*======================================================
    HEADER ON SCROLL
    ======================================================*/

    function handleHeader(){

        if(window.scrollY > 80){

            header.classList.add("scrolled");

        }

        else{

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", handleHeader);

    handleHeader();



    /*======================================================
    BACK TO TOP
    ======================================================*/

    function toggleBackTop(){

        if(!backTop) return;

        if(window.scrollY > 500){

            backTop.classList.add("show");

        }

        else{

            backTop.classList.remove("show");

        }

    }

    window.addEventListener("scroll", toggleBackTop);

    toggleBackTop();



    if(backTop){

        backTop.addEventListener("click", () => {

            window.scrollTo({

                top:0,

                behavior:"smooth"

            });

        });

    }



    /*======================================================
    MOBILE MENU
    ======================================================*/

  /*======================================================
MOBILE MENU
======================================================*/

const menuToggle = document.getElementById("menuToggle");

const nav = document.querySelector(".nav");

const menuOverlay = document.getElementById("menuOverlay");

if(menuToggle && nav){

 menuToggle.addEventListener("click",()=>{

    menuToggle.classList.toggle("active");

    nav.classList.toggle("active");

    menuOverlay.classList.toggle("active");

});

menuOverlay.addEventListener("click",()=>{

    menuToggle.classList.remove("active");

    nav.classList.remove("active");

    menuOverlay.classList.remove("active");

});

nav.querySelectorAll("a").forEach(link=>{

    link.addEventListener("click",()=>{

        menuToggle.classList.remove("active");

        nav.classList.remove("active");

        menuOverlay.classList.remove("active");

    });

});

}
    /*======================================================
    SMOOTH SCROLL
    ======================================================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });



    /*======================================================
    COUNTER ANIMATION
    ======================================================*/

    const counters = document.querySelectorAll(".stat-number");

    let counterStarted = false;

    function startCounters() {

        if (counterStarted) return;

        const statsSection = document.querySelector(".stats");

        if (!statsSection) return;

        const sectionTop = statsSection.getBoundingClientRect().top;

        if (sectionTop > window.innerHeight - 100) return;

        counterStarted = true;

        counters.forEach(counter => {

            const target = parseInt(counter.dataset.count);

            let current = 0;

            const increment = Math.ceil(target / 150);

            const timer = setInterval(() => {

                current += increment;

                if (current >= target) {

                    current = target;

                    clearInterval(timer);

                }

                counter.textContent = current.toLocaleString();

            }, 15);

        });

    }

    window.addEventListener("scroll", startCounters);

    startCounters();



    /*======================================================
    SCROLL REVEAL
    ======================================================*/

    const revealElements = document.querySelectorAll(

        ".fade-up,.fade-left,.fade-right"

    );



    function revealOnScroll() {

        revealElements.forEach(element => {

            const rect = element.getBoundingClientRect();

            if (rect.top < window.innerHeight - 120) {

                element.classList.add("active");

            }

        });

    }



    window.addEventListener("scroll", revealOnScroll);

    revealOnScroll();



    /*======================================================
    ACTIVE NAVIGATION
    ======================================================*/

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(".nav a");



    function activeSection() {

        let current = "";



        sections.forEach(section => {

            const sectionTop = section.offsetTop - 140;

            const sectionHeight = section.offsetHeight;



            if (

                pageYOffset >= sectionTop &&

                pageYOffset < sectionTop + sectionHeight

            ) {

                current = section.getAttribute("id");

            }

        });



        navLinks.forEach(link => {

            link.classList.remove("active");



            if (

                link.getAttribute("href") === "#" + current

            ) {

                link.classList.add("active");

            }

        });

    }



    window.addEventListener("scroll", activeSection);

    activeSection();    /*======================================================
    CLOSE MENU WITH ESC KEY
    ======================================================*/

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            mobileMenu?.classList.remove("active");

            overlay?.classList.remove("active");

        }

    });



    /*======================================================
    CLOSE MENU ON RESIZE
    ======================================================*/

    window.addEventListener("resize", () => {

        if (window.innerWidth > 992) {

            mobileMenu?.classList.remove("active");

            overlay?.classList.remove("active");

        }

    });



    /*======================================================
    LAZY LOADING IMAGES
    ======================================================*/

    const images = document.querySelectorAll("img");

    images.forEach(img => {

        img.loading = "lazy";

        img.decoding = "async";

    });



    /*======================================================
    CURRENT YEAR
    ======================================================*/

    const year = document.querySelector(".current-year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }



    /*======================================================
    PREVENT DOUBLE CLICK
    ======================================================*/

    let busy = false;

    document.querySelectorAll("button").forEach(button => {

        button.addEventListener("click", () => {

            if (busy) return;

            busy = true;

            setTimeout(() => {

                busy = false;

            }, 250);

        });

    });



    /*======================================================
    PAGE READY
    ======================================================*/

    

}); // END DOMContentLoaded