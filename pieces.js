// Récupération des pièces depuis le fichier JSON
const reponse = await fetch("pieces-autos.json");
const pieces = await reponse.json();

// on cree les balises pour afficher les elements
for (let i = 0; i < pieces.length; i++) {
  const article = pieces[i];
  const imageElement = document.createElement("img");
  imageElement.src = article.image;
  const nomElement = document.createElement("h2");
  nomElement.innerText = article.nom;
  const prixElement = document.createElement("p");
  prixElement.innerText = `Prix: ${article.prix} € (${
    article.prix < 35 ? "€" : "€€€"
  })`;
  const categorieElement = document.createElement("p");
  categorieElement.innerText = article.categorie ?? "(aucune catégorie)";
  const descriptionElement = document.createElement("p");
  descriptionElement.innerText =
    article.description ?? "Pas de description pour le moment.";
  const disponibiliteElement = document.createElement("p");
  disponibiliteElement.innerText = article.disponibilite
    ? "En stock"
    : "Rupture de stock";

  // on recupère la div class = fiches et on attribue une position dans le DOM aux elements créés
  const sectionFiche = document.querySelector(".fiches");
  sectionFiche.appendChild(imageElement);
  sectionFiche.appendChild(nomElement);
  sectionFiche.appendChild(prixElement);
  sectionFiche.appendChild(categorieElement);
  sectionFiche.appendChild(descriptionElement);
  sectionFiche.appendChild(disponibiliteElement);
}
