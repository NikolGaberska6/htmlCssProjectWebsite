
function toggleDescription(button) {
    const description = button.previousElementSibling;
    if (description.style.display === "none") {
        description.style.display = "block";
        button.textContent = "Скрий";
    } else {
        description.style.display = "none";
        button.textContent = "Виж още";
    }
}


function buyProduct(productName) {
    alert("🛒 Добавихте \"" + productName + "\" в количката!");
}
