const mongoose = require("mongoose");

const MONGO_URI = "mongodb://localhost:27017/Week8";

const PersonSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: Number,
  gender: String,
  salary: Number,
  city: String,
});

const Person = mongoose.model("modelname", PersonSchema, "personCollection");

// Function to insert one document
async function insertOne() {
  const doc1 = new Person({
    name: "NHQ",
    age: 32,
    gender: "Male",
    salary: 1234,
  });

  const savedDoc = await doc1.save();

  console.log("One document inserted");
  console.log(savedDoc);
}

// Function to insert many documents
async function insertMany() {
  const manypersons = [
    { name: "SimonNHQ", age: 42, gender: "Male", salary: 3456 },
    { name: "NeeshaNN", age: 53, gender: "Female", salary: 1000 },
    { name: "MaryNHQ", age: 27, gender: "Female", salary: 5402 },
    { name: "MikeNJQ", age: 40, gender: "Male", salary: 4519 },
  ];

  const result = await Person.insertMany(manypersons);

  console.log("Many documents inserted");
  console.log(result);
}

// Find all documents
async function findAll() {
  const docs = await Person.find({})
    .sort({ salary: 1 }) // sort by salary ascending
    .select("name salary age")
    .limit(100);

  console.log("Showing multiple documents");

  docs.forEach((doc) => {
    console.log(doc.age, doc.name, doc.salary);
  });
}

// Find females with age >= 30
async function findFemalesOver30() {
  const givenAge = 30;

  const docs = await Person.find({
    gender: "Female",
    age: { $gte: givenAge },
  })
    .sort({ salary: 1 })
    .select("name salary age")
    .limit(10);

  console.log(`Females aged ${givenAge} or above:`);

  docs.forEach((doc) => {
    console.log(doc.age, doc.name, doc.salary);
  });
}

// Count all documents
async function countDocuments() {
  const count = await Person.countDocuments();
  console.log("Total Documents Count:", count);
}

async function deleteManyPersons() {
  const result = await Person.deleteMany({
    age: { $gte: 45 },
  });
  console.log("Deleted documents:", result);
}

// Update all females' salary to 5555
async function updateManyPersons() {
  const result = await Person.updateMany(
    { gender: "Female" },
    { salary: 5555 },
  );
  console.log("Update successful");
  console.log(result);
}

async function insertOneWithCity() {
  const doc1 = new Person({
    name: "NHQ",
    age: 32,
    gender: "Male",
    salary: 1234,
    city: "London",
  });

  const savedDoc = await doc1.save();

  console.log("One document inserted");
  console.log(savedDoc);
}

async function insertManyWithCity() {
  const manypersons = [
    {
      name: "SimonNHQ",
      age: 42,
      gender: "Male",
      salary: 3456,
      city: "London",
    },
    {
      name: "NeeshaNN",
      age: 53,
      gender: "Female",
      salary: 1000,
      city: "Manchester",
    },
    {
      name: "MaryNHQ",
      age: 27,
      gender: "Female",
      salary: 5402,
      city: "London",
    },
    {
      name: "MikeNJQ",
      age: 40,
      gender: "Male",
      salary: 4519,
      city: "Birmingham",
    },
  ];

  const result = await Person.insertMany(manypersons);

  console.log("Many documents inserted");
  console.log(result);
}

// Find people from a specific city
async function findPeopleByCity() {
  const selectedCity = "London";

  const docs = await Person.find({
    city: selectedCity,
  }).select("name age gender salary city");

  console.log(`People living in ${selectedCity}:`);

  docs.forEach((doc) => {
    console.log(doc.name, doc.age, doc.gender, doc.salary, doc.city);
  });
}

async function main() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`Connected to ${MONGO_URI}`);

    await insertOne();
    await insertMany();
    await findAll();
    await findFemalesOver30();
    await countDocuments();
    await deleteManyPersons();
    await updateManyPersons();
    await insertOneWithCity();
    await insertManyWithCity();
    await findPeopleByCity();
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await mongoose.connection.close();
    console.log("Connection closed");
  }
}

main();
