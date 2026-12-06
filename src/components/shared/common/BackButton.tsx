import type { RoutePath } from "@/lib/constants";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

interface BackButtonProps {
  to?: RoutePath;
  label?: string;
  replace?: boolean;
  className?: string;
  onClick?: () => void;
}

const baseClassName =
  "inline-flex items-center gap-1 text-sm text-dark-brown/60 hover:text-dark-brown transition-colors";

const BackButton = ({
  to,
  label,
  replace = false,
  className,
  onClick,
}: BackButtonProps) => {
  const content = (
    <>
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      {label}
    </>
  );

  if (!to) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${baseClassName} ${className}`}
        aria-label="Go back"
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      to={to}
      replace={replace}
      className={`${baseClassName} ${className}`}
      aria-label="Go back"
    >
      {content}
    </Link>
  );
};

export default BackButton;
