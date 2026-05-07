const STORAGE_KEY = "summerDataPrepHQ.v1";

const checklist = [
  {
    id: "sql",
    title: "SQL reps",
    detail: "Do 2 interview-style SQL problems. Focus on joins, CTEs, windows, funnels, retention, and messy business logic."
  },
  {
    id: "python",
    title: "Python/pandas",
    detail: "Do 1 pandas or Python drill. Explain your code in plain English after solving."
  },
  {
    id: "ml",
    title: "ML fundamentals",
    detail: "Review one concept: train/test split, leakage, metrics, bias/variance, feature engineering, or model choice."
  },
  {
    id: "stats",
    title: "Stats and A/B",
    detail: "Practice one stats, probability, hypothesis testing, or experimentation prompt."
  },
  {
    id: "case",
    title: "Business case",
    detail: "Talk through one metric, dashboard, product, customer, or revenue analytics scenario out loud."
  },
  {
    id: "portfolio",
    title: "Portfolio proof",
    detail: "Improve the flagship project, README, dashboard, memo, or resume bullet with measurable impact."
  },
  {
    id: "story",
    title: "Story bank",
    detail: "Polish one STAR story from work, class, or project experience: ambiguity, stakeholder influence, experiment, automation, leadership."
  },
  {
    id: "market",
    title: "Market scan",
    detail: "Spend 15 minutes checking target roles and saving promising companies or keywords."
  },
  {
    id: "network",
    title: "Networking",
    detail: "Send or follow up on one useful alumni, recruiter, hiring manager, or peer message."
  }
];

const goals = [
  { id: "sql", label: "SQL problems", target: 12 },
  { id: "python", label: "Python/ML drills", target: 5 },
  { id: "cases", label: "Cases/stats reps", target: 5 },
  { id: "outreach", label: "Outreach messages", target: 5 }
];

