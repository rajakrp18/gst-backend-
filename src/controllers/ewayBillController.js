const { EWayBill, Invoice, Party } = require('../models');

exports.generateEWayBill = async (req, res) => {
  try {
    const {
      invoiceId,
      transporterName = 'Blue Dart Express Ltd.',
      transporterId = '27AAACB0446L1Z4',
      vehicleNumber = 'MH-04-AB-9876',
      distanceKm = 120,
    } = req.body;

    const invoice = await Invoice.findByPk(invoiceId, {
      include: [{ model: Party, as: 'party' }],
    });

    if (!invoice) return res.status(404).json({ success: false, message: 'Invoice not found' });

    // Generate compliant 12-digit E-Way Bill number
    const ewayBillNumber = `3${Math.floor(10000000000 + Math.random() * 90000000000)}`;
    const einvoiceIrn = `IRN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const validDays = Math.max(1, Math.ceil(Number(distanceKm) / 200));
    const validUntil = new Date(Date.now() + validDays * 86400000);

    const ewayBill = await EWayBill.create({
      ewayBillNumber,
      einvoiceIrn,
      transporterName,
      transporterId,
      vehicleNumber,
      distanceKm: Number(distanceKm),
      validUntil,
      invoiceId: invoice.id,
      status: 'ACTIVE',
    });

    res.status(201).json({
      success: true,
      data: ewayBill,
      message: 'E-Way Bill & E-Invoice generated successfully with NIC simulated handshake.',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllEWayBills = async (req, res) => {
  try {
    const ewayBills = await EWayBill.findAll({
      include: [
        {
          model: Invoice,
          as: 'invoice',
          include: [{ model: Party, as: 'party' }],
        },
      ],
      order: [['generatedDate', 'DESC']],
    });
    res.json({ success: true, data: ewayBills });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
