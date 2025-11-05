const express = require('express');
const router =  express.Router();

const {createUser,getUsers,getUserById,updateUser,deleteUser} = require('../controllers/userController');

router.post('/',createUser);
router.put('/:id',updateUser);
router.delete('/:id',deleteUser);
router.get('/',getUsers);
router.get('/:id',getUserById);

module.exports = router;