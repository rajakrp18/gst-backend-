const {
  sequelize,
  CompanyProfile,
  Party,
  Item,
  Invoice,
  InvoiceItem,
  Expense,
  EWayBill,
} = require('../models');

async function seedDatabase() {
  try {
    await sequelize.sync({ force: true });
    console.log('[Seed] Database schema reset and synchronized successfully.');

    // 1. Company Profile
    const company = await CompanyProfile.create({
      companyName: 'Apex Enterprise Solutions Pvt. Ltd.',
      gstin: '27AAPFU0939F1ZV',
      pan: 'AAPFU0939F',
      address: '402, Pinnacle Horizon, Bandra-Kurla Complex, Mumbai, Maharashtra - 400051',
      state: 'Maharashtra',
      stateCode: '27',
      email: 'accounts@apexenterprise.in',
      phone: '+91 98200 12345',
      bankName: 'HDFC Bank Ltd.',
      accountNumber: '50200012345678',
      ifscCode: 'HDFC0000240',
      upiId: 'apexenterprise@hdfcbank',
    });

    // 2. Parties (Customers & Vendors)
    const party1 = await Party.create({
      legalName: 'TechCorp Systems India Ltd.',
      tradeName: 'TechCorp Enterprise',
      gstin: '27AAACT2727Q1Z5',
      pan: 'AAACT2727Q',
      partyType: 'CUSTOMER',
      email: 'billing@techcorp.in',
      phone: '+91 98111 22334',
      billingAddress: 'Unit 12, Mindspace Tech Park, Airoli, Navi Mumbai - 400708',
      shippingAddress: 'Unit 12, Mindspace Tech Park, Airoli, Navi Mumbai - 400708',
      state: 'Maharashtra',
      stateCode: '27',
      creditLimit: 1000000,
      outstandingBalance: 141600,
    });

    const party2 = await Party.create({
      legalName: 'BlueStar Cloud Services Ltd.',
      tradeName: 'BlueStar IT Solutions',
      gstin: '29AAACT8899Q1Z8',
      pan: 'AAACT8899Q',
      partyType: 'CUSTOMER',
      email: 'finance@bluestarcloud.in',
      phone: '+91 99000 88776',
      billingAddress: 'Tower 3, Prestige Embassy Park, Bengaluru, Karnataka - 560001',
      shippingAddress: 'Tower 3, Prestige Embassy Park, Bengaluru, Karnataka - 560001',
      state: 'Karnataka',
      stateCode: '29',
      creditLimit: 1500000,
      outstandingBalance: 236000,
    });

    const party3 = await Party.create({
      legalName: 'Rajesh Kumar Retail Network',
      tradeName: 'Rajesh Electronics & Appliances',
      gstin: '07AAACR1234F1Z9',
      pan: 'AAACR1234F',
      partyType: 'CUSTOMER',
      email: 'contact@rajeshelectronics.com',
      phone: '+91 98100 54321',
      billingAddress: 'Connaught Place Circle, New Delhi - 110001',
      shippingAddress: 'Connaught Place Circle, New Delhi - 110001',
      state: 'Delhi',
      stateCode: '07',
      creditLimit: 500000,
      outstandingBalance: 59000,
    });

    const party4 = await Party.create({
      legalName: 'Vanguard Industrial Suppliers Pvt. Ltd.',
      tradeName: 'Vanguard Hardware',
      gstin: '27AAACV9988P1Z3',
      pan: 'AAACV9988P',
      partyType: 'VENDOR',
      email: 'orders@vanguardsupply.in',
      phone: '+91 98333 44556',
      billingAddress: 'MIDC Industrial Area, Andheri East, Mumbai - 400093',
      shippingAddress: 'MIDC Industrial Area, Andheri East, Mumbai - 400093',
      state: 'Maharashtra',
      stateCode: '27',
      creditLimit: 800000,
      outstandingBalance: 0,
    });

    // 3. Items & Inventory
    const item1 = await Item.create({
      name: 'Enterprise Cloud Server Rack (32U)',
      sku: 'SRV-RACK-32U',
      hsnSacCode: '84715000',
      itemType: 'GOODS',
      description: 'High density enterprise server enclosure with PDUs and cooling fans',
      unit: 'PCS',
      sellingPrice: 120000,
      purchasePrice: 90000,
      taxRate: 18,
      stockQuantity: 45,
      lowStockAlert: 5,
    });

    const item2 = await Item.create({
      name: 'Annual DevOps & Cloud Consulting Services',
      sku: 'SVC-DEVOPS-ANN',
      hsnSacCode: '998311',
      itemType: 'SERVICE',
      description: '24x7 Dedicated SRE team SLA, Kubernetes architecture optimization',
      unit: 'HRS',
      sellingPrice: 5000,
      purchasePrice: 3000,
      taxRate: 18,
      stockQuantity: 1000,
      lowStockAlert: 50,
    });

    const item3 = await Item.create({
      name: 'Ultra-HD Smart Commercial Display (65 inch)',
      sku: 'DISP-UHD-65',
      hsnSacCode: '85285200',
      itemType: 'GOODS',
      description: '4K Commercial signage monitor with built-in presentation software',
      unit: 'PCS',
      sellingPrice: 50000,
      purchasePrice: 38000,
      taxRate: 28,
      stockQuantity: 28,
      lowStockAlert: 4,
    });

    const item4 = await Item.create({
      name: 'Ergonomic Executive Office Chair',
      sku: 'FURN-CHR-ERG',
      hsnSacCode: '94013000',
      itemType: 'GOODS',
      description: 'Mesh back lumbar support adjustable ergonomic chair',
      unit: 'PCS',
      sellingPrice: 12000,
      purchasePrice: 8500,
      taxRate: 12,
      stockQuantity: 65,
      lowStockAlert: 10,
    });

    // 4. Invoices
    // Invoice 1: Intra-State B2B (Maharashtra -> Maharashtra: CGST + SGST)
    const inv1 = await Invoice.create({
      invoiceNumber: 'INV-2026-0001',
      invoiceDate: '2026-07-01',
      dueDate: '2026-07-16',
      partyId: party1.id,
      supplyType: 'INTRA_STATE',
      placeOfSupply: '27 - Maharashtra',
      subtotal: 120000,
      discountTotal: 0,
      taxableAmount: 120000,
      cgstTotal: 10800,
      sgstTotal: 10800,
      igstTotal: 0,
      totalAmount: 141600,
      paidAmount: 0,
      balanceAmount: 141600,
      status: 'ISSUED',
      upiQrPayload:
        'upi://pay?pa=apexenterprise@hdfcbank&pn=Apex%20Enterprise%20Solutions%20Pvt.%20Ltd.&am=141600&cu=INR&tn=GST%20Invoice%20INV-2026-0001',
      notes: 'Thank you for your business. Payment due within 15 days.',
    });

    await InvoiceItem.create({
      invoiceId: inv1.id,
      description: item1.name,
      hsnSacCode: item1.hsnSacCode,
      quantity: 1,
      unit: item1.unit,
      rate: 120000,
      discountPercent: 0,
      taxRate: 18,
      cgstRate: 9,
      sgstRate: 9,
      igstRate: 0,
      cgstAmount: 10800,
      sgstAmount: 10800,
      igstAmount: 0,
      lineTotal: 141600,
      itemId: item1.id,
    });

    // Invoice 2: Inter-State B2B (Maharashtra -> Karnataka: IGST 18%)
    const inv2 = await Invoice.create({
      invoiceNumber: 'INV-2026-0002',
      invoiceDate: '2026-07-03',
      dueDate: '2026-07-18',
      partyId: party2.id,
      supplyType: 'INTER_STATE',
      placeOfSupply: '29 - Karnataka',
      subtotal: 200000,
      discountTotal: 0,
      taxableAmount: 200000,
      cgstTotal: 0,
      sgstTotal: 0,
      igstTotal: 36000,
      totalAmount: 236000,
      paidAmount: 236000,
      balanceAmount: 0,
      status: 'PAID',
      upiQrPayload:
        'upi://pay?pa=apexenterprise@hdfcbank&pn=Apex%20Enterprise%20Solutions%20Pvt.%20Ltd.&am=236000&cu=INR&tn=GST%20Invoice%20INV-2026-0002',
      notes: 'Paid in full via NEFT Transfer.',
    });

    await InvoiceItem.create({
      invoiceId: inv2.id,
      description: item2.name,
      hsnSacCode: item2.hsnSacCode,
      quantity: 40,
      unit: item2.unit,
      rate: 5000,
      discountPercent: 0,
      taxRate: 18,
      cgstRate: 0,
      sgstRate: 0,
      igstRate: 18,
      cgstAmount: 0,
      sgstAmount: 0,
      igstAmount: 36000,
      lineTotal: 236000,
      itemId: item2.id,
    });

    // Invoice 3: Inter-State B2B (Maharashtra -> Delhi: IGST 18%)
    const inv3 = await Invoice.create({
      invoiceNumber: 'INV-2026-0003',
      invoiceDate: '2026-07-05',
      dueDate: '2026-07-20',
      partyId: party3.id,
      supplyType: 'INTER_STATE',
      placeOfSupply: '07 - Delhi',
      subtotal: 50000,
      discountTotal: 0,
      taxableAmount: 50000,
      cgstTotal: 0,
      sgstTotal: 0,
      igstTotal: 9000,
      totalAmount: 59000,
      paidAmount: 0,
      balanceAmount: 59000,
      status: 'ISSUED',
      upiQrPayload:
        'upi://pay?pa=apexenterprise@hdfcbank&pn=Apex%20Enterprise%20Solutions%20Pvt.%20Ltd.&am=59000&cu=INR&tn=GST%20Invoice%20INV-2026-0003',
      notes: 'Thank you for choosing Apex Enterprise.',
    });

    await InvoiceItem.create({
      invoiceId: inv3.id,
      description: item3.name,
      hsnSacCode: item3.hsnSacCode,
      quantity: 1,
      unit: item3.unit,
      rate: 50000,
      discountPercent: 0,
      taxRate: 18,
      cgstRate: 0,
      sgstRate: 0,
      igstRate: 18,
      cgstAmount: 0,
      sgstAmount: 0,
      igstAmount: 9000,
      lineTotal: 59000,
      itemId: item3.id,
    });

    // 5. Expenses (for ITC calculation)
    await Expense.create({
      expenseNumber: 'EXP-2026-101',
      category: 'Server & Hosting Infrastructure',
      description: 'AWS Dedicated APAC Cloud Compute Instances (Monthly Invoice)',
      expenseDate: '2026-07-02',
      vendorName: 'Amazon Web Services India Private Limited',
      vendorGstin: '07AAACA4405B1Z9',
      amount: 85000,
      gstRate: 18,
      gstAmount: 15300,
      itcEligible: true,
      paymentMode: 'CORPORATE_CARD',
    });

    await Expense.create({
      expenseNumber: 'EXP-2026-102',
      category: 'Office Lease & Facilities',
      description: 'Commercial Office Space Maintenance & HVAC Services',
      expenseDate: '2026-07-04',
      vendorName: 'Pinnacle Facilities Management Ltd.',
      vendorGstin: '27AAACP7788R1Z1',
      amount: 45000,
      gstRate: 18,
      gstAmount: 8100,
      itcEligible: true,
      paymentMode: 'BANK_TRANSFER',
    });

    // 6. E-Way Bill for Invoice 1
    await EWayBill.create({
      ewayBillNumber: '312094857621',
      einvoiceIrn: 'IRN-20260701-44919028A7C',
      transporterName: 'Blue Dart Logistics Express',
      transporterId: '27AAACB0446L1Z4',
      vehicleNumber: 'MH-04-AB-9876',
      distanceKm: 85,
      validUntil: new Date('2026-07-08'),
      invoiceId: inv1.id,
      status: 'ACTIVE',
    });

    console.log('[Seed] Indian GST Demo Data populated successfully.');
  } catch (error) {
    console.error('[Seed] Error seeding database:', error);
  }
}

if (require.main === module) {
  seedDatabase().then(() => process.exit(0));
}

module.exports = seedDatabase;
