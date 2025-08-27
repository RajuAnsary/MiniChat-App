
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const chatRoutes = require("./routes/chatRoutes");

app.set("views", path.join(__dirname, "views/chats"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// ✅ MongoDB connect
main()
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

// ✅ Routes use
app.use("/chats", chatRoutes);

app.get("/", (req, res) => {
  res.send("Root is working ✅");
});

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
