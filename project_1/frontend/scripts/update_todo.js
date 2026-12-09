const textarea_todo_title = document.getElementById("textarea_todo_title");
const btn_update_todo = document.getElementById("btn_update_todo");
const result = document.getElementById("result");

btn_update_todo.addEventListener("click", () => {
  const todo_title = textarea_todo_title.value;
  const result_text = validateManageTodo(todo_title);
  if (result_text) {
    result.classList.remove("color-green");
    result.classList.add("color-red");
    result.innerText = result_text;
    return;
  }

  //   Send API
});
