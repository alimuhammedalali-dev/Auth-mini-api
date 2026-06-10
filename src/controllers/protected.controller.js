const Users = require("../models/Users");

class ProtectedController {
  welcome = async (req, res) => {
    let user = await Users.findById(req._user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    user = user.toObject();

    const name = user.name;

    res.status(200).json(`welcome ${name}`);
  };
  accountSummary = async (req, res) => {
    const user = await Users.findById(req._user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const summaryData = {
      accountNumber: `ACC-${user._id.toString().slice(-6).toUpperCase()}`,
      accountHolder: user.name,
      balance: 15420.5, // رصيد وهمي
      currency: "USD",
      status: "Active",
      lastLogin: new Date().toISOString(),
    };

    return res.status(200).json({
      data: summaryData,
    });
  };
  overview = async (req, res) => {
    const systemStats = {
      totalUsers: 1450,
      activeSessions: 32,
      monthlyRevenue: 24500,
      serverStatus: "Healthy",
      uptime: "14 days, 6 hours",
    };

    return res.status(200).json({
      data: systemStats,
    });
  };
  showUsers = async (req, res) => {
    const allUsers = await Users.find({}).select("-password");

    return res.status(200).json({
      count: allUsers.length,
      data: allUsers,
    });
  };
  deleteUser = async (req, res) => {
    const id = req.params.id;

    if (id === req.user._id.toString()) {
      return res.status(400).json({
        message: "Action denied: You cannot delete your own admin account!",
      });
    }

    const user = await User.findById(id);

    if (!user) return res.status(404).json("Not Found");

    await User.findByIdAndDelete(id);

    res.status(200).json({ data: null, message: "done" });
  };
}

module.exports = new ProtectedController();
