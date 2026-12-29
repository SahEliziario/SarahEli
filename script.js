
/* Configurações */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* Elementos */

const header = document.querySelector(".header");
const lotus = document.querySelector(".lotus-art");

const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-links a");


/* Cabeçalho */

function updateHeader() {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", updateHeader, {
    passive: true
});

updateHeader();


/* Movimento da flor */

if (!prefersReducedMotion && lotus) {

    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;

    window.addEventListener("mousemove", (event) => {

        mouseX = (event.clientX / window.innerWidth - 0.5) * 8;
        mouseY = (event.clientY / window.innerHeight - 0.5) * 8;

    });

    function animateLotus() {

        currentX += (mouseX - currentX) * 0.025;
        currentY += (mouseY - currentY) * 0.025;

        lotus.style.translate = `${currentX}px ${currentY}px`;

        requestAnimationFrame(animateLotus);

    }

    animateLotus();

}


/* Animação das seções */

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-group, .project-card, .education-item, .course-item, .language-card, .contact > p, .contact-links"
);

if (!prefersReducedMotion && "IntersectionObserver" in window) {

    revealElements.forEach((element) => {

        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";

        element.style.transition =
            "opacity 0.8s ease, transform 0.8s ease";

    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

}


/* Menu ativo */

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    const currentId = entry.target.getAttribute("id");

                    navLinks.forEach((link) => {

                        link.classList.remove("active");

                        if (link.getAttribute("href") === `#${currentId}`) {
                            link.classList.add("active");
                        }

                    });

                }

            });

        },
        {
            threshold: 0.35
        }
    );

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });

}


/* Barra de progresso */

const progressBar = document.createElement("div");

progressBar.classList.add("scroll-progress");

document.body.appendChild(progressBar);

function updateProgress() {

    const scrollTop = window.scrollY;

    const pageHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = pageHeight > 0
        ? (scrollTop / pageHeight) * 100
        : 0;

    progressBar.style.width = `${progress}%`;

}

window.addEventListener("scroll", updateProgress, {
    passive: true
});

updateProgress();


/* Rolagem suave */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");
        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });

        }

    });

});


/* Ano automático */

const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.textContent =
        `Desenvolvido por Sarah Eliziário © ${new Date().getFullYear()}`;

}
