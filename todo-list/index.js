let addBtn = document.getElementById("addBtn");
let inputEl = document.getElementById("todo-el");
let ulEl = document.getElementById("todoList");
let list = [];

addBtn.addEventListener("click", function () {
  if (inputEl.value === "") {
    return;
  }

  list.push(inputEl.value);
  console.log(list);
  inputEl.value = "";
  displayTask();
});

function displayTask() {
  ulEl.innerHTML = "";
  for (let i = 0; i < list.length; i++) {
    let li = document.createElement("li");
    li.innerHTML = list[i];

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
      list.splice(i, 1);
      displayTask();
    });

    li.append(deleteBtn);
    ulEl.append(li);
  }
}
