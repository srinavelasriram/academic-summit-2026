function register() {
    document.getElementById("popup").classList.add("show");
}

function closePopup() {
    document.getElementById("popup").classList.remove("show");
}


function submitForm() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let field = document.getElementById("field").value;

    if (name === "" || email === "" || field === "") {
        alert("Please complete all the fields.");
        return;
    }

    alert(
        "Welcome " +
        name +
        "!\n\nYour Academic Summit 2026 registration has been received."
    );

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("field").value = "";

    closePopup();
}


/* Close popup when clicking outside */

document.getElementById("popup").addEventListener("click", function(event) {

    if (event.target === this) {
        closePopup();
    }

});


/* Keyboard shortcut */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closePopup();
    }

});
// ===============================
// ACADEMIC SUMMIT 2026
// INTERACTIVE JAVASCRIPT
// ===============================


// ---------- REGISTER POPUP ----------

function register() {
    document.getElementById("popup").classList.add("show");
}

function closePopup() {
    document.getElementById("popup").classList.remove("show");
}


function submitForm() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const field = document.getElementById("field").value;

    if (name === "" || email === "" || field === "") {
        alert("Please complete all the fields.");
        return;
    }

    alert(
        "Welcome " + name +
        "!\n\nYour Academic Summit 2026 registration is confirmed."
    );

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("field").value = "";

    closePopup();
}


// ---------- CLOSE POPUP ----------

const popup = document.getElementById("popup");

if (popup) {
    popup.addEventListener("click", function(event) {
        if (event.target === popup) {
            closePopup();
        }
    });
}


// ---------- ESCAPE KEY ----------

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closePopup();
    }

});


// ---------- MOUSE LIGHT EFFECT ----------

document.addEventListener("mousemove", function(event) {

    const x = event.clientX;
    const y = event.clientY;

    document.body.style.setProperty("--mouse-x", x + "px");
    document.body.style.setProperty("--mouse-y", y + "px");

});


// ---------- SCROLL REVEAL ----------

const sections = document.querySelectorAll(
    ".cards article, .event, .speaker, .section-heading"
);

const observer = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }

        });

    },
    {
        threshold: 0.15
    }
);

sections.forEach(function(section) {
    observer.observe(section);
});


// ---------- COUNTDOWN ----------

const summitDate = new Date("October 15, 2026 09:00:00").getTime();

function countdown() {

    const now = new Date().getTime();
    const difference = summitDate - now;

    if (difference <= 0) {
        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) /
        1000
    );

    const countdownElement = document.getElementById("countdown");

    if (countdownElement) {

        countdownElement.innerHTML =
            days + "D " +
            String(hours).padStart(2, "0") + "H " +
            String(minutes).padStart(2, "0") + "M " +
            String(seconds).padStart(2, "0") + "S";

    }
}

setInterval(countdown, 1000);

countdown();