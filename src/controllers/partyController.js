const { Party, Invoice } = require('../models');

exports.getAllParties = async (req, res) => {
  try {
    const { type, search } = req.query;
    const where = {};
    if (type) where.partyType = type;
    const parties = await Party.findAll({
      where,
      order: [['createdAt', 'DESC']],
    });
    res.json({ success: true, data: parties });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getPartyById = async (req, res) => {
  try {
    const party = await Party.findByPk(req.params.id, {
      include: [{ model: Invoice, as: 'invoices' }],
    });
    if (!party) return res.status(404).json({ success: false, message: 'Party not found' });
    res.json({ success: true, data: party });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createParty = async (req, res) => {
  try {
    const party = await Party.create(req.body);
    res.status(201).json({ success: true, data: party });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateParty = async (req, res) => {
  try {
    const party = await Party.findByPk(req.params.id);
    if (!party) return res.status(404).json({ success: false, message: 'Party not found' });
    await party.update(req.body);
    res.json({ success: true, data: party });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteParty = async (req, res) => {
  try {
    const party = await Party.findByPk(req.params.id);
    if (!party) return res.status(404).json({ success: false, message: 'Party not found' });
    await party.destroy();
    res.json({ success: true, message: 'Party deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 1-Click GSTIN Lookup Simulator for Indian GSTINs
exports.lookupGstin = async (req, res) => {
  try {
    const { gstin } = req.params;
    const cleanGstin = gstin.trim().toUpperCase();

    // Map state code from first 2 digits
    const stateCodes = {
      '07': { state: 'Delhi', stateCode: '07' },
      '27': { state: 'Maharashtra', stateCode: '27' },
      '29': { state: 'Karnataka', stateCode: '29' },
      '24': { state: 'Gujarat', stateCode: '24' },
      '33': { state: 'Tamil Nadu', stateCode: '33' },
      '36': { state: 'Telangana', stateCode: '36' },
      '09': { state: 'Uttar Pradesh', stateCode: '09' },
      '19': { state: 'West Bengal', stateCode: '19' },
    };

    const prefix = cleanGstin.substring(0, 2);
    const stateInfo = stateCodes[prefix] || { state: 'Maharashtra', stateCode: '27' };
    const pan = cleanGstin.substring(2, 12) || 'ABCDE1234F';

    // Mock realistic company name based on GSTIN
    const mockCompanies = {
      '27AAACR5055K1Z8': 'Reliance Industries Limited',
      '29AAACT2727Q1Z5': 'TCS Global Enterprise Ltd.',
      '07AAACP1234A1Z9': 'Delhi Digital Logistics Pvt. Ltd.',
      '24AAACG8899L1Z1': 'Gujarat Industrial Supply Corp.',
      '33AAACH4455M1Z2': 'Chennai Tech Hardware India Ltd.',
    };

    const legalName =
      mockCompanies[cleanGstin] ||
      `Verified GST Enterprise (${cleanGstin.substring(2, 7)} Pvt. Ltd.)`;

    res.json({
      success: true,
      data: {
        gstin: cleanGstin,
        legalName,
        tradeName: legalName,
        pan,
        state: stateInfo.state,
        stateCode: stateInfo.stateCode,
        billingAddress: `Sector 4, Main Commercial Complex, ${stateInfo.state}`,
        shippingAddress: `Sector 4, Main Commercial Complex, ${stateInfo.state}`,
        status: 'Active - Verified Taxpayer',
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
