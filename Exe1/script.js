let div = document.getElementById("aa");

let p = document.createElement("p");
p.textContent = "ceci est un paragraphe";
div.appendChild(p);

p.textContent = "le texte a ete modif";
p.style.backgroundColor = "lightblue";
p.style.textAlign = "center";
p.style.padding = "10px";

div.addEventListener("click", function() {
    p.textContent = "un clic a ete detec";
});

let bmodif = document.getElementById("modifier");
let bstyle = document.getElementById("style");

let container = document.createElement("div");
container.style.textAlign = "center";
container.style.marginTop = "20px";

container.appendChild(bmodif);
container.appendChild(bstyle);

document.body.appendChild(container);

[bmodif, bstyle].forEach(btn => {
    btn.style.padding = "10px 20px";
    btn.style.margin = "10px";
    btn.style.border = "none";
    btn.style.borderRadius = "8px";
    btn.style.backgroundColor = "#3498db";
    btn.style.color = "white";
    btn.style.cursor = "pointer";
});

bmodif.addEventListener("click", function() {
    p.textContent = "le texte a ete modif via bouton";
});

bstyle.addEventListener("click", function() {
    p.style.backgroundColor = "lightgreen";
    p.style.textAlign = "center";
});