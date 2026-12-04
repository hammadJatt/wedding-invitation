
"use strict";

/* ==========================================
   HUMA & FAHAD - WEDDING INVITATION
   COMPLETE JAVASCRIPT
========================================== */

/* ==========================================
   1. DOM ELEMENTS
========================================== */

const welcome = document.getElementById("welcome");
const main = document.getElementById("main");
const envelope = document.getElementById("envelope");
const seal = document.getElementById("seal");
const openIntro = document.getElementById("openIntro");
const petalLayer = document.getElementById("petals");
const soundButton = document.getElementById("soundToggle");

let opened = false;
let petalInterval = null;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* ==========================================
   2. WEDDING MUSIC
========================================== */

// CHANGE THIS PATH TO YOUR OWN MUSIC FILE

const MUSIC_PATH = "assets/music/videoplayback.weba";

const weddingMusic = new Audio(MUSIC_PATH);

weddingMusic.loop = true;
weddingMusic.preload = "auto";
weddingMusic.volume = 0.6;

let soundEnabled = false;

function updateSoundButton() {
    if (!soundButton) return;

    soundButton.classList.toggle(
        "active",
        soundEnabled
    );

    soundButton.setAttribute(
        "aria-label",
        soundEnabled
            ? "Pause wedding music"
            : "Play wedding music"
    );

    soundButton.setAttribute(
        "aria-pressed",
        String(soundEnabled)
    );
}

function playWeddingMusic() {
    if (!weddingMusic.paused) {
        soundEnabled = true;
        updateSoundButton();
        return;
    }

    const playPromise = weddingMusic.play();

    if (playPromise !== undefined) {
        playPromise
            .then(() => {
                soundEnabled = true;
                updateSoundButton();
            })
            .catch(error => {
                console.warn(
                    "Music could not start:",
                    error
                );

                soundEnabled = false;
                updateSoundButton();
            });
    }
}

function pauseWeddingMusic() {
    weddingMusic.pause();

    soundEnabled = false;

    updateSoundButton();
}

function toggleWeddingMusic() {
    if (weddingMusic.paused) {
        playWeddingMusic();
    } else {
        pauseWeddingMusic();
    }
}

if (soundButton) {
    soundButton.addEventListener(
        "click",
        toggleWeddingMusic
    );
}

weddingMusic.addEventListener("play", () => {
    soundEnabled = true;
    updateSoundButton();
});

weddingMusic.addEventListener("pause", () => {
    soundEnabled = false;
    updateSoundButton();
});

weddingMusic.addEventListener("error", () => {
    console.warn(
        "Wedding music file not found:",
        MUSIC_PATH
    );
});


/* ==========================================
   3. FLOATING PETALS
========================================== */

function spawnPetal() {
    if (reducedMotion || !petalLayer) return;

    const petal = document.createElement("span");

    petal.className = "petal";

    const symbols = [
        "✦",
        "❀",
        "✧",
        "❦",
        "♥"
    ];

    petal.textContent =
        symbols[Math.floor(
            Math.random() * symbols.length
        )];

    petal.style.left =
        Math.random() * 100 + "%";

    petal.style.fontSize =
        10 + Math.random() * 17 + "px";

    petal.style.setProperty(
        "--drift",
        (Math.random() * 240 - 120) + "px"
    );

    petal.style.animationDuration =
        (6 + Math.random() * 6) + "s";

    petalLayer.appendChild(petal);

    petal.addEventListener(
        "animationend",
        () => petal.remove(),
        { once: true }
    );
}

function burstPetals(count = 25) {
    if (reducedMotion) return;

    for (let i = 0; i < count; i++) {
        setTimeout(
            spawnPetal,
            i * 80
        );
    }
}

function startPetals() {
    if (petalInterval || reducedMotion) return;

    petalInterval = setInterval(() => {
        if (!document.hidden) {
            spawnPetal();
        }
    }, 900);
}


/* ==========================================
   4. OPEN ENVELOPE + AUTO MUSIC
========================================== */

function openCard() {
    if (opened) return;

    opened = true;

    // Music starts immediately from user click.
    // Do not delay playback with setTimeout.

    weddingMusic.currentTime = 0;
    playWeddingMusic();

    // Open envelope animation

    if (envelope) {
        envelope.classList.add("opened");
    }

    if (seal) {
        seal.disabled = true;
    }

    // Wedding petals

    burstPetals(25);

    // Show main invitation after animation

    setTimeout(() => {

        if (welcome) {
            welcome.classList.add("dismiss");
        }

        if (main) {
            main.inert = false;
            main.classList.add("ready");
        }

        if (soundButton) {
            soundButton.style.display = "block";
        }

        document.body.style.overflow = "";

        // Hero reveal animations

        document.querySelectorAll(
            ".hero .reveal"
        ).forEach((element, index) => {

            setTimeout(() => {
                element.classList.add("visible");
            }, index * 160);

        });

        startPetals();

    }, reducedMotion ? 100 : 1800);
}

// Click envelope seal

if (seal) {
    seal.addEventListener(
        "click",
        openCard
    );
}

// Click Open Invitation button

if (openIntro) {
    openIntro.addEventListener(
        "click",
        openCard
    );
}


