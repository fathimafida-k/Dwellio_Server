const Contact = require('./contactModel'); 
const Property = require('./propertyModel'); 

exports.sendMessageController = async (req, res) => {
  try {
    const { message ,contactInfo} = req.body;
    const propertyId = req.params.propertyId;
    const senderId = req.userId; 

    if (!message || !propertyId) {
      return res.status(400).json({ message: "Property ID and message required" });
    }

    
    const property = await Property.findById(propertyId);
    if (!property) return res.status(404).json({ message: "Property not found" });

    const receiverId = property.owner; 

    const newMessage = new Contact({
      propertyId,
      senderId,
      receiverId,
      message,
      contactInfo
    });

    await newMessage.save();
    res.status(200).json({ message: "Message sent successfully", data: newMessage });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getPropertyMessagesController = async (req, res) => {
  try {
    const propertyId = req.params.propertyId;
    const messages = await Contact.find({ propertyId })
      .populate("senderId", "name email profile")
      .populate("receiverId", "name email").populate("propertyId" ,"Pname")
      .sort({ createdAt: 1 }); 

    res.status(200).json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// 3️⃣ Get all conversations for a user
exports.getUserMessagesController = async (req, res) => {
  try {
    const userId = req.userId;

    const messages = await Contact.find({
      $or: [{ senderId: userId }, { receiverId: userId }],
    })
      .populate("senderId", "name email profile")
      .populate("receiverId", "name email").populate("propertyId" ,"Pname")
      .sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
