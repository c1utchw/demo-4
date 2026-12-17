const menu = document.querySelector(".menu");
const navigation = document.querySelector("#navigation");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  navigation.hidden = !open;
}

menu.addEventListener("click", () => setMenu(navigation.hidden));
navigation.addEventListener("click", () => setMenu(false));
document.addEventListener("pointerdown", (event) => {
  if (!event.target.closest("header")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !navigation.hidden) {
    setMenu(false);
    menu.focus();
  }
});

for (const button of document.querySelectorAll(".faq button")) {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  button.addEventListener("click", () => {
    const open = panel.hidden;
    panel.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.querySelector("b").textContent = open ? "−" : "+";
  });
}

if ("IntersectionObserver" in window) {
  const portrait = document.querySelector(".portrait");
  if (portrait) {
    const light = new IntersectionObserver(([entry]) => {
      portrait.classList.toggle("sphere-lit", entry.isIntersecting);
    });
    light.observe(portrait);
  }
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("arriving");
        reveal.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll(".cards a, .orb, .service h1, .consultation-title, .reading, .form, .about, blockquote, .faq, .cta").forEach(element => reveal.observe(element));
}
