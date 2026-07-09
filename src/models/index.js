const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CompanyProfile = sequelize.define('CompanyProfile', {
  companyName: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Apex Enterprise Solutions Pvt. Ltd.',
  },
  gstin: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: '27AAPFU0939F1ZV',
  },
  pan: {
    type: DataTypes.STRING,
    defaultValue: 'AAPFU0939F',
  },
  address: {
    type: DataTypes.TEXT,
    defaultValue: '402, Pinnacle Horizon, Bandra-Kurla Complex, Mumbai, Maharashtra - 400051',
  },
  state: {
    type: DataTypes.STRING,
    defaultValue: 'Maharashtra',
  },
  stateCode: {
    type: DataTypes.STRING,
    defaultValue: '27',
  },
  email: {
    type: DataTypes.STRING,
    defaultValue: 'accounts@apexenterprise.in',
  },
  phone: {
    type: DataTypes.STRING,
    defaultValue: '+91 98200 12345',
  },
  bankName: {
    type: DataTypes.STRING,
    defaultValue: 'HDFC Bank Ltd.',
  },
  accountNumber: {
    type: DataTypes.STRING,
    defaultValue: '50200012345678',
  },
  ifscCode: {
    type: DataTypes.STRING,
    defaultValue: 'HDFC0000240',
  },
  upiId: {
    type: DataTypes.STRING,
    defaultValue: 'apexenterprise@hdfcbank',
  },
});

const Party = sequelize.define('Party', {
  legalName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  tradeName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  gstin: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  pan: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  partyType: {
    type: DataTypes.ENUM('CUSTOMER', 'VENDOR', 'BOTH'),
    defaultValue: 'CUSTOMER',
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  billingAddress: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  shippingAddress: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  state: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Maharashtra',
  },
  stateCode: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: '27',
  },
  creditLimit: {
    type: DataTypes.FLOAT,
    defaultValue: 500000,
  },
  outstandingBalance: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
});

const Item = sequelize.define('Item', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  sku: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  hsnSacCode: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  itemType: {
    type: DataTypes.ENUM('GOODS', 'SERVICE'),
    defaultValue: 'GOODS',
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  unit: {
    type: DataTypes.STRING,
    defaultValue: 'PCS',
  },
  sellingPrice: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0,
  },
  purchasePrice: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0,
  },
  taxRate: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 18,
  },
  cessRate: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  stockQuantity: {
    type: DataTypes.FLOAT,
    defaultValue: 100,
  },
  lowStockAlert: {
    type: DataTypes.FLOAT,
    defaultValue: 10,
  },
});

const Invoice = sequelize.define('Invoice', {
  invoiceNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  invoiceDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  dueDate: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  supplyType: {
    type: DataTypes.STRING, // 'INTRA_STATE' or 'INTER_STATE'
    allowNull: false,
    defaultValue: 'INTRA_STATE',
  },
  placeOfSupply: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: '27 - Maharashtra',
  },
  subtotal: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  discountTotal: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  taxableAmount: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  cgstTotal: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  sgstTotal: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  igstTotal: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  totalAmount: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  paidAmount: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  balanceAmount: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  status: {
    type: DataTypes.STRING, // 'PAID', 'PENDING', 'OVERDUE', 'DRAFT'
    defaultValue: 'PENDING',
  },
  upiQrPayload: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
});

const InvoiceItem = sequelize.define('InvoiceItem', {
  description: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  hsnSacCode: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  quantity: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 1,
  },
  unit: {
    type: DataTypes.STRING,
    defaultValue: 'PCS',
  },
  rate: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  discountPercent: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  taxRate: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 18,
  },
  cgstRate: {
    type: DataTypes.FLOAT,
    defaultValue: 9,
  },
  sgstRate: {
    type: DataTypes.FLOAT,
    defaultValue: 9,
  },
  igstRate: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  cgstAmount: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  sgstAmount: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  igstAmount: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  lineTotal: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
});

const Expense = sequelize.define('Expense', {
  expenseNumber: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  expenseDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  vendorName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  vendorGstin: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  amount: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  gstRate: {
    type: DataTypes.FLOAT,
    defaultValue: 18,
  },
  gstAmount: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  itcEligible: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  paymentMode: {
    type: DataTypes.STRING,
    defaultValue: 'BANK_TRANSFER',
  },
});

const EWayBill = sequelize.define('EWayBill', {
  ewayBillNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  einvoiceIrn: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  generatedDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  validUntil: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  transporterName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  transporterId: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  vehicleNumber: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  distanceKm: {
    type: DataTypes.INTEGER,
    defaultValue: 50,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'ACTIVE',
  },
});

// Relationships
Party.hasMany(Invoice, { foreignKey: 'partyId', as: 'invoices' });
Invoice.belongsTo(Party, { foreignKey: 'partyId', as: 'party' });

Invoice.hasMany(InvoiceItem, { foreignKey: 'invoiceId', as: 'items', onDelete: 'CASCADE' });
InvoiceItem.belongsTo(Invoice, { foreignKey: 'invoiceId' });

Item.hasMany(InvoiceItem, { foreignKey: 'itemId', as: 'invoiceItems' });
InvoiceItem.belongsTo(Item, { foreignKey: 'itemId', as: 'itemDetails' });

Invoice.hasOne(EWayBill, { foreignKey: 'invoiceId', as: 'ewayBill' });
EWayBill.belongsTo(Invoice, { foreignKey: 'invoiceId', as: 'invoice' });

module.exports = {
  sequelize,
  CompanyProfile,
  Party,
  Item,
  Invoice,
  InvoiceItem,
  Expense,
  EWayBill,
};
