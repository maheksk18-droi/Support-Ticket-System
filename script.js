
// Load saved tickets from LocalStorage
let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

// Get HTML elements
const ticketForm = document.getElementById("ticketForm");
const ticketTable = document.getElementById("ticketTableBody");

// Generate next Ticket ID
let ticketId = Math.max(
    1003,
    ...tickets.map(ticket => Number(ticket.id))
) + 1;

let editingTicketId = null;

// Display ticket function
function displayTicket(ticket) {

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>#${ticket.id}</td>
        <td>${ticket.subject}</td>
       <td>
    <select class="priority-change" data-id="${ticket.id}">
        <option value="Critical" ${ticket.priority === "Critical" ? "selected" : ""}>Critical</option>
        <option value="High" ${ticket.priority === "High" ? "selected" : ""}>High</option>
        <option value="Medium" ${ticket.priority === "Medium" ? "selected" : ""}>Medium</option>
        <option value="Low" ${ticket.priority === "Low" ? "selected" : ""}>Low</option>
    </select>
</td>

<td>
    <select class="status-change" data-id="${ticket.id}">
        <option value="New" ${ticket.status === "New" ? "selected" : ""}>New</option>
        <option value="In Progress" ${ticket.status === "In Progress" ? "selected" : ""}>In Progress</option>
        <option value="On Hold" ${ticket.status === "On Hold" ? "selected" : ""}>On Hold</option>
        <option value="Resolved" ${ticket.status === "Resolved" ? "selected" : ""}>Resolved</option>
        <option value="Closed" ${ticket.status === "Closed" ? "selected" : ""}>Closed</option>
    </select>
</td>
        <td>
           <button data-action="view" data-id="${ticket.id}">View</button>
<button data-action="edit" data-id="${ticket.id}">Edit</button>
<button data-action="delete" data-id="${ticket.id}">Delete</button>
        </td>
    `;

    ticketTable.appendChild(row);
}
// Search and filter tickets
function filterTickets() {

    const searchValue = document
        .getElementById("searchTicket").value.toLowerCase();

    const priorityValue = document
        .getElementById("filterPriority").value;

    const statusValue = document
        .getElementById("filterStatus").value;

    ticketTable.innerHTML = "";

    const filteredTickets = tickets.filter(ticket => {

        const matchesSearch =
            ticket.subject.toLowerCase().includes(searchValue);

        const matchesPriority =
            priorityValue === "" || ticket.priority === priorityValue;

        const matchesStatus =
            statusValue === "" || ticket.status === statusValue;

        return matchesSearch && matchesPriority && matchesStatus;
    });

    filteredTickets.forEach(displayTicket);
}
// Update Dashboard Statistics
function updateDashboard() {

    document.getElementById("totalTickets").textContent =
        tickets.length;

    document.getElementById("newTickets").textContent =
        tickets.filter(ticket => ticket.status === "New").length;

    document.getElementById("inProgressTickets").textContent =
        tickets.filter(ticket => ticket.status === "In Progress").length;

    document.getElementById("resolvedTickets").textContent =
        tickets.filter(ticket => ticket.status === "Resolved").length;
}
// Update Agent Statistics
function updateAgentStats() {

    document.getElementById("agent1Tickets").textContent =
        tickets.filter(ticket => ticket.agent === "Agent 1").length;

    document.getElementById("agent2Tickets").textContent =
        tickets.filter(ticket => ticket.agent === "Agent 2").length;
}

// Display saved tickets
// Display saved tickets
filterTickets();
updateDashboard();
updateAgentStats();

// Search and filter events
document.getElementById("searchTicket")
    .addEventListener("input", filterTickets);

document.getElementById("filterPriority")
    .addEventListener("change", filterTickets);

document.getElementById("filterStatus")
    .addEventListener("change", filterTickets);


// Create new ticket
ticketForm.addEventListener("submit", function(event) {


    event.preventDefault();

    const ticketData = {
        customerName: document.getElementById("customerName").value,
        customerEmail: document.getElementById("customerEmail").value,
        subject: document.getElementById("ticketSubject").value,
        description: document.getElementById("ticketDescription").value,
        category: document.getElementById("ticketCategory").value,
        priority: document.getElementById("ticketPriority").value,
        agent: document.getElementById("ticketAgent").value
    };

    if (editingTicketId !== null) {

        const ticket = tickets.find(
            ticket => ticket.id === editingTicketId
        );

        Object.assign(ticket, ticketData);

        editingTicketId = null;

        alert("Ticket updated successfully!");

    } else {

        const newTicket = {
            id: ticketId,
            ...ticketData,
            status: "New"
        };

        tickets.push(newTicket);
        ticketId++;

        alert("Ticket created successfully!");
    }

    localStorage.setItem("tickets", JSON.stringify(tickets));

    filterTickets();
    updateDashboard();
    updateAgentStats();
    ticketForm.reset();

});
   

// Edit and Delete ticket actions
ticketTable.addEventListener("click", function(event) {

    const action = event.target.dataset.action;
    const id = Number(event.target.dataset.id);

    // View ticket details
    if (action === "view") {

        const ticket = tickets.find(ticket => ticket.id === id);

        document.getElementById("detailId").textContent = ticket.id;
        document.getElementById("detailName").textContent = ticket.customerName;
        document.getElementById("detailEmail").textContent = ticket.customerEmail;
        document.getElementById("detailSubject").textContent = ticket.subject;
        document.getElementById("detailDescription").textContent = ticket.description;
        document.getElementById("detailCategory").textContent = ticket.category;
        document.getElementById("detailPriority").textContent = ticket.priority;
        document.getElementById("detailStatus").textContent = ticket.status;
        document.getElementById("detailAgent").textContent = ticket.agent;

        document.getElementById("ticketDetails").style.display = "block";

        document.getElementById("ticketDetails").scrollIntoView({
            behavior: "smooth"
        });
    }

    if (action === "delete") {

        const confirmDelete = confirm(
            "Are you sure you want to delete this ticket?"
        );

        if (confirmDelete) {

            tickets = tickets.filter(ticket => ticket.id !== id);

            localStorage.setItem("tickets", JSON.stringify(tickets));

            filterTickets();
            updateDashboard();
            updateAgentStats();

            alert("Ticket deleted successfully!");
        }
    }

    if (action === "edit") {

        const ticket = tickets.find(ticket => ticket.id === id);

        editingTicketId = id;

        document.getElementById("customerName").value = ticket.customerName;
        document.getElementById("customerEmail").value = ticket.customerEmail;
        document.getElementById("ticketSubject").value = ticket.subject;
        document.getElementById("ticketDescription").value = ticket.description;
        document.getElementById("ticketCategory").value = ticket.category;
        document.getElementById("ticketPriority").value = ticket.priority;
        document.getElementById("ticketAgent").value = ticket.agent;

        document.getElementById("ticketForm").scrollIntoView({
            behavior: "smooth"
        });
    }

});

// Change ticket priority and status
// Change ticket priority and status
ticketTable.addEventListener("change", function(event) {

    const id = event.target.dataset.id;

    if (
        !event.target.classList.contains("priority-change") &&
        !event.target.classList.contains("status-change")
    ) {
        return;
    }

    const ticket = tickets.find(
        ticket => String(ticket.id) === String(id)
    );

    if (!ticket) return;

    if (event.target.classList.contains("priority-change")) {
        ticket.priority = event.target.value;
    }

    if (event.target.classList.contains("status-change")) {
        ticket.status = event.target.value;
    }

    localStorage.setItem("tickets", JSON.stringify(tickets));

    updateDashboard();
    updateAgentStats();
    filterTickets();


    alert("Ticket updated successfully!");

});
// Close ticket details
function closeTicketDetails() {

    document.getElementById("ticketDetails").style.display = "none";

}
// Knowledge Base FAQ Search
const faqSearch = document.getElementById("faqSearch");
const faqItems = document.querySelectorAll(".faq-item");

faqSearch.addEventListener("input", function() {

    const searchValue = faqSearch.value.toLowerCase();

    faqItems.forEach(function(item) {

        const question = item.querySelector("h3").textContent.toLowerCase();
        const answer = item.querySelector("p").textContent.toLowerCase();

        if (
            question.includes(searchValue) ||
            answer.includes(searchValue)
        ) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

    });

});

// Hamburger Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");

if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", function() {
        sidebar.classList.toggle("active");
    });
}