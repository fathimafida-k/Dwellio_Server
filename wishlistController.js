// const Wishlist = require('./wishlistModel'); // rename the model

// exports.addToWishlist = async (req, res) => {
//   try {
//     const userId = req.userId; 
//     const propertyId = req.params.propertyId;

//     const exists = await Wishlist.findOne({ userId, propertyId });
//     if (exists) return res.status(400).json({ message: "Already in wishlist" });

//     const newWish = new Wishlist({ userId, propertyId });
//     await newWish.save();

//     res.status(200).json({ message: "Added to wishlist", data: newWish });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// exports.removeFromWishlist = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const propertyId = req.params.propertyId;

//     await Wishlist.findOneAndDelete({ userId, propertyId });

//     res.status(200).json({ message: "Removed from wishlist" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// exports.getWishlist = async (req, res) => {
//   try {
//     const userId = req.userId;

//     const userWishlist = await Wishlist.find({ userId }).populate("propertyId"); // ✅ renamed variable
//     res.status(200).json(userWishlist);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };
