let todo = document.getElementById('todo');
let gallery = document.getElementById('gallery');
let btn = document.getElementById('btn');
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function addtodo(e) {
  e.preventDefault();

  if (todo.value == '') {
    return alert('Section is not filled');
  }

  let newtask = {
    id: Date.now(),
    todos: todo.value,
    marked: false
  };

  tasks.push(newtask);
  updatestorage();
  clear();
  render();
}

function updatestorage() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function render() {
  gallery.innerHTML = '';

  tasks.forEach((x) => {
    let div = document.createElement('div');
    div.classList.add('item');

    // Task text
    div.innerHTML += `
      ${x.marked ? `<p class="mark">${x.todos}</p>` : `<p>${x.todos}</p>`}
    `;

    // Buttons container
    let btnBox = document.createElement('div');
    btnBox.classList.add('btnBox');

    // ✅ Edit button
    let editBtn = document.createElement('button');
    editBtn.classList.add('editBtn');
    editBtn.innerText = 'Edit';
    editBtn.onclick = () => editItem(x.id);

    // 🗑 Delete button
    let delBtn = document.createElement('button');
    delBtn.classList.add('delBtn');
    delBtn.innerText = 'Delete';
    delBtn.onclick = () => deleteitem(x.id);

    btnBox.appendChild(editBtn);
    btnBox.appendChild(delBtn);

    div.appendChild(btnBox);

    // Toggle mark
    div.addEventListener('click', (e) => {
      if (e.target.tagName !== 'BUTTON') {
        x.marked = !x.marked;
        updatestorage();
        render();
      }
    });

    gallery.append(div);
  });
}

function deleteitem(id) {
  let ask = confirm('Do you want to delete?');
  if (!ask) return;
  tasks = tasks.filter((x) => x.id !== id);
  updatestorage();
  render();
}

function editItem(id) {
  let item = tasks.find((x) => x.id === id);
  let newText = prompt('Edit your task:', item.todos);
  if (newText !== null && newText.trim() !== '') {
    item.todos = newText.trim();
    updatestorage();
    render();
  }
}

function clear() {
  todo.value = '';
}

btn.addEventListener('click', addtodo);
render();
