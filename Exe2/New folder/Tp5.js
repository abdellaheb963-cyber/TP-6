document.body.style.backgroundColor = "black";
document.body.style.color = "white";
document.body.style.fontFamily = "Arial";

function addtask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if (text === "") return;

  let li = document.createElement("li");

  li.style.background = "#222";
  li.style.padding = "10px";
  li.style.margin = "5px";
  li.style.borderRadius = "5px";
  li.style.listStyle = "none";
  li.style.cursor = "pointer";
  li.style.display = "flex";
  li.style.justifyContent = "space-between";
  li.style.alignItems = "center";

  let span = document.createElement("span");
  span.textContent = text;

  span.onclick = function () {
    if (span.style.textDecoration === "line-through") {
      span.style.textDecoration = "none";
      span.style.color = "white";
    } else {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    }
  };

  let btn = document.createElement("button");
  btn.textContent = "Delete";

  btn.style.background = "red";
  btn.style.color = "white";
  btn.style.border = "none";
  btn.style.padding = "5px 10px";
  btn.style.cursor = "pointer";

  btn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(btn);

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}