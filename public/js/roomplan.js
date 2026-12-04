"use strict";
//ELEMENTS

import {
  getConfig,
  countDaysBetweenDates,
  setDateClass,
  getRoomSlotCoordinates,
  loadBookings,
} from "/modules/helpers.js";

const $wrapper = document.querySelector(".calendarbox");
const $dateinput = document.querySelector("#dateinput");
const $roomcolumn = document.querySelector(".roomcolumn");
const $today = document.querySelector(".todaybutton");
const config = await getConfig();
const bookings = await loadBookings();

// Alle roomslot-Elemente in einem Array speichern
let roomslots = [];

const gridSize = 91;
// new Date object
let dt = new Date();

// get the current month
let month = dt.getMonth();

// get the current year
let year = dt.getFullYear();

// get current day of the week
let day = dt.getDay();

// get current day of the month
let date = dt.getDate();

let dateinputvalue;

//FUNCTIONS

//Funktion zum rendern des roomplans

function createRoomPlan(startDate) {
  const daysToShow = parseInt(config.settings.daystoshow); // Anzahl der Tage, die angezeigt werden sollen type:number
  const start = new Date(startDate);

  $wrapper.innerHTML = ""; //Container leeren
  $roomcolumn.innerHTML = ""; //Container leeren

  // Kopfzeile des Roomplans

  for (let i = 0; i < daysToShow; i++) {
    const date = new Date(start);
    date.setDate(date.getDate() + i);
    const dateString = date.toISOString().split("T")[0];
    const dateStringArray = dateString.split("-");
    const monthString = config.months[parseInt(dateStringArray[1]) - 1];
    const day = date.getDay();
    const today = new Date();
    const todaystring = today.toISOString().split("T")[0];

    const dateColumn = document.createElement("div");
    dateColumn.classList.add("dayslot");

    const headerCell = document.createElement("div");
    headerCell.classList.add("firstslot");
    headerCell.innerText = `${dateStringArray[2]}. ${monthString} ${dateStringArray[0]}`;
    $wrapper.appendChild(dateColumn);
    dateColumn.appendChild(headerCell);

    if (day === 0 || day === 6) {
      dateColumn.classList.add("weekend");
    } else if (dateString === todaystring) {
      dateColumn.classList.add("dayslot-today");
    }
  }

  // Zimmer hinzufügen

  // den Room Header hinzufügen
  for (let i = 0; i < config.rooms.length; i++) {
    const room = document.createElement("div");
    room.classList.add("room");
    room.innerText = config.rooms[i];
    $roomcolumn.appendChild(room);
  }

  // die Roomslots hinzufügen

  for (let j = 0; j < daysToShow; j++) {
    const date = new Date(start);
    date.setDate(date.getDate() + j);
    const dateString = date.toISOString().split("T")[0];
    const dateStringArray = dateString.split("-");

    for (let i = 0; i < config.rooms.length - 1; i++) {
      const roomslot = document.createElement("div");
      roomslot.classList.add("roomslot");
      setDateClass(
        roomslot,
        dateStringArray[2],
        dateStringArray[1],
        dateStringArray[0]
      );
      roomslot.classList.add(`${config.rooms[i + 1]}`);

      $wrapper.children[j].appendChild(roomslot);

      if (!roomslots.includes(roomslot)) {
        roomslots.push(roomslot);
      }
    }
  }
}