const resources = [
  {
    id: "stratascratch",
    category: "SQL",
    priority: "Core",
    name: "StrataScratch",
    url: "https://www.stratascratch.com/",
    cadence: "4 days/week",
    note: "Best fit for realistic DA/DS SQL and Python interview reps. Use company-tagged questions when you begin targeting firms."
  },
  {
    id: "datalemur",
    category: "SQL",
    priority: "Core",
    name: "DataLemur",
    url: "https://datalemur.com/",
    cadence: "3 days/week",
    note: "Fast SQL practice with hints and solutions. Great for short daily reps and confidence building."
  },
  {
    id: "leetcode-sql-50",
    category: "SQL",
    priority: "Core",
    name: "LeetCode SQL 50",
    url: "https://leetcode.com/studyplan/top-sql-50/",
    cadence: "1 month",
    note: "A clean baseline plan: 50 SQL questions from basic to intermediate."
  },
  {
    id: "mode-sql",
    category: "SQL",
    priority: "Foundation",
    name: "Mode SQL Tutorial",
    url: "https://mode.com/sql-tutorial/",
    cadence: "As needed",
    note: "Use when you need to refresh analytics SQL fundamentals with practical examples."
  },
  {
    id: "hackerrank-sql",
    category: "SQL",
    priority: "Foundation",
    name: "HackerRank SQL",
    url: "https://www.hackerrank.com/domains/sql",
    cadence: "Optional",
    note: "Good for syntax speed and fundamentals, less realistic than StrataScratch/DataLemur."
  },
  {
    id: "kaggle-python",
    category: "Python/ML",
    priority: "Core",
    name: "Kaggle Learn: Python",
    url: "https://www.kaggle.com/learn/python",
    cadence: "Finish once",
    note: "Quick browser-based Python refresh. Do this before deeper pandas/ML if rusty."
  },
  {
    id: "kaggle-pandas",
    category: "Python/ML",
    priority: "Core",
    name: "Kaggle Learn: Pandas",
    url: "https://www.kaggle.com/learn/pandas",
    cadence: "Finish once",
    note: "Useful for real analyst workflows: filtering, grouping, joins, cleaning, and feature prep."
  },
  {
    id: "kaggle-intro-ml",
    category: "Python/ML",
    priority: "Core",
    name: "Kaggle Learn: Intro to ML",
    url: "https://www.kaggle.com/learn/intro-to-machine-learning",
    cadence: "Finish once",
    note: "Use for hands-on modeling practice before polishing the portfolio project."
  },
  {
    id: "google-mlcc",
    category: "Python/ML",
    priority: "Core",
    name: "Google ML Crash Course",
    url: "https://developers.google.com/machine-learning/crash-course",
    cadence: "2 modules/week",
    note: "Best concept spine: regression, classification, neural nets, data, generalization, fairness, and LLM basics."
  },
  {
    id: "sklearn",
    category: "Python/ML",
    priority: "Core",
    name: "scikit-learn Getting Started",
    url: "https://scikit-learn.org/stable/getting_started.html",
    cadence: "Reference",
    note: "Use this while building models. Practice pipelines, preprocessing, model selection, and evaluation."
  },
  {
    id: "statquest",
    category: "Stats/Cases",
    priority: "Core",
    name: "StatQuest",
    url: "https://www.youtube.com/@statquest",
    cadence: "2 videos/week",
    note: "Clear explanations for stats and ML fundamentals. Good when a concept feels fuzzy."
  },
  {
    id: "khan-stats",
    category: "Stats/Cases",
    priority: "Foundation",
    name: "Khan Academy Statistics",
    url: "https://www.khanacademy.org/math/statistics-probability",
    cadence: "As needed",
    note: "Use for probability, distributions, sampling, confidence intervals, and hypothesis testing."
  },
  {
    id: "interview-query",
    category: "Stats/Cases",
    priority: "Optional",
    name: "Interview Query",
    url: "https://www.interviewquery.com/",
    cadence: "Optional",
    note: "Useful for product sense, statistics, company guides, and broader DS interview questions."
  },
  {
    id: "data-interview",
    category: "Mock/Interview",
    priority: "Optional",
    name: "DataInterview",
    url: "https://www.datainterview.com/",
    cadence: "Optional",
    note: "Broader prep for SQL, stats, ML theory, product sense, behavioral, and role-specific rounds."
  },
  {
    id: "neetcode",
    category: "Mock/Interview",
    priority: "Light",
    name: "NeetCode 150",
    url: "https://neetcode.io/practice/practice/neetcode150",
    cadence: "2 easy/medium per week",
    note: "Only light DSA for DS/MLE screens. Do not let this replace SQL, stats, and business cases."
  },
  {
    id: "kaggle-datasets",
    category: "Portfolio",
    priority: "Core",
    name: "Kaggle Datasets",
    url: "https://www.kaggle.com/datasets",
    cadence: "Project source",
    note: "Use one realistic dataset for your flagship analytics project. Prefer customer, product, or operations data."
  },
  {
    id: "maven",
    category: "Portfolio",
    priority: "Optional",
    name: "Maven Analytics Data Playground",
    url: "https://mavenanalytics.io/data-playground",
    cadence: "Project source",
    note: "Good public datasets for dashboards and business storytelling."
  }
];

const roadmap = [
  {
    phase: "Weeks 1-2",
    title: "Reset the base",
    bullets: ["Finish Mode SQL gaps or LeetCode SQL basics", "Complete Kaggle Python/Pandas refresh", "Draft DA and DS resume versions"]
  },
  {
    phase: "Weeks 3-4",
    title: "Interview SQL engine",
    bullets: ["StrataScratch/DataLemur 20-25 problems", "Start window functions and funnel questions", "Write explanations out loud after each solve"]
  },
  {
    phase: "Weeks 5-6",
    title: "ML and stats spine",
    bullets: ["Google MLCC core modules", "A/B testing and hypothesis testing reps", "Practice model evaluation and leakage prompts"]
  },
  {
    phase: "Weeks 7-8",
    title: "Flagship project",
    bullets: ["Pick dataset and business question", "Build SQL feature table and Python model", "Create dashboard and one-page memo"]
  },
  {
    phase: "Weeks 9-10",
    title: "Mock loop",
    bullets: ["Timed SQL sets", "Product/case prompts", "Behavioral story bank from work, class, and project experience"]
  },
  {
    phase: "Weeks 11-12",
    title: "Recruiting ready",
    bullets: ["Polish portfolio and LinkedIn", "Run weekly market scan", "Prepare referral messages and target-company notes"]
  }
];

