// Funktion getDataJson (Daten aus data.json holen)

export async function getDataJson(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const json = await response.json();
        console.log(json);
        return json;
    } catch (error) {
        console.error(error.message);
        return null; // Ensure the function returns a value in case of an error
    }
}

//Funktion sendData für Livesearch

export function sendData(e, clientArr, $input) {
    const arr = [];
    const $searchResults = document.querySelector(".searchResults");
    let match = e.value.match(/^[a-zA-Z]*/);
    let match2 = e.value.match(/\s*/);
    if (match2[0] === e.value) {
      $searchResults.innerHTML = "";
      return;
    }
    if (match[0] === e.value) {
      fetch("getclients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payload: e.value }),
      })
        .then((res) => res.json())
        .then((data) => {
          let payload = data.payload;
          //console.log(payload);
          $searchResults.innerHTML = "";
          if (payload.length < 1) {
            $searchResults.innerHTML = "<p>Keine Einträge gefunden!</p>";
            return;
          }
          payload.forEach((item, index) => {
            if (index > 0) $searchResults.innerHTML += "<hr>";
            arr.push(item);
            $searchResults.innerHTML += `<p class='result'>${item.surname}, ${item.firstname}, ${item.address}, ${item.zipcode}, ${item.city}, ${item.email}</p>`;
          });
        })
        .then(() => {
          //console.log(arr);
          const $ptag = document.querySelectorAll('.result');
          for (let i = 0; i < $ptag.length; i++) {
            const result = $ptag[i].innerText.split(',');
            $ptag[i].addEventListener('click', () => {
              //console.log(result);
              if (result[0].trim() === arr[i].surname && result[1].trim() === arr[i].firstname) {
                const clientId = arr[i]._id;
                clientArr.push(arr[i]);
                $input.value = `${result[0]} ${result[1]}`;
                //console.log(arr[i]);
              }
              $searchResults.innerHTML = "";
            });
          }
        });
      return;
    }
    $searchResults.innerHTML = "";
  }

// Funktion countDaysBetweenDates zählt Tage zwischen zwei Daten

export function countDaysBetweenDates(date1, date2) {
    const oneDay = 24 * 60 * 60 * 1000; // milliseconds in one day
    const firstDate = new Date(date1);
    const secondDate = new Date(date2);

    // Calculate the difference in time
    const diffTime = Math.abs(secondDate - firstDate);

    // Convert time difference to days
    const diffDays = Math.ceil(diffTime / oneDay);

    return diffDays;
}

// Funktion zum exportieren der config.json Datei

export async function getConfig() {
  try {
    const response = await fetch("/showconfig");
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch config:', error);
    return null;
  }
}

// Funktion zum setzen eines Datums als Klasse eines Elements

export function setDateClass(element, day, month, year) {
  // Format the date as a string
  const dateClass = `${year}-${month}-${day}`;

  // Set the formatted date as a class of the element
  element.classList.add(dateClass);
}

 // Funktion zum Bestimmen der Koordinaten eines bestehenden roomslots
 export function getRoomSlotCoordinates(arrivalslot) {
    const rect = arrivalslot.getBoundingClientRect();
    return {
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        left: rect.left,
        width: rect.width,
        height: rect.height
    };
}


// Funktion zum laden der Buchungen

export async function loadBookings() {
  try {
    const response = await fetch("/displaybooking");
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch bookings:', error);
    return null;
  }
}
 
