const courses = [
    { id: 1, title: "Azure Fundamentals", desc: "Cloud basics & core services", duration: "4 hrs" },
    { id: 2, title: "DevOps Essentials", desc: "CI/CD, pipelines, and automation", duration: "6 hrs" },
    { id: 3, title: "Azure App Service", desc: "Deploy web apps to PaaS", duration: "3 hrs" },
    { id: 4, title: "Azure Devops", desc: "Boards, Repos, Pipelines & CI/CD", duration: "5 hrs" }
];

let completed = 0;

function renderCourses() {
    const grid = document.getElementById('courseGrid');
    grid.innerHTML = courses.map(c => `
    <div class="card">
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <small>Duration: ${c.duration}</small>
      <button onclick="markComplete(${c.id})">Mark Complete</button>
    </div>
  `).join('');
}

function markComplete(id) {
    completed = Math.min(completed + 1, courses.length);
    const pct = Math.round((completed / courses.length) * 100);
    document.getElementById('progress-text').textContent = `Progress: ${pct}%`;
}

renderCourses();