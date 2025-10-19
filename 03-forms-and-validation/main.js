// TODO: Select form, nameInput, emailInput, feedback

// TODO: form.addEventListener('submit', (e) => { ... })
// - e.preventDefault()
// - Validate fields
// - Set feedback text and className ('error' or 'success')
// - On success: form.reset()


const form = document.getElementById('signup-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (name === "" || (/\d/).test(name)) {
        feedback.textContent = "Name cant be empty or contain numbers."
        feedback.className = 'error';
        nameInput.focus()
        return;
    }

    if (email === "" || !email.includes('@') || !email.includes('.')) {
        feedback.textContent = "Email cant be empty and has to include @.";
        feedback.className = 'error';
        return;
    }

    if (nameInput.value && emailInput.value.includes('@') && emailInput.value.includes('.')) {
        feedback.textContent = "success";
        feedback.className = 'success';
        form.reset();
    }

});