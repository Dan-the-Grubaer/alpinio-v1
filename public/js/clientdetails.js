"use strict";
import { getDataJson } from "/modules/helpers.js";

const $clientdetailscontainer = document.querySelector(
  ".clientdetailcontainer"
);
const $noticebutton = document.querySelector(".noticebutton");
const $notes = document.querySelector(".notes");
const data = await getDataJson("/data/data.json");
const $noticearea = document.querySelector(".noticearea");

async function fetchDataAndDisplay() {
  try {
    const trueData = data[0];
    displayClientDetails(trueData);
    displayNotices(trueData);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

function displayClientDetails(data) {
  for (const [key, value] of Object.entries(data)) {
    if (
      key === "_id" ||
      key === "__v" ||
      key === "notices" ||
      key === "history"
    )
      continue;

    const line = document.createElement("p");
    line.classList.add("details");

    const strongKey = document.createElement("strong");
    strongKey.innerText = `${key}: `;

    line.appendChild(strongKey);
    line.appendChild(document.createTextNode(value));

    $clientdetailscontainer.appendChild(line);
  }
}

function displayNotices(data) {
  /**fetch('/getclientdata')
        .then(response => response.json())
        .then(data => console.log(data));**/
  const notices = data.notices;
  if (notices.length) {
    const notelist = document.createElement("ul");
    notelist.classList.add("notelist");
    $noticearea.appendChild(notelist);

    notices.forEach((notice) => {
      const note = document.createElement("li");
      note.classList.add("singleNotice");
      note.innerText = notice;
      notelist.appendChild(note);
    });
  }
}

fetchDataAndDisplay();

$noticebutton.addEventListener("click", () => {
  const text = document.createElement("textarea");
  text.classList.add("noticeinput");
  text.placeholder = "Notiz hinzufügen";
  $notes.appendChild(text);

  const saveButton = document.createElement("button");
  saveButton.classList.add("savebutton");
  saveButton.type = "button";
  saveButton.innerText = "Speichern";
  $notes.appendChild(saveButton);

  saveButton.addEventListener("click", async () => {
    const noticeText = text.value;

    if (noticeText) {
      let notelist = document.querySelector(".notelist");
      if (!notelist) {
        notelist = document.createElement("ul");
        notelist.classList.add("notelist");
        $noticearea.appendChild(notelist);
      }

      const note = document.createElement("li");
      note.classList.add("singleNotice");
      note.innerText = noticeText;
      notelist.appendChild(note);

      try {
        const response = await fetch("/updateClient", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ notice: noticeText, _id: data[0]._id }),
        });

        if (!response.ok) {
          throw new Error("Error adding notice");
        }
        text.value = "";
      } catch (error) {
        console.error("Error:", error);
        notelist.removeChild(note);
      }
    }
  });
});
