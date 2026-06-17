export const formatPlanRange = (plan) => {
  const mx = Number(plan.max_amount);
  if (mx > 1e8) return `$${Number(plan.min_amount).toLocaleString()}+`;
  return `$${Number(plan.min_amount).toLocaleString()} – $${mx.toLocaleString()}`;
};
