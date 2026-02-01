function salom() {
    let ism = document.getElementById("name").value;

    if (ism === "") {
        document.getElementById("result").innerText = "Iltimos, ismingizni kiriting 🙂";
    } else {
        document.getElementById("result").innerText = "Salom, " + ism + "! Saytga xush kelibsiz 🚀";
    }
}
