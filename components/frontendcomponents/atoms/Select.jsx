"use client";

import { useState, useRef, useEffect, useCallback } from "react";

export default function Select({
  classname = "",
  label,
  name,
  id,
  onChange,
  value,
  required = false,
  options = [],
}) {
  const hasLabel = Boolean(label);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  // Default: placeholder ("0") when there is a label, otherwise the first option
  const defaultValue = hasLabel ? "0" : options[0]?.value;

  const [selectedValue, setSelectedValue] = useState(
    value !== undefined && value !== "" ? value : defaultValue,
  );

  // Sync when the parent changes `value` (e.g. "Clear all")
  useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value === "" ? defaultValue : value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  // Selected option: match by value; with no label, fall back to the first option
  // (also covers options that load after the first render)
  const selected =
    options.find((opt) => opt.value === selectedValue) ||
    (hasLabel ? null : options[0] || null);

  const isValid = !!selected && selected.value !== "" && selected.value !== "0";

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = useCallback(
    (opt) => {
      setSelectedValue(opt.value);
      setIsOpen(false);
      onChange?.({ target: { name, value: opt.value } });
    },
    [name, onChange],
  );

  return (
    <div
      className={`form-group ${isValid ? "active" : ""} ${classname}`}
      ref={wrapperRef}
    >
      {/* Hidden native select */}
      <select
        name={name}
        id={id}
        value={selected ? selected.value : "0"}
        required={required}
        onChange={() => {}}
        className={isValid ? "valid" : ""}
      >
        {hasLabel && <option value="0">{label}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* Custom select UI */}
      <div
        className={`custom-select form-control ${isValid ? "valid" : ""} ${
          isOpen ? "open" : ""
        }`}
        tabIndex="0"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="current">{selected ? selected.label : label}</span>
        <ul className="list">
          {hasLabel && (
            <li
              data-value="0"
              className={`option ${!selected ? "selected focus" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                handleSelect({ value: "0", label });
              }}
            >
              {label}
            </li>
          )}
          {options.map((opt) => (
            <li
              key={opt.value}
              data-value={opt.value}
              className={`option ${
                selected?.value === opt.value ? "selected focus" : ""
              }`}
              onClick={(e) => {
                e.stopPropagation();
                handleSelect(opt);
              }}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      </div>

      {hasLabel && <label htmlFor={id}>{label}</label>}
    </div>
  );
}