const searchLinks = [
  ["LinkedIn Data Analyst new grad", "https://www.linkedin.com/jobs/search/?keywords=Data%20Analyst%20New%20Grad"],
  ["LinkedIn Data Scientist new grad", "https://www.linkedin.com/jobs/search/?keywords=Data%20Scientist%20New%20Grad"],
  ["LinkedIn Business Analytics graduate", "https://www.linkedin.com/jobs/search/?keywords=Business%20Analytics%20Graduate"],
  ["Google search: data analyst OPT sponsorship", "https://www.google.com/search?q=data+analyst+OPT+sponsorship+new+grad"],
  ["Google search: data scientist new grad sponsorship", "https://www.google.com/search?q=data+scientist+new+grad+sponsorship"],
  ["H1BGrader sponsor search", "https://h1bgrader.com/"],
  ["MyVisaJobs employer search", "https://www.myvisajobs.com/"]
];

const marketChecks = [
  ["roles", "Scan DA/DS roles and save 5 promising companies externally."],
  ["sponsor", "Check sponsorship signal for 3 companies."],
  ["alumni", "Find 3 alumni or second-degree LinkedIn contacts."],
  ["keywords", "Update resume keywords from live postings."],
  ["message", "Send 5 outreach or referral messages."]
];

const defaultState = {
  activeDate: todayISO(),
  dashboardMonth: todayISO().slice(0, 7),
  logs: {},
  resources: {},
  market: {}
};

