const { Expense } = require('../models');

exports.getAllExpenses = async (req, res) => {
  try {
    const expenses = await Expense.findAll({
      order: [['expenseDate', 'DESC']],
    });
    res.json({ success: true, data: expenses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createExpense = async (req, res) => {
  try {
    const { amount, gstRate = 18, itcEligible = true, ...rest } = req.body;
    const numAmount = Number(amount);
    const gstAmount = Number(((numAmount * gstRate) / (100 + gstRate)).toFixed(2));

    const expense = await Expense.create({
      ...rest,
      amount: numAmount,
      gstRate,
      gstAmount,
      itcEligible,
    });

    res.status(201).json({ success: true, data: expense });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findByPk(req.params.id);
    if (!expense) return res.status(404).json({ success: false, message: 'Expense not found' });
    await expense.destroy();
    res.json({ success: true, message: 'Expense deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
