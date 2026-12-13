// PAGE SETUP

const pageIds = [
  "loginPage",
  "scarePage",
  "dashboardPage",
  "journalPage"
];

const pages = Object.fromEntries(
  pageIds.map(id => [
    id,
    document.getElementById(id)
  ])
);

let traveller = null;
let activeDay = null;
let photoData = [];


// FIVE-DAY GOA ITINERARY

const days = [
  {
    id: "day1",
    date: "DAY 01 · SUNDAY, DEC 20",
    title: "The arrival",
    summary: "Touch down in Goa, settle in and let the holiday begin.",
    detail: "Arrival at Manohar Airport (GOX) at 4:00 PM. Resort transfer and check-in arrangements to be confirmed. Enjoy free time if the schedule allows, followed by the planned dinner cruise.",
    places: "Manohar Airport · Resort · Baga Beach · Tito's Lane · Dinner cruise"
  },
  {
    id: "day2",
    date: "DAY 02 · MONDAY, DEC 21",
    title: "A splash of adventure",
    summary: "A full day of water sports and beachside fun.",
    detail: "Planned water-sports day, approximately 7:30 AM–5:30 PM, including hotel pickup/drop, mini snacks and lunch as listed by the organiser. Dinner delivery is planned.",
    places: "Water sports · Beach activities"
  },
  {
    id: "day3",
    date: "DAY 03 · TUESDAY, DEC 22",
    title: "North Goa discoveries",
    summary: "Forts, viewpoints, beaches and a legendary sunset.",
    detail: "Planned North Goa sightseeing, with return to the hotel by around 7:00 PM as listed by the organiser.",
    places: "Fort Aguada & Lighthouse · Sinquerim · Anjuna Beach · Vagator Beach · Chapora Fort"
  },
  {
    id: "day4",
    date: "DAY 04 · WEDNESDAY, DEC 23",
    title: "South Goa stories",
    summary: "Heritage streets, churches and coastal views.",
    detail: "Planned South Goa sightseeing. Dinner delivery is listed by the organiser.",
    places: "Old Goa Church · Fontainhas · Panjim · Miramar Beach · Dona Paula"
  },
  {
    id: "day5",
    date: "DAY 05 · THURSDAY, DEC 24",
    title: "Until next time",
    summary: "One last morning in Goa, then the journey home.",
    detail: "Return flight departs Dabolim Airport (GOI) at 8:25 AM. Arrange checkout and airport transfer early enough to reach GOI before departure. Ticket arrival in Chennai is 10:00 AM.",
    places: "Resort checkout · Transfer to Dabolim Airport (GOI) · Chennai"
  }
];


// GENERAL HELPERS

