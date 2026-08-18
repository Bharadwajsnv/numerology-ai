export function calculateLifePathNumber(dateOfBirth: string): number {
  const date = new Date(dateOfBirth);

  if (Number.isNaN(date.getTime())) {
    throw new Error("Invalid date of birth");
  }

  const day = date.getUTCDate();
  const month = date.getUTCMonth() + 1;
  const year = date.getUTCFullYear();

  const total = sumDigits(day) + sumDigits(month) + sumDigits(year);

  return reduceToSingleDigit(total);
}

function sumDigits(value: number): number {
  return value
    .toString()
    .split("")
    .reduce((sum, digit) => sum + Number(digit), 0);
}

function reduceToSingleDigit(value: number): number {
  while (value > 9) {
    value = sumDigits(value);
  }

  return value;
}