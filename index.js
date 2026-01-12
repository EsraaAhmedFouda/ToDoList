

//localStorage 
const namee = document.getElementById('name')
const btn = document.querySelector('#btn')
const taskList = document.querySelector('#taskList')


let tasks = JSON.parse(localStorage.getItem("tasks")) || []

function display() {
    taskList.innerHTML = ""
    tasks.forEach((el, i) => {
        taskList.innerHTML += `<div class="cont rounded-xl"><li class="w-1/2 list-none text-lg">${el}</li>
       <button onclick="deleteTask(${i})" class="bg-pink-500 p-2 m-1 rounded-lg text-white">
       <i class="fa fa-xmark"></i> Delete
       </button>
       <button onclick="editTask(${i})" class="bg-pink-500 px-4 py-2 m-1 rounded-lg text-white">
        <i class="fa fa-pen-to-square"></i> Edit
        </button></div>`
    });
}

function editTask(i) {
    let ask = prompt("Edit the task " + tasks[i] + " to : ")
    if (ask !== null && ask.trim() !== "") {
        tasks[i] = ask
        localStorage.setItem("tasks", JSON.stringify(tasks))
        display()
    }

}

function deleteTask(i) {
    tasks.splice(i, 1)
    console.log(tasks);

    localStorage.setItem("tasks", JSON.stringify(tasks))
    display()
}



btn.addEventListener('click', () => {
    if (namee.value !== null && namee.value.trim() !== "") {
        tasks.push(namee.value)
        localStorage.setItem("tasks", JSON.stringify(tasks))
        display()
        namee.value = ""
    }

})

display()

