const admin = require('firebase-admin');
const db = admin.firestore();

// Get all leads
const getAllLeads = async (req, res) => {
  try {
    const leadsSnapshot = await db.collection('leads').get();
    const leads = [];
    leadsSnapshot.forEach(doc => {
      leads.push({ id: doc.id, ...doc.data() });
    });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single lead by ID
const getLeadById = async (req, res) => {
  try {
    const leadDoc = await db.collection('leads').doc(req.params.id).get();
    if (!leadDoc.exists) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    res.json({ id: leadDoc.id, ...leadDoc.data() });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new lead
const createLead = async (req, res) => {
  console.log('Received request to create lead:', req.body);
  try {
    const newLead = req.body;
    console.log('Adding document to Firestore...');
    const docRef = await db.collection('leads').add(newLead);
    console.log('Document written with ID: ', docRef.id);
    res.status(201).json({ id: docRef.id, ...newLead });
  } catch (error) {
    console.error('Error creating lead in Firestore:', error);
    res.status(400).json({ message: error.message });
  }
};

// Update a lead
const updateLead = async (req, res) => {
  try {
    const leadRef = db.collection('leads').doc(req.params.id);
    await leadRef.update(req.body);
    res.json({ message: 'Lead updated' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a lead
const deleteLead = async (req, res) => {
  try {
    await db.collection('leads').doc(req.params.id).delete();
    res.json({ message: 'Lead deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllLeads,
  getLeadById,
  createLead,
  updateLead,
  deleteLead
};
