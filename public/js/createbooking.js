"use strict";

import { getDataJson, sendData, getConfig } from "/modules/helpers.js";

const data = await getDataJson("/data/data.json");

const config = await getConfig();

const $input = document.querySelector(".searchfield");
const $client = document.querySelectorAll(".result");
const $bookingform = document.querySelector(".bookingform");

let clientArr = [];

console.log(config);

//FUNCTIONS

function roomOptions() {
  const $room = document.querySelector("#room");
  const roomArr = config.rooms;
  roomArr.forEach((room) => {
    if (room !== "Room Nr.") {
      const $option = document.createElement("option");
      $option.value = room;
      $option.textContent = room;
      $room.appendChild($option);
    }
  });
}

//RUNTIME

roomOptions();

$input.addEventListener("input", function (e) {
  sendData(e.target, clientArr, $input);
});

$bookingform.addEventListener("submit", async function (e) {
  e.preventDefault();

  //get the values from the form

  const guest = $bookingform.guest.value;
  const persons = $bookingform.persons.value;
  const arrival = $bookingform.arrival.value;
  const departure = $bookingform.departure.value;
  const room = $bookingform.room.value;
  const price = $bookingform.price.value;

  try {
    const result = await fetch("/createbooking", {
      method: "POST",
      body: JSON.stringify({
        guest,
        persons,
        arrival,
        departure,
        room,
        price,
        booked: true,
      }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await result.json();
    console.log(data);

    $bookingform.reset();
  } catch (error) {
    console.error(error);
  }
});
