// The rows of the obligations form and their rules.
import { MAX_AMOUNT } from '@features/setup/income/incomeRules.js';

export const MAX_NAME_LENGTH = 60;
export const DEFAULT_CADENCE = 'MONTHLY';

export const CADENCES = [
  { value: 'DAILY', label: 'Daily' },
  { value: 'WEEKLY', label: 'Weekly' },
  { value: 'MONTHLY', label: 'Monthly' },
];

export const SUGGESTIONS = ['Rent', 'Data / Airtime', 'Electricity', 'Streaming', 'Internet', 'Loan repayment', 'Insurance'];

let counter = 0;
const nextKey = () => `obligation-${++counter}`;

const toNumber = (text) => (text === '' || text === '.' ? NaN : Number(text));

export const snapshot = (row) => JSON.stringify([row.name.trim(), toNumber(row.amount), row.cadence]);

export function newRow(name = '') {
  return {
    key: nextKey(),
    id: null,
    name,
    amount: '',
    cadence: DEFAULT_CADENCE,
    active: true,
    preset: SUGGESTIONS.includes(name),
    saved: null,
  };
}

export function rowsFromObligations(list) {
  return list.map((item) => {
    const row = {
      key: nextKey(),
      id: item.id,
      name: item.name,
      amount: String(item.amount),
      cadence: item.cadence,
      active: item.active,
      preset: SUGGESTIONS.includes(item.name),
      saved: null,
    };
    return { ...row, saved: snapshot(row) };
  });
}

export function validateRows(rows) {
  const errors = {};
  rows.forEach((row) => {
    const problems = {};
    const amount = toNumber(row.amount);

    if (!row.name.trim()) problems.name = 'Give this bill a name.';

    if (Number.isNaN(amount)) problems.amount = 'Enter the amount.';
    else if (amount <= 0) problems.amount = 'Amount must be more than zero.';
    else if (amount >= MAX_AMOUNT) problems.amount = 'That amount is too large.';

    if (Object.keys(problems).length) errors[row.key] = problems;
  });
  return errors;
}

export const toBody = (row) => ({ name: row.name.trim(), amount: Number(row.amount), cadence: row.cadence });

export const toObligation = (row) => ({ id: row.id, ...toBody(row), active: row.active });
