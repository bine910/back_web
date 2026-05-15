const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { authenticate } = require('../middlewares/authMiddleware');

router.get('/', postController.getAll);
router.get('/slug/:slug', postController.getBySlug);
router.get('/:id', postController.getById);

router.post('/', authenticate, postController.create);
router.put('/:id', authenticate, postController.update);
router.delete('/:id', authenticate, postController.remove);

module.exports = router;
