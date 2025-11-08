const EventEmitter = require("events")
const emitter = new EventEmitter()


emitter.on("log", (msg) => console.log(`message "${msg}" logged successfully`))
emitter.emit("log", "hello world")

emitter.on("error", (err) => console.error("Error occurred:", err));
emitter.emit("error", "Something went wrong!");

emitter.once("ready", () => {
    console.log("This will run only one time");
});

emitter.emit("ready");
emitter.emit("ready");

