
function addTask(taskText, save = true) {

    const listItem = document.createElement('li');
    listItem.textContent = taskText;


    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.className = 'remove-btn';


    removeButton.onclick = () => {
        taskList.removeChild(listItem);
        removeTask(taskText);
    };


    listItem.appendChild(removeButton);
    taskList.appendChild(listItem);


    if (save) {
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        storedTasks.push(taskText);
        localStorage.setItem('tasks', JSON.stringify(storedTasks));
    }
}

function removeTask(taskText) {
    let storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    storedTasks = storedTasks.filter(task => task !== taskText);
    localStorage.setItem('tasks', JSON.stringify(storedTasks));
}


function loadTasks() {
    const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    storedTasks.forEach(task => addTask(task, false)); 
}


document.addEventListener('DOMContentLoaded', () => {
 
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    window.taskList = document.getElementById('task-list'); 


    loadTasks();


    addButton.addEventListener('click', () => {
        const taskText = taskInput.value.trim();
        if (taskText === '') {
            alert('Please enter a task.');
            return;
        }
        addTask(taskText);
        taskInput.value = '';
    });


    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            const taskText = taskInput.value.trim();
            if (taskText === '') {
                alert('Please enter a task.');
                return;
            }
            addTask(taskText);
            taskInput.value = '';
        }
    });
});
