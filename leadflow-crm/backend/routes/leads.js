const router = require('express').Router();
const leadController = require('../controllers/leadController');

// GET all leads
router.get('/', leadController.getAllLeads);

// GET a specific lead by ID
router.get('/:id', leadController.getLeadById);

// POST a new lead
router.post('/add', leadController.createLead);

// UPDATE a lead by ID
router.put('/update/:id', leadController.updateLead);

// DELETE a lead by ID
router.delete('/:id', leadController.deleteLead);

module.exports = router;
