import { useState } from "react";

type CustomDropdownProps<T> = {
  items: T[];
  onSelect: (item: T) => void;
  renderItem?: (item: T) => React.ReactNode;
  placeholder?: string;
};

export function CustomDropdown<T>({
  items,
  onSelect,
  renderItem,
  placeholder = "Choisir",
}: CustomDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<T | null>(null);

  return (
    <div style={{ position: "relative" }}>
      <button onClick={() => setOpen(!open)}>
        {selected
          ? renderItem?.(selected) ?? String(selected)
          : placeholder}
      </button>

      {open && (
        <ul style={{ border: "1px solid #ccc" }}>
          {items.map((item, index) => (
            <li
              key={index}
              onClick={() => {
                setSelected(item);
                onSelect(item);
                setOpen(false);
              }}
              style={{ cursor: "pointer", padding: 8 }}
            >
              {renderItem?.(item) ?? String(item)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
