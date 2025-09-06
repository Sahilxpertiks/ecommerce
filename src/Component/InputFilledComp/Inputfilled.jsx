const Inputfilled = ({ data, onChange, width }) => {
  const handleChange = (e, name, pattern) => {
    const { value } = e.target;

    // Only update if value matches regex OR empty (so user can clear)
    if (!pattern || pattern.test(value) || value === "") {
      if (onChange) {
        onChange({ [name]: value });
      }
    }
  };

  return (
    <div className={`space-y-4 my-4 ${width}`}>
      {data.map((field, idx) => (
        <div key={idx} className="w-full">
          <label className="block font-medium text-sm text-gray-700 mb-1">
            {field.label}{" "}
            {field.required && <span className="text-red-500">*</span>}
          </label>
          <input
            type={field.type || "text"}
            name={field.name}
            placeholder={field.placeholder}
            required={field.required}
            value={field.value || ""}
            onChange={(e) => handleChange(e, field.name, field.pattern)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D10024]"
          />
        </div>
      ))}
    </div>
  );
};
export default Inputfilled;
