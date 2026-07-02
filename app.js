const addTodoBtn = document.getElementById("addTodoBtn");
const inputTag = document.getElementById("todoInput");
const todoListUl = document.getElementById("todoList");
let todoText; //This should be populated when the user clicks on Add button
let Remaining = document.getElementById("Remaining-count");
let clearCompletedBtn = document.getElementById("clearCompletedBtn");
let Active = document.getElementById("Active");
let All = document.getElementById("all")
let Completed = document.getElementById("completed")
let currentFilter = "all";

let todos = [];
let todosString = localStorage.getItem("todos")

//If we have todos in localstorage we will read it
if (todosString) {
    todos = JSON.parse(todosString);
    Remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length
}

const highlightButton = (clickedButton) => {
    All.classList.remove("active");
    Active.classList.remove("active");
    Completed.classList.remove("active");

    clickedButton.classList.add("active");
}



//Handle the clear completed button click
clearCompletedBtn.addEventListener("click", () => {
    let confirm1 = confirm("Do you want to clear all completed todos")

    if (confirm1) {
        todos = todos.filter((todo) => todo.isCompleted == false) //keep not completed todos and remove completed todos
    }


    localStorage.setItem("todos", JSON.stringify(todos));  //update items in localstorage
    currentFilter = "all";  //reset the currentFilter to all
    refreshTodos();
    //console.log("Clear Completed");

})




let populateTodos = (todoArray) => {
    let string = ""
    for (const todo of todoArray) {

        string += `<li id="${todo.id}" class="todo-item ${todo.isCompleted ? "completed" : ""}">
                    <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? "checked" : ""}>
                    <span class="todo-text">${todo.title}</span>
                    <button class="delete-btn">×</button>
                    </li>`;
    }
    todoListUl.innerHTML = string;








    //Add the checkbox logic to populate todos
    const todoCheckboxes = document.querySelectorAll(".todo-checkbox")

    todoCheckboxes.forEach((element) => {
        element.addEventListener("click", (e) => {
            if (e.target.checked) {
                element.parentNode.classList.add("completed");

                //Grab this todo from todos array and update the todos array to set this todo's isComplete attribute as true
                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: true }
                    }
                    else {
                        return todo
                    }
                })
                Remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length
                localStorage.setItem("todos", JSON.stringify(todos))
            }
            else {
                element.parentNode.classList.remove("completed");
                //Grab this todo from todos array and update the todos array to set this todo's isComplete attribute as false
                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: false }
                    }
                    else {
                        return todo
                    }
                })
                Remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length
                localStorage.setItem("todos", JSON.stringify(todos))
            }
        })
    })







    //Handle the delete buttons
    let deleteBtns = document.querySelectorAll(".delete-btn")

    deleteBtns.forEach((element) => {
        element.addEventListener("click", (e) => {
            const confirmation = confirm("Do you want to remove this todo")
            if (confirmation) {
                //console.log(e.target.parentNode.id)
                todos = todos.filter((todo) => {
                    return (todo.id) !== (e.target.parentNode.id)
                })
                Remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length
                localStorage.setItem("todos", JSON.stringify(todos));
                //populateTodos(todos);
                refreshTodos();

            }

        })
    })



}


//updating todos list 
function refreshTodos() {
    if (currentFilter == "all") {  //display all todos
        highlightButton(All);
        populateTodos(todos);
    }
    else if (currentFilter == "active") {  //display active todos
        let activeTodos;
        activeTodos = todos.filter((todo) => {
            return todo.isCompleted == false;
        })
        populateTodos(activeTodos);
    }
    else if (currentFilter == "completed") {  //display completed todos
        let completedTodos;
        completedTodos = todos.filter((todo) => {
            return todo.isCompleted == true;
        })
        populateTodos(completedTodos);
    }
}


//handle all button
All.addEventListener("click", () => {
    currentFilter = "all";
    highlightButton(All);
    refreshTodos();
})

//handle the active button
Active.addEventListener("click", () => {
    currentFilter = "active";
    highlightButton(Active);
    refreshTodos();
    // let activeTodos;
    // activeTodos = todos.filter((todo) => {
    //     return todo.isCompleted == false;
    // })
    // populateTodos(activeTodos);
    // //console.log("Active clicked")

})

//handle completed button
Completed.addEventListener("click", () => {
    currentFilter = "completed";
    highlightButton(Completed);
    refreshTodos();
    // let completeTodos;
    // completeTodos = todos.filter((todo) => {
    //     return todo.isCompleted == true;
    // })
    // populateTodos(completeTodos)
})







addTodoBtn.addEventListener("click", () => {

    todoText = inputTag.value;
    //Check if added todo length is greater than 3
    if (todoText.trim().length < 3) {
        alert("You cannot add todo that small");
        return;
    }
    //console.log(todoText);
    inputTag.value = "";

    let todo = {
        id: "todo-" + Date.now(),
        title: todoText,
        isCompleted: false
    }
    todos.push(todo)
    Remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length
    localStorage.setItem("todos", JSON.stringify(todos))
    //populateTodos(todos);
    refreshTodos();


})

//populateTodos(todos);
refreshTodos();

