"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const middleware_1 = require("./modules/middleware");
const product_1 = require("./handlers/product");
const update_1 = require("./handlers/update");
const router = (0, express_1.Router)();
/**
 * Product Routes
 */
router.get("/product", product_1.getProducts);
router.get("/product/:id", (0, express_validator_1.param)('id').isString().withMessage('Product ID must be a string'), middleware_1.handleInputErrors, product_1.getOneProduct);
router.post("/product", [
    (0, express_validator_1.body)('name').isString().isLength({ min: 1, max: 100 }).withMessage('Name is required and must be 1-100 characters')
], middleware_1.handleInputErrors, product_1.createProduct);
router.put("/product/:id", [
    (0, express_validator_1.param)('id').isString().withMessage('Product ID must be a string'),
    (0, express_validator_1.body)('name').isString().isLength({ min: 1, max: 100 }).withMessage('Name is required and must be 1-100 characters')
], middleware_1.handleInputErrors, product_1.updateProduct);
router.delete("/product/:id", (0, express_validator_1.param)('id').isString().withMessage('Product ID must be a string'), middleware_1.handleInputErrors, product_1.deleteProduct);
/**
 * Update Routes
 */
router.get("/update", update_1.getUpdates);
router.get("/update/:id", (0, express_validator_1.param)('id').isString().withMessage('Update ID must be a string'), middleware_1.handleInputErrors, update_1.getOneUpdate);
router.post("/update", [
    (0, express_validator_1.body)('title').isString().isLength({ min: 1, max: 200 }).withMessage('Title is required and must be 1-200 characters'),
    (0, express_validator_1.body)('body').isString().isLength({ min: 1, max: 2000 }).withMessage('Body is required and must be 1-2000 characters'),
    (0, express_validator_1.body)('status').optional().isString().isIn(['IN_PROGRESS', 'SHIPPED', 'DEPRECATED']).withMessage('Invalid status'),
    (0, express_validator_1.body)('version').optional().isString(),
    (0, express_validator_1.body)('productId').isString().withMessage('productId is required')
], middleware_1.handleInputErrors, update_1.createUpdate);
router.put("/update/:id", [
    (0, express_validator_1.param)('id').isString().withMessage('Update ID must be a string'),
    (0, express_validator_1.body)('title').optional().isString().isLength({ min: 1, max: 200 }),
    (0, express_validator_1.body)('body').optional().isString().isLength({ min: 1, max: 2000 }),
    (0, express_validator_1.body)('status').optional().isString().isIn(['IN_PROGRESS', 'SHIPPED', 'DEPRECATED']),
    (0, express_validator_1.body)('version').optional().isString()
], middleware_1.handleInputErrors, update_1.updateUpdate);
router.delete("/update/:id", (0, express_validator_1.param)('id').isString().withMessage('Update ID must be a string'), middleware_1.handleInputErrors, update_1.deleteUpdate);
/**
 * UpdatePoint Routes (stubs)
 * You can flesh these out later similarly
 */
router.get("/updatepoint", (req, res) => { res.json({ message: "All update points" }); });
router.get("/updatepoint/:id", (0, express_validator_1.param)('id').isString(), middleware_1.handleInputErrors, (req, res) => { res.json({ message: `update point ${req.params.id}` }); });
router.post("/updatepoint", [(0, express_validator_1.body)('name').isString(), (0, express_validator_1.body)('description').isString(), (0, express_validator_1.body)('updateId').isString()], middleware_1.handleInputErrors, (req, res) => { res.json({ message: "update point created" }); });
router.put("/updatepoint/:id", [(0, express_validator_1.param)('id').isString(), (0, express_validator_1.body)('name').isString(), (0, express_validator_1.body)('description').isString()], middleware_1.handleInputErrors, (req, res) => { res.json({ message: `update point ${req.params.id} updated` }); });
router.delete("/updatepoint/:id", (0, express_validator_1.param)('id').isString(), middleware_1.handleInputErrors, (req, res) => { res.json({ message: `update point ${req.params.id} deleted` }); });
exports.default = router;
//# sourceMappingURL=router.js.map