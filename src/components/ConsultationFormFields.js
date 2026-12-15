import React from "react";

/**
 * Shared accessible form controls for the consultation-style modals
 * (FreeConsultationModal, TeamConsultationModal).
 * Each control wires label/htmlFor, aria-invalid and aria-describedby to an inline error.
 */

const LABEL_CLASS =
  "block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1";

const CONTROL_CLASS =
  "w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:border-[#024430] focus:ring-2 focus:ring-[#E0F1F4] outline-none text-slate-900 text-sm transition-all min-h-[44px]";

function controlClass(error, extra = "") {
  return `${CONTROL_CLASS} ${error ? "border-rose-400" : "border-slate-300"} ${extra}`.trim();
}

function FieldShell({ id, label, labelIcon, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className={`${LABEL_CLASS} ${labelIcon ? "flex items-center gap-1" : ""}`}>
        {labelIcon}
        <span>
          {label}
          {required ? " *" : ""}
        </span>
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function a11yProps(id, error, required) {
  return {
    id,
    required,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}

export function TextField({ id, label, labelIcon, error, inputRef, required, ...props }) {
  return (
    <FieldShell id={id} label={label} labelIcon={labelIcon} required={required} error={error}>
      <input
        ref={inputRef}
        {...a11yProps(id, error, required)}
        className={controlClass(error, props.type === "date" ? "bg-white" : "")}
        {...props}
      />
    </FieldShell>
  );
}

export function SelectField({ id, label, error, required, options, ...props }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error}>
      <select
        {...a11yProps(id, error, required)}
        className={controlClass(error, "bg-white")}
        {...props}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

export function TextAreaField({ id, label, error, required, ...props }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error}>
      <textarea
        {...a11yProps(id, error, required)}
        className={controlClass(error, "resize-none")}
        {...props}
      />
    </FieldShell>
  );
}
