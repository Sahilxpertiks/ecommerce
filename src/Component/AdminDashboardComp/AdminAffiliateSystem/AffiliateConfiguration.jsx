import React, { useState } from "react";

const AffiliateConfiguration = () => {
  const [formData, setFormData] = useState({
    minWithdraw: 0,
    validationDays: 100,
    registrationPercent: 20,
    registrationStatus: true,
    sharingPercent: 2,
    sharingType: "%",
    sharingStatus: true,
  });

  const cards = [
    {
      title: "Affiliate Withdraw Request",
      fields: [
        {
          label: "Minimum Affiliate Withdraw Amount",
          type: "number",
          name: "minWithdraw",
          value: formData.minWithdraw,
          placeholder: "Withdraw Amount",
        },
      ],
    },
    {
      title: "Affiliate Link Validation Time (Days)",
      fields: [
        {
          label: "Validation Time",
          type: "text",
          name: "validationDays",
          value: formData.validationDays,
          placeholder: "No of Days",
          append: "Days",
        },
      ],
    },
    {
      title: "Basic Affiliate",
      fields: [
        {
          label: "User Registration & First Purchase (%)",
          type: "number",
          name: "registrationPercent",
          value: formData.registrationPercent,
          placeholder: "Percentage of Order Amount",
          append: "%",
        },
        {
          label: "Status",
          type: "checkbox",
          name: "registrationStatus",
          value: formData.registrationStatus,
        },
      ],
    },
    {
      title: "Product Sharing Affiliate",
      fields: [
        {
          label: "Product Sharing and Purchasing",
          type: "number",
          name: "sharingPercent",
          value: formData.sharingPercent,
          placeholder: "Percentage of Order Amount",
          select: {
            name: "sharingType",
            value: formData.sharingType,
            options: ["$", "%"],
          },
        },
        {
          label: "Status",
          type: "checkbox",
          name: "sharingStatus",
          value: formData.sharingStatus,
        },
      ],
    },
  ];

 const [categories, setCategories] = useState([
  { id: 1, name: "Women Clothing & Fashion", amount: 2, type: "%" },
  { id: 2, name: "Men Shoes", amount: 5, type: "$" },
  { id: 3, name: "Electronics", amount: 10, type: "%" },
  { id: 4, name: "Home & Kitchen", amount: 3, type: "$" },
  { id: 5, name: "Books", amount: 1, type: "%" },
  { id: 6, name: "Toys & Games", amount: 4, type: "$" },
  { id: 7, name: "Health & Beauty", amount: 6, type: "%" },
  { id: 8, name: "Sports & Outdoors", amount: 7, type: "$" },
  { id: 9, name: "Jewelry & Accessories", amount: 8, type: "%" },
  { id: 10, name: "Automotive", amount: 9, type: "$" },
]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e, card) => {
    e.preventDefault();
    const data = {};
    card.fields.forEach((field) => {
      if (field.select) {
        data[field.name] = formData[field.name];
        data[field.select.name] = formData[field.select.name];
      } else {
        data[field.name] = formData[field.name];
      }
    });
    console.log(`${card.title} Data:`, data);
    alert(`Submitted: ${card.title} — check console`);
  };

  const handleChangeProduct = (id, field, value) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id ? { ...cat, [field]: value } : cat
      )
    );
  };
  return (
    <>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      {cards.map((card) => (
        <form
          key={card.title}
          onSubmit={(e) => handleSubmit(e, card)}
          className="bg-white shadow rounded"
        >
          <div className="border-b p-3 font-semibold">{card.title}</div>
          <div className="p-4 space-y-3">
            {card.fields.map((field) => (
              <div key={field.name} className="space-y-1">
                <label className="block font-medium">{field.label}</label>

                {field.type === "checkbox" ? (
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name={field.name}
                      checked={formData[field.name]}
                      onChange={handleChange}
                    />
                    <span>{field.label}</span>
                  </label>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      placeholder={field.placeholder}
                      onChange={handleChange}
                      className="border rounded px-3 py-2 flex-1"
                      required
                    />
                    {field.append && (
                      <span className="inline-flex items-center px-3 bg-gray-200 rounded">
                        {field.append}
                      </span>
                    )}
                    {field.select && (
                      <select
                        name={field.select.name}
                        value={formData[field.select.name]}
                        onChange={handleChange}
                        className="border rounded px-2 py-1"
                      >
                        {field.select.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                )}
              </div>
            ))}

            <div className="text-right">
              <button
                type="submit"
                className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
              >
                Save
              </button>
            </div>
          </div>
        </form>
      ))}
    </div>


    <div className="space-y-4 px-4 ">
      <p className="text-xl">Product Sharing Affiliate (Category Wise)</p>
      {categories.map((category) => (
        <div
          key={category.id}
          className="flex flex-col md:flex-row gap-2 md:gap-4"
        >
          {/* Category Name */}
          <div className="md:w-5/12">
            <input
              type="hidden"
              name={`categories_id_${category.id}`}
              value={category.id}
            />
            <input
              type="text"
              readOnly
              className="border rounded w-full px-3 py-2 bg-gray-100"
              value={category.name}
            />
          </div>

          {/* Amount */}
          <div className="md:w-4/12">
            <input
              type="number"
              min="0"
              step="0.01"
              name={`commison_amounts_${category.id}`}
              value={category.amount}
              onChange={(e) =>
                handleChangeProduct(category.id, "amount", e.target.value)
              }
              className="border rounded w-full px-3 py-2"
            />
          </div>

          {/* Type */}
          <div className="md:w-3/12">
            <select
              name={`commison_types_${category.id}`}
              value={category.type}
              onChange={(e) =>
                handleChangeProduct(category.id, "type", e.target.value)
              }
              className="border rounded w-full px-3 py-2"
            >
              <option value="$">$</option>
              <option value="%">%</option>
            </select>
          </div>
        </div>
      ))}
    </div>
    </>
  );
};

export default AffiliateConfiguration;
