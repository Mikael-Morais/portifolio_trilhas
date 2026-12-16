const projects = [
    { name: "Método de Curso", category: "Landing page", url: "https://curso-metodo.vercel.app", image: "../public/images/project01.png" },
    { name: "Landing Page Trilhas", category: "Desafio 04", url: "https://deploy-desafio4-trilhas-5p18.vercel.app/landing/index.html", image: "../public/images/project02.png" },
    { name: "Aplicação Trilhas", category: "Desafio 05", url: "https://desafio-5-1ut2.onrender.com", image: "../public/images/project03.png" },
    { name: "Experiência LinkedIn", category: "Projeto profissional", url: "https://www.linkedin.com/feed/update/urn:li:activity:7515579220266385409/", image: "../public/images/project04.png" },
    { name: "Ficha de Inscrição", category: "Desafio 02 • Trilhas", url: "https://github.com/Mikael-Morais/desafio02_trilhas", image: "../public/images/projectTrilhas02.png.jpeg" }
];

const projectList = document.querySelector(".project-list");
const projectCount = document.querySelector("#project-count");

if (projectCount) {
    projectCount.textContent = projects.length;
}

projects.forEach((project) => {
    projectList.insertAdjacentHTML("beforeend", `
        <article class="project-card">
            <img class="project-image" src="${project.image}" alt="${project.name}">
            <div class="project-name">
                <div>
                    <p>${project.category}</p>
                    <h2>${project.name}</h2>
                </div>
                <a href="${project.url}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${project.name}">
                    <i class="fas fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        </article>
    `);
});