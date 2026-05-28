const asyncHandler = require("express-async-handler");
const Message = require("../../models/chatModel/message");
const User = require("../../models/userModel/user");
const Chat = require("../../models/chatModel/chat");

const sendMessage = asyncHandler(async (req, res) => {
  const { content, chatId } = req.body;

  if (!content || !chatId) {
    res.status(400);
    console.log('Invalid data');
  }
  var newMessage = {
    sender: req.user._id,
    content: content,
    chat: chatId,
  }
  try {
    var message = await Message.create(newMessage);
    message = await message.populate("sender", "name pic");
    message = await message.populate("chat");
    message = await User.populate(message, {
      path: "chat.users",
      select: "name pic email",
    });

    await Chat.findByIdAndUpdate(chatId, { latestMessage: message });
    res.json(message);
  } catch (error) {
    res.status(400);
    throw new Error(error.message);
  }
});

const allMessage = asyncHandler(async (req, res) => {
  try {
    const messages = await Message.find({ chat: req.params.chatId })
      .populate("sender", "name pic email")
      .populate("chat");
    res.json(messages);
  } catch (error) {
    res.status(400);
    throw new Error(error.message);
  }
});

const deleteMessage = asyncHandler(async (req, res) => {
  const messageId = req.params.messageId;
  const userId = req.user._id;

  const message = await Message.findById(messageId);
  if (!message) {
    res.status(404);
    throw new Error("Message not found");
  }
  if (message.sender.toString() !== userId.toString()) {
    res.status(403);
    throw new Error("You can only delete your own messages");
  }
  await message.deleteOne();
  res.json({ success: true, message: "Message deleted" });
});

module.exports = {
  sendMessage,
  allMessage,
  deleteMessage
}