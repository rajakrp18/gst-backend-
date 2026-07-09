const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const partyController = require('../controllers/partyController');
const itemController = require('../controllers/itemController');
const invoiceController = require('../controllers/invoiceController');
const expenseController = require('../controllers/expenseController');
const ewayBillController = require('../controllers/ewayBillController');
const analyticsController = require('../controllers/analyticsController');

// Company Profile & Auth
router.get('/company', authController.getCompanyProfile);
router.put('/company', authController.updateCompanyProfile);

// Parties & GSTIN Lookup
router.get('/parties', partyController.getAllParties);
router.get('/parties/:id', partyController.getPartyById);
router.post('/parties', partyController.createParty);
router.put('/parties/:id', partyController.updateParty);
router.delete('/parties/:id', partyController.deleteParty);
router.get('/parties/lookup/:gstin', partyController.lookupGstin);

// Items & Inventory
router.get('/items', itemController.getAllItems);
router.get('/items/:id', itemController.getItemById);
router.post('/items', itemController.createItem);
router.put('/items/:id', itemController.updateItem);
router.delete('/items/:id', itemController.deleteItem);

// Invoices
router.get('/invoices', invoiceController.getAllInvoices);
router.get('/invoices/:id', invoiceController.getInvoiceById);
router.post('/invoices', invoiceController.createInvoice);
router.put('/invoices/:id/status', invoiceController.updateInvoiceStatus);

// Expenses
router.get('/expenses', expenseController.getAllExpenses);
router.post('/expenses', expenseController.createExpense);
router.delete('/expenses/:id', expenseController.deleteExpense);

// E-Way Bills
router.get('/ewaybills', ewayBillController.getAllEWayBills);
router.post('/ewaybills', ewayBillController.generateEWayBill);

// Analytics & GSTR Reports
router.get('/analytics/dashboard', analyticsController.getDashboardMetrics);
router.get('/analytics/gstr', analyticsController.getGstrSummary);

module.exports = router;
