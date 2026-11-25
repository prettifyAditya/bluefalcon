"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import "intl-tel-input/styles";

/* ---------------------------------------------------------------
   Public component: picks the right input based on `type`.
   (Split in two so hooks are never called conditionally.)
---------------------------------------------------------------- */
export default function Input(props) {
  return props.type === "tel" ? (
    <TelInput {...props} />
  ) : (
    <TextInput {...props} />
  );
}

/* ---------------------------------------------------------------
   Default text / email / password / etc.  (your original logic)
---------------------------------------------------------------- */
function TextInput({
  classname = "",
  label,
  type = "text",
  name,
  id,
  onChange,
  value = "",
  placeholder = "",
  required = false,
  error = "",
}) {
  const [isActive, setIsActive] = useState(!!value);
  const [isValid, setIsValid] = useState(!!value);

  useEffect(() => {
    setIsActive(!!value);
    setIsValid(!!value);
  }, [value]);

  const handleForm = useCallback(
    (e) => {
      const val = e.target.value;
      const valid = val !== "";
      setIsValid(valid);
      setIsActive(valid);
      if (onChange) onChange(e);
    },
    [onChange],
  );

  return (
    <div className={`form-group ${isActive ? "active" : ""}  ${classname}`}>
      <input
        type={type}
        name={name}
        id={id}
        value={value}
        placeholder={placeholder}
        required={required}
        className={`form-control ${isValid ? "valid" : ""}`}
        onFocus={handleForm}
        onInput={handleForm}
        onChange={handleForm}
        onBlur={handleForm}
      />
      <label htmlFor={id}>{label}</label>
      {error && <div className="error">{error}</div>}
    </div>
  );
}

/* ---------------------------------------------------------------
   type="tel": intl-tel-input with country dropdown.

   `value`    : full number as "+91-9876543210" (or "" when empty)
   `onChange` : called with { target: { name, value } } where value
                is the full "+<dialCode>-<digits>" string, so the
                parent handler can stay the same as for other inputs.
   `onBlur`   : optional, called with the same shape (handy for
                "touched" tracking in the parent form).
---------------------------------------------------------------- */
function TelInput({
  classname = "",
  label,
  name = "phone",
  id = "phone",
  onChange,
  onBlur,
  value = "",
  placeholder = "",
  required = false,
  error = "",
  maxLength = 14,
}) {
  const inputRef = useRef(null);
  const itiRef = useRef(null);

  // keep latest callbacks without re-initialising the plugin on every render
  const onChangeRef = useRef(onChange);
  const onBlurRef = useRef(onBlur);
  useEffect(() => {
    onChangeRef.current = onChange;
    onBlurRef.current = onBlur;
  }, [onChange, onBlur]);

  // ---- init plugin once ----
  useEffect(() => {
    const inputEl = inputRef.current;
    if (!inputEl) return;

    let cancelled = false;
    let cleanup = () => {};

    // dynamic import: the library touches `window`, which breaks SSR in Next.js
    import("intl-tel-input").then((mod) => {
      if (cancelled) return;
      const intlTelInput = mod.default || mod;

      let lastCountry = "in";
      try {
        lastCountry = localStorage.getItem("countryShortName") || "in";
      } catch (_) {}

      const iti = intlTelInput(inputEl, {
        initialCountry: lastCountry,
        separateDialCode: true,
        nationalMode: false,
        autoPlaceholder: "polite",
        loadUtils: () => import("intl-tel-input/utils"),
      });
      itiRef.current = iti;

      const emit = (handler) => {
        const dialCode = iti.getSelectedCountryData()?.dialCode || "";
        const raw = inputEl.value.replace(/\D/g, "");
        const full = raw ? `+${dialCode}-${raw}` : "";
        if (handler) handler({ target: { name, id, value: full } });
      };

      const handleInput = () => {
        // only strip a dial code if the user pasted a full international number ("+91...")
        let raw = inputEl.value.replace(/\D/g, "");
        const dialCode = iti.getSelectedCountryData()?.dialCode || "";
        if (inputEl.value.trim().startsWith("+") && raw.startsWith(dialCode)) {
          raw = raw.slice(dialCode.length);
        }
        inputEl.value = raw;
        emit(onChangeRef.current);
      };

      const handleCountryChange = () => {
        try {
          const iso = iti.getSelectedCountryData()?.iso2;
          if (iso) localStorage.setItem("countryShortName", iso);
        } catch (_) {}
        emit(onChangeRef.current);
      };

      const handleBlur = () => emit(onBlurRef.current);

      inputEl.addEventListener("input", handleInput);
      inputEl.addEventListener("countrychange", handleCountryChange);
      inputEl.addEventListener("blur", handleBlur);

      // push initial value (if any) into the field
      syncFromValue(inputEl, value);

      cleanup = () => {
        inputEl.removeEventListener("input", handleInput);
        inputEl.removeEventListener("countrychange", handleCountryChange);
        inputEl.removeEventListener("blur", handleBlur);
        iti.destroy();
        itiRef.current = null;
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- keep field in sync when parent changes `value` (reset, prefill, etc.) ----
  useEffect(() => {
    if (inputRef.current)
      syncFromValue(inputRef.current, value, itiRef.current);
  }, [value]);

  return (
    // always "active": the dial code is always visible, so the label must stay floated
    <div className={`form-group active ${classname}`}>
      <input
        type="tel"
        ref={inputRef}
        name={name}
        id={id}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        className="form-control"
        defaultValue=""
      />
      {label && <label htmlFor={id}>{label}</label>}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

/* "+91-9876543210" -> "9876543210" shown in the field.
   Only touches the DOM when it actually differs, so typing is never interrupted. */
function syncFromValue(inputEl, value, iti) {
  const national = value ? String(value).split("-").slice(1).join("") : "";
  if (inputEl.value.replace(/\D/g, "") === national) return;
  inputEl.value = national;

  // if a full number was passed in, also pick the matching country
  if (
    iti &&
    value &&
    value.startsWith("+") &&
    typeof iti.setNumber === "function"
  ) {
    iti.setNumber(String(value).replace("-", ""));
    inputEl.value = national;
  }
}
