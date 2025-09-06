import React from "react";



const ProductPermissions = ({heading,data, checked, setChecked }) => {
  const togglePermission = (id) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <ul className="list-none mb-4 bg-gray-100 rounded-md">
        <li className="bg-gray-200 px-4 py-2 font-semibold rounded-t-md">
          {heading}
        </li>
        <li className="p-2">
          <div className="flex flex-wrap">
            {data.map((perm) => (
              <div
                key={perm.id}
                className="lg:w-1/6 md:w-1/4 sm:w-1/2 w-full p-1"
              >
                <div className="p-2 border rounded bg-white">
                  <label className="flex justify-between items-center text-sm font-medium">
                    <span>{perm.label}</span>
                    <button
                      type="button"
                      onClick={() => togglePermission(perm.id)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                        checked.includes(perm.id)
                          ? "bg-green-500"
                          : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          checked.includes(perm.id)
                            ? "translate-x-6"
                            : "translate-x-1"
                        }`}
                      ></span>
                    </button>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </li>
      </ul>
    </div>
  );
};

export default ProductPermissions;
