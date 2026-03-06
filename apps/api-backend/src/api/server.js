const express = require("express");
const setupSwagger = require("./swagger");

const app = express();
const port = 3600;


app.use(express.json());

setupSwagger(app)

app.get("/", (request, response) => {
    response.json({
        message: "SupCrud by Crudzaso API is running"
    });
});



app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
    console.log(`Swagger on http://localhost:${port}/api-docs`);
});