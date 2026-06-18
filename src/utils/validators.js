import config from "../config.js";

export function validateUsername(username) {
  return typeof username === "string" && config.usernamePattern.test(username);
}

export function validatePassword(password) {
  return (
    typeof password === "string" &&
    password.length >= config.passwordPolicy.minLength &&
    password.length <= config.passwordPolicy.maxLength
  );
}
