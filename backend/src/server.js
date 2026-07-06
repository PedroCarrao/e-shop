import express from "express";
import {rotas} from "./routes/routes.js";
const session = require('express-session');
app.use(express.static('public'));
const app = express();
const PORT = 3000;
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'sua-chave-secreta',
  resave: false,
  saveUninitialized: true,
    cookie: { 
        secure: false, // Deixe 'false' para desenvolvimento local (HTTP)
        maxAge: 1000 * 60 * 30 // Opcional: Sessão expira em 30 minutos
    }
}));

app.use(express.json());
app.use(rotas);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});