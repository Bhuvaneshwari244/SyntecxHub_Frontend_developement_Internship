const input = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const taskCount = document.getElementById('taskCount');
const clearAllBtn = document.getElementById('clearAll');

let tasks = JSON.parse(localStorage.getItem('syntecx_tasks')) || [];

function saveAndRender() {
    localStorage.setItem('syntecx_tasks', JSON.stringify(tasks));
    render();
}

function render() {
    todoList.innerHTML = '';
    const activeTasks = tasks.filter(t => !t.completed).length;
    taskCount.innerText = `${activeTasks} task${activeTasks !== 1 ? 's' : ''} left`;

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <div>
                <span>${task.text}</span>
                <small class="timestamp">Added: ${task.date}</small>
            </div>
            <div>
                <button class="action-btn" onclick="toggleTask(${index})">✔️</button>
                <button class="action-btn" onclick="deleteTask(${index})">🗑️</button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

addBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (text) {
        const now = new Date();
        tasks.push({ 
            text: text, 
            completed: false, 
            date: now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        });
        input.value = '';
        saveAndRender();
    }
});

window.toggleTask = (index) => {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
};

window.deleteTask = (index) => {
    tasks.splice(index, 1);
    saveAndRender();
};

clearAllBtn.addEventListener('click', () => {
    if (confirm("Clear all tasks?")) {
        tasks = [];
        saveAndRender();
    }
});

render();