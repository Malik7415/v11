document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");

  if (toggle && nav) {
    function openMenu() {
      nav.classList.add("is-open");
      toggle.classList.add("is-active");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Fermer le menu");
    }

    function closeMenu() {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-active");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Ouvrir le menu");
    }

    toggle.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu();
      });
    });

    document.addEventListener("click", function (event) {
      var clickedInsideNav = nav.contains(event.target);
      var clickedToggle = toggle.contains(event.target);

      if (window.innerWidth <= 820 && nav.classList.contains("is-open") && !clickedInsideNav && !clickedToggle) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) {
        closeMenu();
      }
    });
  }

  var form = document.getElementById("contactForm");
  var feedback = document.getElementById("formFeedback");

  if (!form || !feedback) {
    return;
  }

  function setFeedback(message, isSuccess) {
    feedback.textContent = message;
    feedback.classList.toggle("is-success", Boolean(isSuccess));
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var contactEmail = (form.getAttribute("data-contact-email") || "").trim();
    var nameInput = form.elements.namedItem("name");
    var emailInput = form.elements.namedItem("email");
    var phoneInput = form.elements.namedItem("phone");
    var messageInput = form.elements.namedItem("message");

    if (!contactEmail || contactEmail === "VOTRE_EMAIL_DE_CONTACT") {
      setFeedback("Remplacez d’abord VOTRE_EMAIL_DE_CONTACT dans le HTML.", false);
      return;
    }

    var name = nameInput ? nameInput.value.trim() : "";
    var email = emailInput ? emailInput.value.trim() : "";
    var phone = phoneInput ? phoneInput.value.trim() : "";
    var message = messageInput ? messageInput.value.trim() : "";

    if (!name || !email || !phone || !message) {
      setFeedback("Merci de remplir tous les champs.", false);
      return;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setFeedback("Merci de saisir une adresse email valide.", false);
      return;
    }

    var subject = "Nouvelle demande - Repère Local Studio";
    var body = [
      "Nom : " + name,
      "Email : " + email,
      "Téléphone : " + phone,
      "",
      "Message :",
      message
    ].join("\n");

    var mailtoUrl =
      "mailto:" +
      contactEmail +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    setFeedback("Ouverture de votre messagerie...", true);
    window.location.href = mailtoUrl;
  });
});