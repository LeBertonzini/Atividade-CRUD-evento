const express = require("express");
const app = express();

// 1. PRIMEIRO: Configure o middleware de JSON
app.use(express.json()); 

// 2. DEPOIS: Importe e use as rotas
const inscricaoRoutes = require("./routes/inscricaoRoutes");
const eventoRoutes = require("./routes/eventoRoutes");
const participanteRoutes = require("./routes/participanteRoutes");

app.use("/eventos", eventoRoutes);
app.use("/inscricao", inscricaoRoutes);
app.use("/participantes", participanteRoutes);

// Rota raiz
app.get("/", (req, res) => {
    res.json({
        mensagem: "API de Notificações",
        rotas: {
            eventos: '/eventos',
            participantes: '/participantes',
            inscricoes: '/inscricao'
        }
    });
});

// 3. LISTEN (Opcional: Geralmente o listen fica em um arquivo server.js, mas se estiver aqui, deixe no final)
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

