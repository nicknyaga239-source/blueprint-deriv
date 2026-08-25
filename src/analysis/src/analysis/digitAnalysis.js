export function getLastDigit(price) {
  const text = String(price);

  const digits = text.replace(/\D/g, "");

  if (!digits) return null;

  return Number(digits[digits.length - 1]);
}

export function analyzeDigits(ticks) {
  const digits = ticks
    .map((tick) => getLastDigit(tick.price))
    .filter((digit) => digit !== null);

  const total = digits.length;

  if (total === 0) {
    return {
      total: 0,
      frequencies: Array(10).fill(0),
      percentages: Array(10).fill(0),
      even: 0,
      odd: 0,
      over4: 0,
      under5: 0,
      currentEvenRun: 0,
      currentOddRun: 0,
      currentOverRun: 0,
      currentUnderRun: 0
    };
  }

  const frequencies = Array(10).fill(0);

  digits.forEach((digit) => {
    frequencies[digit]++;
  });

  const percentages = frequencies.map(
    (count) => (count / total) * 100
  );

  let currentEvenRun = 0;
  let currentOddRun = 0;
  let currentOverRun = 0;
  let currentUnderRun = 0;

  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] % 2 === 0 && currentOddRun === 0) {
      currentEvenRun++;
    } else {
      break;
    }
  }

  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] % 2 !== 0 && currentEvenRun === 0) {
      currentOddRun++;
    } else {
      break;
    }
  }

  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] > 4 && currentUnderRun === 0) {
      currentOverRun++;
    } else {
      break;
    }
  }

  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 5 && currentOverRun === 0) {
      currentUnderRun++;
    } else {
      break;
    }
  }

  const evenCount = digits.filter((d) => d % 2 === 0).length;
  const oddCount = total - evenCount;

  const over4Count = digits.filter((d) => d > 4).length;
  const under5Count = total - over4Count;

  return {
    total,
    frequencies,
    percentages,

    even: (evenCount / total) * 100,
    odd: (oddCount / total) * 100,

    over4: (over4Count / total) * 100,
    under5: (under5Count / total) * 100,

    currentEvenRun,
    currentOddRun,

    currentOverRun,
    currentUnderRun
  };
}
