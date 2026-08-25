/* =========================================================
   BIRTHDAY SURPRISE — SCRIPT
   Structure:
   1. Config (edit this!)
   2. Floating particles / stars background
   3. Gift box open + screen transition sequence
   4. Confetti burst (canvas)
   5. Scroll-reveal animations for reveal screen
   6. Background music toggle
   7. "Celebrate Again" replay confetti
========================================================= */

/* =========================================================
   1. CUSTOMIZATION — EDIT THIS SECTION ONLY
   Everything you need to personalize this page lives right here.
   You don't need to touch anything below this block, or any HTML/CSS.
========================================================= */

// 👉 Your friend's name. Appears on the reveal screen and the finale.
const FRIEND_NAME = "Winza";

// 👉 The letter in the "A Little Message For You" section.
//    Each item in this list becomes its own paragraph (with a blank
//    line between them). Add, remove, or edit lines freely — the
//    layout will adjust automatically. Emoji are welcome.
const BIRTHDAY_MESSAGE = [
  "So... this is the day when the most beautiful soul was born to become my best friend 😍 Kamini... bekaar... or pata nhi kya kya 😂",
  "🌈 It means you are my everything 🥰 I love you 💞 I simply can't imagine my world without you 🌍",
  "Together laugh 😄 till we cry, till we laugh 😂 I adore you a lot in so many ways 💖 And keep smiling ☺️ as you always do 🦋 Love you 💖✨",
  "Thank u sooo much for 🕊️ all the good advice 🥰, love 💕, and fun 😂",
  "Meri jaaannn 🌻 aise sad mat raha karo. Happy happy raha karo ❤️ chahe kuch ho jaye par smile 🌙 karna nahi chorna, bcz teri smile me 🌸 meri jaan basti hai 🤭💖😂",
  "Aaj yeh kahungi k... we have only one life, and that is your job — your responsibility — to fight for your happiness 😄 Nobody and nothing 🧍‍♀️ will do that for you! You have to fight for yourself.",
  "Soo... yeh choti si life hai... isme bhi sad mat raha karo 🌻 Jo hota hai usko bilkul lightly le ke ignore kiya karo ❤️",
  "And love u so much 💖 Keep smiling ✌️😄",
  "Happiest Birthday, Wijy 🎉🎂",
];

// 👉 The photo gallery in the "Our Memories" section.
//    Add one object per photo. The gallery card count adjusts to
//    however many entries you list here — add or remove as needed.
//      - image:   path to a photo in assets/images/ (e.g. "assets/images/beach-day.jpg"),
//                 or any direct image URL. Drop your photo files into
//                 assets/images/ and point to them here.
//      - caption: the short text shown over the photo.
//      - date:    optional label (e.g. "Jan 2022" or "Today"). Leave
//                 as "" to hide the date on that card.
const MEMORIES = [
  { image: "assets/images/memory-1.jpg", caption: "Filter game strong 😂", date: "" },
  { image: "assets/images/memory-2.jpg", caption: "Just us, being us 💕", date: "" },
  { image: "assets/images/memory-3.jpg", caption: "That smile says it all ✨", date: "" },
  { image: "assets/images/memory-4.jpg", caption: "Silly filters, real love 🐾", date: "" },
  { image: "assets/images/memory-5.jpg", caption: "Two idiots, one frame 😂", date: "" },
  { image: "assets/images/memory-6.jpg", caption: "Dressed up and unstoppable 🌹", date: "" },
  { image: "assets/images/memory-7.jpg", caption: "Matching energy always 💫", date: "" },
  { image: "assets/images/memory-8.jpg", caption: "Hand in hand, always 🤝", date: "" },
  { image: "assets/images/memory-9.jpg", caption: "Long hair, longer friendship 🌸", date: "" },
  { image: "assets/images/memory-10.jpg", caption: "That candid grin 😁", date: "" },
  { image: "assets/images/memory-11.jpg", caption: "Twinning in blue 💙", date: "" },
  { image: "assets/images/memory-12.jpg", caption: "Whole heart, this friendship ❤️", date: "" },
  { image: "assets/images/memory-13.jpg", caption: "Still making memories 💫", date: "Today" },
];

// 👉 Background music. Plays this mp3 file on a loop (see section 6
//    below, "BIRTHDAY SONG"), starting the moment the gift box is opened.
const MUSIC_FILE = "assets/music/birthday-theme.mp3";

// 👉 Your name (or nickname) — shown as "— NAME ✨" under the letter,
//    and again as "Made with ❤️ by NAME" in the grand finale.
const SIGNATURE = "Mehreen Fatima";

// 👉 The scripted lines that play during the grand finale, just before
//    the "Happy Birthday, [Name]" reveal. Each item is its own line;
//    the LAST line is styled bigger/bolder as the emotional beat, and
//    gets a ❤️ appended automatically.
const FINAL_MESSAGE = [
  "Some people become your everything.",
  "You're the friend I can't imagine my world without.",
  "Keep smiling, meri jaan — that's where I live.",
  "Happiest Birthday, Wijy.",
];

/* ---------- 1b. APPLY CUSTOMIZATION ----------
   Takes everything configured above and injects it into the page.
   You shouldn't need to edit this function — just the values above. */
