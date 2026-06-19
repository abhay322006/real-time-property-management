export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
}) {
  const styles = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white",

    danger:
      "bg-red-500 hover:bg-red-600 text-white",

    success:
      "bg-green-600 hover:bg-green-700 text-white",

    secondary:
      "bg-gray-200 hover:bg-gray-300 text-gray-800",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-5 py-3 rounded-xl font-semibold transition duration-300 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}