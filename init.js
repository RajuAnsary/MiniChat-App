const mongoose = require("mongoose");
const Chat = require("./models/chat.js");
main().then(()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp'); 
}
let allChats = [
    {
    from: "neha",
    to: "sachin",
    msg:"send me your exame sheets",
    created_at: new Date()
    },
    {
        from: "rohit",
        to: "mohit",
        msg:"hello how are you",
        created_at: new Date()
    },
    {
        from: "prity",
        to: "sanjay",
        msg:"call me later",
        created_at: new Date()
    },
    {
        from: "arjun",
        to: "kashis",
        msg:"come my home i'm free now",
        created_at: new Date()
    },


];
Chat.insertMany(allChats);
