const Item = require('../models/Item');
const Application=require('../models/Application');
exports.getModels = async (req, res) => {
  try {
    const models = await Item.find({createdBy: req.user.id}).sort({ createdAt: -1 });
    res.json(models);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.createModel = async (req, res) => {
  try {
    const { jobsrole, description, location, salary, jobtype } = req.body;

    if (!jobsrole || !description || !location || !salary || !jobtype) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newModel = new Item({
      jobsrole,
      description,
      location,
      salary,
      jobtype,
      createdBy: req.user.id
    });

    const saved = await newModel.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.deletejob = async (req, res) => {
  try {
    const job = await Item.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user.id
    });
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json({ message: 'Job removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Item.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.jobprofile = async (req, res) => {
  try {
    const { name, bio, skills, experience} = req.body;

    if (!name || !bio || !skills || !experience) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newModel = new Item({
      name,
      bio,
      skills,
      experience,
      createdBy: req.user.id
    });

    const saved = await newModel.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.applyJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    const alreadyApplied = await Application.findOne({
      jobId,
      candidateId: req.user.id
    });

    if (alreadyApplied) {
      return res.status(400).json({ message: "Already applied" });
    }

    const application = await Application.create({
      jobId,
      candidateId: req.user.id
    });

    res.status(201).json(application);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      candidateId: req.user.id
    }).populate("jobId", "jobsrole");
    res.json(applications || []);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("jobId", "jobsrole")
      .populate("candidateId", "name email");

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getRecruiterApplications = async (req, res) => {
  try {
    const recruiterId = req.user.id;

    const applications = await Application.find()
      .populate({
        path: "jobId",
        match: { createdBy: recruiterId },
        select: "jobsrole createdBy",
      })
      .populate("candidateId", "name email");
    const filtered = applications.filter(app => app.jobId !== null);

    res.json(filtered);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getadminapplications=async(req,res)=>{
  try{
    const applications= await Application.find()
    .populate("jobId","jobsrole")
    .populate("candidateId","name email");
    res.json(applications);
  } catch(error){
    res.status(500).json({message: error.message});
  }
}