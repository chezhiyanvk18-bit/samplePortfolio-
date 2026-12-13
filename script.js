// 0. Load style.css and give it to Tailwind (needs a web server, not a double-click)
fetch("style.css")
  .then((response) => response.text())
  .then((css) => {
    const style = document.createElement("style");
    style.type = "text/tailwindcss";
    style.textContent = css;
    document.head.append(style);
  });

// 1. Open and close the mobile menu
const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");
menuBtn.onclick = () => {
  const isHidden = menu.classList.toggle("hidden");
  menu.classList.toggle("flex", !isHidden);
  menuBtn.setAttribute("aria-expanded", !isHidden);
};
menu.onclick = () => { if (menuBtn.offsetParent) menuBtn.click(); };

// 2. Playground: add or remove the class written on the button
const box = document.getElementById("box");
document.querySelectorAll(".toggle").forEach((btn) => {
  btn.onclick = () => {
    const name = btn.textContent;
    if (name === "bg-pink-300") box.classList.toggle("bg-amber-300");
    btn.setAttribute("aria-pressed", box.classList.toggle(name));
    btn.classList.toggle("ring-4");
  };
});
