const normalizeFloat = (value: number, precision = 12) => {
    if (!Number.isFinite(value)) return value;
    return Number(value.toFixed(precision));
};

export const basicCalc = (a: number, op: string, b: number): number => {
    switch (op) {
        case "+":
            return normalizeFloat(a + b);
        case "-":
            return normalizeFloat(a - b);
        case "*":
            return normalizeFloat(a * b);
        case "/":
            return b === 0 ? NaN : normalizeFloat(a / b);
        default:
            return b;
    }
};