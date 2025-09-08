import React from "react";

const TextInput = ({label,name,value,handleChange,required=false}) => {
  return (
    <div className="flex flex-col w-full">
      <label htmlFor={name} className="text-lg text-gray-700 mb-1">
        Title
      </label>
      <input
        type="text"
        id={name}
        name={name}
        className="bg-cream-50 border border-gray-300 h-10 p-2 text-gray-900 rounded"
        value={value}
        onChange={handleChange}
        required
      />
    </div>
  );
};

export default TextInput;
