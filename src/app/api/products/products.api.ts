import express from 'express';
import { getAllProducts } from "./products.logic";

export function addProductsApi(app: express.Express) {
  app.post('/api/products', async (req, res, next) => {
    try {
      const filters = req.body;
      const products = await getAllProducts();
      res.json(products);
    } catch (err) {
      next(err);
    }
  });
}
