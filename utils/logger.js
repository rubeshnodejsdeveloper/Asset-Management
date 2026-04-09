const winston = require("winston");
const moment = require("moment");
const fs = require("fs");
const path = require("path");

const logDir = path.join(__dirname, "../logs", moment().format("MM-YYYY"));

if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

const logger = winston.createLogger({
    level: "info",
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),
    transports: [
        new winston.transports.File({
            filename: path.join(logDir, "app.log")
        }),
        new winston.transports.Console()
    ]
});

module.exports = logger;