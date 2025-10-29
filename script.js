const taskInput = document.getElementById('new-task');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('.filter-btn');

addTaskBtn.addEventListener('click', handleAddTask);
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') handleAddTask();
});
filterButtons.forEach(button => button.addEventListener('click', handleFilter));


function handleAddTask() {
    const taskText = taskInput.value.trim();
    if (!taskText) return; 

    const taskItem = createTaskItem(taskText);
    taskList.appendChild(taskItem);
    taskInput.value = ''; 
}

/**
 * @param {string} taskText 
 * @returns {HTMLElement} 
 */
function createTaskItem(taskText) {
    const taskItem = document.createElement('li');
    taskItem.classList.add('task-item');

    const taskLabel = document.createElement('span');
    taskLabel.textContent = taskText;

    const taskButtons = createTaskButtons(taskItem);
    taskItem.appendChild(taskLabel);
    taskItem.appendChild(taskButtons);

    return taskItem;
}

/**
 * @param {HTMLElement} taskItem 
 * @returns {HTMLElement} 
 */
function createTaskButtons(taskItem) {
    const taskButtons = document.createElement('div');
    taskButtons.classList.add('task-buttons');

    const completeBtn = document.createElement('button');
    completeBtn.textContent = '✔️';
    completeBtn.addEventListener('click', () => toggleTaskCompletion(taskItem));

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '❌';
    deleteBtn.addEventListener('click', () => deleteTask(taskItem));

    taskButtons.appendChild(completeBtn);
    taskButtons.appendChild(deleteBtn);

    return taskButtons;
}

/**

 * @param {HTMLElement} taskItem 
 */
function toggleTaskCompletion(taskItem) {
    taskItem.classList.toggle('completed');
}

/**
 * @param {HTMLElement} taskItem 
 */
function deleteTask(taskItem) {
    taskList.removeChild(taskItem);
}


function handleFilter() {
    const filter = this.getAttribute('data-filter');
    const tasks = document.querySelectorAll('.task-item');

    tasks.forEach(task => {
        switch (filter) {
            case 'all':
                task.style.display = 'flex';
                break;
            case 'active':
                task.style.display = task.classList.contains('completed') ? 'none' : 'flex';
                break;
            case 'completed':
                task.style.display = task.classList.contains('completed') ? 'flex' : 'none';
                break;
        }
    });

    
    updateActiveFilter(this);
}

/**.
 * @param {HTMLElement} activeButton 
 */
function updateActiveFilter(activeButton) {
    filterButtons.forEach(button => button.classList.remove('active'));
    activeButton.classList.add('active');
}