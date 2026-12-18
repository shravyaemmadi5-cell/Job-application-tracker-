
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
let editId = null;

const form = document.getElementById("jobForm");

function saveJobs() {
    localStorage.setItem("jobs", JSON.stringify(jobs));
}

function updateDashboard() {
    document.getElementById("total").textContent = jobs.length;

    document.getElementById("applied").textContent =
        jobs.filter(j => j.status === "Applied").length;

    document.getElementById("interviews").textContent =
        jobs.filter(j => j.status === "Interview").length;

    document.getElementById("selected").textContent =
        jobs.filter(j => j.status === "Selected").length;
}

function displayJobs() {
    const list = document.getElementById("jobList");
    const search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    const filtered = jobs.filter(job =>
        job.company.toLowerCase().includes(search) ||
        job.role.toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
        list.innerHTML = "<p>No applications found.</p>";
    }

    filtered.forEach(job => {
        const card = document.createElement("div");
        card.className = "job-card";

        const company = document.createElement("h3");
        company.textContent = job.company;

        const role = document.createElement("p");
        role.textContent = "Role: " + job.role;

        const date = document.createElement("p");
        date.textContent = "Date: " + job.date;

        const status = document.createElement("p");
        status.className = "status";
        status.textContent = "Status: " + job.status;

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.onclick = () => editJob(job.id);

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.className = "delete";
        remove.onclick = () => deleteJob(job.id);

        card.append(company, role, date, status, edit, remove);
        list.appendChild(card);
    });

    updateDashboard();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const company = document.getElementById("company").value.trim();
    const role = document.getElementById("role").value.trim();
    const date = document.getElementById("date").value;
    const status = document.getElementById("status").value;

    if (editId !== null) {
        jobs = jobs.map(job =>
            job.id === editId
                ? {...job, company, role, date, status}
                : job
        );

        editId = null;
        document.getElementById("submitBtn").textContent =
            "Add Application";
    } else {
        jobs.push({
            id: Date.now(),
            company,
            role,
            date,
            status
        });
    }

    saveJobs();
    form.reset();
    displayJobs();
});

function editJob(id) {
    const job = jobs.find(j => j.id === id);

    document.getElementById("company").value = job.company;
    document.getElementById("role").value = job.role;
    document.getElementById("date").value = job.date;
    document.getElementById("status").value = job.status;

    editId = id;
    document.getElementById("submitBtn").textContent =
        "Update Application";

    window.scrollTo(0, 0);
}

function deleteJob(id) {
    if (confirm("Delete this application?")) {
        jobs = jobs.filter(j => j.id !== id);
        saveJobs();
        displayJobs();
    }
}

document.getElementById("search").addEventListener(
    "input", displayJobs
);

displayJobs();
