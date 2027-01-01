// Chargement de la navbar et du footer dans toutes les pages

async function chargerComposant(idConteneur, chemin) {
  try {
    const reponse = await fetch(chemin);
    if (!reponse.ok) {
      throw new Error("Impossible de charger " + chemin);
    }
    const html = await reponse.text();
    document.getElementById(idConteneur).innerHTML = html;
  } catch (erreur) {
    console.log("Erreur :", erreur.message);
  }
}

function activerLienNavbar() {
  const pageCourante = document.body.getAttribute("data-page");
  const navLiens = document.querySelectorAll(".nav-lien");

  for (const lien of navLiens) {
    if (lien.getAttribute("data-page") === pageCourante) {
      lien.classList.add("actif");
    }
  }
}

function initialiserModalAuth() {
  const btnConnexion = document.getElementById("btn-connexion");
  const modalAuth = document.getElementById("modal-auth");
  const modalBoite = document.getElementById("modal-boite");

  const tabConnexion = document.getElementById("tab-connexion");
  const tabInscription = document.getElementById("tab-inscription");
  const formConnexion = document.getElementById("form-connexion");
  const formInscription = document.getElementById("form-inscription");
  const messageAuth = document.getElementById("message-auth");
  const badgeUtilisateur = document.getElementById("utilisateur-connecte");

  function ouvrirModal() {
    messageAuth.hidden = true;
    modalAuth.hidden = false;
  }

  function fermerModal() {
    modalAuth.hidden = true;
  }

  function afficherOngletAuth(mode) {
    messageAuth.hidden = true;
    if (mode === "connexion") {
      formConnexion.hidden = false;
      formInscription.hidden = true;
      tabConnexion.classList.add("actif");
      tabInscription.classList.remove("actif");
    } else {
      formConnexion.hidden = true;
      formInscription.hidden = false;
      tabConnexion.classList.remove("actif");
      tabInscription.classList.add("actif");
    }
  }

  function afficherMessageAuth(texte, estErreur) {
    messageAuth.textContent = texte;
    messageAuth.hidden = false;
    messageAuth.classList.remove("message-succes", "message-erreur");
    if (estErreur) {
      messageAuth.classList.add("message-erreur");
    } else {
      messageAuth.classList.add("message-succes");
    }
  }

  btnConnexion.addEventListener("click", ouvrirModal);
  modalAuth.addEventListener("click", fermerModal);
  modalBoite.addEventListener("click", e => {
    e.stopPropagation();
  });

  tabConnexion.addEventListener("click", () => afficherOngletAuth("connexion"));
  tabInscription.addEventListener("click", () => afficherOngletAuth("inscription"));

  formConnexion.addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const mdp = document.getElementById("login-mdp").value.trim();

    try {
      if (email === "" || mdp === "") {
        throw new Error("Veuillez saisir votre e-mail et votre mot de passe.");
      }

      badgeUtilisateur.textContent = email;
      badgeUtilisateur.hidden = false;
      btnConnexion.textContent = "Compte";
      afficherMessageAuth("Connexion réussie.", false);
      formConnexion.reset();
    } catch (erreur) {
      afficherMessageAuth(erreur.message, true);
    }
  });

  formInscription.addEventListener("submit", e => {
    e.preventDefault();
    const nom = document.getElementById("reg-nom").value.trim();
    const prenom = document.getElementById("reg-prenom").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const mdp = document.getElementById("reg-mdp").value.trim();

    try {
      if (nom === "" || prenom === "" || email === "" || mdp === "") {
        throw new Error("Veuillez remplir tous les champs obligatoires.");
      }

      if (!email.includes("@")) {
        throw new Error("Adresse e-mail invalide.");
      }

      badgeUtilisateur.textContent = `Bonjour, ${prenom}`;
      badgeUtilisateur.hidden = false;
      btnConnexion.textContent = "Compte";
      afficherMessageAuth(`Compte créé avec succès pour ${prenom} ${nom}.`, false);
      formInscription.reset();
    } catch (erreur) {
      afficherMessageAuth(erreur.message, true);
    }
  });
}

function initialiserLangue() {
  const selectLangue = document.getElementById("select-langue");
  const topBienvenue = document.getElementById("top-bienvenue");

  selectLangue.addEventListener("change", () => {
    if (selectLangue.value === "ar") {
      topBienvenue.textContent = "مرحبا بكم";
    } else {
      topBienvenue.textContent = "Bienvenue";
    }
  });
}

async function initialiserLayout() {
  await chargerComposant("navbar-conteneur", "composants/navbar.html");
  await chargerComposant("footer-conteneur", "composants/footer.html");
  activerLienNavbar();
  initialiserLangue();
  initialiserModalAuth();
}

initialiserLayout();
