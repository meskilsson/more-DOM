// TODO: Select #list, #add, #item

// TODO: On Add click -> create a new <li> with a remove button and append to #list

// TODO: Add ONE click listener on #list (event delegation)
// - If e.target matches 'button.remove', remove the closest <li>


const list = document.getElementById('list');
const itemId = document.getElementById('item');
const btnAdd = document.getElementById('add');

btnAdd.addEventListener('click', (e) => {
    const li = document.createElement('li');
    const btnRemove = document.createElement('button');

    btnRemove.textContent = "Remove";
    btnRemove.classList.add('btnRemove');

    list.appendChild(li);
    li.appendChild(btnRemove);
});

list.addEventListener('click', (e) => {
    if (e.target.matches('.btnRemove')) {
        e.target.closest('li').remove();
    }
});