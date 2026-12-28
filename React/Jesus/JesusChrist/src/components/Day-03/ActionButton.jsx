const ActionButton = ({ variant, children }) => {
  const colorClass =
    variant === "primary"
      ? "bg-blue-600 hover:bg-blue-700"
      : variant === "danger"
        ? "bg-red-600 hover:bg-red-700"
        : "bg-slate-600 hover:bg-slate-700";

  return (
    <button
      type="button"
      className={`rounded-lg px-4 py-2 font-bold text-white transition ${colorClass}`}
    >
      {children}
    </button>
  );
};

export default ActionButton;
