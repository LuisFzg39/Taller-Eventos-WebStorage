const textInput = document.getElementById("task-input")
const addTask = document.getElementById("add-task-btn")
const taskList = document.getElementById("task-list")

function createTaskElement(taskText) {

    const listElement = document.createElement("li")
    listElement.classList.add("task-item")
    listElement.textContent = taskText

    const deleteBtn = document.createElement("button")
    deleteBtn.classList.add("delete-btn")
    deleteBtn.textContent = "X"


    deleteBtn.addEventListener("click", () => {
     
        listElement.remove()
        saveTasks()

    })

    listElement.appendChild(deleteBtn)
    taskList.appendChild(listElement)

    saveTasks()

}


addTask.addEventListener("click", () => {

        const taskText = textInput.value

        if(taskText !== ""){

            createTaskElement(taskText)
            textInput.value = ""
            

        }else {

            alert("Recuerda escribir una tarea antes de agregarla")

        }



})


function saveTasks() {

    const tasks = []
    const items = document.querySelectorAll(".task-item")

    items.forEach((item) => {

        const text = item.firstChild.textContent
        tasks.push(text)
        
    })

    localStorage.setItem("tasks", JSON.stringify(tasks))    

    
}

function loadTasks() {

    const localTasks = JSON.parse(localStorage.getItem("tasks"))

    
    if(localTasks){
        
        localTasks.forEach((task) => {createTaskElement(task)})

    }
}

loadTasks()
