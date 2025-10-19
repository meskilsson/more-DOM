// TODO: Select #dog, #new, #status

// TODO: Write async function loadDog() that:
// - Shows loading state
// - fetch(...) a random dog image
// - Checks res.ok; if not ok, throw
// - Parses JSON and updates img src
// - Shows success or error message

// TODO: Hook loadDog to page load and button click


const dog = document.getElementById('dog');
const btn = document.getElementById('new');
const s = document.getElementById('status');

btn.addEventListener('click', () => {
    loadDog();
});

async function loadDog() {
    s.textContent = "Loading..."
    s.className = 'status';

    const res = await fetch('https://dog.ceo/api/breeds/image/random');

    if (!res.ok) throw Error('');
    const data = await res.json();
    dog.setAttribute('src', data.message);

    s.textContent = 'Success!';
}
