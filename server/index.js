const express = require("express");
const path = require("path");

// TODO: Import your controllers from ./controllers/petControllers.js
const petControllers = require("./controllers/petControllers");
const app = express();
/////////////////////
// Middleware
/////////////////////

// TODO: Create a logRoutes middleware function that logs the method and
// originalUrl of every incoming request, along with the current time.
const logRoutes = (req, res, next) => {
  const time = new Date().toLocaleString();
  console.log(`${req.method}: ${req.originalUrl} - ${time}`);
  next();
};

app.use(logRoutes);

// TODO: Add the express.json() middleware to parse JSON request bodies.

app.use(express.json());

// TODO: Serve the frontend/ folder as static assets using express.static()
const pathToFrontend = path.join(__dirname, "../frontend");
const serverStatic = express.static(pathToFrontend);

app.use(serverStatic);

/////////////////////
// Endpoints
/////////////////////

// TODO: Define RESTful endpoints for managing pets.
app.get("/api/pets", petControllers.listPets);
app.get("/api/pets/:id", petControllers.getPet);
app.post("/api/pets", petControllers.createPet);
app.patch("/api/pets/:id", petControllers.updatePet);
app.delete("/api/pets/:id", petControllers.deletePet);

app.get("*", (req, res, next) => {
  if (req.originalUrl.startsWith("/api")) return next();
  res.sendFile(pathToFrontend + "/index.html");
});

const port = 8080;
app.listen(port, () =>
  console.log(`Server is running at http://localhost:${port}`),
);
