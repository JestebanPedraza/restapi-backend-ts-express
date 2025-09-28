import request from "supertest";
import server from "../../server";
import e from "express";

describe("POST /api/v1/products", () => {

    test("should display validation errors", async () => {
        const response = await request(server).post("/api/v1/products").send({})
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(4);

        expect(response.status).not.toBe(404);
        expect(response.body.errors).not.toHaveLength(2);
    })

    test("should validate that the price is greater than 0", async () => {
        const response = await request(server).post("/api/v1/products").send({
            name: "Test Product",
            price: 0,
        })
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(1);

        expect(response.status).not.toBe(404);
        expect(response.body.errors).not.toHaveLength(2);
    })

    test("should validate that the price is greater than 0", async () => {
        const response = await request(server).post("/api/v1/products").send({
            name: "Test Product",
            price: "Hola",
        })
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(2);

        expect(response.status).not.toBe(404);
        expect(response.body.errors).not.toHaveLength(4);
    })

    test("should create a new product", async () => {
        const response = await request(server).post("/api/v1/products").send({
            name: "Test Product",
            price: 19.99,
        })
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty("data");

        expect(response.status).not.toBe(404);
        expect(response.status).not.toBe(200);
        expect(response.body).not.toHaveProperty("errors");
    })
})

describe("GET /api/v1/products", () => {
    test("should check if api/v1/products url exist", async () => {
        const response = await request(server).get("/api/v1/products");
        expect(response.status).not.toBe(404);
    })

    test("GET a JSON response with products", async () => {
        const response = await request(server).get("/api/v1/products");
        expect(response.status).toBe(200);
        expect(response.headers["content-type"]).toMatch(/json/);
        expect(response.body).toHaveProperty("data");

        expect(response.body).not.toHaveProperty("errors");
    });
});

describe("GET /api/v1/products/:id", () => {
    test("Should return a 404 response for a non-existent product", async ()=> {
        const productId = 999999;
        const response  = await request(server).get(`/api/v1/products/${productId}`);
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty("error");
        expect(response.body.error).toBe("Producto no encontrado");  
    })

    test("Should check a valid ID in the url", async () => {
        const productId = "hola";
        const response  = await request(server).get(`/api/v1/products/${productId}`);
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(1);
        expect(response.body.errors[0].msg).toBe("El ID debe ser un número");
    })

    test("GET a json response for a single porduct", async () => {
        const response  = await request(server).get(`/api/v1/products/1`);
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty("data");
    })
})

describe("PUT /api/v1/products/:id", () => {
    test("Should check a valid ID in the url", async () => {
        const response  = await request(server).put(`/api/v1/products/not-valid-url`).send({
            name: "Test Product Put",
            price: 19.99,
            availability: true
        });
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(1);
        expect(response.body.errors[0].msg).toBe("El ID debe ser un número");
    })

    test("Should display validation error messages when updating a product", async () => {
        const response = await request(server).put("/api/v1/products/1").send({})
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toBeTruthy();
        expect(response.body.errors).toHaveLength(5);

        expect(response.status).not.toBe(200);
        expect(response.body).not.toHaveProperty("data");
    })

    test("Should validate date that the price is greater than 0", async () => {
        const response = await request(server).put("/api/v1/products/1").send({
            name: "Test Product Put",
            price: -10,
            availability: true
        })
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toBeTruthy();
        expect(response.body.errors).toHaveLength(1);
        expect(response.body.errors[0].msg).toBe("El precio debe ser mayor a 0");

        expect(response.status).not.toBe(200);
        expect(response.body).not.toHaveProperty("data");
    })

    test("Should return a 404 response for a non-existent product", async () => {
        const productId = 999999;
        const response = await request(server).put(`/api/v1/products/${productId}`).send({
            name: "Test Product Put",
            price: 10,
            availability: true
        })
        expect(response.status).toBe(404);
        expect(response.body.error).toBe("Producto no encontrado");

        expect(response.status).not.toBe(200);
        expect(response.body).not.toHaveProperty("data");
    })

    test("Should update an existing product with valid data", async () => {
        const response = await request(server).put(`/api/v1/products/1`).send({
            name: "Test Product Put",
            price: 200,
            availability: true
        })
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty("data");

        expect(response.status).not.toBe(400);
        expect(response.body).not.toHaveProperty("errors");
    })
})

describe("PATCH /api/v1/products/:id", () => {
    test("Should return a 404 response for a non-existent product", async () => {
        const productId = 999999;
        const response = await request(server).patch(`/api/v1/products/${productId}`);
        expect(response.status).toBe(404);
        expect(response.body.msg).toBe("Producto no encontrado");
    })
    
    test("Should update the prodcuts availability", async () => {
        const response = await request(server).patch(`/api/v1/products/1`);
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty("data");
        expect(response.body.data).toHaveProperty("availability");
    }) 
})

describe("DELETE /api/v1/products/:id", () => {
    test("Should check a valid ID", async () => {
        const response  = await request(server).delete(`/api/v1/products/not-valid-url`);
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors[0].msg).toBe("El ID debe ser un número");
    })

    test("Should return a 404 response for a non-existent product", async () => {
        const productId = 999999;
        const response = await request(server).delete(`/api/v1/products/${productId}`);
        expect(response.status).toBe(404);
        expect(response.body.error).toBe("Producto no encontrado");

        expect(response.status).not.toBe(200);
    })

    test("Should delete an existing product", async () => {
        const response = await request(server).delete(`/api/v1/products/1`);
        expect(response.status).toBe(200);
        expect(response.body.msg).toBe("Producto eliminado");

        expect(response.status).not.toBe(400);
        expect(response.status).not.toBe(404);
    })
})

