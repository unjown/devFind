document.getElementById("forgotLink").addEventListener("click", function (e) {
    e.preventDefault();
    document.getElementById("loginSection").classList.add("d-none");
    document.getElementById("registrationSection").classList.add("d-none");
    document.getElementById("forgotSection").classList.remove("d-none");
});

document.getElementById("backToLogin").addEventListener("click", goToLogin);
document.getElementById("backToLogin2").addEventListener("click", goToLogin);

function goToLogin(e) {
    e.preventDefault();
    document.getElementById("forgotSection").classList.add("d-none");
    document.getElementById("registrationSection").classList.add("d-none");
    document.getElementById("loginSection").classList.remove("d-none");
}



document.getElementById("registrationLink").addEventListener("click", function (e) {
    e.preventDefault();
    document.getElementById("forgotSection").classList.add("d-none");
    document.getElementById("loginSection").classList.add("d-none");
    document.getElementById("registrationSection").classList.remove("d-none");
});