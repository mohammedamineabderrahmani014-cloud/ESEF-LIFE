// Navigation mobile
const menuToggle = document.querySelector("#menuToggle");
const primaryNav = document.querySelector("#primaryNav");

menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "Fermer" : "Menu";
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "Menu";
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// Mode sombre
const themeToggle = document.querySelector("#themeToggle");

function setTheme(isDark) {
  document.body.classList.toggle("dark-theme", isDark);
  themeToggle.textContent = isDark ? "Mode clair" : "Mode sombre";
  themeToggle.setAttribute("aria-label", isDark ? "Activer le mode clair" : "Activer le mode sombre");
}

try {
  setTheme(localStorage.getItem("esef-life-theme") === "dark");
} catch (error) {
  setTheme(false);
}

themeToggle.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark-theme");
  setTheme(isDark);
  try {
    localStorage.setItem("esef-life-theme", isDark ? "dark" : "light");
  } catch (error) {
    // Le theme reste actif meme si le stockage est bloque.
  }
});

// Horloge et date dynamiques
const liveDate = document.querySelector("#liveDate");
const liveClock = document.querySelector("#liveClock");

function updateDateTime() {
  const now = new Date();
  liveDate.textContent = now.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  liveClock.textContent = now.toLocaleTimeString("fr-FR");
}

updateDateTime();
window.setInterval(updateDateTime, 1000);

// Recherche et filtrage commun
function applySearchAndFilter(searchId, gridId, emptyId, targetName) {
  const searchInput = document.querySelector(searchId);
  const grid = document.querySelector(gridId);
  const emptyMessage = document.querySelector(emptyId);
  if (!searchInput || !grid) return;

  const cards = grid.querySelectorAll("[data-search], [data-category]");

  function update() {
    const query = searchInput.value.trim().toLowerCase();
    const activeButton = document.querySelector(`.filter-button.active[data-target="${targetName}"]`);
    const category = activeButton ? activeButton.dataset.filter : "all";
    let visibleCount = 0;

    cards.forEach((card) => {
      const text = (card.dataset.search || "").toLowerCase();
      const matchesText = text.includes(query) || card.textContent.toLowerCase().includes(query);
      const matchesCategory = category === "all" || card.dataset.category === category;
      const visible = matchesText && matchesCategory;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    emptyMessage.hidden = visibleCount > 0;
  }

  searchInput.addEventListener("input", update);
  document.querySelectorAll(`.filter-button[data-target="${targetName}"]`).forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(`.filter-button[data-target="${targetName}"]`).forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
      update();
    });
  });
}

applySearchAndFilter("#formationSearch", "#formationGrid", "#formationEmpty", "formations");
applySearchAndFilter("#eventSearch", "#eventGrid", "#eventEmpty", "events");

const librarySearch = document.querySelector("#librarySearch");
const libraryCards = document.querySelectorAll("#libraryGrid [data-search]");
const libraryEmpty = document.querySelector("#libraryEmpty");

librarySearch.addEventListener("input", () => {
  const query = librarySearch.value.trim().toLowerCase();
  let visibleCount = 0;
  libraryCards.forEach((card) => {
    const visible = card.dataset.search.includes(query) || card.textContent.toLowerCase().includes(query);
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  libraryEmpty.hidden = visibleCount > 0;
});

// Affichage des details des formations et evenements
document.querySelectorAll(".details-button").forEach((button) => {
  button.addEventListener("click", () => {
    const panel = document.querySelector(`#${button.dataset.details}`);
    if (!panel) return;
    const isOpen = !panel.hidden;
    panel.hidden = isOpen;
    button.textContent = isOpen ? "Voir les details" : "Masquer les details";
  });
});

// Affichage et masquage des mots de passe
document.querySelectorAll(".password-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.querySelector(`#${button.dataset.password}`);
    const showPassword = input.type === "password";
    input.type = showPassword ? "text" : "password";
    button.textContent = showPassword ? "Masquer" : "Afficher";
  });
});

// Validation des formulaires
function showFieldError(inputId, message) {
  const input = document.querySelector(`#${inputId}`);
  const error = document.querySelector(`#${inputId}Error`);
  if (input) input.setAttribute("aria-invalid", String(Boolean(message)));
  if (error) error.textContent = message;
}

