const header = document.querySelector("header");
const enTete = document.createElement("div");
const main = document.querySelector("main");
const title = document.querySelector(".title");
const desc = document.querySelector(".description");

enTete.classList.add("enTete");
enTete.classList.add("hidden");

const Logo = document.createElement("img");
Logo.src = "./ASSETS/PHOTOS/LOGO.png";
Logo.alt = "Logo Seaside running";

header.appendChild(enTete);
enTete.appendChild(Logo);

const height = window.getComputedStyle(enTete).height;
main.style.marginTop = height;
const head = document.createElement("div");
head.classList.add("head");

main.appendChild(head);

setTimeout(() => {
  enTete.style.background = "orange";
  enTete.style.transform = "translateY(0)";
  head.style.transform = "translateY(0)";
  title.style.opacity = "1";
}, 100);

setTimeout(() => {
  title.style.opacity = "0";
}, 3000);
const hidden = document.querySelector(".hidden");
setTimeout(() => {
  desc.style.opacity = "1";
  hidden.style.opacity = "0.5";
}, 4200);

const button = document.querySelector(".next");
const form = document.querySelector(".form");
button.addEventListener("click", () => {
  button.style.transform = "scale(1.2)";
  setTimeout(() => {
    button.style.transform = "scale(1)";
    hidden.style.opacity = "1";
  }, 100);

  desc.style.opacity = "0";

  setTimeout(() => {
    form.style.opacity = "1";
  }, 500);
});

const pay = document.querySelector("#pay");
const helloasso = document.querySelector("#haWidget");

document.querySelector("#pay").addEventListener("change", function (e) {
  let valeur = e.target.value;
  if (valeur === "payOnline") {
    helloasso.style.display = "block";
  }
  if (valeur === "payOnReel") {
    helloasso.style.display = "none";
  }
});

const msgBienvenue = document.createElement("p");

msgBienvenue.classList.add("merci");
msgBienvenue.style.display = "none";
msgBienvenue.style.color = "orange";
msgBienvenue.style.fontSize = "2rem";
msgBienvenue.style.textAlign = "center";
msgBienvenue.style.marginTop = "20px";

form.parentNode.insertBefore(msgBienvenue, form.nextSibling);

form.addEventListener("submit", function (e) {
  // On affiche un message après clic
  e.preventDefault();
  const prenom = document.querySelector('input[placeholder="Prenom"]').value;
  msgBienvenue.innerText = `🎉 Bienvenue dans la famille SeaSide Run, ${prenom} !`;
  msgBienvenue.style.display = "block";

  form.style.opacity = "0.3";
});
