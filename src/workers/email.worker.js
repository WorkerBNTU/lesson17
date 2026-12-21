const { Worker } = require("bullmq");
const connection = require("../queues/connection");

async function sendEmail(data) {
    await new Promise(resolve => setTimeout(resolve, 5000))
    // типа из data взяли email, text и отправили email
    console.log("Типа отправил email!")
}


const emailWorker = new Worker("email", async (job) => {
    if (job.name == "welcome") {
        await sendEmail(job.data)
        return { sent: true, to: job.data.to }
    } else {
        "..."
    }
},
{
    connection: connection
}
)