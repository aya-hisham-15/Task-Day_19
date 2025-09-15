const { studentData } = require('../../models/student');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const login = async (req, res) => {
    try {
        console.log('Login Endpoint')
        const { usernameOrEmail, password } = req.body;
        if (!usernameOrEmail || !password) {
            return res.status(400).json({ message: "All inputs are required" })
        }
        const getStudent = await studentData.findOne({ $or: [{ email: usernameOrEmail.toLowerCase() }, { username: usernameOrEmail.toLowerCase() }] }) // {}
        if (!getStudent) {
            return res.status(400).json({ message: "Invalid username or email" })
        }
        const comparePassword = await bcrypt.compare(password, getStudent.password)// true or false
        if (!comparePassword) {
            return res.status(400).json({ message: "Invalid password" })
        }

        if (getStudent.status === false) {
            return res.status(400).json({ message: "Your account is not verified" })
        }

        const token = jwt.sign({ firstName: getStudent.firstName, lastName: getStudent.lastName, email: getStudent.email}, process.env.JWT_SECRET, { expiresIn: "1m" });
        

        return res.json({ message: 'login done' , token: token})
    }
    catch (error) {
        console.log(error)
    }

}


module.exports = { login }