function showPage(id) {
  pageIds.forEach(key => {
    pages[key].classList.toggle("hidden", key !== id);
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function clean(text) {
  return text
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

function storageKey(day) {
  return "goa-memory-v1-" + traveller.id + "-" + day;
}

function getEntry(day) {
  try {
    return JSON.parse(
      localStorage.getItem(storageKey(day))
    ) || {};
  } catch {
    return {};
  }
}


// DISPLAY ITINERARY CARDS

function renderDays() {
  const root = document.getElementById("itinerary");

  root.replaceChildren();

  days.forEach(day => {
    const card = document.createElement("article");

    card.className = "day-card";

    card.innerHTML = `
      <span class="day-number"></span>
      <h3></h3>
      <p></p>
      <span>Open your journal →</span>
    `;

    card.querySelector(".day-number").textContent = day.date;
    card.querySelector("h3").textContent = day.title;
    card.querySelector("p").textContent = day.summary;

    card.addEventListener("click", () => {
      openDay(day.id);
    });

    root.append(card);
  });
}


// JOURNAL PROGRESS

function renderProgress() {
  const root = document.getElementById("journalProgress");

  root.replaceChildren();

  days.forEach(day => {
    const entry = getEntry(day.id);

    const done = !!(
      entry.feeling ||
      entry.experience ||
      entry.memory ||
      entry.finalThought
    );

    const item = document.createElement("div");
    item.className = "progress-item";

    const title = document.createElement("strong");
    title.textContent = day.title;

    const status = document.createElement("span");
    status.textContent = done ? "✓ Saved" : "Not started";

    item.append(title, status);
    root.append(item);
  });
}


// OPEN A DAY'S JOURNAL

function openDay(id) {
  activeDay = days.find(day => day.id === id);

  if (!activeDay) return;

  const entry = getEntry(id);

  document.getElementById("dayLabel").textContent =
    activeDay.date;

  document.getElementById("destinationTitle").textContent =
    activeDay.title;

  document.getElementById("destinationDescription").textContent =
    activeDay.detail + " Places: " + activeDay.places;

  [
    "feeling",
    "experience",
    "memory",
    "finalThought"
  ].forEach(field => {
    document.getElementById(field).value =
      entry[field] || "";
  });

  photoData = entry.photos || [];

  renderPhotos();

  document.getElementById("saveStatus").textContent = "";

  showPage("journalPage");
}


// DISPLAY SELECTED PHOTOS

function renderPhotos() {
  const root = document.getElementById("photoPreview");

  root.replaceChildren();

  photoData.forEach(src => {
    const img = document.createElement("img");

    img.src = src;
    img.alt = "Travel memory";

    root.append(img);
  });
}


// LOGIN

document.getElementById("loginForm").addEventListener(
  "submit",
  event => {
    event.preventDefault();

    const name = clean(
      document.getElementById("travellerName").value
    );

    traveller = travellers.find(
      person => clean(person.name) === name
    );

    if (!traveller) {
      showPage("scarePage");
      return;
    }

    document.getElementById("welcomeTitle").textContent =
      "Welcome, " + traveller.name.split(" ")[0] + ".";

    document.getElementById("travellerBadge").textContent =
      traveller.name;

    document.getElementById("journalOwner").textContent =
      traveller.name;

    document.getElementById("monicaMessage")
      .classList.toggle("hidden", !traveller.special);

    // Countdown to December 20, 2026

    const tripDate = new Date(
      "2026-12-20T00:00:00+05:30"
    );

    const now = new Date();

    const daysLeft = Math.max(
      0,
      Math.ceil((tripDate - now) / 86400000)
    );

    document.getElementById("countdown").textContent =
      daysLeft;

    renderDays();
    renderProgress();

    showPage("dashboardPage");
  }
);


// WRONG NAME: RETURN TO LOGIN

document.getElementById("escapeBtn").addEventListener(
  "click",
  () => {
    document.getElementById("travellerName").value = "";
    showPage("loginPage");
  }
);


// LOGOUT

document.getElementById("logoutBtn").addEventListener(
  "click",
  () => {
    traveller = null;

    document.getElementById("travellerName").value = "";

    showPage("loginPage");
  }
);


// BACK TO DASHBOARD

document.getElementById("backBtn").addEventListener(
  "click",
  () => {
    renderProgress();
    showPage("dashboardPage");
  }
);


// PHOTO UPLOAD

document.getElementById("photoInput").addEventListener(
  "change",
  async event => {
    const files = [...event.target.files];

    for (const file of files) {
      if (!file.type.startsWith("image/")) continue;

      if (file.size > 900000) {
        document.getElementById("saveStatus").textContent =
          "Choose photos smaller than 900 KB each in this browser-only version.";

        continue;
      }

      const data = await new Promise(resolve => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);

        reader.readAsDataURL(file);
      });

      photoData.push(data);
    }

    renderPhotos();

    event.target.value = "";
  }
);


// SAVE JOURNAL ENTRY

document.getElementById("saveBtn").addEventListener(
  "click",
  () => {
    if (!traveller || !activeDay) return;

    const data = {};

    [
      "feeling",
      "experience",
      "memory",
      "finalThought"
    ].forEach(field => {
      data[field] =
        document.getElementById(field).value;
    });

    data.photos = photoData;
    data.savedAt = new Date().toISOString();

    try {
      localStorage.setItem(
        storageKey(activeDay.id),
        JSON.stringify(data)
      );

      document.getElementById("saveStatus").textContent =
        "✓ Saved on this device and browser.";

      renderProgress();

    } catch {
      document.getElementById("saveStatus").textContent =
        "Storage is full. Remove some photos and try again.";
    }
  }
);


// CLEAR JOURNAL ENTRY

document.getElementById("clearBtn").addEventListener(
  "click",
  () => {
    if (!traveller || !activeDay) return;

    if (!confirm("Clear this day's journal entry and photos?")) {
      return;
    }

    localStorage.removeItem(
      storageKey(activeDay.id)
    );

    [
      "feeling",
      "experience",
      "memory",
      "finalThought"
    ].forEach(field => {
      document.getElementById(field).value = "";
    });

    photoData = [];

    renderPhotos();

    document.getElementById("saveStatus").textContent =
      "Entry cleared.";

    renderProgress();
  }
);


// EXPORT / PRINT MEMORY BOOK

document.getElementById("exportBtn").addEventListener(
  "click",
  () => {
    window.print();
  }
);
