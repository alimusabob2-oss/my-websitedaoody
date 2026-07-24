/*==========================================================
DAOODY WORKSHOP
language.js
Arabic / English
==========================================================*/

document.addEventListener("DOMContentLoaded", async () => {

    const languageButton = document.getElementById("languageToggle");

    const html = document.documentElement;

    let currentLanguage = localStorage.getItem("language") || "ar";

    let translations = {};



    /*==========================================
    تحميل ملف اللغة
    ==========================================*/

    async function loadLanguage(lang){

        try{

            const response = await fetch(`locales/${lang}.json`);

            translations = await response.json();

        }

        catch(error){

            console.error("Language file not found.",error);

            return;

        }



        document.querySelectorAll("[data-i18n]").forEach(element=>{

            const key = element.dataset.i18n;

            if(translations[key]){

                element.textContent = translations[key];

            }

        });



        if(lang==="ar"){

            html.lang="ar";

            html.dir="rtl";

        }

        else{

            html.lang="en";

            html.dir="ltr";

        }



        localStorage.setItem("language",lang);

    }



    /*==========================================
    تشغيل اللغة المحفوظة
    ==========================================*/

    await loadLanguage(currentLanguage);



    /*==========================================
    زر تغيير اللغة
    ==========================================*/

    languageButton.addEventListener("click",async()=>{

        currentLanguage = currentLanguage==="ar"

            ? "en"

            : "ar";



        await loadLanguage(currentLanguage);

    });

});