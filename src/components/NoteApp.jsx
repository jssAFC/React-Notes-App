import React, { useState } from "react";
import TextInput from "./Inputs/TextInput";
import SelectInput from "./Inputs/SelectInput";
import TextareaInput from "./Inputs/TextareaInput";

const NoteApp = ({ notes, setNotes }) => {
  const [formData, setFormData] = useState({
    title: "",
    category: "Personal",
    priority: "High",
    description: "",
  });

  const [isFormVisible, setIsFormVisible] = useState(true);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    // Prevent submission
    e.preventDefault();

    // Check values
    if (!formData.title) {
      alert("Please fill the details");
    }

    // Create new Note
    const newNote = { id: Date.now(), ...formData };

    // Set Notes
    setNotes([newNote, ...notes]);

    // Reset the form
    setFormData({
      title: "",
      category: "Personal",
      priority: "High",
      description: "",
    });
  };
  return (
    <div className="w-full max-w-lg mx-auto bg-gray-100 rounded-lg shadow-md p-6 flex flex-col gap-4">
      <button
        onClick={() => setIsFormVisible(!isFormVisible)}
        className="px-4 py-2 bg-blue-500 text-white font-medium rounded-md hover:bg-blue-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-300 flex items-center justify-center"
      >
        <span>{isFormVisible ? "Hide Form" : "Show Form"}</span>
      </button>
      {isFormVisible && (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <TextInput
            name="title"
            value={formData.title}
            label="Title"
            handleChange={handleChange}
            required="true"
          />

          <SelectInput
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            options={[
              { value: "Fitness", label: "Fitness" },
              { value: "Work", label: "Work" },
              { value: "Personal", label: "Personal" },
            ]}
          />

          <SelectInput
            label="Priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            options={[
              { value: "Hard", label: "Hard",color:"bg-red-700" },
              { value: "Medium", label: "Medium",color:"bg-amber-700" },
              { value: "Easy", label: "Easy",color:"bg-green-700" },
            ]}
          />

          <TextareaInput
            label="Description"
            value={formData.value}
            name="description"
            onChange={handleChange}
          />
          <button
            type="submit"
            className="mt-2 w-full text-white p-2 bg-green-600 rounded-md hover:bg-green-700 transition-colors duration-300 flex items-center justify-center font-medium shadow-sm"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default NoteApp;
