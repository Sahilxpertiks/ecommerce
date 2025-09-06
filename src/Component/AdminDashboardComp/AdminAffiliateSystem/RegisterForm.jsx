import React, { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";

const RegisterForm = () => {
  const [fields, setFields] = useState([]);

  const appendToForm = (type) => {
    setFields((prev) => [
      ...prev,
      {
        id: Date.now(),
        type,
        newOption: "",
        options: [],
      },
    ]);
  };

  const removeField = (fieldId) => {
    setFields((prev) => prev.filter((field) => field.id !== fieldId));
  };

  const handleNewOptionChange = (fieldId, value) => {
    setFields((prev) =>
      prev.map((field) =>
        field.id === fieldId ? { ...field, newOption: value } : field
      )
    );
  };

  const addOption = (fieldId) => {
    setFields((prev) =>
      prev.map((field) => {
        if (field.id === fieldId && field.newOption.trim()) {
          return {
            ...field,
            options: [...field.options, field.newOption.trim()],
            newOption: "",
          };
        }
        return field;
      })
    );
  };

  const handleOptionEdit = (fieldId, index, value) => {
    setFields((prev) =>
      prev.map((field) =>
        field.id === fieldId
          ? {
              ...field,
              options: field.options.map((opt, i) =>
                i === index ? value : opt
              ),
            }
          : field
      )
    );
  };

  const renderField = (field) => {
    return (
      <div
        key={field.id}
        className="relative bg-gray-50 p-3 rounded border border-gray-300"
      >
        {/* Cross Icon */}
        <button
          type="button"
          onClick={() => removeField(field.id)}
          className="absolute top-1 right-1 text-red-500 hover:text-red-700"
          title="Remove"
        >
          <AiOutlineClose />
        </button>

        {/* Field Content */}
        {(() => {
          switch (field.type) {
            case "text":
              return (
                <input
                  type="text"
                  placeholder="Text Input"
                  className="border rounded px-3 py-2 w-full mb-3"
                />
              );

            case "select":
            case "multi-select":
              return (
                <div>
                  <div className="mb-2 flex gap-2">
                    <span className="font-medium">
                      {field.type === "select" ? "Select" : "Multi-Select"}
                    </span>
                  </div>

                  <select
                    multiple={field.type === "multi-select"}
                    className="border rounded px-3 py-2 w-full mb-2"
                  >
                    {field.options.length === 0 ? (
                      <option disabled>No options</option>
                    ) : (
                      field.options.map((option, idx) => (
                        <option key={idx}>{option}</option>
                      ))
                    )}
                  </select>

                  {/* Add new option */}
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={field.newOption}
                      onChange={(e) =>
                        handleNewOptionChange(field.id, e.target.value)
                      }
                      placeholder="Enter option name"
                      className="border rounded px-2 py-1 text-sm flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => addOption(field.id)}
                      className="text-xs text-blue-600 hover:underline"
                    >
                      + Add
                    </button>
                  </div>

                  {/* Edit existing options */}
                  <div className="space-y-1 ml-2">
                    {field.options.map((option, idx) => (
                      <input
                        key={idx}
                        type="text"
                        value={option}
                        onChange={(e) =>
                          handleOptionEdit(field.id, idx, e.target.value)
                        }
                        className="border rounded px-2 py-1 text-sm w-full"
                      />
                    ))}
                  </div>
                </div>
              );

            case "radio":
              return (
                <div className="mb-3">
                  <label className="mr-4">
                    <input type="radio" name={`radio-${field.id}`} /> Option 1
                  </label>
                  <label>
                    <input type="radio" name={`radio-${field.id}`} /> Option 2
                  </label>
                </div>
              );

            case "file":
              return (
                <input
                  type="file"
                  className="border rounded px-3 py-2 w-full mb-3"
                />
              );

            default:
              return null;
          }
        })()}
      </div>
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", fields);
  };

  return (
    <div className="p-6 bg-white shadow rounded">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Side: Dynamic Fields */}
          <div className="lg:col-span-2 space-y-4">
            {fields.length === 0 ? (
              <p className="text-gray-400">Click a field to add it here</p>
            ) : (
              fields.map((field) => renderField(field))
            )}
          </div>

          {/* Right Side: Field Options */}
          <div>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => appendToForm("text")}
                  className="w-full text-left px-4 py-2 border rounded hover:bg-gray-100"
                >
                  Text Input
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => appendToForm("select")}
                  className="w-full text-left px-4 py-2 border rounded hover:bg-gray-100"
                >
                  Select
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => appendToForm("multi-select")}
                  className="w-full text-left px-4 py-2 border rounded hover:bg-gray-100"
                >
                  Multiple Select
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => appendToForm("radio")}
                  className="w-full text-left px-4 py-2 border rounded hover:bg-gray-100"
                >
                  Radio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => appendToForm("file")}
                  className="w-full text-left px-4 py-2 border rounded hover:bg-gray-100"
                >
                  File
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Submit */}
        <div className="text-right">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;
