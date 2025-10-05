document.addEventListener('DOMContentLoaded', () => {
    // Step 1: Select DOM elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Step 2: Function to add a task
    function addTask() {
        const taskText = taskInput.value.trim(); // Remove whitespace

        if (taskText === "") {
            alert("Please enter a task!"); // Alert if empty
            return;
        }

        // Create a new list item
        const li = document.createElement('li');
        li.textContent = taskText;

        // Create the remove button
        const removeBtn = document.createElement('button');
        removeBtn.textContent = "Remove";
        removeBtn.className = 'remove-btn';

        // Remove task when button is clicked
        removeBtn.onclick = () => taskList.removeChild(li);

        // Append remove button to task item
        li.appendChild(removeBtn);

        // Append task to task list
        taskList.appendChild(li);

        // Clear input field
        taskInput.value = '';
    }

    // Step 3: Add event listeners
    addButton.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') addTask();
    });
});
