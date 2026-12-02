import express from "express";

import specialtiesRouter from "./routes/especialties.routes";
import usersRouter from "./routes/users.routes";
import doctorsRouter from "./routes/doctors.routes";
import appointmentsRouter from "./routes/appointments.routes";
import availabilitiesRouter from "./routes/availabilities.routes";
import authRouter from "./routes/auth.routes";

import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors({
  origin: [
    'http://127.0.0.1:5500',
    'http://localhost:5500',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
  ],
}));

app.use(express.json());

//Rota de teste - home...
app.get('/', (req, res) => {
    res.json({message: 'API de Agendamento Médico funcionando!'});
});

//Vinculação das rotas
app.use("/auth", authRouter);
app.use('/specialties', specialtiesRouter);
app.use('/users', usersRouter);
app.use('/doctors', doctorsRouter);
app.use('/availabilities', availabilitiesRouter)
app.use('/appointments', appointmentsRouter);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});