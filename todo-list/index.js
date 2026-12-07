let inputEl = document.getElementById("input-el");
let addBtn = document.getElementById("add-btn");
let deleteBtn = document.getElementById("delete-btn");
let todoList = document.getElementById("to-do");

let myTask = [];

addBtn.addEventListener("click", function () {
  if (inputEl.value.trim() === "") {
    return;
  }

  myTask.push(inputEl.value);
  console.log(myTask);
  inputEl.value = "";
  displayTask();
});

function displayTask() {
  todoList.innerHTML = "";
  for (let i = 0; i < myTask.length; i++) {
    let li = document.createElement("li");
    li.textContent = myTask[i];
    li.classList.add(
      "d-flex",
      "gap-4",
      "align-items-center",
      "justify-content-center",
    );

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
      myTask.splice(i, 1);
      displayTask();
    });

    li.append(deleteButton);
    todoList.append(li);
  }
}

deleteBtn.addEventListener("click", function () {
  myTask = [];
  displayTask();
});
