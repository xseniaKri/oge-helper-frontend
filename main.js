const API_URL = "http://127.0.0.1:8000/api"; // поменяй при необходимости

async function fetchRulers() {
    const response = await fetch(`${API_URL}/rulers_see`);
    const data = await response.json();

    const list = document.getElementById("rulers-list");
    list.innerHTML = ""; // очистка перед добавлением

    data.forEach(ruler => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = `${ruler.id}. ${ruler.name} (${ruler.years_of_reign})`;
        list.appendChild(li);
    });
}

async function createRuler() {
    const name = document.getElementById("name").value;
    const years = document.getElementById("years_of_reign").value;

    if (!name || !years) return alert("Fill in both fields!");

    const response = await fetch(`${API_URL}/rulers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name, years_of_reign: years })
    });

    if (response.ok) {
        document.getElementById("name").value = "";
        document.getElementById("years_of_reign").value = "";
        fetchRulers(); // обновляем список
    } else {
        alert("Failed to create ruler");
    }
}

document.getElementById("create-btn").addEventListener("click", createRuler);

document.addEventListener("DOMContentLoaded", fetchRulers);
