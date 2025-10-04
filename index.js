 var tasks = [];
        
        function addTask() {
            var input = document.getElementById("taskInput");
            var task = input.value.trim();
            
            if (task == "") {
                alert("Please enter a task!");
                return;
            }
            
            tasks.push({text: task, completed: false});
            input.value = "";
            renderTasks();
        }
        
        function deleteTask(index) {
            tasks.splice(index, 1);
            renderTasks();
        }
        
        function toggleTask(index) {
            tasks[index].completed = !tasks[index].completed;
            renderTasks();
        }
        
        function renderTasks() {
            var ul = document.getElementById("taskList");
            var emptyState = document.getElementById("emptyState");
            
            ul.innerHTML = "";
            
            if (tasks.length == 0) {
                emptyState.style.display = "block";
                return;
            }
            
            emptyState.style.display = "none";
            
            for (var i = 0; i < tasks.length; i++) {
                var li = document.createElement("li");
                var taskSpan = document.createElement("span");
                taskSpan.className = "taskText";
                taskSpan.textContent = tasks[i].text;
                taskSpan.onclick = (function(index) {
                    return function() { toggleTask(index); };
                })(i);
                
                if (tasks[i].completed) {
                    taskSpan.classList.add("completed");
                }
                
                var deleteBtn = document.createElement("button");
                deleteBtn.className = "deleteBtn";
                deleteBtn.textContent = "Delete";
                deleteBtn.onclick = (function(index) {
                    return function() { deleteTask(index); };
                })(i);
                
                li.appendChild(taskSpan);
                li.appendChild(deleteBtn);
                ul.appendChild(li);
            }
        }
        
        document.getElementById("taskInput").addEventListener("keypress", function(e) {
            if (e.key == "Enter") {
                addTask();
            }
        });
        
        renderTasks();