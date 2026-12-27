const options = ["pierre", "papier", "ciseaux"];
// chaque choix gagne contre la valeur associée
const bat = { pierre: "ciseaux", papier: "pierre", ciseaux: "papier" };
let scoreJoueur = 0;
let scoreOrdi = 0;

document.querySelectorAll("button").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    const joueur = bouton.dataset.choix;
    const ordi = options[Math.floor(Math.random() * 3)];
    let message;

    if (joueur === ordi) {
      message = "Égalité !";
    } else if (bat[joueur] === ordi) {
      message = "Tu gagnes !";
      scoreJoueur++;
    } else {
      message = "L'ordinateur gagne !";
      scoreOrdi++;
    }

    document.getElementById("resultat").textContent = `Ordinateur : ${ordi}. ${message}`;
    document.getElementById("scoreJoueur").textContent = scoreJoueur;
    document.getElementById("scoreOrdi").textContent = scoreOrdi;
  });
});
