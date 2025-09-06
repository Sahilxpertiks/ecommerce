import React, { useState } from "react";

const ActivationCards = ({ settingsList }) => {
  const [settings, setSettings] = useState(
    settingsList.reduce((acc, setting) => {
      acc[setting.id] = setting.checked;
      return acc;
    }, {})
  );

  const updateSettings = (id) => {
    setSettings((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
    // Optionally call API here to update backend
    console.log("Updated setting:", id, "→", !settings[id]);
  };

  return (
    <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      {settingsList.map((setting) => (
        <div key={setting.id} className="bg-white shadow rounded-lg">
          <div className="px-4 py-3 border-b border-gray-200">
            <h3 className="text-center text-sm font-semibold">
              {setting.label}
            </h3>
          </div>
          <div className="p-4 text-center">
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings[setting.id]}
                onChange={() => updateSettings(setting.id)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-green-500 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
            </label>
            {setting.data && <div className="bg-red-100 text-[#D10024] rounded p-1 my-2 ">{setting.data}</div>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ActivationCards;
