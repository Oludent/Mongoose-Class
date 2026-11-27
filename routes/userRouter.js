const router = require('express').Router()

const {signUp, getAllUsers, getOneUser, updateUser, login, verifyEmail, forgotPassword, resetPassword, resendOtp, changePassword} = require('../controllers/user')
const { authenticate } = require('../middleware/authorization')

router.post('/signup', signUp)
router.post('/login', login)
router.get('/getall', getAllUsers)
router.get('/getone/:id', getOneUser)
router.patch('/update/:id', updateUser)

router.post('/verify-otp', verifyEmail)
router.post('/forgot-password', forgotPassword)
router.post('/reset-password', resetPassword)
router.post('/resend-otp', resendOtp)
router.post('/change-password', authenticate, changePassword)

module.exports = router