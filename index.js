import express from 'express';
import { Redis } from "ioredis";
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json()); 
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
const redis = new Redis(process.env.REDIS_URL);

app.post('/save', async (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ error: "O campo 'name' é obrigatório." });
    }

    try {
        const result = await redis.set("mykey", name);
        if (result === "OK") {
            return res.json({ message: `Olá, ${name}! Salvo no Redis com sucesso.` });
        }
        throw new Error("Erro ao salvar");
    } catch (error) {
        return res.status(500).json({ error: "Erro interno no servidor ou Redis." });
    }
});

app.get('/get', async (_,res) => {
    const result = await redis.get("mykey");
    res.json({ name: result })
});

