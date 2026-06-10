const express = require("express");
const asyncHandler = require("../utils/asyncHandler");
const protectedController = require("../controllers/protected.controller");
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");
const { deleteUserValidation } = require("../validation/usersId.validate");
const router = express.Router()



router.get("/me/welcome" , [auth], asyncHandler(protectedController.welcome))
router.get("/me/account-summary" ,[auth], asyncHandler(protectedController.accountSummary))
router.get("/admin/overview" ,[auth , role("admin")], asyncHandler(protectedController.overview))
router.get("/admin/users" ,[auth , role("admin")], asyncHandler(protectedController.showUsers))
router.delete("/admin/users/:id" ,[auth , role("admin") , ...deleteUserValidation], asyncHandler(protectedController.deleteUser))


module.exports = router;


