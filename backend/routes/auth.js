const express = require('express');
const router = express.Router();
const { Signup, SignIn,getAllUsers,getallnameemail,updateProfile } = require('../controllers/authcontroller');
const auth = require('../middleware/auth');

router.post('/Signup', Signup);
router.post('/SignIn', SignIn);
router.get('/users', auth, getAllUsers);
router.get('/getnameemail',auth,getallnameemail);
router.put('/updateProfile', auth, updateProfile);
module.exports = router;
