# 02 – Events (Starter)

**Goal:** Add new list items and remove them using event delegation.

## Steps
1. Select `#list`, `#add`, and `#item`.
2. When **Add** is clicked:
   - Read the trimmed text from `#item`.
   - If empty, do nothing.
   - Create an `<li>` and set its contents to: `<span>TEXT</span> <button class="remove">×</button>`.
   - Append it to `#list`. Clear and refocus the input.
3. Add a single click listener **on `#list`** (event delegation):
   - If the click happened on a `.remove` button, remove its parent `<li>`.

### Check your work
- Can you add multiple items?
- Does clicking × remove only that one item?
