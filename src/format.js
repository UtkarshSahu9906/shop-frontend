const formatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

export const money = (amount) => formatter.format(amount);
