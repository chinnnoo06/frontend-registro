import { useCountUp } from '@/hooks/useCountUp';

type TCountUpProps = {
  value: number;
};

// Cifra que cuenta hasta su valor al aparecer.
export const CountUp = ({ value }: TCountUpProps) => <>{useCountUp(value)}</>;
