const fs = require("fs");
const path = require("path");

const logsDir = path.join(__dirname, "Logs");

// Remove log files and directory
if (fs.existsSync(logsDir)) {
  process.chdir(logsDir);

  const files = fs.readdirSync(".");
  files.forEach(file => {
    fs.unlinkSync(file);
    console.log(`Deleted file: ${file}`);
  });

  process.chdir("..");
  fs.rmdirSync(logsDir);
  console.log("Logs directory removed.");
} else {
  console.log("Logs directory does not exist.");
}