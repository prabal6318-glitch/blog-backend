const express = require("express");
const router = express.Router();

const { signup, login, getAllUsers, deleteUser } = require("../controllers/Auth");
const { auth, isStudent, isAdmin } = require("../middleware/auth");

router.post("/signup", signup)
router.post("/login", login)

// Admin user management
router.get("/users", auth, isAdmin, getAllUsers);
router.delete("/users/:id", auth, isAdmin, deleteUser);

router.get("/test", auth, (req, res) => {
    res.json({
        success: true,
        message: "Test route"
    })
})

router.get("/student", auth, isStudent, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to student route"
    })
})

router.get("/admin", auth, isAdmin, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to admin route"
    })
})

module.exports = router;





