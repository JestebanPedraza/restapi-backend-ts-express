import {Request, Response} from "express"
import colors from "colors"
import Product from "../models/Product.model";

export const getProducts = async (req : Request, res : Response) => {
    try {
        const products = await Product.findAll({
            order: [["id", "DESC"]],
            attributes: {exclude: ["createdAt", "updatedAt"]}
            });
        return res.json({data: products});
    } catch (error) {
        console.log(colors.red(error));
    }
}

export const getProductById = async (req : Request, res : Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if(!product) return res.status(404).json({error: "Producto no encontrado"});
        res.json({data: product});
    } catch (error) {
        console.log(colors.red(error));
    }
}

export const createProduct = async (req : Request, res : Response) => {

    // //Validación
    // await check("name").notEmpty().withMessage("Desbes escribir un nombre")
    //     .run(req);
    // await check("price")
    //     .isNumeric().withMessage("Debe ser un número")
    //     .notEmpty().withMessage("Desbes escribir un nombre")
    //     .custom((value) => value > 0).withMessage("El precio debe ser mayor a 0")
    //     .run(req);

    // let errors = validationResult(req);
    // if(!errors.isEmpty()){
    //     return res.status(400).json({errors: errors.array()});
    // }
    //
    // Si se valida desde el route  aunque es mejor colocarlo en el middelwware
    //Fin de las validaciones


    try {
        //Crear el producto
        const product = await Product.create(req.body);
        //Se puede usar tambien new Product(req.body) y luego product.save()
        res.status(201).json({data: product});
    } catch (error) {
        console.log(colors.red(error));
        
    }
}

export const updateProduct = async (req : Request, res : Response) => {
    try {
        //Comprobar si el producto existe
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if(!product) return res.status(404).json({error: "Producto no encontrado"});

        //Actualizar el producto
        await product.update(req.body);
        res.json({data: product});
    } catch (error) {
        console.log(colors.red(error));
        
    }
}

export const updateProductAvailability = async (req : Request, res : Response) => {
    try {
        //Comprobar si el producto existe
        const { id } = req.params;
        const product = await Product.findByPk(id);
        if(!product) return res.status(404).json({msg: "Producto no encontrado"});

        //Actualizar la disponibilidad
        product.availability = !product.dataValues.availability;
        await product.save();
        res.json({data: product});
    } catch (error) {
        console.log(colors.red(error));
        
    }
}

export const deleteProduct = async (req : Request, res : Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);
        if(!product) return res.status(404).json({error: "Producto no encontrado"});

        await product.destroy();
        res.json({msg: "Producto eliminado"});
    } catch (error) {
        console.log(colors.red(error));
        
    }
}