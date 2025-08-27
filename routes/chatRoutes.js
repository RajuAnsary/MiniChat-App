const express = require("express");
const router = express.Router();
const Chat = require("../models/chat.js");

// ✅ show all chats
router.get("/", async (req, res, next) => {
  try {
    let chats = await Chat.find();
    res.render("index.ejs", { chats });
  } catch (err) {
    next(err);
  }
});

// ✅ new cahts 
router.get("/new", (req, res) => {
  res.render("new.ejs");
});

// ✅ create new chat
router.post("/", async (req, res, next) => {
  try {
    let { from, to, msg } = req.body;
    let newChat = new Chat({ from, to, msg });
    await newChat.save();
    res.redirect("/chats");
  } catch (err) {
    next(err);
  }
});

// ✅ edit 
router.get("/:id/edit", async (req, res, next) => {
  try {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    if (!chat) {
      return res.status(404).send("Chat not found");
    }
    res.render("edit.ejs", { chat });
  } catch (err) {
    next(err);
  }
});

// ✅update chat
router.put("/:id", async (req, res, next) => {
  try {
    let { id } = req.params;
    let { msg: newMsg } = req.body;
    let updatedChat = await Chat.findByIdAndUpdate(
      id,
      { msg: newMsg },
      { runValidators: true, new: true }
    );
    console.log("Updated:", updatedChat);
    res.redirect("/chats");
  } catch (err) {
    next(err);
  }
});

// ✅delete caht
router.delete("/:id", async (req, res, next) => {
  try {
    let { id } = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log("Deleted:", deletedChat);
    res.redirect("/chats");
  } catch (err) {
    next(err);
  }
});

module.exports = router;
