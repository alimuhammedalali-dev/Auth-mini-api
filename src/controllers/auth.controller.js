const User = require("../models/Users");
const cookiesService = require("../utils/cookiesService");
const jwtService = require("../utils/jwtService");
const passwordService = require("../utils/passwordService");

class AuthController {
  signup = async (req, res) => {
    const { name, role, email, password } = req.body;

    const hashed = await passwordService.hash(password);

    let user = await User.create({ name, role, email, password: hashed });

    user = user.toObject();

    delete user.password;

    res.status(201).json({ user });
  };
  login = async (req, res) => {
    const { email, password } = req.body;

    let user = await User.findOne({ email });

    if (!user) return res.status(400).json("Invalid Data");

    const verify = await passwordService.compare(password, user.password);

    if (!verify) return res.status(400).json("Invalid Data");

    const token = jwtService.sign({
      _id: user._id,
      email: user.email,
      role: user.role,
    });

    user = user.toObject();
    delete user.password;

    cookiesService.setData(res, "accessToken", token);

    res.status(201).json({ user, success: true });
  };
  logout = async (req, res) => {
    cookiesService.clearData(res, "accessToken");
    res.status(201).json("Logged out Successfully");
  };
  profile = async (req, res) => {
    if (!req._user) {
      return res.status(200).json({ data: null });
    }

    const user = await User.findById(req._user._id).select("-password");

    res.status(200).json({ data: user });
  };
}
module.exports = new AuthController();
