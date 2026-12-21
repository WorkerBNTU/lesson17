const { Queue } = require("bullmq");
const connection = require("./connection");

const emailQueue = new Queue("email", {
    connection: connection
})

async function sendWelcomeEmail(user) {
    return emailQueue.add("welcome", {
        to: user.email,
        name: user.name
    })
}

module.exports = { emailQueue, sendWelcomeEmail }