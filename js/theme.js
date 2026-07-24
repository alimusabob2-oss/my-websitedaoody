/*==========================================================
DAOODY WORKSHOP
theme.js
Dark / Light Theme + Logo Switch
==========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const html = document.documentElement;

    const themeButton = document.getElementById("themeToggle");

    const logoTop = document.querySelector(".logo-light-top");
    const logoScroll = document.querySelector(".logo-light-scroll");
    const logoDark = document.querySelector(".logo-dark");

    const heroLogo = document.querySelector(".hero-logo");
    const footerLogo = document.querySelector(".footer-logo");

    const header = document.querySelector(".header");

    const logos = {

        light:{

            hero:"assets/logos/logo-ar-blue.png",

            footer:"assets/logos/logo-ar-blue.png"

        },

        dark:{

            hero:"assets/logos/logo-ar-white.png",

            footer:"assets/logos/logo-ar-white.png"

        }

    };



    /*==============================================
    تحديث شعار الهيدر
    ==============================================*/

    function updateHeaderLogo(){

        const darkMode =
            html.getAttribute("data-theme") === "dark";

        const scrolled =
            header.classList.contains("scrolled");

        if(darkMode){

            if(logoTop) logoTop.style.display="none";
            if(logoScroll) logoScroll.style.display="none";
            if(logoDark) logoDark.style.display="block";

        }else{

            if(logoDark) logoDark.style.display="none";

            if(scrolled){

                if(logoTop) logoTop.style.display="none";
                if(logoScroll) logoScroll.style.display="block";

            }else{

                if(logoTop) logoTop.style.display="block";
                if(logoScroll) logoScroll.style.display="none";

            }

        }

    }



    /*==============================================
    تطبيق الثيم
    ==============================================*/

    function applyTheme(theme){

        html.setAttribute("data-theme",theme);

        localStorage.setItem("theme",theme);

        themeButton.textContent =
            theme==="dark"
            ? "☀️"
            : "🌙";

        if(heroLogo){

            heroLogo.src=logos[theme].hero;

        }

        if(footerLogo){

            footerLogo.src=logos[theme].footer;

        }

        updateHeaderLogo();

    }



    /*==============================================
    الثيم المحفوظ
    ==============================================*/

    const savedTheme =
        localStorage.getItem("theme") || "light";

    applyTheme(savedTheme);



    /*==============================================
    تغيير الثيم
    ==============================================*/

    themeButton.addEventListener("click",()=>{

        const current =
            html.getAttribute("data-theme");

        applyTheme(

            current==="light"
            ? "dark"
            : "light"

        );

    });



    /*==============================================
    تغيير شعار الهيدر مع التمرير
    ==============================================*/

    window.addEventListener("scroll",()=>{

        if(window.scrollY>50){

            header.classList.add("scrolled");

        }else{

            header.classList.remove("scrolled");

        }

        updateHeaderLogo();

    });

});