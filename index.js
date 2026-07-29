const express = require("express");

const app = express();
const myPORT = 3000;

app.use(express.json());

// iN-MEMORY DATABASE >>>
const DBstudents = [];

// THE API HOMEPAGE >>>
app.get("/", (req, res) => {
  res.send("Welcome to the Students API Dashboard!");
});

// ADD A STUDENT DATA >>>
// Idempotency should be included so that when network fails, it deosn't add multiple times.
app.post("/students", (req, res) => {
  const { name, age, course } = req.body;

  // When the user didn't input all the credentials, the date gave the error below and it shouldn't add the data to the DB
  !name || !age || !course
    ? res.status(400).json({ error: "Provide the credentials above, please!" })
    : null;

  const newSTUD = {
    id: DBstudents.length + 1,
    date: Date.now(),
    name,
    age,
    course,
  };

  DBstudents.push(newSTUD);
  res
    .status(201)
    .json({ message: `${name} has been added successfully!`, DB: DBstudents });
});

// GET ALL STUDENT'S DATA >>>
app.get("/students", (req, res) => {
  res.json(DBstudents);
});

// GET A STUDENT DATA >>>
app.get("/students/:id", (req, res) => {
  const { id } = req.params;

  const studID = DBstudents.find((student) => {
    return student.id === Number(id);
  });

  studID
    ? res.status(200).json({ message: "SUCCESSFULL!", studID })
    : res.status(404).json({ message: "STUDENT NOT FOUND!" });
});

// UPDATE A STUDENT DATA >>>
app.put("/students/:id", (req, res) => {
  const { id } = req.params;
  const { name, age, course } = req.body;

  const stdID = DBstudents.find((student) => {
    return student.id === Number(id);
  });

  stdID
    ? res.status(200).json({ message: "SUCCESSFULL!", stdID })
    : res.status(404).json({ message: "STUDENT NOT FOUND!" });
});

// DELETE A STUDENT DATA >>>
app.delete("/students/:id", (req, res) => {
  const { id } = req.params;

  const stdIdIndex = DBstudents.findIndex((student) => {
    return student.id === Number(id);
  });

  if (stdIdIndex !== -1) {
    DBstudents.splice(stdIdIndex, 1);
    res.status(200).json({ message: "DELETED SUCCESSFULLY!", id: Number(id) });
  } else {
    res.status(404).json({ message: "STUDENT NOT FOUND!" });
  }
});

app.listen(myPORT, () => {
  console.log(`Students REST API is running on http://localhost:${myPORT}`);
});
