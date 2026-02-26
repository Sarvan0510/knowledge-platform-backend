require("dotenv").config();
const generateToken = require("./utils/generateToken");

async function runTests() {
    console.log("Starting verification...");

    // 1. Generate a fake user token
    const token = generateToken(1);
    console.log("Generated Token:", token);

    // 2. Start the server (as a child process to test)
    const { spawn } = require("child_process");
    const server = spawn("node", ["server.js"], { stdio: "pipe" });

    let serverStarted = false;
    server.stdout.on("data", async (data) => {
        const output = data.toString();
        console.log(output);

        if (output.includes("Server running on port") && !serverStarted) {
            serverStarted = true;
            try {
                console.log("Testing /api/ai/chat endpoint...");
                const response = await fetch("http://localhost:5005/api/ai/chat", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({ prompt: "Say 'Hello from Gemini' in one sentence." })
                });

                const result = await response.json();
                console.log("AI Chat Response:", result);

                if (response.ok && result.response) {
                    console.log("✅ Verification successful!");
                } else {
                    console.log("❌ Verification failed!", result);
                }
            } catch (err) {
                console.error("Test error:", err);
            } finally {
                server.kill();
                process.exit(0);
            }
        }
    });

    server.stderr.on("data", (data) => {
        console.error(`Server Error: ${data}`);
    });
}

runTests();
