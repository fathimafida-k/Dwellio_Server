const jwt = require('jsonwebtoken')
const user = require('./userModel')
const bcrypt = require('bcrypt')
exports.registerUserController = async (req, res) => {
    const { name, email, password, role } = req.body;

    try {
   
        const existingUser = await user.findOne({ email });

        if (existingUser) {
            return res.status(400).json("Email already registered");
        }

   
        const encryptedPassword = await bcrypt.hash(password, 10);

        const newUser = new user({
            name,
            email,
            password: encryptedPassword,
            role
        });

        await newUser.save();

        res.status(200).json(newUser);

    } catch (err) {
        console.error(err);
        res.status(500).json("Internal Server Error");
    }
};

exports.loginUserController=async(req,res)=>{

    console.log(req.body);
    
    const {email,password} = req.body
    try{
     
    const existingUser = await user.findOne({email})
  
    if(existingUser){
        if(existingUser.isBlocked){
        res.status(403).json("Your account is blocked by the admin ")
      }
      const passwordMatch = await bcrypt.compare(password,existingUser.password)

   if(passwordMatch){
        const token = jwt.sign({userId:existingUser._id},process.env.JWT_PASSWORD)
       res.status(200).json({user:existingUser,token})
   }
   else{
    res.status(404).json("Incorrect email or password")
   }
    }
    else{
        res.status(404).json("Incorrect email or password")
    }
    }
    catch(err){
           res.status(401).json(err)
    }
}
exports.profileEditController=async(req,res)=>{
  const userId = req.userId
  const {name,email,password,profile} =req.body
  const uploadImage=req.file?req.file.filename:profile
  try{
    const updatedProfile = await user.findByIdAndUpdate({_id:userId},{name,email,password,profile:uploadImage},{new:true})
     res.status(200).json(updatedProfile)
  }
  catch(err){
     res.status(401).json(err)
    
  }
}

exports.getUsersController=async(req,res)=>{
   const searchdata  = req.query.search || ""
  try{
    const getUser = await user.find({email:{$regex:searchdata,$options:"i"}})
     res.status(200).json(getUser)
  }
  catch(err){
     res.status(401).json(err)
    
  }
}

exports.changePasswordController = async (req, res) => {
  const userId = req.userId; 
  console.log(req.body);
  const { currentPassword, newPassword } = req.body;
   try{
      const existingUser = await user.findById(userId)
     const passwordMatch = await bcrypt.compare(currentPassword,existingUser.password)

   if(passwordMatch){
            const newEncryptedPassword = await bcrypt.hash(newPassword,10)
           existingUser.password = newEncryptedPassword;
        await existingUser.save()

    res.status(200).json("Password changed successfully");
   }
   else{
    res.status(404).json("Doesn't match")
   }

   



   }
   catch(err){
    res.status(401).json(err)
   }
};

exports.blockUserController = async (req, res) => {
  const { id } = req.params;

  try {
    const updatedUser = await user.findByIdAndUpdate(
      id,
      { isBlocked: true },
      { new: true }
    );
    res.status(200).json({ message: "User blocked successfully", updatedUser });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};


exports.unblockUserController = async (req, res) => {
  const { id } = req.params;

  try {
    const updatedUser = await user.findByIdAndUpdate(
      id,
      { isBlocked: false },
      { new: true }
    );
    res.status(200).json({ updatedUser });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};

exports.addtoWishlist=async(req,res)=>{
    const userId = req.userId; 
  const {id} = req.params

  try {
    const WishlistedUser = await user.findById(userId);
    if (!WishlistedUser.wishlist.includes(id)) {
      WishlistedUser.wishlist.push(id);
      await WishlistedUser.save();
    }
    res.json(WishlistedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.removefromWishlist=async (req, res) => {
  const userId = req.userId;
  const propertyId = req.params.propertyId;

  try {
    const WishlistedUser = await user.findById(userId);
    WishlistedUser.wishlist = WishlistedUser.wishlist.filter(id => id.toString() !== propertyId);
    await WishlistedUser.save();
    res.json(WishlistedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


exports.getWishlist=async (req, res) => {
  const userId = req.userId;

  try {
    const getUser = await user.findById(userId).populate('wishlist');
    res.json(getUser)
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


