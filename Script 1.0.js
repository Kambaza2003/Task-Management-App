// Function that runs when "Add Task" button is clicked
function addTask() {

    // Get the text input field (task name)
    const taskInput = document.getElementById("taskInput");

    // Get the date/time input field
    const taskDateInput = document.getElementById("taskDate");

    // Remove extra spaces from the task text
    const taskText = taskInput.value.trim();

    // Get the selected date and time value
    const taskDate = taskDateInput.value;

    // If task is empty, show error and stop function
    if (taskText === "") {
        alert("Please enter a task.");
        return; // stops execution
    }

    // If date/time is empty, show error and stop function
    if (taskDate === "") {
        alert("Please select a due date and time.");
        return;
    }

    // Get the <ul> where tasks will be added
    const taskList = document.getElementById("taskList");

    // Create a new <li> element (each task)
    const taskItem = document.createElement("li");
    taskItem.className = "task-item"; // add CSS class

    // Create a <span> to hold the task text
    const taskContent = document.createElement("span");
    taskContent.className = "task-text";

    // Display task text + formatted due date
    taskContent.textContent = 
        taskText + " (Due: " + new Date(taskDate).toLocaleString() + ")";

    // Create a container for buttons (complete + delete)
    const taskButtons = document.createElement("div");
    taskButtons.className = "task-buttons";

    // ✅ CREATE COMPLETE BUTTON
    const completeButton = document.createElement("button");
    completeButton.className = "complete-btn";
    completeButton.innerHTML = "✓";

    // When clicked → toggle "completed" style
    completeButton.onclick = function () {
        taskItem.classList.toggle("completed");
    };

    // CREATE DELETE BUTTON
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.innerHTML = "✗";

    // When clicked → remove task from list
    deleteButton.onclick = function () {
        taskList.removeChild(taskItem);
    };

    // Add buttons into the button container
    taskButtons.appendChild(completeButton);
    taskButtons.appendChild(deleteButton);

    // Add text and buttons into the task item
    taskItem.appendChild(taskContent);
    taskItem.appendChild(taskButtons);

    // Add the task item into the task list (UI)
    taskList.appendChild(taskItem);

    // Convert due date to milliseconds
    const dueTime = new Date(taskDate).getTime();

    // Get current time in milliseconds
    const now = new Date().getTime();

    // Calculate how much time is left before due
    const timeDifference = dueTime - now;

    // If the due time is in the future
    if (timeDifference > 0) {

        // Wait until that exact time, then run the function
        setTimeout(() => {

            // Shows alert when task is due
            alert("Task Due: " + taskText);

        }, timeDifference); // delay in milliseconds
    }

    // Clear text input after adding task
    taskInput.value = "";

    // Clear date input after adding task
    taskDateInput.value = "";
}