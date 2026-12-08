

// GET HTML ELEMENTS

const eventForm = document.getElementById("eventForm");
const announcementForm = document.getElementById("announcementForm");
const galleryForm = document.getElementById("galleryForm");

const eventList = document.getElementById("eventList");
const announcementList = document.getElementById("announcementList");
const galleryList = document.getElementById("galleryList");


// DATA STORAGE

let events = JSON.parse(localStorage.getItem("ggoEvents")) || [];
let announcements = JSON.parse(localStorage.getItem("ggoAnnouncements")) || [];
let gallery = JSON.parse(localStorage.getItem("ggoGallery")) || [];


// SAVE DATA

function saveData() {
    localStorage.setItem("ggoEvents", JSON.stringify(events));
    localStorage.setItem("ggoAnnouncements", JSON.stringify(announcements));
    localStorage.setItem("ggoGallery", JSON.stringify(gallery));
}


// UPDATE DASHBOARD COUNTS

function updateCounts() {
    document.getElementById("eventCount").textContent = events.length;
    document.getElementById("announcementCount").textContent = announcements.length;
    document.getElementById("galleryCount").textContent = gallery.length;
}


// DISPLAY EVENTS

function displayEvents() {
    eventList.innerHTML = "";

    events.forEach((event, index) => {
        const card = document.createElement("div");
        card.className = "item-card";

        const title = document.createElement("h3");
        title.textContent = event.name;

        const date = document.createElement("p");
        date.textContent = "Date: " + event.date;

        const description = document.createElement("p");
        description.textContent = event.description;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            events.splice(index, 1);
            saveData();
            renderAll();
        });

        card.append(title, date, description, deleteBtn);
        eventList.appendChild(card);
    });
}


// DISPLAY ANNOUNCEMENTS

function displayAnnouncements() {
    announcementList.innerHTML = "";

    announcements.forEach((announcement, index) => {
        const card = document.createElement("div");
        card.className = "item-card";

        const title = document.createElement("h3");
        title.textContent = announcement.title;

        const description = document.createElement("p");
        description.textContent = announcement.description;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            announcements.splice(index, 1);
            saveData();
            renderAll();
        });

        card.append(title, description, deleteBtn);
        announcementList.appendChild(card);
    });
}


// DISPLAY GALLERY

function displayGallery() {
    galleryList.innerHTML = "";

    gallery.forEach((photo, index) => {
        const card = document.createElement("div");
        card.className = "gallery-card";

        const image = document.createElement("img");
        image.src = photo.image;
        image.alt = photo.title;

        image.onerror = () => {
            image.alt = "Image could not be loaded";
            image.removeAttribute("src");
        };

        const title = document.createElement("h3");
        title.textContent = photo.title;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            gallery.splice(index, 1);
            saveData();
            renderAll();
        });

        card.append(image, title, deleteBtn);
        galleryList.appendChild(card);
    });
}


// ADD EVENT

eventForm.addEventListener("submit", function(event) {
    event.preventDefault();

    events.push({
        name: document.getElementById("eventName").value.trim(),
        date: document.getElementById("eventDate").value,
        description: document.getElementById("eventDescription").value.trim()
    });

    saveData();
    renderAll();
    eventForm.reset();
});


// ADD ANNOUNCEMENT

announcementForm.addEventListener("submit", function(event) {
    event.preventDefault();

    announcements.push({
        title: document.getElementById("announcementTitle").value.trim(),
        description: document.getElementById("announcementDescription").value.trim()
    });

    saveData();
    renderAll();
    announcementForm.reset();
});


// ADD GALLERY PHOTO

galleryForm.addEventListener("submit", function(event) {
    event.preventDefault();

    gallery.push({
        title: document.getElementById("galleryTitle").value.trim(),
        image: document.getElementById("galleryImage").value.trim()
    });

    saveData();
    renderAll();
    galleryForm.reset();
});


// RENDER EVERYTHING

function renderAll() {
    displayEvents();
    displayAnnouncements();
    displayGallery();
    updateCounts();
}


// SIDEBAR NAVIGATION

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", function() {

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");
    });
});


// LOGOUT

document.getElementById("logoutBtn").addEventListener("click", function() {
    window.location.href = "teacher.html";
});


// INITIAL DISPLAY

renderAll();
