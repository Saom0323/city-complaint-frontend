import { useState } from "react";
import { FiSearch } from "react-icons/fi";

/** Searches on Enter or the button, and resets when the box is cleared. */
export function SearchBox({ value, placeholder, onSearch }) {
  const [text, setText] = useState(value);
  const [lastValue, setLastValue] = useState(value);
  if (value !== lastValue) {
    // The value changed from outside, for example with "Clear filters".
    setLastValue(value);
    setText(value);
  }

  return (
    <form
      role="search"
      className="join w-full"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(text.trim());
      }}
    >
      <input
        type="search"
        className="input join-item w-full"
        aria-label={placeholder}
        placeholder={placeholder}
        maxLength={100}
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          if (event.target.value === "" && value !== "") onSearch("");
        }}
      />
      <button type="submit" className="btn btn-primary join-item" aria-label="Search">
        <FiSearch aria-hidden />
      </button>
    </form>
  );
}

/** A small labelled select. `all` is the text of the option without a filter. */
export function FilterSelect({ label, value, options, all, onChange }) {
  return (
    <label className="block text-sm">
      {label}
      <select
        className="select mt-1 w-full"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {all && <option value="">{all}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Sorting by one field in one direction, saved as "field:direction". */
export function SortSelect({ params, options, update }) {
  return (
    <FilterSelect
      label="Sort by"
      value={`${params.sort_by}:${params.order}`}
      options={options}
      onChange={(value) => {
        const [sort_by, order] = value.split(":");
        update({ sort_by, order });
      }}
    />
  );
}