let state = loadState();

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return clone(defaultState);
  try {
    return { ...clone(defaultState), ...JSON.parse(saved) };
  } catch {
    return clone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getLog(date = state.activeDate) {
  if (!state.logs[date]) {
    state.logs[date] = {
      checks: {},
      counts: { sql: 0, python: 0, cases: 0, outreach: 0 },
      notes: ""
    };
  }
  return state.logs[date];
}

function getWeekStart(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  const start = new Date(date);
  start.setDate(date.getDate() - date.getDay());
  start.setHours(0, 0, 0, 0);
  return start;
}

function getMonthRange(monthString) {
  const start = new Date(`${monthString}-01T12:00:00`);
  const end = new Date(start);
  end.setMonth(start.getMonth() + 1);
  return { start, end };
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function daysInRange(start, end) {
  return Math.round((end - start) / 86400000);
}

function isSameWeek(dateString, activeDate) {
  const start = getWeekStart(activeDate);
  const end = new Date(start);
  end.setDate(start.getDate() + 7);
  const date = new Date(`${dateString}T12:00:00`);
  return date >= start && date < end;
}

function entriesInRange(start, end) {
  return Object.entries(state.logs)
    .filter(([date]) => {
      const itemDate = new Date(`${date}T12:00:00`);
      return itemDate >= start && itemDate < end;
    })
    .sort(([dateA], [dateB]) => dateA.localeCompare(dateB));
}

function countValues(logs) {
  return logs.reduce(
    (totals, log) => {
      totals.sql += Number(log.counts.sql || 0);
      totals.python += Number(log.counts.python || 0);
      totals.cases += Number(log.counts.cases || 0);
      totals.outreach += Number(log.counts.outreach || 0);
      return totals;
    },
    { sql: 0, python: 0, cases: 0, outreach: 0 }
  );
}

function hasActivity(log) {
  const countTotal = Object.values(log.counts || {}).reduce((sum, value) => sum + Number(value || 0), 0);
  return completedChecks(log) > 0 || countTotal > 0 || Boolean((log.notes || "").trim());
}

function periodStats(entries, dayCount) {
  const logs = entries.map(([, log]) => log);
  const checksDone = logs.reduce((sum, log) => sum + completedChecks(log), 0);
  const possibleChecks = dayCount * checklist.length;
  return {
    activeDays: logs.filter(hasActivity).length,
    checksDone,
    checkPercent: possibleChecks ? Math.round((checksDone / possibleChecks) * 100) : 0,
    counts: countValues(logs)
  };
}

function completedChecks(log) {
  return checklist.filter((item) => log.checks[item.id]).length;
}

function calcStreak() {
  let streak = 0;
  const cursor = new Date(`${todayISO()}T12:00:00`);
  while (true) {
    const iso = cursor.toISOString().slice(0, 10);
    const log = state.logs[iso];
    if (!log || completedChecks(log) < 4) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function renderTabs() {
  document.querySelectorAll(".tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((tab) => tab.classList.remove("active"));
      document.querySelectorAll(".section").forEach((section) => section.classList.remove("active"));
      button.classList.add("active");
      document.getElementById(button.dataset.section).classList.add("active");
    });
  });
}

function renderDashboard() {
  const monthInput = document.getElementById("dashboard-month");
  const monthValue = state.dashboardMonth || state.activeDate.slice(0, 7);
  monthInput.value = monthValue;

  const weekStart = getWeekStart(state.activeDate);
  const weekEnd = addDays(weekStart, 7);
  const weekEntries = entriesInRange(weekStart, weekEnd);
  const weekStats = periodStats(weekEntries, 7);

  const monthRange = getMonthRange(monthValue);
  const monthEntries = entriesInRange(monthRange.start, monthRange.end);
  const monthStats = periodStats(monthEntries, daysInRange(monthRange.start, monthRange.end));

  document.getElementById("dash-week-completion").textContent = `${weekStats.checkPercent}%`;
  document.getElementById("dash-week-note").textContent = `${weekStats.checksDone} checks this week`;
  document.getElementById("dash-week-active").textContent = weekStats.activeDays;
  document.getElementById("dash-month-completion").textContent = `${monthStats.checkPercent}%`;
  document.getElementById("dash-month-note").textContent = `${monthStats.checksDone} checks this month`;
  document.getElementById("dash-month-active").textContent = monthStats.activeDays;

  renderCountSummary("weekly-count-cards", weekStats.counts, "Weekly");
  renderCountSummary("monthly-count-cards", monthStats.counts, "Monthly");
  renderCategoryDashboard(monthEntries, daysInRange(monthRange.start, monthRange.end));
  renderRecentNotes();
}

function renderCountSummary(elementId, counts, label) {
  const cards = [
    ["SQL", counts.sql, label === "Weekly" ? goals[0].target : goals[0].target * 4],
    ["Python/ML", counts.python, label === "Weekly" ? goals[1].target : goals[1].target * 4],
    ["Cases/stats", counts.cases, label === "Weekly" ? goals[2].target : goals[2].target * 4],
    ["Outreach", counts.outreach, label === "Weekly" ? goals[3].target : goals[3].target * 4]
  ];

  document.getElementById(elementId).innerHTML = cards
    .map(([name, value, target]) => {
      const pct = Math.min(100, Math.round((value / target) * 100));
      return `
        <div class="goal-card">
          <strong>${name}</strong>
          <span>${value} / ${target}</span>
          <div class="bar"><span style="width:${pct}%"></span></div>
        </div>
      `;
    })
    .join("");
}

function renderCategoryDashboard(monthEntries, monthDays) {
  const container = document.getElementById("category-dashboard");
  const rows = checklist.map((item) => {
    const daysDone = monthEntries.filter(([, log]) => log.checks[item.id]).length;
    const pct = monthDays ? Math.round((daysDone / monthDays) * 100) : 0;
    return `
      <div class="category-row">
        <div>
          <strong>${item.title}</strong>
          <span>${daysDone} days this month</span>
        </div>
        <div class="bar"><span style="width:${pct}%"></span></div>
      </div>
    `;
  });
  container.innerHTML = rows.join("");
}

function renderRecentNotes() {
  const notes = Object.entries(state.logs)
    .filter(([, log]) => (log.notes || "").trim())
    .sort(([dateA], [dateB]) => dateB.localeCompare(dateA))
    .slice(0, 5);

  document.getElementById("recent-notes").innerHTML = notes.length
    ? notes
        .map(
          ([date, log]) => `
            <article class="note-card">
              <strong>${date}</strong>
              <p>${escapeHTML(log.notes)}</p>
            </article>
          `
        )
        .join("")
    : '<p class="empty-state">No notes yet. Add a quick reflection in the Today tab.</p>';
}

function renderToday() {
  const log = getLog();
  const dateInput = document.getElementById("active-date");
  dateInput.value = state.activeDate;

  const done = completedChecks(log);
  const score = Math.round((done / checklist.length) * 100);
  document.getElementById("today-score").textContent = `${score}%`;
  document.getElementById("today-score-note").textContent = `${done} of ${checklist.length} checks`;
  document.getElementById("streak-count").textContent = calcStreak();
  document.getElementById("summer-days").textContent = Object.values(state.logs).filter((entry) => completedChecks(entry) > 0).length;

  const weekLogs = Object.entries(state.logs).filter(([date]) => isSameWeek(date, state.activeDate)).map(([, entry]) => entry);
  const weekDone = weekLogs.reduce((sum, entry) => sum + completedChecks(entry), 0);
  const weekPossible = checklist.length * 7;
  document.getElementById("week-score").textContent = `${Math.round((weekDone / weekPossible) * 100)}%`;
  document.getElementById("week-score-note").textContent = `${weekDone} completed checks`;

  const grid = document.getElementById("daily-checklist");
  grid.innerHTML = "";
  checklist.forEach((item) => {
    const label = document.createElement("label");
    label.className = "daily-check";
    label.innerHTML = `
      <input type="checkbox" data-check="${item.id}" ${log.checks[item.id] ? "checked" : ""}>
      <span><strong>${item.title}</strong>${item.detail}</span>
    `;
    grid.appendChild(label);
  });

  document.getElementById("count-sql").value = log.counts.sql || 0;
  document.getElementById("count-python").value = log.counts.python || 0;
  document.getElementById("count-cases").value = log.counts.cases || 0;
  document.getElementById("count-outreach").value = log.counts.outreach || 0;
  document.getElementById("day-notes").value = log.notes || "";

  renderGoals();
}

function renderGoals() {
  const goalGrid = document.getElementById("goal-progress");
  const weekLogs = Object.entries(state.logs).filter(([date]) => isSameWeek(date, state.activeDate)).map(([, entry]) => entry);
  goalGrid.innerHTML = "";
  goals.forEach((goal) => {
    const total = weekLogs.reduce((sum, log) => sum + Number(log.counts[goal.id] || 0), 0);
    const pct = Math.min(100, Math.round((total / goal.target) * 100));
    const card = document.createElement("div");
    card.className = "goal-card";
    card.innerHTML = `
      <strong>${goal.label}</strong>
      <span>${total} / ${goal.target}</span>
      <div class="bar"><span style="width:${pct}%"></span></div>
    `;
    goalGrid.appendChild(card);
  });
}

function renderResources() {
  const filter = document.getElementById("resource-filter").value;
  const visible = resources.filter((item) => filter === "All" || item.category === filter);
  const grid = document.getElementById("resource-grid");
  grid.innerHTML = "";

  visible.forEach((resource) => {
    const status = state.resources[resource.id] || "Not started";
    const card = document.createElement("article");
    card.className = "resource-card";
    card.innerHTML = `
      <div class="resource-top">
        <div>
          <strong>${resource.name}</strong>
          <p>${resource.category} | ${resource.cadence}</p>
        </div>
        <span class="badge ${resource.priority === "Core" ? "hot" : ""}">${resource.priority}</span>
      </div>
      <p>${resource.note}</p>
      <div class="resource-actions">
        <a class="secondary-button" href="${resource.url}" target="_blank" rel="noreferrer">Open</a>
        <select data-resource="${resource.id}" aria-label="Track ${resource.name}">
          ${["Not started", "Using", "Paused", "Done"].map((option) => `<option ${option === status ? "selected" : ""}>${option}</option>`).join("")}
        </select>
      </div>
    `;
    grid.appendChild(card);
  });
}

function renderRoadmap() {
  const grid = document.getElementById("roadmap-grid");
  grid.innerHTML = "";
  roadmap.forEach((phase) => {
    const card = document.createElement("article");
    card.className = "roadmap-card";
    card.innerHTML = `
      <div class="roadmap-top">
        <strong>${phase.title}</strong>
        <span class="badge">${phase.phase}</span>
      </div>
      <ul>${phase.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
    `;
    grid.appendChild(card);
  });
}

function renderMarket() {
  const links = document.getElementById("search-links");
  links.innerHTML = searchLinks.map(([label, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`).join("");

  const checks = document.getElementById("market-checklist");
  checks.innerHTML = "";
  marketChecks.forEach(([id, text]) => {
    const label = document.createElement("label");
    label.innerHTML = `
      <input type="checkbox" data-market="${id}" ${state.market[id] ? "checked" : ""}>
      <span>${text}</span>
    `;
    checks.appendChild(label);
  });
}

function renderData() {
  document.getElementById("local-file-link").textContent = window.location.href;
}

function renderAll() {
  renderDashboard();
  renderToday();
  renderResources();
  renderRoadmap();
  renderMarket();
  renderData();
}

function updateCount(id, value) {
  const log = getLog();
  log.counts[id] = Math.max(0, Number(value || 0));
  saveState();
  renderToday();
  renderDashboard();
}

function downloadJSON() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "summer-data-prep-hq-backup.json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  document.getElementById("active-date").addEventListener("change", (event) => {
    state.activeDate = event.target.value || todayISO();
    state.dashboardMonth = state.activeDate.slice(0, 7);
    saveState();
    renderAll();
  });

  document.getElementById("dashboard-month").addEventListener("change", (event) => {
    state.dashboardMonth = event.target.value || todayISO().slice(0, 7);
    saveState();
    renderDashboard();
  });

  document.getElementById("daily-checklist").addEventListener("change", (event) => {
    const id = event.target.dataset.check;
    if (!id) return;
    getLog().checks[id] = event.target.checked;
    saveState();
    renderAll();
  });

  document.getElementById("count-sql").addEventListener("input", (event) => updateCount("sql", event.target.value));
  document.getElementById("count-python").addEventListener("input", (event) => updateCount("python", event.target.value));
  document.getElementById("count-cases").addEventListener("input", (event) => updateCount("cases", event.target.value));
  document.getElementById("count-outreach").addEventListener("input", (event) => updateCount("outreach", event.target.value));

  document.getElementById("day-notes").addEventListener("input", (event) => {
    getLog().notes = event.target.value;
    saveState();
    renderDashboard();
  });

  document.getElementById("resource-filter").addEventListener("change", renderResources);
  document.getElementById("resource-grid").addEventListener("change", (event) => {
    const id = event.target.dataset.resource;
    if (!id) return;
    state.resources[id] = event.target.value;
    saveState();
  });

  document.getElementById("market-checklist").addEventListener("change", (event) => {
    const id = event.target.dataset.market;
    if (!id) return;
    state.market[id] = event.target.checked;
    saveState();
  });

  document.getElementById("export-json").addEventListener("click", downloadJSON);
  document.getElementById("import-json").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const imported = JSON.parse(await file.text());
    state = { ...clone(defaultState), ...imported };
    saveState();
    event.target.value = "";
    renderAll();
  });
}

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("service-worker.js").catch(() => {});
}

renderTabs();
bindEvents();
renderAll();

function escapeHTML(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