function clearRegistrationErrors() {
  ["fullName", "studentEmail", "phone", "program", "level", "password", "confirmPassword"].forEach((id) => showFieldError(id, ""));
  document.querySelector("#consentError").textContent = "";
}

function validateRegistration() {
  clearRegistrationErrors();
  let valid = true;
  let firstInvalid = null;

  function fail(id, message) {
    showFieldError(id, message);
    valid = false;
    if (!firstInvalid) firstInvalid = document.querySelector(`#${id}`);
  }

  const fullName = document.querySelector("#fullName").value.trim();
  const email = document.querySelector("#studentEmail");
  const phone = document.querySelector("#phone").value.trim();
  const password = document.querySelector("#password").value;
  const confirmation = document.querySelector("#confirmPassword").value;

  if (fullName.length < 3) fail("fullName", "Saisissez au moins 3 caracteres.");
  if (!email.value.trim() || !email.validity.valid) fail("studentEmail", "Saisissez une adresse e-mail valide.");
  if (!/^[+()\d\s.-]{8,20}$/.test(phone) || phone.replace(/\D/g, "").length < 8) fail("phone", "Saisissez un numero valide.");
  if (!document.querySelector("#program").value) fail("program", "Choisissez une filiere.");
  if (!document.querySelector("#level").value) fail("level", "Choisissez un niveau.");
  if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) {
    fail("password", "Utilisez 8 caracteres, une majuscule, une minuscule et un chiffre.");
  }
  if (!confirmation || confirmation !== password) fail("confirmPassword", "Les mots de passe doivent etre identiques.");
  if (!document.querySelector("#consent").checked) {
    document.querySelector("#consentError").textContent = "Veuillez confirmer la nature demonstrative.";
    valid = false;
  }
  if (firstInvalid) firstInvalid.focus();
  return valid;
}

const registrationForm = document.querySelector("#registrationForm");
const registrationStatus = document.querySelector("#registrationStatus");

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  registrationStatus.classList.remove("error");
  if (!validateRegistration()) {
    registrationStatus.textContent = "Veuillez corriger les champs signales.";
    registrationStatus.classList.add("error");
    return;
  }
  const firstName = document.querySelector("#fullName").value.trim().split(/\s+/)[0];
  registrationStatus.textContent = `Merci ${firstName} ! La demonstration est valide. Aucune donnée n'a été envoyée.`;
  registrationForm.reset();
  clearRegistrationErrors();
});

const contactForm = document.querySelector("#contactForm");
const contactStatus = document.querySelector("#contactStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactStatus.classList.remove("error");

  const fields = [
    ["contactName", "Saisissez au moins 3 caracteres."],
    ["contactEmail", "Saisissez une adresse e-mail valide."],
    ["contactSubject", "Saisissez un sujet de 3 caracteres minimum."],
    ["contactMessage", "Saisissez un message de 10 caracteres minimum."]
  ];
  let valid = true;
  let firstInvalid = null;

  fields.forEach(([id, message]) => {
    const input = document.querySelector(`#${id}`);
    let fieldValid = input.value.trim().length >= Number(input.getAttribute("minlength") || 1);
    if (input.type === "email") fieldValid = input.validity.valid;
    showFieldError(id, fieldValid ? "" : message);
    if (!fieldValid) {
      valid = false;
      if (!firstInvalid) firstInvalid = input;
    }
  });

  if (!valid) {
    contactStatus.textContent = "Le message contient des erreurs.";
    contactStatus.classList.add("error");
    if (firstInvalid) firstInvalid.focus();
    return;
  }
  contactStatus.textContent = "Votre formulaire est valide. Aucun message n'a ete envoye : il s'agit d'une demonstration.";
  contactForm.reset();
  fields.forEach(([id]) => showFieldError(id, ""));
});

// Retour en haut
const backToTop = document.querySelector("#backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Navigation active et animations au défilement
const navLinks = document.querySelectorAll(".primary-nav a");
const observedSections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {
  let currentId = "accueil";
  observedSections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) currentId = section.id;
  });
  navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`));
}, { passive: true });

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}
