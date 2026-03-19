// TODO: Import the Pet model
const petModel = require("../models/petModel.js");

// TODO: Implement each controller function.
// Each controller should:
//   - Parse any needed data from req.params or req.body
//   - Call the appropriate Pet model method
//   - Send the appropriate response with the correct status code

module.exports.createPet = (req, res) => {
  const { name } = req.body; // Parse the name from req.body
  if (!name || !String(name).trim()) {
    return res.status(400).json({ message: "Invalid name" });
  }
  const newPet = petModel.create(String(name).trim());
  res.status(201).json(newPet);
  // If name is missing, send a 400 response with an error message
  // Otherwise, create the pet and send a 201 response
};

module.exports.listPets = (req, res) => {
  // Get all pets and send them
  const pets = petModel.list();
  res.status(200).json(pets);
};

module.exports.getPet = (req, res) => {
  const { id } = req.params; // Parse the id from req.params (remember to convert to a Number!)
  const pet = petModel.find(Number(id));

  if (!pet) {
    // If the pet is not found, send a 404 response with an error message
    return res.status(404).json({
      message: "Pet not found",
    });
  }
  res.status(200).json(pet); // Otherwise, send the pet
};

module.exports.updatePet = (req, res) => {
  // Parse the id from req.params and the name from req.body
  // If name is missing, send a 400 response
  // If the pet is not found, send a 404 response
  // Otherwise, send the updated pet
  const { name } = req.body;
  if (!name || !String(name).trim()) {
    return res.status(400).json({ message: "Invalid name" });
  }

  const { id } = req.params;
  const updatedPet = petModel.update(Number(id), String(name).trim());

  if (!updatedPet) {
    return res.status(404).json({
      message: "Pet not found",
    });
  }
  res.status(200).json(updatedPet);
};

module.exports.deletePet = (req, res) => {
  // Parse the id from req.params
  // If the pet is not found, send a 404 response
  // Otherwise, send the deleted pet
  const { id } = req.params;
  const didDelete = petModel.destroy(Number(id));

  if (!didDelete) {
    return res.status(404).json({
      message: "Pet not found",
    });
  }
  res.sendStatus(204);
};
