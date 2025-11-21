const Report = require('./reportModel');

exports.reportPropertyController = async (req, res) => {
 console.log("report controller");
 
    console.log("REQ BODY:", req.body);
  console.log("REQ PARAMS:", req.params);
  console.log("REQ USERID:", req.userId);
  const { reason } = req.body;
 const propertyId = req.params.id; 
  const  userId = req.userId
 


  try {
    const addedReport = new Report({propertyId,reason,reportedBy:userId});
    await addedReport.save();

    res.status(200).json(addedReport);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


exports.getAllReportController = async (req, res) => {
  try {
    const reports = await Report.find().populate('reportedBy', 'email').populate('propertyId','email')
            

    res.status(200).json(reports);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.deletereportController = async (req, res) => {

    try {
    const { id } = req.params;

     const deleteReports=await Report.findByIdAndDelete({_id:id})
    res.status(200).json(deleteReports)

 

 
  } catch (err) {
    res.status(401).json(err);
  }
};