function createBookingBars() {
  // Iteriere über alle roomslot-Elemente und greife auf die Klasse zu
  roomslots.forEach((roomslot) => {
    const dateClass = roomslot.classList[1];
    const roomClass = roomslot.classList[2];

    // Hier kannst du weitere Aktionen für jedes roomslot-Element ausführen
    bookings.forEach((booking) => {
      if (booking.room === roomClass && booking.arrival === dateClass) {
        const dayspan = countDaysBetweenDates(
          booking.arrival,
          booking.departure
        ); // An- und Abreisedatum als Parameter hinzufüge

        const position = getRoomSlotCoordinates(roomslot);

        //Berechne die Mitte des roomslot-Elements
        const roomslotRect = roomslot.getBoundingClientRect();
        const centerX = roomslotRect.width / 2;

        const bookingElement = document.createElement("div");
        bookingElement.classList.add("resizable-draggable");
        const resizerBox = document.createElement("div");
        resizerBox.classList.add("resizerbox");
        const routlink = document.createElement("a");
        routlink.href = "./editbooking";
        routlink.classList.add("draggable-link");

        // Setze die Position des bookingElement

        routlink.style.left = `${position.left + centerX}px`;
        routlink.style.top = `${position.top}px`;
        routlink.style.width = `${position.width * dayspan - 4}px`;

        bookingElement.innerText = `${booking.guest} (${dayspan} Tage, ${booking.persons} Personen)`;

        // Füge das bookingElement zum DOM hinzu
        roomslot.appendChild(routlink);
        routlink.appendChild(bookingElement);
        bookingElement.appendChild(resizerBox);

        const snapSize = position.width; // Größe in Pixeln für das Einschnappen
        const minSize = snapSize; // Mindestgröße des Containers

        resizerBox.addEventListener("mousedown", function (e) {
          e.preventDefault();

          document.addEventListener("mousemove", resize);
          document.addEventListener("mouseup", stopResize);
        });

        /* const $bookingElements = document.querySelectorAll('.draggable-link');
                const $roomslot = document.querySelector('.roomslot');
                $bookingElements.forEach((bookingElement) => {
                    draggableContainer(bookingElement, $roomslot, position.width, position.height);
                });*/

        function resize(e) {
          let newWidth = e.clientX - routlink.getBoundingClientRect().left;

          // Einschnappen auf das nächstgelegene Vielfache von snapSize
          newWidth = Math.round(newWidth / snapSize) * snapSize;

          // Mindestgröße des Containers überprüfen
          if (newWidth >= minSize) {
            routlink.style.width = `${newWidth}px`;
          }
        }

        function stopResize() {
          document.removeEventListener("mousemove", resize);
          document.removeEventListener("mouseup", stopResize);
        }
      }
    });
  });
}

/*function draggableContainer(element, container, xSize, ySize) {
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    // Definiere die Schrittgröße für das Einschnappen
    const stepSizeX = xSize;
    const stepSizeY = ySize;

    element.style.position = 'absolute'; // Stelle sicher, dass das Element absolute Positionierung hat

    element.addEventListener('mousedown', (e) => {
        e.preventDefault();
        isDragging = true;

        const rect = element.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        element.style.cursor = 'grabbing';
    });

    const onMouseMove = (e) => {
        if (!isDragging) return;

        const containerRect = container.getBoundingClientRect();

        // Berechne die neuen Positionen in Schritten relativ zum Container
        let x = Math.round((e.clientX - containerRect.left - offsetX) / stepSizeX) * stepSizeX;
        let y = Math.round((e.clientY - containerRect.top - offsetY) / stepSizeY) * stepSizeY;

        element.style.left = `${x}px`;
        element.style.top = `${y}px`;
    };

    const onMouseUp = () => {
        isDragging = false;
        element.style.cursor = 'grab';
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
    };

    element.addEventListener('mousedown', (e) => {
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    });
}*/

//RUNTIME

// Initiales Rendern mit dem heutigen bzw. gestrigen Datum
const today = new Date();
today.setDate(today.getDate() - 1);
const yesterday = today.toISOString().split("T")[0];
createRoomPlan(yesterday);
createBookingBars();

//EVENTS

// Datumsauswahl Event:
$dateinput.addEventListener("change", async (e) => {
  const newDate = e.target.value;
  console.log(newDate);

  const previousDate = new Date(newDate);
  previousDate.setDate(previousDate.getDate() - 1);
  const newStartDate = previousDate.toISOString().split("T")[0];
  createRoomPlan(newStartDate);
  createBookingBars();
});

// Heute-Button Event:

$today.addEventListener("click", async () => {
  const today = new Date();
  today.setDate(today.getDate() - 1);
  const yesterday = today.toISOString().split("T")[0];
  createRoomPlan(yesterday);
  createBookingBars();
});
