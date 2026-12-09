const validateUpdatePassword = (
  old_password,
  new_password,
  confirmation_password,
) => {
  const validations = [
    validatePassword(old_password, "Old Password"),
    validatePassword(new_password, "New Password"),
    validatePassword(confirmation_password, "Confirmation password"),
    validatePasswordConfirmation(new_password, confirmation_password),
  ];

  const index = validations.findIndex((validation) => validation !== null);
  return index == -1 ? null : validations[index];
};
