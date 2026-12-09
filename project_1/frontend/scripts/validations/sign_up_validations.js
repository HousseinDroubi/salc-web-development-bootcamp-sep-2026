const validateSignUp = (username, password, confirmationPassword) => {
  const validations = [
    validateUsername(username),
    validatePassword(password),
    validatePassword(confirmationPassword, "Confirmation password"),
    validatePasswordConfirmation(password, confirmationPassword),
  ];

  const index = validations.findIndex((validation) => validation !== null);
  return index == -1 ? null : validations[index];
};
