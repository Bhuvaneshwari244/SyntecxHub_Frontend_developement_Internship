// Board State [cite: 254]
let boardData = JSON.parse(localStorage.getItem('kanban_data')) || {
    todo: [], doing: [], done: []
};

function allowDrop(ev) { ev.preventDefault(); }

function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
    ev.dataTransfer.setData("origin", ev.target.parentElement.id);
}

function drop(ev) {
    ev.preventDefault();
    const data = ev.dataTransfer.getData("text");
    const originId = ev.dataTransfer.getData("origin");
    const targetColumn = ev.currentTarget.id;
    
    // Move card in data structure
    const taskText = document.getElementById(data).innerText.replace('🗑️', '').trim();
    
    // Remove from old column
    boardData[originId.replace('-list', '')] = boardData[originId.replace('-list', '')].filter(t => t !== taskText);
    
    // Add to new column
    boardData[targetColumn].push(taskText);
    
    saveAndRender();
}

function addTask(columnId) {
    const task = prompt("Enter task description:");
    if (task) {
        boardData[columnId].push(task);
        saveAndRender();
    }
}

function removeTask(columnId, index) {
    boardData[columnId].splice(index, 1);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem('kanban_data', JSON.stringify(boardData));
    render();
}

function render() {
    ['todo', 'doing', 'done'].forEach(col => {
        const list = document.getElementById(`${col}-list`);
        list.innerHTML = '';
        boardData[col].forEach((task, index) => {
            const card = document.createElement('div');
            card.className = 'task-card';
            card.id = `task-${col}-${index}`;
            card.draggable = true;
            card.ondragstart = drag;
            card.innerHTML = `
                <span>${task}</span>
                <button onclick="removeTask('${col}', ${index})" style="border:none; background:none; cursor:pointer;">🗑️</button>
            `;
            list.appendChild(card);
        });
    });
}

render();