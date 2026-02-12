const getMonthRange = (month, year) => {
  const startOfMonth = new Date(year, month - 1, 1, 0, 0, 0);
  const endOfMonth = new Date(year, month, 0, 23, 59, 59);
  return { startOfMonth, endOfMonth };
};

module.exports = { getMonthRange };
