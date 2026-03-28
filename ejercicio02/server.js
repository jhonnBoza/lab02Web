const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

function renderView(res, viewFile, data, statusCode = 200) {
    const filePath = path.join(__dirname, "views", viewFile);
    fs.readFile(filePath, "utf8", (err, templateSource) => {
        if (err) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end("<h1>Error interno del servidor</h1>");
            return;
        }
        const template = handlebars.compile(templateSource);
        res.statusCode = statusCode;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(template(data));
    });
}

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        const data = {
            title: "Servidor con Handlebars 🚀",
            welcomeMessage: "Bienvenido al laboratorio de Node.js",
            day: new Date().toLocaleDateString("es-PE"),
            students: ["Ana", "Luis", "Pedro", "María"],
        };
        renderView(res, "home.hbs", data);
    } else if (req.url === "/about") {
        renderView(res, "about.hbs", {
            title: "Acerca de la clase",
            curso: "Desarrollo de Aplicaciones Web Avanzado",
            seccion: "C24 Sección A – B – C – D",
            profesor: "Docente del curso",
            fecha: new Date().toLocaleDateString("es-PE"),
        });
    } else if (req.url === "/students") {
        const estudiantes = [
            { nombre: "Ana", nota: 18 },
            { nombre: "Luis", nota: 14 },
            { nombre: "Pedro", nota: 16 },
            { nombre: "María", nota: 12 },
        ].map((e) => ({ ...e, destacado: e.nota > 15 }));
        renderView(res, "students.hbs", {
            title: "Estudiantes y notas",
            estudiantes,
        });
    } else {
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end("<h1>404 - Página no encontrada</h1>");
    }
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
