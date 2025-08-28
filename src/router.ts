import { Router } from "express";
import type { Request, Response } from 'express';
import { body, param } from "express-validator";
import { handleInputErrors } from './modules/middleware'
import { getProducts, getOneProduct, createProduct, updateProduct, deleteProduct } from './handlers/product'
import { getUpdates, getOneUpdate, createUpdate, updateUpdate, deleteUpdate } from './handlers/update'

const router = Router();

/**
 * Product Routes
 */
router.get("/product", getProducts);

router.get("/product/:id",
  param('id').isString().withMessage('Product ID must be a string'),
  handleInputErrors,
  getOneProduct
);

router.post("/product",
  [
    body('name').isString().isLength({ min: 1, max: 100 }).withMessage('Name is required and must be 1-100 characters')
  ],
  handleInputErrors,
  createProduct
);

router.put("/product/:id",
  [
    param('id').isString().withMessage('Product ID must be a string'),
    body('name').isString().isLength({ min: 1, max: 100 }).withMessage('Name is required and must be 1-100 characters')
  ],
  handleInputErrors,
  updateProduct
);

router.delete("/product/:id",
  param('id').isString().withMessage('Product ID must be a string'),
  handleInputErrors,
  deleteProduct
);

/**
 * Update Routes
 */
router.get("/update", getUpdates);

router.get("/update/:id",
  param('id').isString().withMessage('Update ID must be a string'),
  handleInputErrors,
  getOneUpdate
);

router.post("/update",
  [
    body('title').isString().isLength({ min: 1, max: 200 }).withMessage('Title is required and must be 1-200 characters'),
    body('body').isString().isLength({ min: 1, max: 2000 }).withMessage('Body is required and must be 1-2000 characters'),
    body('status').optional().isString().isIn(['IN_PROGRESS','SHIPPED','DEPRECATED']).withMessage('Invalid status'),
    body('version').optional().isString(),
    body('productId').isString().withMessage('productId is required')
  ],
  handleInputErrors,
  createUpdate
);

router.put("/update/:id",
  [
    param('id').isString().withMessage('Update ID must be a string'),
    body('title').optional().isString().isLength({ min: 1, max: 200 }),
    body('body').optional().isString().isLength({ min: 1, max: 2000 }),
    body('status').optional().isString().isIn(['IN_PROGRESS','SHIPPED','DEPRECATED']),
    body('version').optional().isString()
  ],
  handleInputErrors,
  updateUpdate
);

router.delete("/update/:id",
  param('id').isString().withMessage('Update ID must be a string'),
  handleInputErrors,
  deleteUpdate
);

/**
 * UpdatePoint Routes (stubs)
 * You can flesh these out later similarly
 */
router.get("/updatepoint", (req: Request, res: Response) => { res.json({ message: "All update points" }) });
router.get("/updatepoint/:id", param('id').isString(), handleInputErrors, (req: Request, res: Response) => { res.json({ message: `update point ${req.params.id}` }) });
router.post("/updatepoint", [body('name').isString(), body('description').isString(), body('updateId').isString()], handleInputErrors, (req: Request, res: Response) => { res.json({ message: "update point created" }) });
router.put("/updatepoint/:id", [param('id').isString(), body('name').isString(), body('description').isString()], handleInputErrors, (req: Request, res: Response) => { res.json({ message: `update point ${req.params.id} updated` }) });
router.delete("/updatepoint/:id", param('id').isString(), handleInputErrors, (req: Request, res: Response) => { res.json({ message: `update point ${req.params.id} deleted` }) });

export default router;