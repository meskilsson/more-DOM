// Optional: create a getJSON helper with res.ok checks

// 1) Pokémon Finder
// TODO: Fetch pokemon by name and render basic info

// 2) Weather (Open-Meteo)
// TODO: Build URL with lat/lon and show data.current

// 3) Random Dog
// TODO: Fetch image and set #dogImg.src

// 4) Random Cat Fact
// TODO: Fetch a fact and show in #catFact


const pokeName = document.getElementById('pokeName');
const findPokeBtn = document.getElementById('findPoke');
const pokeResult = document.getElementById('pokeResult');

async function loadPoke() {

    let pokemon = pokeName.value;

    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
    if (!res.ok) throw Error('Couldnt fetch');
    const data = await res.json();
    console.log(data);

    const pokeImg = document.createElement('img');
    const displayPokeName = document.createElement('p');
    const pokeInfo = document.createElement('p');

    pokeImg.setAttribute('src', data.sprites.front_default);
    displayPokeName.textContent = `Name: ${data.name}`;
    pokeInfo.textContent = `Type: ${data.types.map(t => t.type.name)} Abilities: ${data.abilities.map(a => a.ability.name)}`;

    pokeResult.appendChild(displayPokeName);
    pokeResult.appendChild(pokeInfo);
    pokeResult.appendChild(pokeImg);
}

findPokeBtn.addEventListener('click', () => {
    loadPoke();
});


const latInput = document.getElementById('lat');
const lonInput = document.getElementById('lon');
const btnWeather = document.getElementById('loadWeather');
const weather = document.getElementById('weather');




async function getWeather() {

    const lat = Number(latInput.value);
    const lon = Number(lonInput.value);


    const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m`
    );
    if (!res.ok) throw Error('Couldnt fetch');
    const data = await res.json();
    console.log(data);

    let pTemp = document.createElement('p');
    let pHumid = document.createElement('p');
    let pFeels = document.createElement('p');
    let pWind = document.createElement('p');


    pTemp.textContent = "Temperature: " + data.current.temperature_2m;
    pHumid.textContent = "Humidity: " + data.current.relative_humidity_2m;
    pFeels.textContent = "Feels Like: " + data.current.apparent_temperature;
    pWind.textContent = "Wind Speed: " + data.current.wind_speed_10m;


    weather.appendChild(pTemp);
    weather.appendChild(pHumid);
    weather.appendChild(pFeels);
    weather.appendChild(pWind);
}

btnWeather.addEventListener('click', () => {
    getWeather();
});


const btnDog = document.getElementById('newDog');
const img = document.getElementById('dogImg');

async function dogImg() {

    const url = `https://dog.ceo/api/breeds/image/random`;
    const res = await fetch(url);

    if (!res.ok) throw Error('Couldnt fetch');
    const data = await res.json();

    img.setAttribute('src', data.message);
}


btnDog.addEventListener('click', () => {
    dogImg();
});

const factBtn = document.getElementById('newFact');
const fact = document.getElementById('catFact');


async function catFact() {
    const url = `https://catfact.ninja/fact`;
    const res = await fetch(url);
    if (!res.ok) throw Error('Cannot fetch');
    const data = await res.json();

    fact.textContent = data.fact;
}

factBtn.addEventListener('click', () => {
    catFact();
});


