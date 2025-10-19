# 08 – API Projects (Starter)

Four small apps using **no-key** public APIs.

## 1) Pokémon Finder (PokéAPI)
- Select `#pokeName`, `#findPoke`, `#pokeResult`.
- On click, fetch `https://pokeapi.co/api/v2/pokemon/{name}` (default to pikachu if empty).
- Show image, name, types, height/weight.
- Handle errors gracefully.

## 2) Weather (Open-Meteo)
- Select `#lat`, `#lon`, `#loadWeather`, `#weather`.
- Build URL: `https://api.open-meteo.com/v1/forecast?...&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m`
- Render `data.current` prettily (stringify works).

## 3) Random Dog
- Select `#newDog`, `#dogImg`.
- Fetch `https://dog.ceo/api/breeds/image/random` and set `img.src`.

## 4) Random Cat Fact
- Select `#newFact`, `#catFact`.
- Fetch `https://catfact.ninja/fact` and show `fact`.

### Bonus ideas
- Add loading spinners and error states.
- Disable buttons during network calls.
- Extract a reusable `getJSON(url)` helper.
