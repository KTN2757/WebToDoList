let count = 0;

function addTodo() {
  let input = document.getElementById("todo");
  let ul = document.getElementById("list");
  if (input.value === "") {
    return;
  }

  count++;
  let number = count;

  let li = document.createElement("li");
  li.id = "item" + number;
  let text = document.createElement("span");
  text.id = "text" + number;
  text.innerText = input.value; // Just the todo text, no numbering
  let completeBtn = document.createElement("button");
  completeBtn.innerText = "Complete";
  completeBtn.className = "complete-btn";
  completeBtn.id = "complete" + number;
  completeBtn.onclick = completeTodo;
  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.className = "delete-btn";
  deleteBtn.id = "delete" + number;
  deleteBtn.onclick = removeTodo;
  li.appendChild(text);
  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);
  ul.appendChild(li);
  input.value = "";
  updateCount();
}

function completeTodo() {
  let num = this.id.replace("complete", "");
  let text = document.getElementById("text" + num);
  if (text.style.textDecoration === "line-through") {
    text.style.textDecoration = "none";
  } else {
    text.style.textDecoration = "line-through";
  }
}

function removeTodo() {
  let num = this.id.replace("delete", "");
  let item = document.getElementById("item" + num);
  item.style.display = "none";
  updateCount();
}

function updateCount() {
  let ul = document.getElementById("list");
  let items = ul.children;
  let visible = 0;
  for (let i = 0; i < items.length; i++) {
    if (items[i].style.display !== "none") {
      visible++;
    }
  }
  document.getElementById("todoCount").innerText = visible;
}

function getVisibleCount() {
  let ul = document.getElementById("list");
  let items = ul.children;
  let count = 0;
  for (let i = 0; i < items.length; i++) {
    if (items[i].style.display !== "none") {
      count++;
    }
  }
  return count;
}
