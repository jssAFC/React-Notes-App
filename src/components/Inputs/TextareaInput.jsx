import React from "react";

const TextareaInput = ({ label, name, value, onChange}) => {
  return (
    <div className="flex flex-col w-full">
      <label htmlFor={name} className="text-lg text-gray-700 mb-1">
        {label}
      </label>
      <textarea
        name={name}
        id="description"
        className="bg-cream-50 border border-gray-300 p-2 text-gray-900 rounded min-h-[60px]"
        value={value}
        onChange={onChange}
      ></textarea>
    </div>
  );
};

export default TextareaInput;
