// ==========================================
// LOADER
// ==========================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 1000);

    }, 1800);

});


// ==========================================
// HERO PARALLAX
// ==========================================

const heroContent = document.querySelector(".hero-content");

document.addEventListener("mousemove", (e) => {

    if (!heroContent) return;

    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;

    heroContent.style.transform =
        `translate(${x}px, ${y}px)`;

});


// ==========================================
// BUTTON HOVER
// ==========================================

const openBtn = document.getElementById("openBtn");

openBtn.addEventListener("mouseenter", () => {

    openBtn.style.transform =
        "translateY(-6px) scale(1.03)";

});

openBtn.addEventListener("mouseleave", () => {

    openBtn.style.transform =
        "translateY(0) scale(1)";

});


// ==========================================
// OPEN INVITATION
// ==========================================

const envelopeScreen = document.getElementById("envelopeScreen");
const envelope = document.querySelector(".envelope");
const invitation = document.getElementById("invitation");

openBtn.addEventListener("click", () => {

    envelopeScreen.classList.add("show");

    setTimeout(() => {

        envelope.classList.add("open");

    },500);

    setTimeout(() => {

        envelopeScreen.style.opacity="0";

    },2800);

    setTimeout(() => {

        envelopeScreen.style.display="none";

        invitation.classList.add("show");

        invitation.scrollIntoView({

            behavior:"smooth"

        });

    },3600);

});

// ==========================================
// COUNTDOWN
// ==========================================

const weddingDate = new Date("September 29, 2026 18:30:00").getTime();

setInterval(() => {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

},1000);

// ==========================================
// SCROLL REVEAL
// ==========================================

const revealElements = document.querySelectorAll(
"#invitation, #countdown, #venue"
);

const revealObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:.2
});

revealElements.forEach(el=>{

    el.style.opacity="0";

    el.style.transform="translateY(70px)";
    el.style.transition="1s";

    revealObserver.observe(el);

});

// ==========================================
// TIMELINE ANIMATION
// ==========================================

const timelineItems = document.querySelectorAll(".timeline-item");

const timelineObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.2
});

timelineItems.forEach(item=>{

    timelineObserver.observe(item);

});

// ==========================================
// GALLERY LIGHTBOX
// ==========================================

const galleryImages = document.querySelectorAll(".gallery-grid img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach(img=>{

    img.addEventListener("click",()=>{

        lightbox.style.display="flex";

        lightboxImage.src=img.src;

    });

});

closeLightbox.addEventListener("click",()=>{

    lightbox.style.display="none";

});

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

});

// ==========================================
// RSVP
// ==========================================

const form = document.querySelector(".rsvp-form");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert(
        "Thank you! Your RSVP has been received."
    );

    form.reset();

});

function createPetal(){

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.style.left = Math.random() * window.innerWidth + "px";

    petal.style.animationDuration = (8 + Math.random() * 6) + "s";

    petal.style.width = (14 + Math.random() * 10) + "px";
    petal.style.height = (18 + Math.random() * 12) + "px";

    document.body.appendChild(petal);

    petal.addEventListener("animationend", () => {
        petal.remove();
    });

}

setInterval(createPetal, 450);
