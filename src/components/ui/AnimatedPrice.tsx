interface AnimatedPriceProps {
  price: string;
}

export const AnimatedPrice = ({ price }: AnimatedPriceProps) => {
  const value = parseFloat(price.replace(",", "."));
  const formatted = new Intl.NumberFormat("cs-CZ", {
    style: "currency",
    currency: "EUR",
  }).format(value);

  return <>{formatted}</>;
};
