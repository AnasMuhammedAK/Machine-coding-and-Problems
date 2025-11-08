import express from "express";
import * as logger from './logger.js';
import userRoutes from './routes/userRoutes.js';

const app = express();

app.use(express.json()); // Middleware to parse JSON body

// Request logger middleware (logs incoming requests and response status)
app.use(logger.requestLogger);

// Root
app.get("/", (req, res) => {
  res.json("Hello, Welcome to the node server");
});

app.use('/api/users', userRoutes);

// 🟠 404 Not Found Handler (for unmatched routes)
app.use((req, res) => {
  logger.warn(`❌ Unmatched route: ${req.method} ${req.url}`);
  res.status(404).json({ error: "Not Found" });
});

// 🔴 Global Error Handler (for unexpected errors)
app.use((err, req, res, next) => {
  logger.error('Error', err);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(3000, () =>
  logger.info("✅ Server running on http://localhost:3000")
);