/* ==========================================
   5. SCROLL REVEAL ANIMATIONS
========================================== */

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(
                        entry.target
                    );
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    document.querySelectorAll(
        ".reveal"
    ).forEach(element => {
        observer.observe(element);
    });

} else {

    document.querySelectorAll(
        ".reveal"
    ).forEach(element => {
        element.classList.add("visible");
    });

}


/* ==========================================
   6. WEDDING COUNTDOWN
========================================== */

// Wedding date: 19 December 2026, 8 PM PKT

const weddingDate = new Date(
    "2026-12-19T20:00:00+05:00"
);

function tick() {

    const difference = Math.max(
        0,
        weddingDate.getTime() - Date.now()
    );

    const parts = [
        Math.floor(difference / 86400000),
        Math.floor(difference / 3600000) % 24,
        Math.floor(difference / 60000) % 60,
        Math.floor(difference / 1000) % 60
    ];

    const ids = [
        "days",
        "hours",
        "minutes",
        "seconds"
    ];

    ids.forEach((id, index) => {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = String(
                parts[index]
            ).padStart(2, "0");
        }

    });
}

tick();

setInterval(tick, 1000);


/* ==========================================
   7. HEART SCRATCH CARD
========================================== */

(() => {

    const canvas = document.getElementById(
        "scratchCanvas"
    );

    const heart = document.getElementById(
        "scratchHeart"
    );

    const status = document.getElementById(
        "scratchStatus"
    );

    const button = document.getElementById(
        "scratchReveal"
    );

    if (!canvas || !heart) return;

    const ctx = canvas.getContext("2d", {
        willReadFrequently: true
    });

    if (!ctx) return;

    let drawing = false;
    let revealed = false;
    let strokes = 0;

    canvas.style.touchAction = "none";


    /* --------------------------------------
       PAINT GOLD SCRATCH LAYER
    -------------------------------------- */

    function paint() {

        if (revealed) return;

        const rect = heart.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const ratio = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = Math.round(
            rect.width * ratio
        );

        canvas.height = Math.round(
            rect.height * ratio
        );

        ctx.setTransform(
            ratio,
            0,
            0,
            ratio,
            0,
            0
        );

        const gradient = ctx.createLinearGradient(
            0,
            0,
            rect.width,
            rect.height
        );

        gradient.addColorStop(
            0,
            "#ffe8a5"
        );

        gradient.addColorStop(
            0.4,
            "#c7973e"
        );

        gradient.addColorStop(
            0.65,
            "#f4d47c"
        );

        gradient.addColorStop(
            1,
            "#95601f"
        );

        ctx.globalCompositeOperation =
            "source-over";

        ctx.fillStyle = gradient;

        ctx.fillRect(
            0,
            0,
            rect.width,
            rect.height
        );

        ctx.fillStyle = "#68301f";

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.font =
            "bold 13px Montserrat, sans-serif";

        ctx.fillText(
            "SCRATCH TO REVEAL",
            rect.width / 2,
            rect.height / 2
        );

        ctx.font = "28px serif";

        ctx.fillText(
            "✦",
            rect.width / 2,
            rect.height / 2 - 38
        );

    }


    /* --------------------------------------
       REVEAL MESSAGE
    -------------------------------------- */

    function reveal() {

        if (revealed) return;

        revealed = true;
        drawing = false;

        heart.classList.add("revealed");

        if (status) {
            status.textContent =
                "♥ A blessing for Huma & Fahad ♥";
        }

        if (button) {
            button.hidden = true;
        }

        burstPetals(18);

    }


    /* --------------------------------------
       SCRATCH DETECTION
    -------------------------------------- */

    function scratch(event) {

        if (!drawing || revealed) return;

        event.preventDefault();

        const rect = canvas.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        ctx.globalCompositeOperation =
            "destination-out";

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            26,
            0,
            Math.PI * 2
        );

        ctx.fill();

        strokes++;

        if (strokes % 8 === 0) {

            const imageData = ctx.getImageData(
                0,
                0,
                canvas.width,
                canvas.height
            ).data;

            let erased = 0;
            let total = 0;

            for (
                let i = 3;
                i < imageData.length;
                i += 80
            ) {

                total++;

                if (imageData[i] < 90) {
                    erased++;
                }

            }

            if (
                total > 0 &&
                erased / total > 0.42
            ) {
                reveal();
            }

        }

    }


    /* --------------------------------------
       POINTER EVENTS
    -------------------------------------- */

    canvas.addEventListener(
        "pointerdown",
        event => {

            if (revealed) return;

            drawing = true;

            canvas.setPointerCapture(
                event.pointerId
            );

            scratch(event);

        }
    );

    canvas.addEventListener(
        "pointermove",
        scratch
    );

    canvas.addEventListener(
        "pointerup",
        () => {
            drawing = false;
        }
    );

    canvas.addEventListener(
        "pointercancel",
        () => {
            drawing = false;
        }
    );

    if (button) {
        button.addEventListener(
            "click",
            reveal
        );
    }

    window.addEventListener(
        "resize",
        paint
    );

    paint();

})();


/* ==========================================
   8. PAGE VISIBILITY
========================================== */

// Music continues playing even when the
// visitor switches to another browser tab.
// Only the user controls music with the button.


/* ==========================================
   9. INITIAL STATE
========================================== */

if (main && welcome) {
    main.inert = true;
}

if (soundButton) {
    soundButton.style.display = "none";
}

updateSoundButton();

console.log(
    "Huma & Fahad Wedding Invitation Ready"
);
