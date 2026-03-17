const express = require("express");
const app = express();
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger"); // Certifique-se que o arquivo swagger.js existe na raiz

// Importante: Isso deve vir antes de qualquer rota!
app.use(express.json()); 

//Importar rotas
const inscricaoRoutes = require("./routes/InscricaoRoutes");
const eventoRoutes = require("./routes/EventoRoutes");
const participanteRoutes = require("./routes/participanteRoutes");

//Usar toas com prefixo
app.use("/eventos", eventoRoutes);
app.use("/participantes", participanteRoutes);
app.use("/inscricoes", inscricaoRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rota raiz para teste rápido
app.get("/", (req, res) => {
    res.json({
        mensagem: "API de Gestão de Eventos SENAI",
        documentacao: "http://localhost:3000/api-docs",
        rotas: {
            eventos: '/eventos',
            participantes: '/participantes',
            inscricoes: '/inscricoes',
            documentacao: '/api-docs'
        }
    });
});

module.exports = app;