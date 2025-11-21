const Property = require('./propertyModel');

exports.addPropertyController = async (req, res) => {
  console.log("inside project controller");

  const userId = req.userId;
  const { Pname,description,contact,type,price,address, city,state,area,furnished,category} = req.body;

  const imageFilenames = req.files.map(file => file.filename) 

  try {
    const newProperty = new Property({ Pname,description,contact,type,price,address, city,state,category,area,furnished,images: imageFilenames,owner:userId
    });

    await newProperty.save();
    res.status(200).json(newProperty);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong while adding property." });
  }
}
exports.getAllPropertyController=async(req,res)=>{
  const searchdata  = req.query.search || ""
   
 
  try{
    const getAllProperties=await Property.find({city:{$regex:searchdata,$options:"i"}}).populate('owner', 'email')
    res.status(200).json(getAllProperties)
  }
  catch(err){
    res.status(401).json(err)
    
  }

}

exports.approvePropertyController = async (req, res) => {
  try {
    const { id } = req.params; 

    const updatedProperty = await Property.findByIdAndUpdate(
      {_id:id},
      { status: 'approved' },
      { new: true }
    );

  res.status(200).json( updatedProperty );
  } catch (err) {
    res.status(401).json(err);
  }
};


exports.rejectPropertyController = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedProperty = await Property.findByIdAndUpdate(
      id,
      { status: 'rejected' },
      { new: true }
    );

 

    res.status(200).json(updatedProperty );
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.getPropertybyIdController = async (req, res) => {
  try {
    const { id } = req.params;

     const getAllProperties=await Property.findOne({_id:id}).populate('owner', 'name')
    res.status(200).json(getAllProperties)

 

 
  } catch (err) {
    res.status(401).json(err);
  }
};

exports.deletePropertyController = async (req, res) => {
  try {
    const { id } = req.params;

     const deleteProperties=await Property.findByIdAndDelete({_id:id})
    res.status(200).json(deleteProperties)

 

 
  } catch (err) {
    res.status(401).json(err);
  }
};

exports.editPropertyController = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const {
      Pname, description, contact, type, price,
      address, city, state, area, furnished, category
    } = req.body;

    // 🔥 SAFELY READ oldImages (never crashes)
    let oldImages = [];
    try {
      if (req.body.oldImages) {
        if (Array.isArray(req.body.oldImages)) {
          oldImages = req.body.oldImages;
        } else {
          oldImages = JSON.parse(req.body.oldImages);
        }
      }
    } catch (e) {
      console.log("oldImages parse error:", e);
      oldImages = [];
    }

    const newImages = req.files ? req.files.map(f => f.filename) : [];

    const property = await Property.findById(id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    const updatedImages = [...oldImages, ...newImages];

    const updated = await Property.findByIdAndUpdate(
      id,
      {
        Pname,
        description,
        contact,
        type,
        price,
        address,
        city,
        state,
        area,
        category,
        furnished,
        images: updatedImages,
        owner: userId
      },
      { new: true }
    );

    return res.status(200).json(updated);

  } catch (err) {
    console.error("Edit error:", err);
    return res.status(500).json({ message: "Internal Server Error", error: err });
  }
};

;
exports.getHomePropertyController=async(req,res)=>{
  try{
    const landingProperty=await Property.find().sort({ _id: -1 }).limit(4); 
    res.status(200).json(landingProperty)
  }
  catch(err){
     res.status(401).json(err)

  }

}

exports.activatePropertyController = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedProperty = await Property.findByIdAndUpdate(
      id,
      { activity: 'active' },
      { new: true }
    );

 

    res.status(200).json(updatedProperty );
  } catch (err) {
    res.status(500).json(err);
  }
};
exports.deactivatePropertyController = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedProperty = await Property.findByIdAndUpdate(
      id,
      { activity: 'inactive' },
      { new: true }
    );

 

    res.status(200).json(updatedProperty );
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.WishlistControler = async (req, res) => {
  const {id} = req.params 
  try {
    const property = await Property.findById({_id:id});



      
    property.isWishlist = !property.isWishlist;

    await property.save();

    res.status(200).json(property);

  } catch (err) {
    res.status(401).json(err);
  }
};

exports.ViewsController = async (req, res) => {
  const {id} = req.params 


  try {
   const property = await Property.findById(id);
  property.Views += 1; 

    await property.save();

    res.status(200).json(property);

  } catch (err) {
    res.status(401).json(err);
  }
};

