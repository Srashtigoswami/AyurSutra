import React from 'react';
import './FormField.css';

export default function FormField({
  label,
  id,
  name,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  disabled = false,
  options = [], // For select inputs
  rows = 3, // For textarea
  children,
  className = '',
  helperText,
}) {
  const inputId = id || name;

  const renderInput = () => {
    if (children) return children;

    if (type === 'select') {
      return (
        <select
          id={inputId}
          name={name}
          value={value || ''}
          onChange={onChange}
          disabled={disabled}
          className={`form-input ${error ? 'has-error' : ''}`}
        >
          {options.map((opt) => {
            const optVal = typeof opt === 'object' ? opt.value : opt;
            const optLabel = typeof opt === 'object' ? opt.label : opt;
            return (
              <option key={optVal} value={optVal}>
                {optLabel}
              </option>
            );
          })}
        </select>
      );
    }

    if (type === 'textarea') {
      return (
        <textarea
          id={inputId}
          name={name}
          value={value || ''}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          rows={rows}
          className={`form-input form-textarea ${error ? 'has-error' : ''}`}
        />
      );
    }

    return (
      <input
        type={type}
        id={inputId}
        name={name}
        value={value ?? ''}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`form-input ${error ? 'has-error' : ''}`}
      />
    );
  };

  return (
    <div className={`form-field ${className}`}>
      {label && (
        <label htmlFor={inputId} className="form-label">
          {label}
          {required && <span className="form-required">*</span>}
        </label>
      )}
      {renderInput()}
      {helperText && !error && <span className="form-helper">{helperText}</span>}
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}
