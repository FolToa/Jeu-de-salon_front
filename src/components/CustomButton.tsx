export default function CustomButton({
    label,
    backgroundColor = "#007bff",
    textColor = "#ffffff",
    disabled = false,
    onClick
}) {
    return (
        <button 
            className="custom-button"
            style={{
                backgroundColor: backgroundColor,
                color: textColor,
            }}
            onClick={onClick}
            disabled={disabled}
        >
            {label}
        </button>
    )
}