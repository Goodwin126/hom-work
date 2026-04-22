export default function Button({
  children,
  dataTestId,
  type = "button",
  onClick,
}) {
  const handleButtonClick = () => {
    console.log("Click");
    if (onClick) onClick();
  };

  return (
    <button type={type} onClick={handleButtonClick} data-testid={dataTestId}>
      {children}
    </button>
  );
}
