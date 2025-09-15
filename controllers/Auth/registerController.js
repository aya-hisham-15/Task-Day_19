const { studentData } = require('../../models/student');
const {Otp} = require('../../models/otp')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { SendEmailToUser } = require('../../utils/mailSender');

const register = async (req, res) => {
    try {
        const { firstName, lastName, username, email, address, password,age,phone } = req.body;
        if (!firstName || !lastName || !username || !email || !address || !password ||!age || !phone) {
            return res.status(400).json({ message: "All inputs are required" })
        }
        const checkStudent = await studentData.findOne({ $or: [{ username: username }, { email: email }] });
        if (checkStudent) {
            if (checkStudent.username === username) {
                return res.status(400).json({ message: "Username already exists" });
            } else if (checkStudent.email === email) {
                return res.status(400).json({ message: "Email already exists" });
            }
        }
        if (password.length < 8) {
            return res.status(400).json({ message: "Password must be at least 8 characters" });
        }
        if (typeof (address) !== 'object') {
            return res.status(400).json({ message: "Address must be an array of objects" });
        }
        if (address.length === 0) {
            return res.status(400).json({ message: "Address must not be empty" });
        }
        let checkEmail = email.split('@'); 
        if (!['gmail.com', 'yahoo.com', 'hotmail.com'].includes(checkEmail[1])) {
            return res.status(400).json({ message: "Email must be a Gmail address" });
        }
        const hashPassword = await bcrypt.hash(password, 10),
            newStudent = new studentData({
                firstName,
                lastName,
                username: username.toLowerCase(),
                email: email.toLowerCase(),
                address,
                password: hashPassword,
                age,
                phone
            });
        await newStudent.save();

        const otp = Math.floor(1000000 + Math.random() * 9000000);
        const addOtp = new Otp(
            {
                email,
                otp
            });
        await addOtp.save();
        await SendEmailToUser(email, "Email Verification", `Your verification code is ${otp}`);
        return res.status(200).json({ message: 'Register Done please verify your email' })

    }
    catch (error) {
        return res.status(500).json({ message: error })
    }
}


module.exports = { register }