const root = document.documentElement;
const themeButton = document.querySelector(".theme");
const menuButton = document.querySelector(".menu");
const nav = document.querySelector("#nav");

function labelTheme() {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  themeButton.textContent = next[0].toUpperCase() + next.slice(1);
  themeButton.setAttribute("aria-label", `Switch to ${next} theme`);
}
labelTheme();

themeButton.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  labelTheme();
});

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", open);
  menuButton.textContent = open ? "Close" : "Menu";
});

// Load the YouTube player only after a click, one video at a time.
let playing = null;
document.querySelectorAll(".video").forEach((button) => {
  button.addEventListener("click", () => {
    if (playing) playing.frame.replaceWith(playing.button);
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.video}?autoplay=1&rel=0&playsinline=1`;
    frame.title = button.getAttribute("aria-label").replace("Play ", "");
    frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    button.replaceWith(frame);
    frame.focus();
    playing = { frame, button };
  });
});
