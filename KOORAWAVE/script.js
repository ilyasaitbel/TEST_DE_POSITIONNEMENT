document.getElementById("reservation").addEventListener("submit", function(e){

e.preventDefault();

document.querySelectorAll(".error").forEach(element => element.textContent = "");

let nom = document.getElementById("nom").value.trim();
let email = document.getElementById("email").value;
let telephone = document.getElementById("tel").value;
let match = document.getElementById("match").value;
let tickets = document.getElementById("tickets").value;
let conditions = document.getElementById("conditions").checked;
let categorie = document.querySelector(".place:checked");

let valide = true;

if(nom.length < 3){
document.getElementById("nomError").textContent = "Nom invalide";
valide = false;
}

let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailRegex.test(email)){
document.getElementById("emailError").textContent = "Email invalide";
valide = false;
}

if(telephone.length !== 10){
document.getElementById("telError").textContent = "Telephone invalide";
valide = false;
}

if(match === ""){
document.getElementById("matchError").textContent = "Choisissez un match";
valide = false;
}

if(!categorie){
document.getElementById("placeError").textContent = "Choisissez une catégorie";
valide = false;
}

if(tickets < 1 || tickets > 10){
document.getElementById("numberError").textContent = "Nombre de tickets entre 1 et 10";
valide = false;
}

if(!conditions){
document.getElementById("conditionsError").textContent = "Acceptez les conditions";
valide = false;
}

if(valide){
document.getElementById("messagesuccess").textContent = "Réservation réussie";
document.getElementById("reservation").reset();
}
});