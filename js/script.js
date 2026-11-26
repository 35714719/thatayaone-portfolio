
/* =========================
   1. MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});


/* =========================
   2. LIGHT AND DARK THEME
========================= */

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "🌙";
} else {
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    localStorage.setItem(
        "portfolio-theme",
        isLight ? "light" : "dark"
    );

    themeToggle.textContent = isLight ? "🌙" : "☀️";

});


/* =========================
   3. PROJECT INFORMATION
========================= */

const projects = {

    vending: {
        title: "Smart Vending Machine Systems",

        description:
            "Professional experience at Positech involving ESP32 configuration, vending-machine systems, motor drivers and hardware testing.",

        technologies:
            "ESP32, embedded systems, electronics and hardware testing.",

        objectives:
            "Support reliable vending-machine operation through hardware configuration, testing and troubleshooting."
    },

    python: {
        title: "Python Programming",

        description:
            "Programming exercises and projects completed while developing programming fundamentals and problem-solving abilities.",

        technologies:
            "Python, programming logic and debugging.",

        objectives:
            "Improve coding ability and understand how software can solve practical problems."
    },

    portfolio: {
        title: "Developer Portfolio",

        description:
            "A personal responsive website designed and developed to present technical experience, skills and projects.",

        technologies:
            "HTML5, CSS3 and JavaScript.",

        objectives:
            "Create a professional online presence and demonstrate front-end development skills."
    }

};


/* =========================
   4. PROJECT MODAL
========================= */

const projectModal = document.getElementById("project-modal");

const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalTechnologies = document.getElementById("modal-technologies");
const modalObjectives = document.getElementById("modal-objectives");

const modalClose = document.getElementById("modal-close");
const modalDone = document.getElementById("modal-done");

let previouslyFocusedElement = null;

function openProject(projectName) {

    const project = projects[projectName];

    if (!project) {
        return;
    }

    previouslyFocusedElement = document.activeElement;

    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalTechnologies.textContent = project.technologies;
    modalObjectives.textContent = project.objectives;

    projectModal.classList.add("show");

    projectModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    modalClose.focus();

}

function closeProject() {

    projectModal.classList.remove("show");

    projectModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (previouslyFocusedElement) {
        previouslyFocusedElement.focus();
    }

}

modalClose.addEventListener("click", closeProject);

modalDone.addEventListener("click", closeProject);

projectModal.addEventListener("click", function (event) {

    if (event.target === projectModal) {
        closeProject();
    }

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && projectModal.classList.contains("show")) {
        closeProject();
    }

});


/* =========================
   5. CONTACT FORM
========================= */

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

// IMPORTANT: Replace this with your real email address.
const recipientEmail = "YOUR_EMAIL@example.com";

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();

    const email = document.getElementById("contact-email").value.trim();

    const subject = document.getElementById("contact-subject").value.trim();

    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !subject || !message) {

        formStatus.textContent = "Please complete all fields.";

        return;

    }

    if (recipientEmail === "YOUR_EMAIL@example.com") {

        formStatus.textContent =
            "Please configure the portfolio email address before using this form.";

        return;

    }

    const emailSubject = encodeURIComponent(subject);

    const emailBody = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    const mailtoLink =
        "mailto:" + recipientEmail +
        "?subject=" + emailSubject +
        "&body=" + emailBody;

    formStatus.textContent = "Opening your email application...";

    window.location.href = mailtoLink;

});


/* =========================
   6. AUTOMATIC FOOTER YEAR
========================= */

document.getElementById("current-year").textContent =
    new Date().getFullYear();


/* =========================
   7. CONSOLE MESSAGE
========================= */

console.log("Thatayaone.dev portfolio is running successfully!");
