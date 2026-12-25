// JavaScript: สิ่งที่เกิดขึ้นตอนกด

const input = document.getElementById("homework-input");
const button = document.getElementById("add-button");
const list = document.getElementById("homework-list");

button.addEventListener("click", () => {
  const title = input.value.trim();
  if (title === "") return;
  const item = document.createElement("li");
  const name = document.createElement("span");
  name.textContent = title;
  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.textContent = "ลบ";
  item.append(name, " ", deleteButton);
  list.appendChild(item);
  input.value = "";
});

list.addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (!item) return;
  if (event.target.tagName === "BUTTON") {
    item.remove();
    return;
  }
  const name = item.querySelector("span");
  const newTitle = prompt("แก้ชื่อการบ้าน", name.textContent);
  if (newTitle === null || newTitle.trim() === "") return;
  name.textContent = newTitle.trim();
});
