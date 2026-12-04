"use strict";
import { sendData } from "/modules/helpers.js";

const $input = document.querySelector(".searchfield");
const $chooseClient = document.querySelector(".submitbutton");
let clientArr = [];

$input.addEventListener("input", function (e) {
  sendData(e.target, clientArr, $input);
});

$chooseClient.addEventListener("click", async function () {
  console.log(clientArr, $input.value);
  window.location.replace("clientdetails");
  try {
    await fetch("sendClientId", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(clientArr),
    });
  } catch (error) {
    console.error(error);
  }
});
