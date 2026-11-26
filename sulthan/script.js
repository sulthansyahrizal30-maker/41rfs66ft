const CONFIG = {
  password: "12102x2087",
  canvaUrl: "https://miru.my.canva.site/2087"
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

window.addEventListener("load", () => {
  setTimeout(() => $("#loader")?.classList.add("hide"), 650);
});

$$(".scroll-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.target);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

const gift = $("#giftBox");
const giftMessage = $("#giftMessage");
gift?.addEventListener("click", () => {
  gift.classList.add("open");
  giftMessage.classList.add("show");
  $("#giftHint").textContent = "a little message for you ♥";
});

const envelope = $("#envelope");
const letterModal = $("#letterModal");
envelope?.addEventListener("click", () => {
  envelope.classList.toggle("open");
  if (envelope.classList.contains("open")) {
    setTimeout(() => openModal(letterModal), 500);
  }
});

function openModal(modal) {
  modal?.classList.add("show");
  modal?.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal(modal) {
  modal?.classList.remove("show");
  modal?.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
$("#closeLetter")?.addEventListener("click", () => closeModal(letterModal));
letterModal?.querySelector(".modal-backdrop")?.addEventListener("click", () => closeModal(letterModal));

const gateModal = $("#gateModal");
$("#openGate")?.addEventListener("click", () => {
  openModal(gateModal);
  setTimeout(() => $("#passwordInput")?.focus(), 100);
});
$("#closeGate")?.addEventListener("click", () => closeModal(gateModal));
gateModal?.querySelector(".modal-backdrop")?.addEventListener("click", () => closeModal(gateModal));

function unlock() {
  const input = $("#passwordInput");
  const error = $("#passwordError");
  if (!input) return;
  if (input.value === CONFIG.password) {
    closeModal(gateModal);
    const success = $("#success");
    success.hidden = false;
    success.scrollIntoView({ behavior: "smooth" });
    $("#canvaLink").href = CONFIG.canvaUrl;
    $("#canvaLink").onclick = (e) => {
      if (CONFIG.canvaUrl === "PASTE_CANVA_LINK_HERE") {
        e.preventDefault();
        alert("Link Canva belum dipasang. Buka script.js lalu ganti CONFIG.canvaUrl dengan link Canva kamu.");
      }
    };
  } else {
    error.textContent = "password-nya belum benar. coba lagi pelan-pelan ♥";
    input.select();
  }
}
$("#submitPassword")?.addEventListener("click", unlock);
$("#passwordInput")?.addEventListener("keydown", e => {
  if (e.key === "Enter") unlock();
});

const music = $("#bgMusic");
const musicBtn = $("#musicBtn");
musicBtn?.addEventListener("click", async () => {
  if (!music) return;
  try {
    if (music.paused) {
      await music.play();
      musicBtn.classList.add("playing");
      musicBtn.innerHTML = "<span>♫</span>";
    } else {
      music.pause();
      musicBtn.classList.remove("playing");
      musicBtn.innerHTML = "<span>♪</span>";
    }
  } catch {
    alert("Musik belum tersedia. Masukkan file MP3 ke assets/music/birthday.mp3.");
  }
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });
$$(".reveal").forEach(el => observer.observe(el));

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeModal(letterModal);
    closeModal(gateModal);
  }
});
