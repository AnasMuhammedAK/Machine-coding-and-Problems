function createLogger(type) {
  return function (message) {
    console.log(`[${type}] : ${message}`);
  };
}

const authLogger = createLogger("AUTH");
const dbLogger = createLogger("DB");
const errorLogger = createLogger("ERROR");
const infoLogger = createLogger("INFO");

authLogger("User logged in");
dbLogger("Database connection failed");
errorLogger("Something went wrong");
infoLogger("Server started");
