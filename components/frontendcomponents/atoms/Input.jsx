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
  placeholder = null,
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
  placeholder = null,
  required = false,
  error = "",
  maxLength = 14,
}) {
  const inputRef = useRef(null);
  const itiRef = useRef(null);

  const [isActive, setIsActive] = useState(() => extractNational(value) !== "");
  const [isValid, setIsValid] = useState(() => extractNational(value) !== "");

  // keep latest callbacks and value without re-initialising the plugin on every render
  const onChangeRef = useRef(onChange);
  const onBlurRef = useRef(onBlur);
  const valueRef = useRef(value);
  useEffect(() => {
    onChangeRef.current = onChange;
    onBlurRef.current = onBlur;
    valueRef.current = value;
  }, [onChange, onBlur, value]);

  const handleDomValidity = useCallback((e) => {
    const raw = (e.currentTarget?.value || "").replace(/\D/g, "");
    const valid = raw !== "";
    setIsValid(valid);
    setIsActive(valid);
  }, []);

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

      const updateValidity = () => {
        const valid = inputEl.value.replace(/\D/g, "") !== "";
        setIsValid(valid);
        setIsActive(valid);
        inputEl.classList.toggle("valid", valid);
      };

      const emit = (handler) => {
        const dialCode = iti.getSelectedCountryData()?.dialCode || "";
        const raw = inputEl.value.replace(/\D/g, "");
        const full = raw ? `+${dialCode}-${raw}` : "";
        const target = { name, id, value: full };
        if (handler) handler({ target, currentTarget: target });
      };

      const handleInput = () => {
        // only strip a dial code if the user pasted a full international number ("+91...")
        let raw = inputEl.value.replace(/\D/g, "");
        const dialCode = iti.getSelectedCountryData()?.dialCode || "";
        if (inputEl.value.trim().startsWith("+") && raw.startsWith(dialCode)) {
          raw = raw.slice(dialCode.length);
        }
        inputEl.value = raw;
        updateValidity();
        emit(onChangeRef.current);
      };

      const handleCountryChange = () => {
        try {
          const iso = iti.getSelectedCountryData()?.iso2;
          if (iso) localStorage.setItem("countryShortName", iso);
        } catch (_) {}
        emit(onChangeRef.current);
      };

      const handleFocus = () => updateValidity();

      const handleBlur = () => {
        updateValidity();
        emit(onBlurRef.current);
      };

      inputEl.addEventListener("input", handleInput);
      inputEl.addEventListener("countrychange", handleCountryChange);
      inputEl.addEventListener("focus", handleFocus);
      inputEl.addEventListener("blur", handleBlur);

      // push initial value (if any) into the field
      syncFromValue(inputEl, valueRef.current, iti);
      updateValidity();

      cleanup = () => {
        inputEl.removeEventListener("input", handleInput);
        inputEl.removeEventListener("countrychange", handleCountryChange);
        inputEl.removeEventListener("focus", handleFocus);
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
    const hasVal = extractNational(value) !== "";
    setIsActive(hasVal);
    setIsValid(hasVal);
  }, [value]);

  // toggle `.valid` directly on DOM so React never overwrites `iti__tel-input`
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.classList.toggle("valid", isValid);
    }
  }, [isValid]);

  return (
    <div className={`form-group ${isActive ? "active" : ""} ${classname}`}>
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
        onFocus={handleDomValidity}
        onInput={handleDomValidity}
        onBlur={handleDomValidity}
      />
      {label && <label htmlFor={id}>{label}</label>}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

function extractNational(value) {
  if (!value) return "";
  const str = String(value);
  if (str.includes("-")) {
    return str.split("-").slice(1).join("").replace(/\D/g, "");
  }
  return str.replace(/\D/g, "");
}

/* "+91-9876543210" -> "9876543210" shown in the field.
   Only touches the DOM when it actually differs, so typing is never interrupted. */
function syncFromValue(inputEl, value, iti) {
  const national = extractNational(value);
  if (inputEl.value.replace(/\D/g, "") === national) return;
  inputEl.value = national;

  // if a full number was passed in, also pick the matching country
  if (
    iti &&
    value &&
    String(value).startsWith("+") &&
    typeof iti.setNumber === "function"
  ) {
    iti.setNumber(String(value).replace("-", ""));
    inputEl.value = national;
  }
}
