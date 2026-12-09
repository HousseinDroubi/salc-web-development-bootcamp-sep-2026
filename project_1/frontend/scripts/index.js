const input_username = document.getElementById("input_username");
const input_password = document.getElementById("input_password");
const btn_sign_in = document.getElementById("btn_sign_in");
const result = document.getElementById("result");

btn_sign_in.addEventListener("click", () => {
  const username = input_username.value;
  const password = input_password.value;
  const result_text = validateSignIn(username, password);
  if (result_text) {
    result.classList.remove("color-green");
    result.classList.add("color-red");
    result.innerText = result_text;
    return;
  }

  //   Send API
});
