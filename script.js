const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const backTop = document.getElementById("backTop");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navItems.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Animasi teks berganti
const words = ["Student", "Beginner Developer", "Creative Learner"];
const typingText = document.getElementById("typingText");
let wordIndex = 0, charIndex = 0, deleting = false;

function typeEffect() {
  const current = words[wordIndex];
  typingText.textContent = current.substring(0, charIndex);
  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeEffect, 105);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 55);
  } else {
    deleting = !deleting;
    if (!deleting) wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeEffect, deleting ? 1100 : 250);
  }
}
typeEffect();

// Munculkan elemen saat masuk layar
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Navigasi aktif dan tombol kembali ke atas
const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("show", window.scrollY > 450);
  let current = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 160) current = section.id;
  });
  navItems.forEach(item => {
    item.classList.toggle("active", item.getAttribute("href") === `#${current}`);
  });
});
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ===== INTERACTIVE 3D PROFILE CARD ===== */

document.addEventListener("DOMContentLoaded", () => {

    const card = document.querySelector(".profile-card");

    if (!card) {
        console.log("Profile card tidak ditemukan!");
        return;
    }

    card.addEventListener("pointermove", (e) => {

        if (e.pointerType === "touch") return;

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((centerY - y) / centerY) * 12;
        const rotateY = ((x - centerX) / centerX) * 12;

        card.style.setProperty(
            "--rotate-x", `${rotateX}deg`
        );

        card.style.setProperty(
            "--rotate-y", `${rotateY}deg`
        );

        card.style.setProperty(
            "--mouse-x", `${x}px`
        );

        card.style.setProperty(
            "--mouse-y", `${y}px`
        );

    });

    card.addEventListener("pointerleave", () => {

        card.style.setProperty("--rotate-x", "0deg");
        card.style.setProperty("--rotate-y", "0deg");

        card.style.setProperty("--mouse-x", "50%");
        card.style.setProperty("--mouse-y", "50%");

    });

    console.log("Interactive Profile berhasil aktif!");

});

/* ===== EYE TRACKING ANIMATION ===== */

document.addEventListener("DOMContentLoaded", () => {

    const pupil = document.getElementById("monitorPupil");

    if (!pupil) return;

    document.addEventListener("pointermove", (event) => {

        const x = (event.clientX / window.innerWidth - 0.5) * 5;
        const y = (event.clientY / window.innerHeight - 0.5) * 4;

        pupil.setAttribute(
            "transform",
            `translate(${x}, ${y})`
        );

    });

});
// PORTFOLIO MUSIC PLAYER

const audio = document.getElementById("portfolioAudio");
const playBtn = document.getElementById("playMusic");
const progress = document.getElementById("musicProgress");

const current = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const formatTime = (time) => {
    if (!Number.isFinite(time)) return "00:00";

    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);

    return `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
};

// PLAY / PAUSE

playBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
});

audio.addEventListener("play", () => {
    playBtn.textContent = "Ⅱ";
});

audio.addEventListener("pause", () => {
    playBtn.textContent = "▶";
});

// PROGRESS

audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;

    progress.value =
        (audio.currentTime / audio.duration) * 100;

    current.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

progress.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});

// PREVIOUS / NEXT (LOMPAT 10 DETIK)

document.getElementById("prevMusic").onclick = () => {
    audio.currentTime = Math.max(0, audio.currentTime - 10);
};

document.getElementById("nextMusic").onclick = () => {
    audio.currentTime = Math.min(
        audio.duration || 0,
        audio.currentTime + 10
    );
};

// REPEAT

document.getElementById("repeatMusic").onclick = () => {
    audio.loop = !audio.loop;
    document.getElementById("repeatMusic").style.color =
        audio.loop ? "#38bdf8" : "#dcecff";
};

// LIKE

document.getElementById("likeMusic").onclick = (e) => {
    e.currentTarget.textContent =
        e.currentTarget.textContent === "♡" ? "♥" : "♡";
};

// SHUFFLE

document.getElementById("shuffleMusic").onclick = (e) => {
    e.currentTarget.style.color =
        e.currentTarget.style.color === "rgb(56, 189, 248)"
        ? "#dcecff"
        : "#38bdf8";
};

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

music.volume = 0.35;

// Mencoba memutar musik otomatis
music.play().then(() => {
    musicButton.textContent = "♫ Music On";
}).catch(() => {
    musicButton.textContent = "♫ Play Music";
});

// Tombol musik
musicButton.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        musicButton.textContent = "♫ Music On";
    } else {
        music.pause();
        musicButton.textContent = "♫ Music Off";
    }
});