function applyCustomization() {
  // Friend's name — reveal screen + finale
  const nameEl = document.getElementById("friend-name");
  if (nameEl) nameEl.textContent = FRIEND_NAME;
  const finalNameEl = document.getElementById("final-friend-name");
  if (finalNameEl) finalNameEl.textContent = FRIEND_NAME;

  // Birthday letter — one paragraph per BIRTHDAY_MESSAGE entry
  const messageEl = document.getElementById("message-text");
  if (messageEl) {
    messageEl.innerHTML = BIRTHDAY_MESSAGE.join("<br><br>");
  }

  // Memory gallery — one card per MEMORIES entry
  const galleryGrid = document.getElementById("gallery-grid");
  if (galleryGrid) {
    galleryGrid.innerHTML = "";
    MEMORIES.forEach((memory) => {
      const figure = document.createElement("figure");
      figure.className = "gallery-item";

      const img = document.createElement("img");
      img.src = memory.image;
      img.alt = "A cherished memory together";
      img.loading = "lazy";
      // if the image fails to load, fall back to a styled placeholder
      // instead of a broken image icon
      img.addEventListener("error", () => {
        figure.classList.add("gallery-item--placeholder");
      });

      const figcaption = document.createElement("figcaption");
      figcaption.className = "gallery-item__caption";

      const captionText = document.createElement("span");
      captionText.className = "gallery-item__text";
      captionText.textContent = memory.caption || "";
      figcaption.appendChild(captionText);

      if (memory.date) {
        const dateText = document.createElement("span");
        dateText.className = "gallery-item__date";
        dateText.textContent = memory.date;
        figcaption.appendChild(dateText);
      }

      figure.appendChild(img);
      figure.appendChild(figcaption);
      galleryGrid.appendChild(figure);
    });
  }

  // Background music source
  const musicSource = document.getElementById("bg-music-source");
  const audio = document.getElementById("bg-music");
  if (musicSource) {
    musicSource.src = MUSIC_FILE;
    if (audio) audio.load();
  }

  // Signature — appears in both the letter and the finale
  document.querySelectorAll(".js-signature-name").forEach((el) => {
    el.textContent = SIGNATURE;
  });

  // Grand finale scripted lines
  const finalStoryEl = document.getElementById("final-story");
  if (finalStoryEl) {
    finalStoryEl.innerHTML = "";
    FINAL_MESSAGE.forEach((line, index) => {
      const p = document.createElement("p");
      if (index === FINAL_MESSAGE.length - 1) {
        // last line gets the emphasized "story-you" styling + heart
        p.className = "final-surprise__story-you";
        p.textContent = `${line} `;
        const heart = document.createElement("span");
        heart.textContent = "❤️";
        p.appendChild(heart);
      } else {
        p.textContent = line;
      }
      finalStoryEl.appendChild(p);
    });
  }
}

/* =========================================================
   Everything below this line is page logic — you don't need
   to edit it to customize the page.
========================================================= */

// Shared flags for one-shot interactions across the page. Kept in one place
// (rather than as separate local `let`s inside each init function) so the
// "Replay the Surprise" flow can cleanly flip everything back to its
// starting state without needing to re-run DOMContentLoaded.
const appState = {
  giftOpened: false,
  wished: false,
  moreRevealed: false,
  surpriseRevealed: false,
  finalPlayed: false,
};

document.addEventListener("DOMContentLoaded", () => {
  // Inject all customized content first, before any of the page logic
  // below reads or observes the DOM.
  applyCustomization();

  initParticles();
  initGiftBoxFlow();
  initHeroFloaters();
  initLetterFloaters();
  initSpecialFloaters();
  initMakeAWish();
  initMemoriesButton();
  initGalleryReveal();
  initMoreButton();
  initSurpriseButton();
  initScrollReveal();
  initMusicToggle();
  initCelebrateButton();
  initFinalSurprise();
  initReplayButton();
  initScrollProgress();
  initSectionNav();
  initLoveQuestion();
});

/* ---------- 2. FLOATING PARTICLES / STARS ---------- */
function initParticles() {
  const container = document.getElementById("particles");
  if (!container) return;

  const PARTICLE_COUNT = window.innerWidth < 600 ? 25 : 45;
  const symbols = ["✦", "✧", "•", "★"];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const el = document.createElement("span");
    const isStar = Math.random() > 0.6;

    el.classList.add("particle");
    if (isStar) el.classList.add("particle--star");

    if (isStar) {
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    } else {
      const size = Math.random() * 3 + 2; // 2px - 5px
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
    }

    el.style.left = `${Math.random() * 100}%`;
    el.style.setProperty("--drift", `${(Math.random() - 0.5) * 120}px`);

    const duration = Math.random() * 10 + 10; // 10s - 20s
    const delay = Math.random() * 12;
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay = `${delay}s`;

    container.appendChild(el);
  }
}

