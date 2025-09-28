import { Router} from "express"
import { body, param } from "express-validator"
import { createProduct, getProducts, getProductById, updateProduct, updateProductAvailability, deleteProduct } from "./handlers/product"
import { handleInputErrors } from "./middleware"
const router = Router()
/**
 * @swagger
 * components:
 *      schemas:
 *         Product:
 *             type: object
 *             properties:
 *                  id:
 *                      type: integer
 *                      description: The product ID
 *                      example: 1
 *                  name:
 *                      type: string
 *                      description: The product name
 *                      example: "Monitor Curvo de 49'"
 *                  price:
 *                      type: number
 *                      description: The product price
 *                      example: 999.99
 *                  availability:
 *                      type: boolean
 *                      description: Product availability
 *                      example: true
 * 
 */

// Routing
/**
 * @swagger
 * /api/v1/products:
 *    get:
 *       summary: Retrieve a list of products
 *       tags: 
 *           - Products
 *       description: Retrieve a list of products from the database, ordered by price in descending order.
 *       responses:
 *          200:
 *              description: Successful response with a list of products
 *              content:
 *                 application/json:
 *                   schema:
 *                   type: array
 *                   items:
 *                      $ref: '#/components/schemas/Product'
 */
router.get("/", getProducts)

/**
 * @swagger
 * /api/v1/products/{id}:
 *    get:
 *       summary: Retrieve a single product by ID
 *       tags:
 *          - Products
 *       description: Retrieve a single product from the database by its ID.
 *       parameters:
 *         - in: path
 *           name: id   
 *           required: true
 *           schema:
 *              type: integer
 *       responses: 
 *          200:
 *              description: Successful response with the product details
 *              content: 
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'
 *          404:
 *              description: Product not found
 *          400:
 *              description: Product not found
 */
router.get("/:id", 
    param("id").isInt().withMessage("El ID debe ser un número"),
    handleInputErrors,
    getProductById
)

/**
 * @swagger
 * /api/v1/products:
 *   post:
 *      summary: Creates a new product
 *      tags:
 *          - Products
 *      Description: Creates a new product in the database with the provided details.
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          name:
 *                              type: string
 *                              example: "Monitor Curvo de 49'"  
 *                          price:
 *                              type: number
 *                              example: 999.99  
 *      responses:
 *         201:
 *              description: Product created successfully
 *         400:
 *              description: Bad request. Invalid input data.
 */

router.post("/",
    //Validación
    body("name").notEmpty().withMessage("Desbes escribir un nombre"),
    body("price")
        .isNumeric().withMessage("Debe ser un número")
        .notEmpty().withMessage("Desbes escribir un nombre")
        .custom((value) => value > 0).withMessage("El precio debe ser mayor a 0"),

    //middleware de validación
    handleInputErrors,
    //Fin de las validaciones
    createProduct
);

/**
 * @swagger
 * /api/v1/products/{id}:
 *   put:
 *      summary: Updates an existing product
 *      tags: 
 *         - Products
 *      description: Updates an existing product in the database with the provided details.
 *      parameters:
 *         - in: path
 *           name: id   
 *           required: true
 *           schema:
 *              type: integer
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          name:
 *                              type: string
 *                              example: "Monitor Curvo de 49'"  
 *                          price:
 *                              type: number
 *                              example: 999.99
 *                          availability:
 *                              type: boolean
 *                              example: true
 *      responses:
 *          200:
 *              description: Product updated successfully
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'
 *          400:
 *              description: Bad request. Invalid input data.
 *          404:
 *              description: Product not found
 */

router.put("/:id", 
    //Validación
    param("id").isInt().withMessage("El ID debe ser un número"),
    body("name").notEmpty().withMessage("Desbes escribir un nombre"),
    body("price")
        .isNumeric().withMessage("Debe ser un número")
        .notEmpty().withMessage("Desbes escribir un nombre")
        .custom((value) => value > 0).withMessage("El precio debe ser mayor a 0"),
    body("availability").isBoolean().withMessage("Debe ser true o false"),
    handleInputErrors,
    updateProduct
);

/**
 * @swagger
 * /api/v1/products/{id}:
 *   patch:
 *      summary: Updates product availability
 *      tags:
 *          - Products
 *      description: Updates the availability status of a product.
 *      parameters:
 *         - in: path
 *           name: id   
 *           required: true
 *           schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Product availability updated successfully
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'
 *          400:
 *              description: Bad request. Invalid input data.
 *          404:
 *              description: Product not found
 */

router.patch("/:id", 
    param("id").isInt().withMessage("El ID debe ser un número"),
    handleInputErrors,
    updateProductAvailability
)

/**
 * @swagger
 * /api/v1/products/{id}:
 *   delete:
 *      summary: Deletes a product
 *      tags:
 *         - Products
 *      description: Deletes a product from the database by its ID.
  *      parameters:
 *         - in: path
 *           name: id   
 *           required: true
 *           schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Product deleted successfully
 *              content: 
 *                  aplication/json:
 *                      schema:
 *                          type: string
 *                          value: "Product deleted successfully"
 *          404:
 *              description: Product does not exist
 */

router.delete("/:id", 
    param("id").isInt().withMessage("El ID debe ser un número"),
    handleInputErrors,
    deleteProduct
)


export default router