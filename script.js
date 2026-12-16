
var hour = new Date().getHours();
var welcomeText = document.getElementById("welcome-text");

if (hour < 12) {
    welcomeText.innerHTML = "Good morning! Welcome to Jemaine A. Nelson's Portfolio.";
} else if (hour < 18) {
    welcomeText.innerHTML = "Good afternoon! Welcome to Jemaine A. Nelson's Portfolio.";
} else {
    welcomeText.innerHTML = "Good evening! Welcome to Jemaine A. Nelson's Portfolio.";
}

function hideWelcome() {
    document.getElementById("welcome-box").style.display = "none";
}


function toggleInterests() {
    var list = document.getElementById("interests-list");
    var button = document.getElementById("toggle-btn");

    if (list.style.display === "none") {
        list.style.display = "block";
        button.innerHTML = "Hide Interests";
    } else {
        list.style.display = "none";
        button.innerHTML = "Show Interests";
    }
}


function scrollToTop() {
    window.scrollTo(0, 0);
}


document.getElementById("year").innerHTML = new Date().getFullYear();
