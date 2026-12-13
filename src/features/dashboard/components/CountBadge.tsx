interface CountBadgeProps {
  count: number;
  className?: string;
}

const CountBadge = ({ count, className = "" }: CountBadgeProps) => {
  return (
    <span
      className={`inline-flex items-center justify-center text-[0.68rem] font-bold text-dark-brown rounded-full px-2 py-1 h-fit w-fit ${className}`}
    >
      {count} rows
    </span>
  );
};

export default CountBadge;
