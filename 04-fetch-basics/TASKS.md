# 04 – Fetch Basics (Starter, Dog CEO)

**Goal:** Use `fetch()` to get JSON and handle loading and error states.

API docs: https://dog.ceo/dog-api/

## Steps
1. Select `#dog`, `#new`, and `#status`.
2. Create an async function `loadDog()`:
   - Show loading text and a subtle loading style.
   - `fetch('https://dog.ceo/api/breeds/image/random')`
   - If the response is not OK, throw an error.
   - Parse JSON and set `#dog.src` to the image URL.
   - Show a success message.
   - In `catch`, show a friendly error message.
3. Call `loadDog()` on page load and on **New Dog** button click.

### Check your work
- Do you see a dog on first load?
- Does the button fetch a new one?
- Are loading and error states visible?
