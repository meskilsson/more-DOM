# 06 – localStorage (Starter)

**Goal:** Save and load a note using localStorage.

## Steps
1. Select `#note`, `#clear`, and `#saved`.
2. On page load:
   - Read from `localStorage.getItem('my_note')`
   - If found, put it in the textarea and show "Loaded saved note."
3. On every input (with a simple debounce or directly):
   - Save to `localStorage.setItem('my_note', value)`
   - Update "Saved!" feedback
4. On **Clear** click:
   - Clear the textarea and remove the item from storage
   - Update feedback to "Cleared."

### Check your work
- Does your note persist after reload?
- Does Clear wipe both UI and storage?
