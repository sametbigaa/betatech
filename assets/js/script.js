/*=====================================
        BETA TECH SCRIPT
=====================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==============================
        Sticky Header
    ==============================*/

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {

            header.classList.add("sticky");

        } else {

            header.classList.remove("sticky");

        }

    });

    /*==============================
        Mobile Menu
    ==============================*/

    const menuBtn = document.querySelector(".mobile-btn");
    const nav = document.querySelector("nav");

    if (menuBtn) {

        menuBtn.addEventListener("click", () => {

            nav.classList.toggle("active");
            menuBtn.classList.toggle("active");

        });

    }

    document.querySelectorAll("nav a").forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("active");
            menuBtn.classList.remove("active");

        });

    });

    /*==============================
        Smooth Scroll
    ==============================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const id = this.getAttribute("href");

            if (id.length > 1) {

                e.preventDefault();

                document.querySelector(id).scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

    /*==============================
        Counter Animation
    ==============================*/

    const counters = document.querySelectorAll(".stat-box h2");

    const runCounter = (counter) => {

        const target = parseInt(counter.innerText);

        if (isNaN(target)) return;

        let count = 0;

        const speed = target / 80;

        const update = () => {

            count += speed;

            if (count < target) {

                counter.innerText = Math.floor(count) + "+";

                requestAnimationFrame(update);

            } else {

                counter.innerText = target + "+";

            }

        };

        update();

    };

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                runCounter(entry.target);

                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: .5

    });

    counters.forEach(counter => observer.observe(counter));

    /*==============================
        Reveal Animation
    ==============================*/

    const reveals = document.querySelectorAll(
        ".service-card,.project-card,.about-image,.about-content,.stat-box,.info-box,.cta-box"
    );

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: .15

    });

    reveals.forEach(el => {

        el.classList.add("hidden");

        revealObserver.observe(el);

    });

});

const sliders = document.querySelectorAll(".service-slider");

sliders.forEach(slider=>{

    const images = slider.querySelectorAll("img");

    let index=0;

    setInterval(()=>{

        images[index].classList.remove("active");

        index++;

        if(index>=images.length){

            index=0;

        }

        images[index].classList.add("active");

    },3000);

});