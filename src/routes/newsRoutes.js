const express = require('express');
const router = express.Router();
const newsController = require('../controllers/newsController');
const { authenticate } = require('../middlewares/authMiddleware');

router.get('/', newsController.getAll);
router.get('/:id', newsController.getById);

router.post('/', authenticate, newsController.create);
router.put('/:id', authenticate, newsController.update);
router.delete('/:id', authenticate, newsController.remove);

module.exports = router;
