const { Router } = require('express');
const { createProduct,bulkinsert, getProduct, updateProduct, deleteProduct } =require('../controllers/products_controller');
let router = Router();

router.post('/', createProduct);
router.post('/bulk',bulkinsert);
router.get('/', getProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;