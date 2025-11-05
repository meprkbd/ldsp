import app from "./app.js";

let server;
const PORT = process.env.PORT || 5000;

const startServer = () => {
  server = app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`);
  });
};

startServer();
