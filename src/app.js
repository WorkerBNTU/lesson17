const express = require("express");
const { sendWelcomeEmail } = require("./queues/email.queue")
const bullBoard = require("./bull.board")

const app = express();
app.use(express.json());
app.use("/admin/queues", bullBoard.getRouter())

const users = [];

app.get("/", (req, res) => {
    res.json({ message: "Сервер воркает!" });
})

app.post("/register", async (req, res) => {
    // типа добавляем в БД эти данные, до этого ещё какая-то валидация могла быть
    const newUser = {
        email: req.body.email,
        pass: req.body.pass,
        name: req.body.name
    }
    users.push(newUser);

    const task = await sendWelcomeEmail(newUser);
    console.log(task.name, task.data)

    res.json({
        message: "Всё, ты зареган"
    })
})

module.exports = app;