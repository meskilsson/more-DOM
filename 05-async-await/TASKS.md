# 05 – Async/Await & Errors (Starter, Cat Facts)

**Goal:** Wrap fetch in a helper and use async/await with try/catch.

API docs: https://catfact.ninja/

## Steps
1. Select `#fact`, `#another`, and `#status`.
2. Create a `getJson(url)` helper that:
   - Calls `fetch(url)`
   - Throws if `!res.ok`
   - Returns `res.json()`
3. Create `loadFact()`:
   - Show loading
   - Call `getJson('https://catfact.ninja/fact')`
   - Put the fact on the page
   - Set success or error states
4. Wire up the **Another fact** button and call once on load.

### Check your work
- Do you see a fact on first load?
- Does clicking load a new fact?
- Do you see clear loading and error states?
