async function getWeather(city = "Paris", days = 3) {
  let apiKey = "b7190a6cbb4b477b8e591234251709";
  let url = `http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=${days}&aqi=no&alerts=no`;

  let response = await fetch(url);
  let data = await response.json();
  display(data);
}

getWeather("Beni Suef", 3);

function display(data) {
  let forecast = document.getElementById("forecast");
  forecast.innerHTML = "";

  for (let i = 0; i < data.forecast.forecastday.length; i++) {
    let day = data.forecast.forecastday[i];
    let date = new Date(day.date);
    let options = { weekday: "long", month: "long", day: "numeric", year: "numeric" };
    let res_date = date.toLocaleDateString("en-US", options);

    let card = "";

    if (i === 0) {
      card = `
        <div class="col-lg-4 col-md-6">
          <div class="card bg-dark text-white shadow h-100">
            <div class="card-body text-center">
              <p class="mb-2">${res_date}</p>
              <h4 class="card-title mb-3">${data.location.name}</h4>
              <div class="d-flex justify-content-center align-items-center mb-3">
                <h5 class="mb-0 fw-bold">${day.day.maxtemp_c}°C</h5>
                <img src="${day.day.condition.icon}" alt="${day.day.condition.text}" class="ms-3">
              </div>
              <h6 class="mb-0">${day.day.condition.text}</h6>
            </div>
          </div>
        </div>`;
    } else {
      card = `
        <div class="col-lg-4 col-md-6">
          <div class="card bg-dark text-white shadow h-100">
            <div class="card-body text-center">
              <p class="mb-2">${res_date}</p>
              <img src="${day.day.condition.icon}" alt="${day.day.condition.text}" class="mb-3">
              <h5 class="fw-bold mb-1">${day.day.maxtemp_c}°C</h5>
              <h6 class="text-light-50 mb-1">${day.day.mintemp_c}°C</h6>
              <h6 class="mb-0">${day.day.condition.text}</h6>
            </div>
          </div>
        </div>`;
    }

    forecast.innerHTML += card;
  }
}


async function search(input) {
  let apiKey = "b7190a6cbb4b477b8e591234251709";
  let url = `http://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${input}`;

  let response = await fetch(url);
  let data = await response.json();

  if (data.length > 0) {
    let city = data[0].name;
    getWeather(city, 3);
  }
}

document.querySelector(".search-input").addEventListener("input", function (e) {
  let value = e.target.value.trim();

  if (value.length > 0) {
    search(value);
  }
});

