let form = document.getElementById("form");
let input = document.getElementById("input");
let ul = document.getElementById("ul");
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// function displayTask(){
    
//     ul.innerHTML = "";   
//     todos.forEach(element => {
//         let list = document.createElement("li");
//     list.innerHTML= element;
//     ul.appendChild(list);
//     });
    
// }
// displayTask();


function displayTask() {
    ul.innerHTML = "";

    todos.forEach((element, index) => {
        let list = document.createElement("li");

        let taskText = document.createElement("span");
        taskText.textContent = element;

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";
        deleteBtn.className = "delete-btn";
        deleteBtn.type = "button";

        deleteBtn.addEventListener("click", function() {
            todos.splice(index, 1);

            localStorage.setItem("todos", JSON.stringify(todos));

            displayTask();
        });

        list.appendChild(taskText);
        list.appendChild(deleteBtn);

        ul.appendChild(list);
    });
}
displayTask();


form.addEventListener('submit',function(event){
    
   event.preventDefault();
   let task = input.value.trim();

   if(task === ""){
    return;
   }
   
   todos.push(task)
   localStorage.setItem("todos",JSON.stringify(todos)); 

    // let list = document.createElement("li");
    // list.textContent = task;
    // ul.appendChild(list);
    // // localStorage.setItem("list",list);
    // // let saveData = localStorage.getItem("list")
    // // console.log(saveData);
   displayTask();
    form.reset();
}) 



let btn1 = document.getElementById("btn1");
btn1.addEventListener('click',function(){
   
    // ul.removeChild(ul.lastElementChild);
    // todos.pop();
    localStorage.clear("todos",JSON.stringify(todos));
//     
// })
displayTask();

})











// let form = document.getElementById("form");
// let input = document.getElementById("input");
// let ul = document.getElementById("ul");

// let todos = JSON.parse(localStorage.getItem("todos")) || [];

// // Display saved tasks when page loads
// function displayTasks() {

//     ul.innerHTML = "";

//     todos.forEach(function(task) {

//         let li = document.createElement("li");

//         li.innerText = task;

//         ul.appendChild(li);

//     });

// }

// displayTasks();

// // Add new task
// form.addEventListener("submit", function(event) {

//     event.preventDefault();

//     let task = input.value.trim();

//     if (task === "") {
//         return;
//     }

//     todos.push(task);

//     localStorage.setItem("todos", JSON.stringify(todos));

//     displayTasks();

//     input.value = "";

// });
