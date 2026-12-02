const express = require("express");
const router = express.Router();
const zmq = require("zeromq");

// small pool
FILT_PORT = 5558
// big pool
SRCH_PORT = 5561
SECU_PORT = 5562
ACCT_PORT = 5567


router.post("/filter", async (req, res) => {
    // open client socket
    const socket = new zmq.Request();

    try {
        socket.connect(`tcp://localhost:${FILT_PORT}`);
        console.log(`Connected to filter microservice on port ${FILT_PORT}.`);

        // zmq nodejs api can only send as string
        await socket.send(JSON.stringify(req.body));

        const [response] = await socket.receive();
        const results = JSON.parse(response)
        res.status(200).json(results);

    } catch (error) {
        res.status(500).send("Error processing filter request.")

    } finally {
        socket.close();
        console.log("Socket closed.")
    }
});

/**
 * Connects to security microservice to encrypt account data.
 */
router.post("/secure", async (req, res) => {
    const socket = new zmq.Request();

    try {
        socket.connect(`tcp://localhost:${SECU_PORT}`);
        console.log(`Connected to security microservice on port ${SECU_PORT}.`);

        await socket.send(JSON.stringify(req.body));

        const [response] = await socket.receive();
        const data = JSON.parse(response)

        res.status(200).json(data);

    } catch (error) {
        res.status(400).send(`ERROR: ${error}.`)

    } finally {
        socket.close();
        console.log("Socket closed.")
    }
});

/**
 * Connects to account microservice to check account data.
 */
router.post("/account", async (req, res) => {
    const socket = new zmq.Request();

    try {
        socket.connect(`tcp://localhost:${ACCT_PORT}`);
        console.log(`Connected to account microservice on port ${ACCT_PORT}.`);

        await socket.send(JSON.stringify(req.body));

        const [response] = await socket.receive();
        const data = JSON.parse(response)

        res.status(200).json(data);

    } catch (error) {
        res.status(400).send(`ERROR: ${error}.`)

    } finally {
        socket.close();
        console.log("Socket closed.")
    }
});

/**
 * Connects to search microservice to find matching skill.
 */
router.post("/search", async (req, res) => {
    const socket = new zmq.Request();

    try {
        socket.connect(`tcp://localhost:${SRCH_PORT}`);
        console.log(`Connected to search microservice on port ${SRCH_PORT}.`);

        await socket.send(JSON.stringify(req.body));

        const [response] = await socket.receive();
        const data = JSON.parse(response)

        res.status(200).json(data);

    } catch (error) {
        res.status(400).send(`ERROR: ${error}.`)

    } finally {
        socket.close();
        console.log("Socket closed.")
    }
});

module.exports = router;