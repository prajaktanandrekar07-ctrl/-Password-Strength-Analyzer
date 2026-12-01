
const passwordInput = document.getElementById("password");
const eyeButton = document.getElementById("eyeButton");

// Eye icon
const eyeIcon = `
<svg xmlns="http://www.w3.org/2000/svg"
     width="20" height="20"
     viewBox="0 0 24 24"
     fill="none"
     stroke="currentColor"
     stroke-width="2"
     stroke-linecap="round"
     stroke-linejoin="round">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/>
    <circle cx="12" cy="12" r="3"/>
</svg>`;

// Eye slash icon
const eyeOffIcon = `
<svg xmlns="http://www.w3.org/2000/svg"
     width="20" height="20"
     viewBox="0 0 24 24"
     fill="none"
     stroke="currentColor"
     stroke-width="2"
     stroke-linecap="round"
     stroke-linejoin="round">
    <path d="M3 3l18 18"/>
    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
    <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a15.8 15.8 0 0 1-4 4.5"/>
    <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.1 0 2.1-.2 3-.5"/>
</svg>`;

// Show / Hide Password
eyeButton.innerHTML = eyeIcon;

eyeButton.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        eyeButton.innerHTML = eyeOffIcon;

    } else {

        passwordInput.type = "password";
        eyeButton.innerHTML = eyeIcon;

    }

});


// Check Password Strength
async function checkPassword() {

    let password = document.getElementById("password").value;

    let response = await fetch("/check", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            password: password
        })

    });

    let result = await response.json();

    document.getElementById("strength").innerText =
        result.strength;

    document.getElementById("progress-bar").style.width =
        (result.score / 5 * 100) + "%";

    let colors = {
        "Weak": "red",
        "Medium": "orange",
        "Strong": "#28a745",
        "Very Strong": "#007bff"
    };

    document.getElementById("strength").style.color =
        colors[result.strength];

    document.getElementById("progress-bar").style.background =
        colors[result.strength];

    let list = document.getElementById("suggestion-list");

    list.innerHTML = "";

    if (result.suggestions.length === 0) {

        list.innerHTML =
            "<li>Excellent! All basic security checks passed.</li>";

    } else {

        result.suggestions.forEach(function(item) {

            let li = document.createElement("li");

            li.innerText = item;

            list.appendChild(li);

        });

    }

}


// Generate Strong Password
async function generatePassword() {

    let response = await fetch("/generate");

    let result = await response.json();

    document.getElementById("password").value =
        result.password;

    checkPassword();

}
