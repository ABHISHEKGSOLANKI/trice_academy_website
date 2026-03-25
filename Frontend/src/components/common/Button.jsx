import { Link } from "react-router-dom";

const variants = {
  primary:
    "bg-teal-700 text-white shadow-lg shadow-teal-900/15 hover:bg-teal-800",
  secondary:
    "bg-white text-slate-900 border border-slate-200 hover:border-teal-200 hover:text-teal-800",
  ghost:
    "bg-transparent text-slate-700 hover:text-teal-800",
};

export default function Button({
  children,
  className = "",
  to,
  variant = "primary",
  ...props
}) {
  const shared =
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-200";
  const styles = `${shared} ${variants[variant] || variants.primary} ${className}`.trim();

  if (to) {
    return (
      <Link className={styles} to={to} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
