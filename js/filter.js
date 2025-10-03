import { getUsers } from "../api/api.js"
import { renderUsersTable } from "./app.js"

const searchInput = document.getElementById("searchInput")
const filterManzil = document.getElementById("filterManzil")
const filterLavozim = document.getElementById("filterLavozim")

export async function renderUsers() {
    const users = await getUsers();
    let filtered = users;

    const query = searchInput.value.toLowerCase();
    if (query) {
        filtered = filtered.filter(user =>
            (user.ism && user.ism.toLowerCase().includes(query)) ||
            (user.familiya && user.familiya.toLowerCase().includes(query))
        );
    }

    if (filterLavozim.value && filterLavozim.value !== "Lavozim turini tanlang") {
        filtered = filtered.filter(user => user.lavozimTuri === filterLavozim.value);
    }

    if (filterManzil.value && filterManzil.value !== "Manzilni tanlang") {
        filtered = filtered.filter(user => user.manzil === filterManzil.value);
    }

    renderUsersTable(filtered);
}

searchInput.addEventListener("input", renderUsers)
filterManzil.addEventListener("change", renderUsers)
filterLavozim.addEventListener("change", renderUsers)

window.addEventListener("userUpdated", renderUsers)

renderUsers();
