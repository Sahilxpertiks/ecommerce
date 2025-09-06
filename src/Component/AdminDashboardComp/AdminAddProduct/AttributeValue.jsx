import React from "react";
import { FaEdit } from "react-icons/fa";
import { HiOutlineTrash } from "react-icons/hi2";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import {
  createAttributeValue,
  getAllAttributeValues,
  updateAttributeValue,
  deleteAttributeValue,
} from "../../../Redux/slices/attributeValueSlice";
import { useState } from "react";
import { useEffect } from "react";
import EditModal from "./EditAttributeModal";

const AttributeValue = () => {
  const attributes1 = [
    { id: "a1", value: "1 Ltr" },
    { id: "a2", value: "2 Ltr" },
    { id: "a3", value: "5 Ltr" },
    { id: "a4", value: "10 Ltr" },
  ];
  
  const { id } = useParams();
  const { attributes } = useSelector((state) => state.attributes);
  const [showAttrModal, setShowAttrModal] = useState(false);
  const [selectedAttribute, setSelectedAttribute] = useState(null);

  const { values, loading, error } = useSelector(
    (state) => state.attributeValues
  );

  const attribute = attributes.find((attr) => attr.id === id);

  const dispatch = useDispatch();
  const [newValue, setNewValue] = useState("");
  useEffect(() => {
    dispatch(getAllAttributeValues());
  }, [dispatch]);

  const handleSave = () => {
    if (!newValue.trim()) return;
    dispatch(createAttributeValue({ attributeId: id, value: newValue }))
      .unwrap()
      .then(() => setNewValue(""))
      .catch((err) => console.error("Error creating attribute value:", err));
  };
  const handleUpdate = (data) => {
    dispatch(
      updateAttributeValue({ id: selectedAttribute.id, value: data.value })
    )
      .unwrap()
      .then(() => {
        setShowAttrModal(false);
        setSelectedAttribute(null);
      })
      .catch((err) => {
        console.error("Update failed:", err);
      });
  };
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this value?")) return;

    dispatch(deleteAttributeValue(id))
      .unwrap()
      .catch((err) => console.error("Delete failed:", err));
  };
  return (
    <div className=" p-6  w-[100%] bg-white shadow-lg rounded-xl">
      {/* Left Card - Attribute Detail */}
      <h5 className="text-lg mb-4 font-semibold">Attribute Detail</h5>
      <div className="flex gap-6 w-[100%] ">
        <div className="w-2/3 bg-white shadow-md rounded-md border">
          <div className="text-md bg-gray-50 border-b px-4 py-2">
            <h6 className="font-medium mb-3">
              {attribute?.name || "No Attribute Found"}
            </h6>
          </div>

          <div className="px-4 py-3">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-600">
                  <th className="py-2">Value</th>
                  <th className="py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {values
                  .filter((val) => val.attributeId === id)
                  .map((attr) => (
                    <tr
                      key={attr.id}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      <td className="py-3">{attr.value}</td>
                      <td className="py-3 flex gap-3">
                        <div className="relative flex items-center">
                          <button
                            className="peer p-2 rounded-full hover:bg-[#4a89c8] text-[#4a89c8] hover:text-white transition-colors"
                            onClick={() => {
                              setSelectedAttribute(attr);
                              setShowAttrModal(true);
                            }}
                          >
                            <FaEdit size={18} />
                          </button>
                          <span
                            className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 
                   opacity-0 peer-hover:opacity-100 transition 
                   bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap"
                          >
                            Edit Attribute Value
                          </span>
                        </div>
                        <div className="relative flex items-center">
                          <button
                            className="peer p-2 rounded-full hover:bg-[#D10024] text-[#D10024] hover:text-white transition-colors"
                            onClick={() => handleDelete(attr.id)}
                          >
                            <HiOutlineTrash size={18} />
                          </button>
                          <span
                            className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 
                   opacity-0 peer-hover:opacity-100 transition 
                   bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap"
                          >
                            Delete Attribute Value
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Card - Add New Attribute */}
        <div className="w-1/3 bg-white h-[290px] shadow-md rounded-md border">
          <div className="text-md bg-gray-50 border-b px-4 py-2">
            <h5 className="text-lg font-semibold">Add New Attribute Value</h5>
          </div>

          <div className="p-4">
            <div className="mb-4">
              <label className="block text-sm mb-1">Attribute Name</label>
              <input
                type="text"
                value={attribute?.name || ""}
                disabled
                className="w-full border rounded px-3 py-2 bg-gray-100 text-gray-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm mb-1">Attribute Value</label>
              <input
                type="text"
                placeholder="Name"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D10024]"
              />
            </div>
            <button
              type="button"
              onClick={handleSave}
              disabled={loading}
              className="bg-[#D10024] text-white px-4 py-2 rounded hover:bg-red-700 transition disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      </div>
      <EditModal
        show={showAttrModal}
        title="Edit Attribute Value"
        fields={[
          {
            name: "value",
            label: "Value",
            placeholder: "Enter value",
            required: true,
          },
        ]}
        initialValues={selectedAttribute || { value: "" }}
        onSave={handleUpdate}
        onClose={() => setShowAttrModal(false)}
        loading={loading}
      />
    </div>
  );
};

export default AttributeValue;
