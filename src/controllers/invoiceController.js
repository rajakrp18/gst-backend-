const { Invoice, InvoiceItem, Party, Item, CompanyProfile, EWayBill, sequelize } = require('../models');

exports.getAllInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.findAll({
      include: [
        { model: Party, as: 'party' },
        { model: EWayBill, as: 'ewayBill' },
      ],
      order: [['invoiceDate', 'DESC'], ['id', 'DESC']],
    });
    res.json({ success: true, data: invoices });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id, {
      include: [
        { model: Party, as: 'party' },
        { model: InvoiceItem, as: 'items', include: [{ model: Item, as: 'itemDetails' }] },
        { model: EWayBill, as: 'ewayBill' },
      ],
    });
    if (!invoice) return res.status(404).json({ success: false, message: 'Invoice not found' });

    const company = await CompanyProfile.findOne();

    res.json({ success: true, data: { ...invoice.toJSON(), company } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createInvoice = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const {
      invoiceNumber,
      invoiceDate,
      dueDate,
      partyId,
      items = [],
      notes,
    } = req.body;

    const company = await CompanyProfile.findOne() || {
      stateCode: '27',
      upiId: 'apexenterprise@hdfcbank',
      companyName: 'Apex Enterprise Solutions Pvt. Ltd.',
    };

    const party = await Party.findByPk(partyId);
    if (!party) {
      await t.rollback();
      return res.status(404).json({ success: false, message: 'Party not found' });
    }

    const isIntraState = String(company.stateCode) === String(party.stateCode);
    const supplyType = isIntraState ? 'INTRA_STATE' : 'INTER_STATE';
    const placeOfSupply = `${party.stateCode} - ${party.state}`;

    let subtotal = 0;
    let discountTotal = 0;
    let taxableAmountTotal = 0;
    let cgstTotal = 0;
    let sgstTotal = 0;
    let igstTotal = 0;

    const computedItems = items.map((item) => {
      const quantity = Number(item.quantity) || 1;
      const rate = Number(item.rate) || 0;
      const discountPercent = Number(item.discountPercent) || 0;
      const taxRate = Number(item.taxRate) || 18;

      const grossAmount = quantity * rate;
      const discountAmount = (grossAmount * discountPercent) / 100;
      const taxableAmount = grossAmount - discountAmount;

      let cgstRate = 0;
      let sgstRate = 0;
      let igstRate = 0;
      let cgstAmount = 0;
      let sgstAmount = 0;
      let igstAmount = 0;

      if (isIntraState) {
        cgstRate = taxRate / 2;
        sgstRate = taxRate / 2;
        cgstAmount = (taxableAmount * cgstRate) / 100;
        sgstAmount = (taxableAmount * sgstRate) / 100;
      } else {
        igstRate = taxRate;
        igstAmount = (taxableAmount * igstRate) / 100;
      }

      const lineTotal = taxableAmount + cgstAmount + sgstAmount + igstAmount;

      subtotal += grossAmount;
      discountTotal += discountAmount;
      taxableAmountTotal += taxableAmount;
      cgstTotal += cgstAmount;
      sgstTotal += sgstAmount;
      igstTotal += igstAmount;

      return {
        description: item.description,
        hsnSacCode: item.hsnSacCode || '998311',
        quantity,
        unit: item.unit || 'PCS',
        rate,
        discountPercent,
        taxRate,
        cgstRate,
        sgstRate,
        igstRate,
        cgstAmount: Number(cgstAmount.toFixed(2)),
        sgstAmount: Number(sgstAmount.toFixed(2)),
        igstAmount: Number(igstAmount.toFixed(2)),
        lineTotal: Number(lineTotal.toFixed(2)),
        itemId: item.itemId || null,
      };
    });

    const totalAmount = Number(
      (taxableAmountTotal + cgstTotal + sgstTotal + igstTotal).toFixed(2)
    );

    // Generate UPI QR Payload string compliant with NPCI spec
    const upiQrPayload = `upi://pay?pa=${encodeURIComponent(
      company.upiId || 'apexenterprise@hdfcbank'
    )}&pn=${encodeURIComponent(company.companyName)}&am=${totalAmount}&cu=INR&tn=${encodeURIComponent(
      `GST Invoice ${invoiceNumber}`
    )}`;

    const invoice = await Invoice.create(
      {
        invoiceNumber,
        invoiceDate: invoiceDate || new Date(),
        dueDate: dueDate || new Date(Date.now() + 15 * 86400000),
        partyId,
        supplyType,
        placeOfSupply,
        subtotal: Number(subtotal.toFixed(2)),
        discountTotal: Number(discountTotal.toFixed(2)),
        taxableAmount: Number(taxableAmountTotal.toFixed(2)),
        cgstTotal: Number(cgstTotal.toFixed(2)),
        sgstTotal: Number(sgstTotal.toFixed(2)),
        igstTotal: Number(igstTotal.toFixed(2)),
        totalAmount,
        paidAmount: 0,
        balanceAmount: totalAmount,
        status: 'PENDING',
        upiQrPayload,
        notes: notes || 'Thank you for your business. Payment due within 15 days.',
      },
      { transaction: t }
    );

    for (const itemData of computedItems) {
      await InvoiceItem.create(
        {
          ...itemData,
          invoiceId: invoice.id,
        },
        { transaction: t }
      );
    }

    // Update outstanding balance on Party
    await party.update(
      {
        outstandingBalance: Number((party.outstandingBalance + totalAmount).toFixed(2)),
      },
      { transaction: t }
    );

    await t.commit();

    const createdInvoice = await Invoice.findByPk(invoice.id, {
      include: [
        { model: Party, as: 'party' },
        { model: InvoiceItem, as: 'items' },
      ],
    });

    res.status(201).json({ success: true, data: createdInvoice });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateInvoiceStatus = async (req, res) => {
  try {
    const { status, paidAmount } = req.body;
    const invoice = await Invoice.findByPk(req.params.id);
    if (!invoice) return res.status(404).json({ success: false, message: 'Invoice not found' });

    const updates = { status };
    if (paidAmount !== undefined) {
      updates.paidAmount = Number(paidAmount);
      updates.balanceAmount = Number((invoice.totalAmount - updates.paidAmount).toFixed(2));
      if (updates.balanceAmount <= 0) {
        updates.status = 'PAID';
      }
    }

    await invoice.update(updates);
    res.json({ success: true, data: invoice });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
