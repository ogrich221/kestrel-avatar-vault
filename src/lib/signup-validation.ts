export const MIN_SALARY = 250000;
export const MAX_SALARY = 1000000;

export function passwordsMatch(password: string, confirmation: string) {
  return password.length > 0 && password === confirmation;
}

export function normalizeSalary(value: number) {
  if (!Number.isFinite(value)) return MIN_SALARY;
  return Math.min(MAX_SALARY, Math.max(MIN_SALARY, value));
}
