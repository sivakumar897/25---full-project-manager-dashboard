const authContainer = document.getElementById("authContainer");
const dashboard = document.getElementById("dashboard");
const authForm = document.getElementById("authForm");

const projectGrid = document.getElementById("projectGrid");

const totalProjects = document.getElementById("totalProjects");
const completedProjects = document.getElementById("completedProjects");
const pendingProjects = document.getElementById("pendingProjects");

authForm.addEventListener("submit", function (e) {
    e.preventDefault();
    authContainer.style.display = "none";
    dashboard.style.display = "flex";
    loadProjects();
});

/* ================= PROJECT FUNCTIONS ================= */

function addProject() {
    const name = document.getElementById("newProjectName").value;
    const status = document.getElementById("projectStatus").value;

    if (!name) return alert("Enter project name");

    let projects = JSON.parse(localStorage.getItem("projects")) || [];

    projects.push({ name, status });

    localStorage.setItem("projects", JSON.stringify(projects));

    document.getElementById("newProjectName").value = "";

    loadProjects();
}

function loadProjects() {
    projectGrid.innerHTML = "";

    let projects = JSON.parse(localStorage.getItem("projects")) || [];

    let completedCount = 0;
    let pendingCount = 0;

    projects.forEach((project, index) => {

        if (project.status === "Completed") completedCount++;
        else pendingCount++;

        const card = document.createElement("div");
        card.className = "project-card";

        card.innerHTML = `
            <h3>${project.name}</h3>
            <div class="status-badge">${project.status}</div>
            <button onclick="toggleStatus(${index})">Toggle Status</button>
            <button onclick="deleteProject(${index})">Delete</button>
        `;

        projectGrid.appendChild(card);
    });

    totalProjects.textContent = "Total Projects: " + projects.length;
    completedProjects.textContent = "Completed: " + completedCount;
    pendingProjects.textContent = "Pending: " + pendingCount;
}

function toggleStatus(index) {
    let projects = JSON.parse(localStorage.getItem("projects"));

    if (projects[index].status === "Completed") {
        projects[index].status = "Pending";
    } else {
        projects[index].status = "Completed";
    }

    localStorage.setItem("projects", JSON.stringify(projects));
    loadProjects();
}

function deleteProject(index) {
    let projects = JSON.parse(localStorage.getItem("projects"));
    projects.splice(index, 1);
    localStorage.setItem("projects", JSON.stringify(projects));
    loadProjects();
}

/* ================= NAVIGATION ================= */

function showSection(sectionId) {
    document.querySelectorAll(".section").forEach(sec =>
        sec.classList.remove("active")
    );
    document.getElementById(sectionId).classList.add("active");
}

function logout() {
    dashboard.style.display = "none";
    authContainer.style.display = "flex";
}
