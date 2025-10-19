# 03 – Forms & Validation (Starter)

**Goal:** Prevent default submit, validate inputs, and show feedback.

## Steps
1. Select the form `#signup-form` and inputs `#name`, `#email`, plus `#feedback`.
2. On submit:
   - Call `e.preventDefault()`.
   - Validate: name length at least 2.
   - Validate: email roughly matches `/.+@.+\..+/`.
   - If invalid, set `#feedback` text and give it class `error`.
   - If valid, set a success message in `#feedback` with class `success` and reset the form.

### Check your work
- Does the page _not_ reload on submit?
- Do invalid inputs show an error message?
- Do valid inputs show success and clear the form?
