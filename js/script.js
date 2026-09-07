const startBtn = document.getElementById("startBtn");

const story = document.getElementById("story");

const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");

const scrollBar = document.getElementById("scrollBar");

const revealItems = document.querySelectorAll(".reveal");

let playing=false;
startBtn.addEventListener("click",()=>{

    if(!playing){

        music.play().then(()=>{

            musicBtn.innerHTML="🔊";
            playing=true;

        }).catch(()=>{

            console.log("Musik belum bisa diputar.");

        });

    }

    startBtn.disabled=true;

    document.querySelector(".hero").classList.add("journey-started");

    setTimeout(()=>{

        story.scrollIntoView({
            behavior:"smooth"
        });

    },350);

});

musicBtn.addEventListener("click",()=>{

    if(!playing){

        music.play();

        musicBtn.innerHTML="🔊";

        playing=true;

    }

    else{

        music.pause();

        musicBtn.innerHTML="🔇";

        playing=false;

    }

});
window.addEventListener("scroll",()=>{

    const total=document.body.scrollHeight-window.innerHeight;

    const progress=(window.scrollY/total)*100;

    scrollBar.style.width=progress+"%";

});
function reveal(){

    revealItems.forEach(item=>{

        const top=item.getBoundingClientRect().top;

        const trigger=window.innerHeight-120;

        if(top<trigger){

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();
const backBtn = document.querySelector(".back-home");

if (backBtn) {
    backBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
window.onload=()=>{

    setTimeout(()=>{

        document.body.classList.add("loaded");

    },800);

}
const cards=document.querySelectorAll(".polaroid");

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateY=(x-rect.width/2)/18;

        const rotateX=-(y-rect.height/2)/18;

        card.style.transform=
        `perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.05)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="rotate(0deg)";

    });

});
/* ========================= */
/* HEART CLICK EFFECT */
/* ========================= */

document.addEventListener("click",(e)=>{

    const heart=document.createElement("div");

    heart.innerHTML="🤍";

    heart.className="heart";

    heart.style.left=e.clientX+"px";

    heart.style.top=e.clientY+"px";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },1800);

});
/* ========================= */
/* CURSOR LIGHT */
/* ========================= */

const cursor=document.getElementById("cursorLight");

document.addEventListener("mousemove",(e)=>{

    cursor.style.left=e.clientX+"px";

    cursor.style.top=e.clientY+"px";

});
/* ========================= */
/* CONFETTI */
/* ========================= */

function confetti(){

    for(let i=0;i<120;i++){

        const c=document.createElement("div");

        c.className="confetti";

        c.style.left=Math.random()*100+"vw";

        c.style.background=
        `hsl(${Math.random()*360},80%,70%)`;

        c.style.animationDuration=
        3+Math.random()*4+"s";

        document.body.appendChild(c);

        setTimeout(()=>{

            c.remove();

        },7000);

    }

}
window.addEventListener("scroll",()=>{

    const top=ending.getBoundingClientRect().top;

    if(top<250){

        confetti();

    }

});
/* ========================= */
/* LOADER */
/* ========================= */

const loader = document.getElementById("loader");

document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
        loader.classList.add("loader-hide");
    }, 1800);
});
/* ========================= */
/* TYPEWRITER */
/* ========================= */

const text="Dear Princess ✨";

const typing=document.getElementById("typing");

let index=0;

function type(){

    if(index<text.length){

        typing.innerHTML+=text.charAt(index);

        index++;

        setTimeout(type,90);

    }

}

setTimeout(type,2400);
/* ========================= */
/* PARALLAX */
/* ========================= */

const hero=document.querySelector(".hero");

window.addEventListener("scroll",()=>{

    hero.style.backgroundPositionY=

    window.scrollY*.45+"px";

});
/* ========================= */
/* LIGHTBOX */
/* ========================= */

const imgs=document.querySelectorAll(".polaroid img");

const lightbox=document.getElementById("lightbox");

const lightboxImg=document.getElementById("lightboxImg");

imgs.forEach(img=>{

    img.onclick=()=>{

        lightbox.classList.add("show");

        lightboxImg.src=img.src;

    }

});

lightbox.onclick=()=>{

    lightbox.classList.remove("show");

}
window.addEventListener("scroll",()=>{

    if(window.scrollY>3500){

        document.body.style.background=

        "linear-gradient(180deg,#FFF8F8,#FFE5EF,#FFF7E8)";

    }

});
const sakura=document.querySelector(".sakura-container");

window.addEventListener("scroll",()=>{

    sakura.style.transform=
    `translateY(${window.scrollY*0.15}px)`;

});