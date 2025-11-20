import React from 'react';
import './InputField.css';

const InputField = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  icon: Icon,
  ...props
}) => {
  return (
    <div className="input-field">
      {label && (
        <label className="input-field__label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <div className="input-field__wrapper">
        {Icon && <Icon size={20} className="input-field__icon" />}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="input-field__input"
          {...props}
        />
      </div>
    </div>
  );
};

export default InputField;