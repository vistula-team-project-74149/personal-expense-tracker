const API = "/api/entries";

const $ = id => document.getElementById(id);

let entries = [];

function formatMoney(amount) {
    return Number(amount).toFixed(2) + " PLN";
}

function showStatus(message, error = false) {
    $("status").textContent = message;
    $("status").style.color = error ? "#dc2626" : "#15803d";
}

async function request(url, options = {}) {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error("Request failed: " + response.status);
    }

    return response.status === 204 ? null : response.json();
}

async function loadEntries() {
    entries = await request(API);
    renderSummary();
    renderEntries();
}

function renderSummary() {
    let income = 0;
    let expenses = 0;

    entries.forEach(entry => {
        const cents = Math.round(Number(entry.amount) * 100);

        if (entry.type === "INCOME") {
            income += cents;
        } else {
            expenses += cents;
        }
    });

    $("totalIncome").textContent = formatMoney(income / 100);
    $("totalExpenses").textContent = formatMoney(expenses / 100);
    $("balance").textContent = formatMoney((income - expenses) / 100);
}

function renderEntries() {
    const category = $("filterCategory").value;
    const date = $("filterDate").value;

    const filtered = entries.filter(entry => {
        return (!category || entry.category === category)
            && (!date || entry.date === date);
    });

    const tbody = $("entriesBody");
    tbody.replaceChildren();

    if (filtered.length === 0) {
        const row = tbody.insertRow();
        const cell = row.insertCell();
        cell.colSpan = 6;
        cell.textContent = "No transactions found.";
        return;
    }

    filtered.forEach(entry => {
        const row = tbody.insertRow();

        const values = [
            entry.description,
            entry.type === "INCOME" ? "Income" : "Expense",
            entry.category,
            formatMoney(entry.amount),
            entry.date
        ];

        values.forEach(value => {
            row.insertCell().textContent = value;
        });

        const actions = row.insertCell();

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";
        editButton.onclick = () => editEntry(entry);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.className = "delete";
        deleteButton.style.marginLeft = "5px";
        deleteButton.onclick = () => deleteEntry(entry.id);

        actions.append(editButton, deleteButton);
    });
}

$("entryForm").addEventListener("submit", async event => {
    event.preventDefault();

    const id = $("entryId").value;

    const entry = {
        description: $("description").value.trim(),
        amount: Number($("amount").value),
        type: $("type").value,
        category: $("category").value,
        date: $("date").value
    };

    try {
        $("saveBtn").disabled = true;

        await request(id ? `${API}/${id}` : API, {
            method: id ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(entry)
        });

        resetForm();
        await loadEntries();

        showStatus(id ? "Transaction updated." : "Transaction added.");

    } catch (error) {
        showStatus(error.message, true);
    } finally {
        $("saveBtn").disabled = false;
    }
});

function editEntry(entry) {
    $("entryId").value = entry.id;
    $("description").value = entry.description;
    $("amount").value = entry.amount;
    $("type").value = entry.type;
    $("category").value = entry.category;
    $("date").value = entry.date;

    $("formTitle").textContent = "Edit Transaction";
    $("saveBtn").textContent = "Update Transaction";
    $("cancelEdit").hidden = false;

    showStatus("");
    $("description").focus();
}

async function deleteEntry(id) {
    if (!confirm("Delete this transaction?")) {
        return;
    }

    try {
        await request(`${API}/${id}`, {
            method: "DELETE"
        });

        if ($("entryId").value === String(id)) {
            resetForm();
        }

        await loadEntries();
        showStatus("Transaction deleted.");

    } catch (error) {
        showStatus(error.message, true);
    }
}

function resetForm() {
    $("entryForm").reset();
    $("entryId").value = "";
    $("formTitle").textContent = "Add Transaction";
    $("saveBtn").textContent = "Add Transaction";
    $("cancelEdit").hidden = true;
}

$("cancelEdit").addEventListener("click", () => {
    resetForm();
    showStatus("");
});

$("filterCategory").addEventListener("change", renderEntries);
$("filterDate").addEventListener("change", renderEntries);

$("clearFilters").addEventListener("click", () => {
    $("filterCategory").value = "";
    $("filterDate").value = "";
    renderEntries();
});

loadEntries().catch(error => {
    showStatus(error.message, true);
});