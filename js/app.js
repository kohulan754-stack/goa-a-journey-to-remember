
const pages = {
  login: document.getElementById("loginPage"),
  scare: document.getElementById("scarePage"),
  dashboard: document.getElementById("dashboardPage"),
  journal: document.getElementById("journalPage")
};

const itinerary = [
  {
    id: "day1",
    day: "DAY 01 · DECEMBER 20",
    title: "The arrival",
    description: "Airport arrival, resort check-in, Baga Beach, Tito's Lane and a dinner cruise.",
    detail: "Your Goa adventure begins. Settle in, explore the beach and enjoy your first evening."
  },
  {
    id: "day2",
    day: "DAY 02 · DECEMBER 21",
    title: "A splash of adventure",
    description: "Water sports, beach activities and a relaxed evening.",
    detail: "A full day of water sports and fun. Remember to capture the moments!"
  },
  {
    id: "day3",
    day: "DAY 03 · DECEMBER 22",
    title: "North Goa exploration",
    description: "Fort Aguada, Sinquerim, Anjuna, Vagator and Chapora Fort.",
    detail: "Explore the coastline, viewpoints and historic Chapora Fort."
  },
  {
    id: "day4",
    day: "DAY 04 · DECEMBER 23",
    title: "South Goa stories",
    description: "Old Goa Church, Fontainhas, Panjim, Miramar and Dona Paula.",
    detail: "Discover heritage, colourful streets and beautiful coastal views."
  },
  {
    id: "day5",
    day: "DAY 05 · DECEMBER 24",
    title: "Until next time",
    description: "Checkout, free time and departure.",
    detail: "One last look at Goa. Take your memories home with you."
  }
];

let currentTraveller = null;
let currentDay = null;

function showPage(pageName) {
  Object.values(pages).forEach(page => page.classList.add("hidden"));
  pages[pageName].classList.remove("hidden");
  window.scrollTo(0, 0);
}

function normalise(value) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

function getStorageKey(dayId) {
  return `goa-journal-${currentTraveller.id}-${dayId}`;
}

function loadJournal(dayId) {
  try {
    return JSON.parse(localStorage.getItem(getStorageKey(dayId))) || {};
  } catch {
    return {};
  }
}

function renderDashboard() {
  document.getElementById("welcomeTitle").textContent =
    `Welcome, ${currentTraveller.name.split(" ")[0]}.`;

  document.getElementById("welcomeText").textContent =
    "Five days away from the ordinary. Your story starts here.";

  document.getElementById("monicaMessage").classList.toggle(
    "hidden", !currentTraveller.special
  );

  const itineraryContainer = document.getElementById("itinerary");
  itineraryContainer.innerHTML = "";

  itinerary.forEach(day => {
    const card = document.createElement("article");
    card.className = "day-card";
    card.innerHTML = `
      <span class="day-number">${day.day}</span>
      <h3>${day.title}</h3>
      <p>${day.description}</p>
      <span class="open-link">Open your journal →</span>
    `;
    card.addEventListener("click", () => openJournal(day.id));
    itineraryContainer.appendChild(card);
  });

  renderJournalList();
}

function renderJournalList() {
  const list = document.getElementById("journalList");
  list.innerHTML = "";

  itinerary.forEach(day => {
    const saved = loadJournal(day.id);
    const completed = Boolean(
      saved.feeling || saved.experience || saved.memory || saved.finalThought
    );

    const item = document.createElement("div");
    item.className = "journal-item";
    item.innerHTML = `
      <strong>${day.title}</strong>
      <span>${completed ? "✓ Memories saved" : "Not written yet"}</span>
    `;
    list.appendChild(item);
  });
}

function openJournal(dayId) {
  currentDay = itinerary.find(day => day.id === dayId);
  if (!currentDay) return;

  const saved = loadJournal(dayId);

  document.getElementById("dayLabel").textContent = currentDay.day;
  document.getElementById("destinationTitle").textContent = currentDay.title;
  document.getElementById("destinationDescription").textContent = currentDay.detail;

  document.getElementById("feeling").value = saved.feeling || "";
  document.getElementById("experience").value = saved.experience || "";
  document.getElementById("memory").value = saved.memory || "";
  document.getElementById("finalThought").value = saved.finalThought || "";
  document.getElementById("saveStatus").textContent = "";

  showPage("journal");
}

document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();

  const enteredName = normalise(
    document.getElementById("travellerName").value
  );

  currentTraveller = travellers.find(
    traveller => normalise(traveller.name) === enteredName
  );

  if (!currentTraveller) {
    showPage("scare");
    return;
  }

  renderDashboard();
  showPage("dashboard");
});

document.getElementById("escapeBtn").addEventListener("click", () => {
  document.getElementById("travellerName").value = "";
  showPage("login");
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  currentTraveller = null;
  document.getElementById("travellerName").value = "";
  showPage("login");
});

document.getElementById("backBtn").addEventListener("click", () => {
  renderJournalList();
  showPage("dashboard");
});

document.getElementById("saveJournalBtn").addEventListener("click", () => {
  if (!currentTraveller || !currentDay) return;

  const entry = {
    feeling: document.getElementById("feeling").value,
    experience: document.getElementById("experience").value,
    memory: document.getElementById("memory").value,
    finalThought: document.getElementById("finalThought").value,
    updatedAt: new Date().toISOString()
  };

  try {
    localStorage.setItem(getStorageKey(currentDay.id), JSON.stringify(entry));
    document.getElementById("saveStatus").textContent =
      "✓ Your memories have been saved on this device.";
  } catch {
    document.getElementById("saveStatus").textContent =
      "Unable to save. Your browser storage may be full or disabled.";
  }
});
