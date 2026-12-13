import type { ReactNode } from "react";

interface SectionProps {
  className?: string;
  children: ReactNode;
}

const Section = ({ className, children }: SectionProps) => {
  return (
    <div
      className={`${className} grid grid-cols-2 gap-y-5 gap-x-14 bg-white rounded-lg mb-4 p-3`}
    >
      {children}
    </div>
  );
};

export default Section;
