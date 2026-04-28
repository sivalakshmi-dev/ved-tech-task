// const express = require("express");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

// let contacts = [];

// app.post("/api/contact", (req, res) => {
//   contacts.push(req.body);
//   console.log("New Data:", req.body);
//   res.send("Saved");
// });

// app.get("/api/contact", (req, res) => {
//   res.json(contacts);
// });

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });



























const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(express.json());

let contacts = [];

app.post("/api/contact", async (req, res) => {
  contacts.push(req.body);

  const { name, email, message } = req.body;
  console.log("New Data:", req.body);

  try {
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "sivalakshmiinternz@gmail.com",
        pass: "mfls kjud ttaa houm"
      }
    });

    let mailOptions = {
      from: email,
      to: "sivalakshmiinternz@gmail.com",
      subject: "New Contact Form Submission",
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    };

    await transporter.sendMail(mailOptions);

    res.send("Saved & Email Sent");
  } catch (err) {
    console.log(err);
    res.send("Saved but Email Failed");
  }
});

app.get("/api/contact", (req, res) => {
  res.json(contacts);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});