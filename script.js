let btn = document.getElementById("btn");
let h1 = document.getElementById("h1");
let h2 = document.getElementById("h2");
let h3 = document.getElementById("h3");
let InputBox = document.getElementById("in");


btn.addEventListener("click", function () {
    let input = InputBox.value;
    async function Weather(City) {
        const apiKey = 'bd5e378503939ddaee76f12ad7a97608';
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${City}&appid=${apiKey}&units=metric`;

        try {
            let response = await fetch(url);
            let data = await response.json();

            console.log(data);
            h1.innerText = ("City - " + data.name);
            h2.innerText = ("Tempreature - " + data.main.temp + "°C")
            h3.innerText = ("Wind Speed - " + data.wind.speed + "Km/h")
        } catch (error) {
            console.log("Enter a Valid City name")
        }
    }

    Weather(input);

})
