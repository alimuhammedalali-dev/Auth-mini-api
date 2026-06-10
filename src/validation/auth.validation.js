const { body } = require("express-validator");
const User = require("../models/Users");
const validate = require("../middlewares/validate");

const signupValidation = [
  body("name").isString().withMessage("Name must be string"),
  body("email")
    .isString()
    .withMessage("Email must be string")
    .isEmail()
    .withMessage("Email not valid")
    .custom(async (val) => {
      const userEmail = await User.findOne({ email: val });

      if (userEmail) throw new Error("this email is already exist");
      return true;
    }),
  body("password")
    .isString()
    .withMessage("Password must be string")
    .isStrongPassword({
      minLength: 8,
      minNumbers: 1,
      minUppercase: 1,
      minSymbols: 1,
      minLowercase: 2,
    })
    .withMessage("Password is weak")
    .custom(async (val) => {
      const userPassword = await User.findOne({ password: val });

      if (userPassword) throw new Error("this password is already exist");
      return true;
    }),

  validate,
];
const loginValidation = [
  body("email")
    .isString()
    .withMessage("Invalid Email")
    .isEmail()
    .withMessage("Invalid Email"),

  body("password")
    .isString()
    .withMessage("Invalid Password")
    .isStrongPassword({
      minLength: 8,
      minNumbers: 1,
      minUppercase: 1,
      minSymbols: 1,
      minLowercase: 2,
    })
    .withMessage("Invalid Password"),

  validate,
];

module.exports = {
  signupValidation,
  loginValidation,
};
