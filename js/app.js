
/* =================================
   GOA WEBSITE — MAIN APPLICATION
================================= */

const loginPage = document.getElementById("loginPage");
const scarePage = document.getElementById("scarePage");
const welcomePage = document.getElementById("welcomePage");

const loginForm = document.getElementById("loginForm");
const nameInput = document.getElementById("travellerName");

const errorMessage = document.getElementById("errorMessage");

const welcomeTitle = document.getElementById("welcomeTitle");
const welcomeMessage = document.getElementById("welcomeMessage");

const specialMessage = document.getElementById("specialMessage");

const escapeButton = document.getElementById("escapeButton");
const continueButton = document.getElementById("continueButton");

let currentTraveller = null;


/* PAGE SWITCHING */

function showPage(page) {

    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    page.classList.add("active");

}


/* NORMALIZE NAME */

function normalizeName(name) {

    return name
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase();

}


/* LOGIN */

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredName = normalizeName(nameInput.value);

    errorMessage.textContent = "";

    if (!enteredName) {

        errorMessage.textContent = "Please enter your name.";
        return;

    }

    const traveller = travellers.find(person =>
        normalizeName(person.name) === enteredName
    );

    if (traveller) {

        currentTraveller = traveller;

        showWelcome(traveller);

    } else {

        showPage(scarePage);

    }

});


/* WRONG NAME */

escapeButton.addEventListener("click", function() {

    showPage(loginPage);

    nameInput.value = "";
    errorMessage.textContent = "";

    nameInput.focus();

});


/* WELCOME EXPERIENCE */

function showWelcome(traveller) {

    welcomeTitle.textContent = `Welcome, ${traveller.name}!`;

    if (traveller.special) {

        welcomeMessage.textContent =
            "A little surprise has been waiting just for you.";

        specialMessage.classList.remove("hidden");

    } else {

        welcomeMessage.textContent =
            "Bags packed? Smiles ready? Goa is waiting for you! " +
            "Have the most wonderful journey.";

        specialMessage.classList.add("hidden");

    }

    showPage(welcomePage);

}


/* CONTINUE */

continueButton.addEventListener("click", function() {

    if (!currentTraveller) return;

    /*
       Stage 2:
       This button will lead to the actual
       Goa travel dashboard.

       Monica will also receive access to
       her separate protected surprise.
    */

    alert(
        "Welcome to your Goa journey, " +
        currentTraveller.name +
        "! 💜\n\nYour travel dashboard is coming in Stage 2."
    );

});
