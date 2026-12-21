const input = document.getElementById('input');
const form = document.getElementById('form');
const todoContainer = document.querySelector('.todos');

// Safely load from localStorage and guarantee an array
let todoList = [];
try {
    const saved = JSON.parse(localStorage.getItem('todos'));
    if (Array.isArray(saved)) {
        todoList = saved;
    }
} catch {
    todoList = [];
}

function deleteTodo(id) {
    todoList = todoList.filter((todo) => todo.id !== id);
    localStorage.setItem('todos', JSON.stringify(todoList));
    renderTodo();
}

const renderTodo = () => {
    const list = todoList.map((todoValue) => {
        const todoSpan = document.createElement('span');
        todoSpan.className = 'todo';
        todoSpan.dataset.id = todoValue.id;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                setTimeout(() => {
                    deleteTodo(todoValue.id);
                }, 3000);
            }
        });

        const textNode = document.createTextNode(todoValue.text);

        todoSpan.append(checkbox, textNode);
        return todoSpan;
    });

    todoContainer.replaceChildren(...list);
};

function addTodo(e) {
    e.preventDefault();
    const task = input.value.trim();

    if (!task) {
        console.log('no tasks');
        return;
    }

    todoList.push({
        id: Date.now(),
        text: task
    });

    localStorage.setItem('todos', JSON.stringify(todoList));
    renderTodo();

    input.value = '';
    input.focus();
}

form.addEventListener('submit', addTodo);
renderTodo();