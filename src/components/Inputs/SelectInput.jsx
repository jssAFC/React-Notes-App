import React from "react";

const SelectInput = ({ label, name, value, onChange, options }) => {
  return (
    <div className="flex flex-col w-full">
      <label htmlFor={name} className="text-lg text-gray-700 mb-1">
        {label}
      </label>
      <select
        name={name}
        id="category"
        className="bg-cream-50 border border-gray-300 h-10 p-2 text-gray-900 rounded"
        value={value}
        onChange={onChange}
      >
        {options.map((option) => {
          return <option value={option.value} key={option.value}>{option.label}</option>;
        })}
      </select>
    </div>
  );
};

export default SelectInput;
