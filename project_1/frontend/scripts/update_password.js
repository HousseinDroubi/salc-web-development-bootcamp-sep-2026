const input_old_password = document.getElementById("input_old_password");
const input_new_password = document.getElementById("input_new_password");
const input_confirmation_password = document.getElementById(
  "input_confirmation_password",
);
const btn_update_password = document.getElementById("btn_update_password");
const result = document.getElementById("result");

btn_update_password.addEventListener("click", () => {
  const old_password = input_old_password.value;
  const new_password = input_new_password.value;
  const confirmation_password = input_confirmation_password.value;
  const result_text = validateUpdatePassword(
    old_password,
    new_password,
    confirmation_password,
  );
  if (result_text) {
    result.classList.remove("color-green");
    result.classList.add("color-red");
    result.innerText = result_text;
    return;
  }

  //   Send API
});
