import React from "react";

const InputField = ({
  type = "text",
  name,
  placeholder,
  value,
  onChange,
  options = [],
  rows = 3,
}) => {
  const commonStyle =
    "w-full px-5 py-4 rounded-2xl bg-black/5 text-gray-700 placeholder:text-gray-400 outline-none border border-transparent transition-all duration-300 shadow-[2px_2px_6px_#c5cad1,-2px_-2px_6px_#ffffff]";

  if (type === "select") {
    return (
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={commonStyle}
      >
        <option value="">{placeholder}</option>

        {options.map((item, index) => (
          <option key={index} value={item}>
            {item}
          </option>
        ))}
      </select>
    );
  }

  if (type === "textarea") {
    return (
      <textarea
        rows={rows}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`${commonStyle} resize-none`}
      />
    );
  }

  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`${commonStyle} `}
    />
  );
};

export default InputField;
