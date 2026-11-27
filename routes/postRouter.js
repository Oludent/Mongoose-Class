const router = require('express').Router()

const {createPost, getOnePost} = require('../controllers/post')
const upload = require('../middleware/multer')

router.post('/createpost/:userId', upload.array('media', 15), createPost)
router.get('/getone/:UserId', getOnePost)


module.exports = router