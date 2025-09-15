const express = require('express');
const router = express.Router()
const { register } = require('../controllers/Auth/registerController')
const { login } = require('../controllers/Auth/loginController')

router.post('/register', register)
router.post('/login', login)

module.exports = router;