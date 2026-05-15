const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const { authenticate } = require('../middlewares/authMiddleware');

router.get('/post/:postId', commentController.getByPostId);
router.get('/:id', commentController.getById);

router.post('/', authenticate, commentController.create);
router.put('/:id', authenticate, commentController.update);
router.delete('/:id', authenticate, commentController.remove);

module.exports = router;
