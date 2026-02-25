function goBack() {
    window.location.href = "index.html";
}

const addButton = document.getElementById('addButton');
const itemInput = document.getElementById('itemInput');
const itemList = document.getElementById('itemList');

let editMode = false;
let itemEditing = null;

// ===== CREATE LIST ITEM (GLOBAL FUNCTION) =====
function createListItem(value) {

    const li = document.createElement('li');
    const textSpan = document.createElement('span');
    textSpan.textContent = value;
    li.appendChild(textSpan);

    // EDIT BUTTON
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => {
        itemInput.value = textSpan.textContent;
        editMode = true;
        itemEditing = li;
        addButton.textContent = "Save";
    };

    // DELETE BUTTON
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.onclick = () => {
        li.remove();
        saveToLocalStorage();
    };

    li.appendChild(editBtn);
    li.appendChild(delBtn);

    itemList.appendChild(li);
}

//ADD BUTTON CLICK
addButton.addEventListener('click', () => {

    const value = itemInput.value.trim();
    if (value === '') return;

    if (editMode) {
        itemEditing.querySelector('span').textContent = value;
        saveToLocalStorage();
        editMode = false;
        itemEditing = null;
        addButton.textContent = "Add";
        itemInput.value = "";
        return;
    }

    createListItem(value);
    saveToLocalStorage();
    itemInput.value = '';
});

//SAVE
function saveToLocalStorage() {

    const items = [];

    document.querySelectorAll('#itemList li span').forEach(span => {
        items.push(span.textContent);
    });

    localStorage.setItem("recommendations", JSON.stringify(items));
}

//LOAD
function loadItems() {

    const items = JSON.parse(localStorage.getItem("recommendations")) || [];

    items.forEach(value => {
        createListItem(value);
    });
}

// READ from localStorage
window.onload = loadItems;