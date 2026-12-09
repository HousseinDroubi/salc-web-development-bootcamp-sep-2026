const input_username = document.getElementById("input_username");
const input_password = document.getElementById("input_password");
const input_confirmation_password = document.getElementById(
  "input_confirmation_password",
);
const btn_sign_up = document.getElementById("btn_sign_up");
const result = document.getElementById("result");

btn_sign_up.addEventListener("click", () => {
  const username = input_username.value;
  const password = input_password.value;
  const confirmation_password = input_confirmation_password.value;
  const result_text = validateSignUp(username, password, confirmation_password);
  if (result_text) {
    result.classList.remove("color-green");
    result.classList.add("color-red");
    result.innerText = result_text;
    return;
  }

  // Send API
});
