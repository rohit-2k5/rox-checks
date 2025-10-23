# 🧩 validatex

**Lightweight and simple JavaScript validation library** for everyday form validation — email, password, phone, username, URL, date, and more!

---

## Installation

```bash
npm install validatex
yarn add validatex


#Usage
import validatex from "validatex";

// ✅ Email
const emailCheck = validatex.checkEmail("rohit@gmail.com");
console.log(emailCheck); // { success: true }

// ❌ Password
const passwordCheck = validatex.checkPassword("pass");
console.log(passwordCheck);
// { success: false, message: "Password must be at least 6 characters long and include uppercase, lowercase, number, and special character" }

// ✅ Custom Rule Example (override default)
const customEmail = validatex.checkEmail("user@yahoo.com", {
  regex: /^[^\s@]+@yahoo\.com$/,
  message: "Only Yahoo emails are allowed",
});
console.log(customEmail);


Available Validators


| Function                        | Description                                             | Default Rule                                                         |
| ------------------------------- | ------------------------------------------------------- | -------------------------------------------------------------------- |
| `checkEmail(value, options)`    | Validates if the email is correct (default: Gmail only) | `@gmail.com`                                                         |
| `checkPassword(value, options)` | Validates password strength                             | At least 6 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char |
| `checkPhone(value, options)`    | Validates phone numbers                                 | Accepts international formats                                        |
| `checkUsername(value, options)` | Validates usernames                                     | 3–20 chars, letters/numbers/underscore                               |
| `checkUrl(value, options)`      | Validates URLs                                          | Must be a valid HTTP/HTTPS URL                                       |
| `checkDate(value, options)`     | Validates date                                          | Must be in `YYYY-MM-DD` format                                       |
| `checkRequired(value, message)` | Checks if value is not empty                            | Returns `This field is required`                                     |


⚙️ Customization
You can easily override any default rule:

const customPassword = validatex.checkPassword("abc", {
  regex: /^.{8,}$/,
  message: "Password must be at least 8 characters",
});


📦 Default Rules
{
  email: /^[^\s@]+@gmail\.com$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&+=!]).{6,}$/,
  phone: /^\+?[1-9]\d{1,14}$/,
  username: /^[a-zA-Z0-9_]{3,20}$/,
  url: /^(https?:\/\/)?([\w\d-]+\.)+[\w\d-]+(\/[\w\d-./?%&=]*)?$/,
  date: /^\d{4}-\d{2}-\d{2}$/
}

🧩 Example Integration

const response = validatex.checkPhone("+919876543210");
if (!response.success) {
  alert(response.message);
}


🌟 Contribute

Want to make Validatex better?

Fork the repo
Add your feature
Submit a PR


🔗 Links

GitHub: https://github.com/rohitkrsh99/validatex 💡