/* ---------- 2b. FLOATING HEARTS + STARS (reusable) ---------- */
// Populates a given container with drifting hearts/stars. Used for both the
// Birthday Reveal hero and the "A Little Message For You" letter section —
// each has its own container so density/timing can differ if needed, but
// they share the same lightweight CSS animation (hero__floater).
function populateFloaters(containerId, count) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const heartSymbols = ["❤", "💗", "💕"];
  const starSymbols = ["✦", "✧", "⋆"];

  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    const isHeart = Math.random() > 0.45;

    el.classList.add("hero__floater", isHeart ? "hero__floater--heart" : "hero__floater--star");
    el.textContent = isHeart
      ? heartSymbols[Math.floor(Math.random() * heartSymbols.length)]
      : starSymbols[Math.floor(Math.random() * starSymbols.length)];

    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${Math.random() * 10 + 12}px`;
    el.style.setProperty("--drift", `${(Math.random() - 0.5) * 100}px`);

    const duration = Math.random() * 8 + 9; // 9s - 17s
    const delay = Math.random() * 10;
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay = `${delay}s`;

    container.appendChild(el);
  }
}

function initHeroFloaters() {
  const count = window.innerWidth < 600 ? 14 : 22;
  populateFloaters("hero-floaters", count);
}

function initLetterFloaters() {
  const count = window.innerWidth < 600 ? 10 : 18;
  populateFloaters("letter-floaters", count);
}

function initSpecialFloaters() {
  const count = window.innerWidth < 600 ? 10 : 18;
  populateFloaters("special-floaters", count);
}

/* ---------- 3. GIFT BOX OPEN + TRANSITION SEQUENCE ---------- */
function initGiftBoxFlow() {
  const giftBox = document.getElementById("gift-box");
  const openBtn = document.getElementById("open-btn");
  const introScreen = document.getElementById("intro-screen");
  const revealScreen = document.getElementById("reveal-screen");
  const overlay = document.getElementById("transition-overlay");

  if (!giftBox || !openBtn || !introScreen || !revealScreen || !overlay) return;

  function playOpenSequence() {
    if (appState.giftOpened) return;
    appState.giftOpened = true;

    // Step 1: gift box pops open — this click is also our cue to start
    // the looping birthday song (browsers require a real user gesture
    // before allowing audio with sound).
    giftBox.classList.add("is-open");
    startBirthdaySong();

    // Step 2: confetti bursts from the box's position
    const boxRect = giftBox.getBoundingClientRect();
    launchConfetti(boxRect.left + boxRect.width / 2, boxRect.top);

    // Step 3: after a short beat, play the full-screen transition
    setTimeout(() => {
      overlay.classList.add("is-active");
    }, 550);

    // Step 4: swap screens once the transition covers the viewport
    setTimeout(() => {
      introScreen.classList.add("is-hidden");
      revealScreen.classList.add("is-visible");
      // second confetti burst to celebrate the reveal itself
      launchConfetti(window.innerWidth / 2, window.innerHeight * 0.3, 140);
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    }, 1050);

    // Step 5: clean up the overlay so it doesn't block clicks later
    setTimeout(() => {
      overlay.classList.remove("is-active");
    }, 2000);
  }

  giftBox.addEventListener("click", playOpenSequence);
  openBtn.addEventListener("click", playOpenSequence);
}

/* ---------- 4. CONFETTI BURST (CANVAS) ---------- */
const confettiCanvas = document.getElementById("confetti-canvas");
const confettiCtx = confettiCanvas ? confettiCanvas.getContext("2d") : null;
let confettiParticles = [];
let confettiAnimationId = null;

function resizeConfettiCanvas() {
  if (!confettiCanvas) return;
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeConfettiCanvas);
resizeConfettiCanvas();

const CONFETTI_COLORS = ["#9b5de5", "#f15bb5", "#ffd166", "#b794f6", "#ff8fc7", "#ffffff"];

function launchConfetti(originX, originY, count = 110) {
  if (!confettiCtx) return;

  for (let i = 0; i < count; i++) {
    confettiParticles.push({
      x: originX,
      y: originY,
      // random outward velocity, biased upward
      vx: (Math.random() - 0.5) * 12,
      vy: Math.random() * -12 - 4,
      gravity: 0.35 + Math.random() * 0.15,
      size: Math.random() * 7 + 4,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 12,
      shape: Math.random() > 0.5 ? "rect" : "circle",
      opacity: 1,
      life: 0,
      maxLife: 110 + Math.random() * 40,
    });
  }

  if (!confettiAnimationId) {
    confettiAnimationId = requestAnimationFrame(animateConfetti);
  }
}

function animateConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiParticles.forEach((p) => {
    p.life++;
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.rotation += p.rotationSpeed;
    p.opacity = Math.max(0, 1 - p.life / p.maxLife);

    confettiCtx.save();
    confettiCtx.globalAlpha = p.opacity;
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate((p.rotation * Math.PI) / 180);
    confettiCtx.fillStyle = p.color;

    if (p.shape === "rect") {
      confettiCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    } else {
      confettiCtx.beginPath();
      confettiCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      confettiCtx.fill();
    }
    confettiCtx.restore();
  });

  // drop dead particles
  confettiParticles = confettiParticles.filter((p) => p.life < p.maxLife && p.y < confettiCanvas.height + 40);

  if (confettiParticles.length > 0) {
    confettiAnimationId = requestAnimationFrame(animateConfetti);
  } else {
    confettiAnimationId = null;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

/* ---------- 5. SCROLL REVEAL ---------- */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal-on-scroll");
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------- 6. BIRTHDAY SONG (built-in synth, loops forever) ----------
   No mp3 file required — this plays the classic "Happy Birthday to You"
   melody using the Web Audio API, so it works instantly on any host.
   It starts the moment the visitor opens the gift box (a real click,
   which browsers require before allowing audio with sound), then keeps
   looping for as long as the page stays open. The floating note button
   just mutes/unmutes it. */
const BIRTHDAY_SONG = {
  ctx: null,
  masterGain: null,
  muted: false,
  started: false,
  loopTimer: null,
};

const SONG_NOTE_FREQS = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99,
};

// [note, duration in beats]. Classic "Happy Birthday to You" melody.
const SONG_MELODY = [
  ["G4", 0.5], ["G4", 0.5], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
  ["G4", 0.5], ["G4", 0.5], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
  ["G4", 0.5], ["G4", 0.5], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 2],
  ["F5", 0.5], ["F5", 0.5], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 2],
];
const SONG_BEAT_SECONDS = 0.38; // tempo
const SONG_GAP_SECONDS = 1.1; // pause before it loops again

function playSongOnce(startTime) {
  const { ctx, masterGain } = BIRTHDAY_SONG;
  let t = startTime;
  SONG_MELODY.forEach(([note, beats]) => {
    const freq = SONG_NOTE_FREQS[note];
    const dur = beats * SONG_BEAT_SECONDS;

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;

    // gentle little "chime" partner an octave+fifth up for warmth
    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.value = freq * 2;

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0, t);
    noteGain.gain.linearRampToValueAtTime(0.9, t + 0.03);
    noteGain.gain.setValueAtTime(0.9, t + dur * 0.65);
    noteGain.gain.linearRampToValueAtTime(0, t + dur * 0.95);

    const chimeGain = ctx.createGain();
    chimeGain.gain.setValueAtTime(0.12, t);
    chimeGain.gain.linearRampToValueAtTime(0, t + dur * 0.8);

    osc.connect(noteGain);
    osc2.connect(chimeGain);
    noteGain.connect(masterGain);
    chimeGain.connect(masterGain);

    osc.start(t);
    osc.stop(t + dur);
    osc2.start(t);
    osc2.stop(t + dur);

    t += dur;
  });
  return t; // end time of this pass
}

function scheduleNextLoop(delayMs) {
  clearTimeout(BIRTHDAY_SONG.loopTimer);
  BIRTHDAY_SONG.loopTimer = setTimeout(() => {
    if (!BIRTHDAY_SONG.ctx) return;
    const endTime = playSongOnce(BIRTHDAY_SONG.ctx.currentTime + 0.05);
    const totalSeconds = endTime - BIRTHDAY_SONG.ctx.currentTime + SONG_GAP_SECONDS;
    scheduleNextLoop(totalSeconds * 1000);
  }, delayMs);
}

// Starts the looping birthday song. Safe to call multiple times — only
// actually starts once. Must be called from inside a user-gesture handler
// (click/tap) the first time, per browser autoplay rules.
// Now plays the real mp3 (assets/music/birthday-theme.mp3) via the
// <audio id="bg-music"> element instead of the built-in synth tune.
function startBirthdaySong() {
  const audio = document.getElementById("bg-music");
  if (!audio) return;

  if (BIRTHDAY_SONG.started) {
    if (!BIRTHDAY_SONG.muted) {
      audio.play().catch((e) => console.warn("Music resume failed:", e));
    }
    return;
  }

  BIRTHDAY_SONG.started = true;
  audio.volume = 0.6;
  audio.muted = BIRTHDAY_SONG.muted;

  audio.play()
    .then(() => {
      const toggleBtn = document.getElementById("music-toggle");
      if (toggleBtn) toggleBtn.classList.add("is-playing");
    })
    .catch((e) => console.warn("Birthday song couldn't start:", e));
}

function toggleBirthdaySongMute() {
  const audio = document.getElementById("bg-music");
  if (!audio) return;

  if (!BIRTHDAY_SONG.started) {
    // First interaction with the button: just start it, unmuted.
    startBirthdaySong();
    return;
  }
  BIRTHDAY_SONG.muted = !BIRTHDAY_SONG.muted;
  audio.muted = BIRTHDAY_SONG.muted;
  if (!BIRTHDAY_SONG.muted && audio.paused) {
    audio.play().catch((e) => console.warn("Music resume failed:", e));
  }

  const toggleBtn = document.getElementById("music-toggle");
  if (toggleBtn) {
    toggleBtn.classList.toggle("is-playing", !BIRTHDAY_SONG.muted);
    toggleBtn.querySelector(".music-toggle__icon").textContent = BIRTHDAY_SONG.muted ? "🎵" : "🎶";
  }
}

/* ---------- 6b. MUSIC TOGGLE BUTTON ---------- */
function initMusicToggle() {
  const toggleBtn = document.getElementById("music-toggle");
  if (!toggleBtn) return;
  toggleBtn.addEventListener("click", toggleBirthdaySongMute);
}

/* ---------- 6b. MAKE A WISH — premium cake interaction ---------- */
// Cinematic, fully-sequenced flow driven entirely by timed state classes
// on #cake (the .cake3d element):
//
//   click
//     -> is-clicked      (instant subtle bounce/scale reaction)
//     -> is-flickering   (candle flames flicker erratically)
//     -> is-blown-out    (flames snuff out + smoke wisps rise)
//     -> is-knife-in     (knife appears and swoops through the cake)
//     -> is-cutting      (the moment the blade makes contact — a quick jolt)
//     -> is-sliced       (the cut slice separates outward and fades away,
//                          permanently revealing the layered interior)
//
// Every stage waits for the previous one to visually finish before the
// next begins, so nothing ever jumps or overlaps.
function initMakeAWish() {
  const btn = document.getElementById("wish-btn");
  const cake = document.getElementById("cake");
  const message = document.getElementById("wish-message");
  const candlesBanner = document.getElementById("candles-banner");
  if (!btn || !cake || !message) return;

  const STAGE = {
    FLICKER_MS: 480, // brief flicker before the flames go out
    BLOW_MS: 900, // smoke rises / banner shows while flames are out
    KNIFE_MS: 1450, // knife swoop-and-cut animation length
    CUT_CONTACT_MS: 950, // point within the knife swoop where it "lands"
    SLICE_MS: 1150, // slice separates + fades
  };

  function cutTheCake() {
    if (appState.wished) return;
    appState.wished = true;

    const rect = cake.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height * 0.4;

    // Step 1 — instant tactile reaction: the whole cake gives a subtle
    // bounce/scale as soon as it's clicked/tapped.
    cake.classList.add("is-clicked");

    // Step 2 — candles flicker for a moment before going out.
    cake.classList.add("is-flickering");

    setTimeout(() => {
      // Step 3 — all flames extinguish together, each with a tiny rising
      // wisp of smoke.
      cake.classList.remove("is-flickering");
      cake.classList.add("is-blown-out");

      if (candlesBanner) {
        candlesBanner.classList.add("is-visible");
        setTimeout(() => {
          candlesBanner.classList.add("is-hiding");
          candlesBanner.classList.remove("is-visible");
        }, 1800);
      }

      launchWishSparkles(originX, originY);

      setTimeout(() => {
        // Step 4 — once the smoke has cleared, the knife appears and
        // glides in on a cinematic diagonal swoop.
        cake.classList.add("is-knife-in");

        setTimeout(() => {
          // Step 5 — the blade makes contact: a quick decisive jolt runs
          // through the slice right as the cut lands.
          cake.classList.add("is-cutting");
          launchConfetti(originX, originY, 70);

          setTimeout(() => {
            // Step 6 — the triangular slice separates and lifts away,
            // permanently exposing the layered cake underneath. Only
            // this one slice ever disappears — the rest of the cake
            // stays fully intact.
            cake.classList.remove("is-cutting");
            cake.classList.add("is-sliced");
            launchConfetti(originX, originY, 90);

            // Step 7 — reveal the wish message once the cut has landed.
            message.classList.add("is-visible");
            btn.classList.add("is-done");
            btn.querySelector(".wish-btn__text").textContent = "Wish Made";
            btn.querySelector(".wish-btn__icon").textContent = "🌟";
          }, STAGE.CUT_CONTACT_MS);
        }, STAGE.KNIFE_MS - STAGE.CUT_CONTACT_MS);
      }, STAGE.BLOW_MS);
    }, STAGE.FLICKER_MS);
  }

  btn.addEventListener("click", cutTheCake);

  // Clicking or tapping the cake itself does the exact same thing.
  // (click fires for both mouse and touch input on all modern browsers,
  // so a single listener covers desktop, tablet and mobile.)
  cake.addEventListener("click", cutTheCake);
  cake.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      cutTheCake();
    }
  });
}

// A softer, slower-drifting sparkle burst (separate from the confetti
// rectangles/circles) used specifically for the wish moment.
function launchWishSparkles(originX, originY) {
  if (!confettiCtx) return;

  for (let i = 0; i < 40; i++) {
    confettiParticles.push({
      x: originX + (Math.random() - 0.5) * 60,
      y: originY,
      vx: (Math.random() - 0.5) * 3,
      vy: Math.random() * -4 - 2,
      gravity: 0.04, // sparkles float rather than fall
      size: Math.random() * 4 + 2,
      color: Math.random() > 0.5 ? "#ffd166" : "#ffffff",
      rotation: 0,
      rotationSpeed: 0,
      shape: "circle",
      opacity: 1,
      life: 0,
      maxLife: 90 + Math.random() * 50,
    });
  }

  if (!confettiAnimationId) {
    confettiAnimationId = requestAnimationFrame(animateConfetti);
  }
}

/* ---------- 6d. GALLERY + TIMELINE STAGGERED REVEAL ---------- */
// Each gallery card and the timeline fade/slide in with a slight stagger
// as the "Our Memories" section scrolls into view.
function initGalleryReveal() {
  const cards = document.querySelectorAll(".gallery-item");
  const timeline = document.querySelector(".timeline");
  if (!cards.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        if (entry.target.classList.contains("gallery-item")) {
          const index = Array.from(cards).indexOf(entry.target);
          entry.target.style.transitionDelay = `${index * 90}ms`;
          entry.target.classList.add("is-in-view");
        } else {
          entry.target.classList.add("is-in-view");
        }
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  cards.forEach((card) => observer.observe(card));
  if (timeline) observer.observe(timeline);
}

/* ---------- 6e. "THERE'S MORE…" — REVEAL NEXT SECTION ---------- */
function initMoreButton() {
  const btn = document.getElementById("more-btn");
  const content = document.getElementById("more-content");
  if (!btn || !content) return;

  btn.addEventListener("click", () => {
    content.classList.add("is-revealed");
    appState.moreRevealed = true;

    // The hidden sections use the same .reveal-on-scroll fade-in as the
    // rest of the page, but while collapsed (max-height: 0) they can never
    // register as "visible" to the IntersectionObserver — so trigger their
    // entrance directly now that the user has chosen to reveal them.
    content.querySelectorAll(".reveal-on-scroll").forEach((el) => {
      el.classList.add("is-in-view");
    });

    // small celebratory sparkle from the button itself
    const rect = btn.getBoundingClientRect();
    launchConfetti(rect.left + rect.width / 2, rect.top, 70);

    // lock the button so it can't be clicked repeatedly
    btn.classList.add("is-done");
    btn.querySelector(".more-btn__text").textContent = "Keep Scrolling";
    btn.querySelector(".more-btn__icon").textContent = "⬇️";

    // give the reveal a moment to expand, then scroll to it
    setTimeout(() => {
      content.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  });
}

/* ---------- 6f. "ONE LAST SURPRISE 🎁" — REVEAL FINALE ---------- */
function initSurpriseButton() {
  const btn = document.getElementById("surprise-btn");
  const content = document.getElementById("surprise-content");
  if (!btn || !content) return;

  btn.addEventListener("click", () => {
    content.classList.add("is-revealed");
    appState.surpriseRevealed = true;

    // same reasoning as initMoreButton: a collapsed container can never
    // satisfy the IntersectionObserver, so reveal its sections directly.
    content.querySelectorAll(".reveal-on-scroll").forEach((el) => {
      el.classList.add("is-in-view");
    });

    // bigger confetti + sparkle moment for the final reveal
    const rect = btn.getBoundingClientRect();
    launchConfetti(rect.left + rect.width / 2, rect.top, 130);
    launchWishSparkles(rect.left + rect.width / 2, rect.top - 10);

    btn.classList.add("is-done");
    btn.querySelector(".surprise-btn__text").textContent = "Surprise Unlocked";
    btn.querySelector(".surprise-btn__icon").textContent = "💜";

    setTimeout(() => {
      content.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  });
}

/* ---------- 6c. "SEE OUR MEMORIES" SMOOTH SCROLL ---------- */
function initMemoriesButton() {
  const btn = document.getElementById("memories-btn");
  const target = document.getElementById("memories-section");
  if (!btn || !target) return;

  btn.addEventListener("click", () => {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/* ---------- 6g. "DO YOU LOVE ME?" — playful Yes/No ----------
   Yes reveals a sweet reply. No is a classic dodge button: it slips
   away from the pointer so it can't easily be clicked — but if it
   ever does get clicked, it still shows a (loving) sad reply rather
   than silently failing. */
function initLoveQuestion() {
  const card = document.querySelector(".love-card");
  const yesBtn = document.getElementById("love-yes-btn");
  const noBtn = document.getElementById("love-no-btn");
  const answer = document.getElementById("love-answer");
  if (!card || !yesBtn || !noBtn || !answer) return;

  let answered = false;

  function showAnswer(text, mood) {
    answer.textContent = text;
    answer.classList.remove("is-yes", "is-no");
    answer.classList.add(mood === "yes" ? "is-yes" : "is-no");
    answer.classList.add("is-visible");
  }

  function rectsOverlap(a, b, pad = 10) {
    return !(
      a.right + pad < b.left ||
      a.left - pad > b.right ||
      a.bottom + pad < b.top ||
      a.top - pad > b.bottom
    );
  }

  function dodgeNoButton() {
    if (answered) return;

    // Use layout geometry (offsetLeft/Top/Width/Height), which is
    // completely unaffected by the CSS transform used to move the
    // button — unlike getBoundingClientRect, which would otherwise
    // report a mid-transition position and let the button drift
    // outside the card over repeated dodges.
    const cardWidth = card.clientWidth;
    const cardHeight = card.clientHeight;
    const baseLeft = noBtn.offsetLeft;
    const baseTop = noBtn.offsetTop;
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const pad = 14;
    const minX = pad - baseLeft;
    const maxX = cardWidth - pad - btnWidth - baseLeft;
    const minY = pad - baseTop;
    const maxY = cardHeight - pad - btnHeight - baseTop;

    const yes = {
      left: yesBtn.offsetLeft,
      right: yesBtn.offsetLeft + yesBtn.offsetWidth,
      top: yesBtn.offsetTop,
      bottom: yesBtn.offsetTop + yesBtn.offsetHeight,
    };

    let nextX = 0;
    let nextY = 0;

    for (let i = 0; i < 12; i++) {
      nextX = minX + Math.random() * Math.max(0, maxX - minX);
      nextY = minY + Math.random() * Math.max(0, maxY - minY);

      const candidate = {
        left: baseLeft + nextX,
        right: baseLeft + nextX + btnWidth,
        top: baseTop + nextY,
        bottom: baseTop + nextY + btnHeight,
      };

      if (!rectsOverlap(candidate, yes)) break;
    }

    noBtn.style.transform = `translate(${nextX}px, ${nextY}px)`;
  }

  yesBtn.addEventListener("click", () => {
    answered = true;
    noBtn.style.transform = "translate(0, 0)";
    showAnswer("I love you too, Jana 💗", "yes");

    const rect = yesBtn.getBoundingClientRect();
    launchConfetti(rect.left + rect.width / 2, rect.top, 90);
    launchWishSparkles(rect.left + rect.width / 2, rect.top - 6);
  });

  // Desktop: dodge as soon as the pointer gets close
  noBtn.addEventListener("mouseenter", dodgeNoButton);
  noBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    dodgeNoButton();
  });

  // Touch/mobile: dodge on the first tap instead of hover, so it still
  // slips away from a finger; a second, deliberate tap gets through.
  noBtn.addEventListener(
    "touchstart",
    (e) => {
      if (!answered) {
        e.preventDefault();
        dodgeNoButton();
      }
    },
    { passive: false }
  );

  noBtn.addEventListener("click", () => {
    showAnswer("Don't you dare 😭", "no");
  });
}

/* ---------- 7. "CELEBRATE AGAIN" BUTTON ---------- */
function initCelebrateButton() {
  const btn = document.getElementById("celebrate-btn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const rect = btn.getBoundingClientRect();
    launchConfetti(rect.left + rect.width / 2, rect.top, 130);
  });
}

/* ---------- 8. THE FINAL SURPRISE — grand finale sequence ----------
   A scripted, once-per-visit sequence that plays when #final-surprise
   scrolls into view:
     1. "Wait… there's one more thing 👀"            (shown immediately)
     2. after 2s   -> crossfades to the emotional message
     3. after ~6s  -> crossfades to "Happy Birthday, NAME 🎂✨" with a
                      confetti + sparkle burst
     4. shortly after -> the signature + Replay button fade in
   The ambient stars/hearts/glow in this section animate continuously,
   independent of the text sequence, for a constant "premium" feel.
------------------------------------------------------------------- */
function initFinalSurprise() {
  const section = document.getElementById("final-surprise");
  const waitEl = document.getElementById("final-wait");
  const storyEl = document.getElementById("final-story");
  const nameWrap = document.getElementById("final-name-wrap");
  const outro = document.getElementById("final-outro");
  if (!section || !waitEl || !storyEl || !nameWrap || !outro) return;

  populateFloaters("final-floaters", window.innerWidth < 600 ? 16 : 26);
  populateFinalStars();

  function playFinalSequence() {
    if (appState.finalPlayed) return;
    appState.finalPlayed = true;

    // Beat 1: the teaser line is visible as soon as the section is reached.
    waitEl.classList.add("is-active");

    // Beat 2: after 2s, crossfade into the emotional message.
    setTimeout(() => {
      waitEl.classList.remove("is-active");
      storyEl.classList.add("is-active");
    }, 2000);

    // Beat 3: after the message has had time to land, crossfade into the
    // birthday reveal itself, with a big celebratory burst.
    setTimeout(() => {
      storyEl.classList.remove("is-active");
      nameWrap.classList.add("is-active");

      launchConfetti(window.innerWidth / 2, window.innerHeight * 0.35, 160);
      launchWishSparkles(window.innerWidth / 2, window.innerHeight * 0.4);
    }, 2000 + 5200);

    // Beat 4: signature + Replay button fade in just after the name lands.
    setTimeout(() => {
      outro.classList.add("is-visible");
    }, 2000 + 5200 + 1100);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) playFinalSequence();
      });
    },
    { threshold: 0.5 }
  );

  observer.observe(section);
}

// A fine, slow-twinkling starfield scoped to the final surprise section
// (distinct from the global .particles layer so its density/timing can be
// tuned independently for this more cinematic moment).
function populateFinalStars() {
  const container = document.getElementById("final-stars");
  if (!container) return;

  const STAR_COUNT = window.innerWidth < 600 ? 34 : 60;

  for (let i = 0; i < STAR_COUNT; i++) {
    const el = document.createElement("span");
    el.classList.add("final-star");

    const size = Math.random() * 2.4 + 1;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.left = `${Math.random() * 100}%`;
    el.style.top = `${Math.random() * 100}%`;

    el.style.animationDuration = `${Math.random() * 3 + 2.5}s`;
    el.style.animationDelay = `${Math.random() * 4}s`;

    container.appendChild(el);
  }
}

/* ---------- 9. "REPLAY THE SURPRISE" — reset everything ---------- */
function initReplayButton() {
  const btn = document.getElementById("replay-btn");
  if (!btn) return;

  btn.addEventListener("click", resetExperience);
}

// Smoothly returns the whole page to its opening state: fades out through
// the same transition-overlay used on first open, swaps back to the intro
// screen, scrolls to top, and clears every one-shot animation/lock so the
// entire journey — gift box, wish, memories, finale — can play again.
function resetExperience() {
  const overlay = document.getElementById("transition-overlay");
  const introScreen = document.getElementById("intro-screen");
  const revealScreen = document.getElementById("reveal-screen");

  if (overlay) overlay.classList.add("is-active");

  setTimeout(() => {
    // ----- Screens -----
    if (introScreen) introScreen.classList.remove("is-hidden");
    if (revealScreen) revealScreen.classList.remove("is-visible");
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

    // ----- Gift box -----
    const giftBox = document.getElementById("gift-box");
    if (giftBox) giftBox.classList.remove("is-open");
    appState.giftOpened = false;

    // ----- Make a Wish / cake -----
    const cake = document.getElementById("cake");
    const wishBtn = document.getElementById("wish-btn");
    const wishMessage = document.getElementById("wish-message");
    if (cake) {
      cake.classList.remove(
        "is-clicked",
        "is-flickering",
        "is-blown-out",
        "is-knife-in",
        "is-cutting",
        "is-sliced"
      );
    }
    if (wishMessage) wishMessage.classList.remove("is-visible");
    const candlesBanner = document.getElementById("candles-banner");
    if (candlesBanner) candlesBanner.classList.remove("is-visible", "is-hiding");
    if (wishBtn) {
      wishBtn.classList.remove("is-done");
      wishBtn.querySelector(".wish-btn__text").textContent = "Make a Wish";
      wishBtn.querySelector(".wish-btn__icon").textContent = "✨";
    }
    appState.wished = false;

    // ----- "There's More…" -----
    const moreBtn = document.getElementById("more-btn");
    const moreContent = document.getElementById("more-content");
    if (moreContent) {
      moreContent.classList.remove("is-revealed");
      moreContent.querySelectorAll(".is-in-view").forEach((el) => el.classList.remove("is-in-view"));
    }
    if (moreBtn) {
      moreBtn.classList.remove("is-done");
      moreBtn.querySelector(".more-btn__text").textContent = "There's More…";
      moreBtn.querySelector(".more-btn__icon").textContent = "👀";
    }
    appState.moreRevealed = false;

    // ----- "One Last Surprise" -----
    const surpriseBtn = document.getElementById("surprise-btn");
    const surpriseContent = document.getElementById("surprise-content");
    if (surpriseContent) {
      surpriseContent.classList.remove("is-revealed");
      surpriseContent.querySelectorAll(".is-in-view").forEach((el) => el.classList.remove("is-in-view"));
    }
    if (surpriseBtn) {
      surpriseBtn.classList.remove("is-done");
      surpriseBtn.querySelector(".surprise-btn__text").textContent = "One Last Surprise";
      surpriseBtn.querySelector(".surprise-btn__icon").textContent = "🎁";
    }
    appState.surpriseRevealed = false;

    // ----- The grand finale itself -----
    const waitEl = document.getElementById("final-wait");
    const storyEl = document.getElementById("final-story");
    const nameWrap = document.getElementById("final-name-wrap");
    const outro = document.getElementById("final-outro");
    if (waitEl) waitEl.classList.remove("is-active");
    if (storyEl) storyEl.classList.remove("is-active");
    if (nameWrap) nameWrap.classList.remove("is-active");
    if (outro) outro.classList.remove("is-visible");
    appState.finalPlayed = false;

    // Note: the birthday song keeps looping through "Replay the Surprise" —
    // it's meant to play continuously for as long as the page is open.
  }, 550);

  // clear the overlay once the flash has finished playing
  setTimeout(() => {
    if (overlay) overlay.classList.remove("is-active");
  }, 1150);

  // ----- Progress bar + section nav -----
  const progressBar = document.getElementById("scroll-progress-bar");
  if (progressBar) progressBar.style.width = "0%";

  const navDots = document.querySelectorAll(".section-nav__dot");
  navDots.forEach((dot, i) => dot.classList.toggle("is-active", i === 0));
}

/* ---------- 10. SCROLL PROGRESS BAR ---------- */
// Fills a slim bar at the very top of the viewport based on how far the
// visitor has scrolled through the whole page. Doubles as the mobile-
// friendly "where am I" indicator once the dot nav hides itself below.
function initScrollProgress() {
  const bar = document.getElementById("scroll-progress-bar");
  if (!bar) return;

  let ticking = false;

  function updateProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateProgress();
}

/* ---------- 11. SECTION DOT NAVIGATION ---------- */
// A small set of dots for the sections that are always present in the DOM
// (the ones tucked behind "There's More…" / "One Last Surprise" are left
// out on purpose, since jumping to hidden content would look broken while
// it's still collapsed). Clicking a dot smooth-scrolls to its section; an
// IntersectionObserver keeps the correct dot highlighted while scrolling.
function initSectionNav() {
  const nav = document.getElementById("section-nav");
  if (!nav) return;

  const dots = Array.from(nav.querySelectorAll(".section-nav__dot"));
  if (!dots.length) return;

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = document.getElementById(dot.dataset.target);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const sections = dots
    .map((dot) => document.getElementById(dot.dataset.target))
    .filter(Boolean);
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeDot = dots.find((d) => d.dataset.target === entry.target.id);
        if (!activeDot) return;
        dots.forEach((d) => d.classList.remove("is-active"));
        activeDot.classList.add("is-active");
      });
    },
    { threshold: 0.5 }
  );

  sections.forEach((section) => observer.observe(section));
}
