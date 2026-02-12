export const generateAdvice = ({
  budget,
  spent,
  totalSaved,
  categoryTotals,
}) => {
  const tips = [];

  if (spent > budget * 0.75)
    tips.push("You’re spending fast this month. Slow down.");

  if (categoryTotals.Shopping > budget * 0.4)
    tips.push("Shopping is high. Try reducing impulse buys.");

  if (totalSaved < budget * 0.2)
    tips.push("Try saving at least 20% of your budget.");

  if (tips.length === 0)
    tips.push("Great job! Your finances look balanced.");

  return tips;
};
