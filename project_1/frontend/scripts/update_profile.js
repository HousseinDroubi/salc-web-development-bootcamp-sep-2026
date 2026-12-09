const input_username = document.getElementById("input_username");
const btn_update_username = document.getElementById("btn_update_username");
const result = document.getElementById("result");

btn_update_username.addEventListener("click", () => {
  const username = input_username.value;
  const result_text = validateUpdateUsername(username);
  if (result_text) {
    result.classList.remove("color-green");
    result.classList.add("color-red");
    result.innerText = result_text;
    return;
  }

  //   Send API
});
