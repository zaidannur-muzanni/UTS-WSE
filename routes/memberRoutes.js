const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');

router.get('/api/members', memberController.getAllMembers);
router.get('/api/members/:id', memberController.getMemberById);
router.post('/api/members', memberController.createMember);
router.put('/api/members/:id', memberController.updateMember);
router.delete('/api/members/:id', memberController.deleteMember);
router.get('/api/info', memberController.getInfo);

module.exports = router;