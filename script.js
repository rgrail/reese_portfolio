const projects = {
  football: {
    kicker: "01 / SPORTS ANALYTICS",
    title: "Premier League Shot Analysis",
    description: "An exploratory analysis of Arsenal shot statistics from the 2015/16 Premier League season. Using match-level shot data from the 380-match league dataset, the project examines where shots were taken and how attacking opportunities are distributed across the pitch.",
    focus: "Shot-location heatmaps, shot distribution, expected goals (xG), and identifying patterns in Arsenal's attacking opportunities.",
    tools: "Python, Pandas, Power BI",
    status: "The project notebook is available in the public GitHub repository." ,
    repo: "https://github.com/rgrail/Arsenal_2015_16_shot_heatmap"
  },
  crime: {
    kicker: "02 / APPLIED ANALYTICS",
    title: "Los Angeles Crime Analytics",
    description: "A graduate capstone project built around the end-to-end analytics lifecycle: bringing data together, transforming it, exploring patterns, developing forecasts, and translating results into findings.",
    focus: "ETL workflow, exploratory data analysis, trend investigation, forecasting, and communicating practical insights.",
    tools: "Python, SQL, data visualization, forecasting",
    status: "Graduate capstone project. Add the final report, selected visuals, and repository URL when ready."
  },
  aviation: {
    kicker: "03 / EXPLORATORY ANALYSIS",
    title: "Aviation & Bird Strike Analysis",
    description: "A multi-semester project examining bird-strike records through operational dimensions such as location, time, aircraft type, and reported damage.",
    focus: "Data quality, descriptive analysis, comparing event patterns, and connecting findings to aviation operations.",
    tools: "Python, exploratory analysis, visualization",
    status: "Academic project. Add project-specific findings and repository URL when ready."
  },
  cosmere: {
    kicker: "04 / NETWORK ANALYSIS",
    title: "Cosmere Character Network",
    description: "A personal network-analysis experiment using character mentions and co-mentions from The Way of Kings source material to explore character connections and narrative presence.",
    focus: "Building a graph, examining character connectivity, and exploring mention or point-of-view frequency.",
    tools: "Python, NetworkX, graph analysis",
    status: "Personal project. Add the notebook, graph visualizations, and repository URL when ready."
  },
  literature: {
    kicker: "05 / DATA PIPELINE",
    title: "Literary Text Data Pipeline",
    description: "A small practice pipeline using a public-domain copy of Pride and Prejudice to work through text ingestion, cleaning, transformation, and preparation for analysis.",
    focus: "Repeatable data preparation, text processing, and a clean handoff to exploratory analysis or visualization.",
    tools: "Python, ETL, text processing",
    status: "Practice project. Add the source notebook and repository URL when ready."
  }
};

const modal = document.querySelector("#project-modal");
const closeModal = () => modal.close();
document.querySelectorAll(".project-open").forEach(button => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    document.querySelector("#modal-kicker").textContent = project.kicker;
    document.querySelector("#modal-title").textContent = project.title;
    document.querySelector("#modal-description").textContent = project.description;
    document.querySelector("#modal-focus").textContent = project.focus;
    document.querySelector("#modal-tools").textContent = project.tools;
    document.querySelector("#modal-status").textContent = project.status;
    const repo = document.querySelector("#modal-repo");
    if (project.repo) {
      repo.href = project.repo;
      repo.hidden = false;
    } else {
      repo.hidden = true;
      repo.removeAttribute("href");
    }
    modal.showModal();
  });
});
document.querySelector(".modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });

document.querySelectorAll(".filter-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach(item => item.classList.remove("active"));
    chip.classList.add("active");
    const filter = chip.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      const tags = card.dataset.tags.split(" ");
      card.classList.toggle("hidden", filter !== "all" && !tags.includes(filter));
    });
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();

// Update the public contact email in index.html before sharing this portfolio.
