let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const addTask = () => {
    const taskInput = document.getElementById('taskInput');
    const text = taskInput.value.trim();

    if(text){
        tasks.push({ text, completed:false });
        taskInput.value = "";
        updateTaskslist();
        updateStats();
    }
};

const updateTaskslist = () => {
    const tasklist = document.getElementById('task-list');
    tasklist.innerHTML = '';

    tasks.forEach((task, index) => {
        const listItem = document.createElement('li');

        listItem.innerHTML = `
            <div class="taskItem">
                <div class="task ${task.completed ? 'completed' : ''}">
                    <input type="checkbox" ${task.completed ? 'checked' : ''}/>
                    <p>${task.text}</p>
                </div>
                <div class="icons">
                    <i class="fa-solid fa-pen-to-square edit-icon" onclick="editTask(${index})"></i>
                    <i class="fa-solid fa-trash delete-icon" onclick="deleteTask(${index})"></i>
                </div>
            </div>
        `;

        listItem.querySelector("input").addEventListener("change", () => toggleTaskComplete(index));
        tasklist.appendChild(listItem);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
};

const toggleTaskComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    updateTaskslist();
    updateStats();
};

const deleteTask = (index) => {
    tasks.splice(index, 1);
    updateTaskslist();
    updateStats();
};

const editTask = (index) => {
    const newText = prompt("Edit your task:", tasks[index].text);
    if(newText !== null){
        tasks[index].text = newText.trim();
        updateTaskslist();
    }
};

const updateStats = () => {
    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;
    const progress = total ? (completed / total) * 100 : 0;

    document.getElementById("progress").style.width = progress + "%";
    document.getElementById("numbers").innerText = `${completed} / ${total}`;
};

document.getElementById('newTask').addEventListener('click', function(e){
    e.preventDefault();
    addTask();
});

updateTaskslist();
updateStats();
