/**
 * Value of a fixed monthly deposit, paid at the start of each month,
 * with interest compounded monthly at annualRate / 12.
 */
export function futureValue(monthly, annualRatePercent, years) {
  const months = years * 12;
  const rate = annualRatePercent / 100 / 12;
  if (rate === 0) return monthly * months;
  return monthly * (((1 + rate) ** months - 1) / rate) * (1 + rate);
}

export function summarise(monthly, annualRatePercent, years) {
  const total = futureValue(monthly, annualRatePercent, years);
  const deposited = monthly * 12 * years;
  return { deposited, growth: total - deposited, total };
}

/** Cumulative figures at the end of each year, from year 1 to `years`. */
export function yearlyBreakdown(monthly, annualRatePercent, years) {
  return Array.from({ length: years }, (_, index) => {
    const year = index + 1;
    return { year, ...summarise(monthly, annualRatePercent, year) };
  });
}

export function validate({ monthly, rate, years }) {
  const errors = {};
  if (!Number.isFinite(monthly) || monthly < 100 || monthly > 1000000) {
    errors.monthly = 'Enter an amount from ₹100 to ₹10,00,000.';
  }
  if (!Number.isFinite(rate) || rate < 0 || rate > 30) {
    errors.rate = 'Enter a rate from 0 to 30.';
  }
  if (!Number.isInteger(years) || years < 1 || years > 40) {
    errors.years = 'Enter whole years from 1 to 40.';
  }
  return errors;
}

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export const formatRupees = (amount) => rupees.format(amount);
