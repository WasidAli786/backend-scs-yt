import express from "express";
import connectDB from "./config/db.js";
import NotesModel from "./models/notes.model.js";

connectDB();

const app = express();
app.use(express.json());

// const notes = [];

// app.post("/notes/create-note", (req, res) => {
//   notes.push(req.body);
//   res.status(201).send({
//     message: "Notes created successfully",
//   });
// });

// app.get("/notes", (req, res) => {
//   res.status(200).send({
//     notes: notes,
//     message: "Notes fetched successfully",
//   });
// });

// app.delete("/notes/:index", (req, res) => {
//   const index = req.params.index;
//   delete notes[index];
//   res.send({
//     message: "note delete successfully",
//   });
// });

// app.patch("/notes/:index", (req, res) => {
//   const index = req.params.index;
//   const title = req.body.title;
//   notes[index].title = title;
//   res.send({
//     message: "note updated successfully",
//   });
// });

app.post("/notes/create-note", async (req, res) => {
  const data = req.body;

  NotesModel.create(data);

  res.status(201).send({ message: "Notes created successfully" });
});

app.get("/notes", async (req, res) => {
  const notes = await NotesModel.find(); // get all data from DB in array[{}] if empty return []
  // const notes = await NotesModel.findOne({title:""}); // get one matching object {} if empty then null
  res.status(200).send({
    message: "Notes fetched successfully",
    notes: notes,
  });
});

app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;

  await NotesModel.findOneAndDelete({
    _id: id,
  });

  res.status(200).send({ message: "note delete successfully" });
});

app.patch("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const description = req.body.description;

  await NotesModel.findOneAndUpdate(
    {
      _id: id,
    },
    {
      description: description,
    },
  );

  res.status(200).send({ message: "note updated successfully" });
});

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});
