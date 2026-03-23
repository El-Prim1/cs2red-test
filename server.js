const express = require("express");
const path = require("path");
const app = express();
const port = process.env.port || 3000

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "test.html"));
});

app.post("/submit-answer", (req, res) => {
  let correctAnswer = 0;
  if (req.body.q1 === 'q1-q2') {
    correctAnswer++
  };

  if (req.body.q2 === 'q2-q3') {
    correctAnswer++
  };

  if (req.body.q3 === 'q3-q4') {
    correctAnswer++
  };

  if (req.body.q4 === 'q4-q1') {
    correctAnswer++
  };

  if (req.body.q5 === 'q5-q3') {
    correctAnswer++
  };

  if (req.body.q6 === 'q6-q3') {
    correctAnswer++
  };

  if (req.body.q7 === 'q7-q4') {
    correctAnswer++
  };

  if (req.body.q8 === 'q8-q2') {
    correctAnswer++
  };

  console.log(req.body)
  res.sendFile(path.join(__dirname, "verdict.html"))
});

app.listen(port, () => {
  console.log(`Server live on http://localhost:${port}`);
});
