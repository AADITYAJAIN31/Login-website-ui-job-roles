const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getModels,createModel,deletejob,getAllJobs,applyJob,getMyApplications,getAllApplications,getRecruiterApplications,updateApplicationStatus,getadminapplications} = require('../controllers/modelcontroller');

router.get('/', auth, getModels);
router.post('/', auth, createModel);
router.delete('/:id', auth, deletejob);
router.get('/alljobs',auth, getAllJobs);
router.post("/apply", auth, applyJob);
router.get("/myapplications", auth, getMyApplications);
router.get("/allapplications", auth, getAllApplications);
router.get("/recruiter/applications", auth, getRecruiterApplications);
router.put("/applications/:id/status", auth, updateApplicationStatus);
router.get("/admin/applications",auth,getadminapplications);
module.exports=router;