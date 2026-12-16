const ActionButton = ({ variant, children }) => {
  const colorClass =
    variant === 'primary'
      ? 'bg-blue-600'
      : variant === 'danger'
        ? 'bg-red-600'
        : ''

  return (
    <button
      type="button"
      className={`rounded-lg px-4 py-2 font-bold text-white ${colorClass}`}
    >
      {children}
    </button>
  )
}

export default ActionButton