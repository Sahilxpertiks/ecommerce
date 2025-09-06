import React, { useState } from "react";

const AdminCreateHeader = () => {
  const [formData, setFormData] = useState({
    header_logo: null,
    helpline_number: "",
    topbar_banner_link: "",
    banners: {},
    switches: {},
    navMenuTextColor: "light",
    header_menu: [
      { label: "Home", link: "https://example.com" },
    ],
  });

  const topbarBanners = [
    { name: "topbar_banner", label: "Topbar Banner Large", hint: "Will be shown in large device. Minimum dimensions required: 1920px width X 60px height." },
    { name: "topbar_banner_medium", label: "Topbar Banner Medium", hint: "Will be shown in medium device. Minimum dimensions required: 810px width X 40px height." },
    { name: "topbar_banner_small", label: "Topbar Banner Small", hint: "Will be shown in small device. Minimum dimensions required: 428px width X 40px height." },
  ];

  const switches = [
    { name: "show_language_switcher", label: "Show Language Switcher?" },
    { name: "show_currency_switcher", label: "Show Currency Switcher?" },
    { name: "header_sticky", label: "Enable Sticky Header?" },
  ];

  const navMenuTextColors = [
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
  ];

  const handleFileChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.files[0] });
  };

  const handleBannerChange = (e, name) => {
    setFormData({
      ...formData,
      banners: { ...formData.banners, [name]: e.target.files[0] },
    });
  };

  const handleSwitchChange = (e, name) => {
    setFormData({
      ...formData,
      switches: { ...formData.switches, [name]: e.target.checked },
    });
  };

  const handleMenuChange = (idx, field, value) => {
    const updatedMenu = [...formData.header_menu];
    updatedMenu[idx][field] = value;
    setFormData({ ...formData, header_menu: updatedMenu });
  };

  const addMenuItem = () => {
    setFormData({
      ...formData,
      header_menu: [...formData.header_menu, { label: "", link: "" }],
    });
  };

  const removeMenuItem = (idx) => {
    const updatedMenu = [...formData.header_menu];
    updatedMenu.splice(idx, 1);
    setFormData({ ...formData, header_menu: updatedMenu });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = new FormData();

    payload.append("header_logo", formData.header_logo);
    payload.append("helpline_number", formData.helpline_number);
    payload.append("topbar_banner_link", formData.topbar_banner_link);
    payload.append("navMenuTextColor", formData.navMenuTextColor);

    Object.entries(formData.banners).forEach(([k, v]) => {
      payload.append(k, v);
    });

    Object.entries(formData.switches).forEach(([k, v]) => {
      payload.append(k, v);
    });

    formData.header_menu.forEach((item, idx) => {
      payload.append(`header_menu_labels[${idx}]`, item.label);
      payload.append(`header_menu_links[${idx}]`, item.link);
    });

    console.log("FormData submitted:");
    for (let [key, value] of payload.entries()) {
      console.log(`${key}:`, value);
    }
  };

  return (
    <div className="p-4 bg-white shadow-lg rounded-xl">
      <form onSubmit={handleSubmit}>
        {/* Header Logo */}
        <div className="flex flex-col md:flex-row mb-4">
          <label className="md:w-1/4">Header Logo</label>
          <div className=" w-[80%]">
            <input type="file"  className="w-[60%] border p-1 rounded-lg" onChange={(e) => handleFileChange(e, "header_logo")} />
            {formData.header_logo && (
              <p className="text-green-600 mt-2">{formData.header_logo.name}</p>
            )}
            <small className="text-gray-500 text-[11px]">Minimum dimensions required: 244px width X 40px height.</small>
          </div>
        </div>

        {/* Switches */}
        {switches.map((sw) => (
          <div key={sw.name} className="flex flex-col md:flex-row mb-4">
            <label className="md:w-1/4">{sw.label}</label>
            <div className="md:w-3/4">
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.switches[sw.name] || false}
                  onChange={(e) => handleSwitchChange(e, sw.name)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-green-500 relative after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
              </label>
            </div>
          </div>
        ))}

        <div className="border-t pt-4">
          {/* Topbar Banners */}
          {topbarBanners.map((banner) => (
            <div key={banner.name} className="flex flex-col md:flex-row mb-4">
              <label className="md:w-1/4">{banner.label}</label>
              <div className="md:w-3/4 flex flex-col justify-start items-start">
                <input
                  type="file"
                  className="w-[60%] border p-1 rounded-lg"
                  onChange={(e) => handleBannerChange(e, banner.name)}
                />
                {formData.banners[banner.name] && (
                  <p className="text-green-600 mt-2">
                    {formData.banners[banner.name].name}
                  </p>
                )}
                <small className="text-gray-500 text-[11px]">{banner.hint}</small>
              </div>
            </div>
          ))}

          {/* Topbar Banner Link */}
          <div className="flex flex-col md:flex-row mb-4">
            <label className="md:w-1/4">Topbar Banner Link</label>
            <div className="md:w-3/4">
              <input
                type="text"
                className="form-control w-full border px-3 py-2 rounded"
                placeholder="Link with http:// or https://"
                value={formData.topbar_banner_link}
                onChange={(e) => setFormData({ ...formData, topbar_banner_link: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="border-t pt-4">
          {/* Helpline */}
          <div className="flex flex-col md:flex-row mb-4">
            <label className="md:w-1/4">Helpline Number</label>
            <div className="md:w-3/4">
              <input
                type="text"
                className="form-control w-full border px-3 py-2 rounded"
                placeholder="Helpline number"
                value={formData.helpline_number}
                onChange={(e) => setFormData({ ...formData, helpline_number: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="border-t pt-4">
          {/* Nav Menu Text Color */}
          <div className="flex flex-col md:flex-row mb-4">
            <label className="md:w-1/4">Header Nav Menu Text Color</label>
            <div className="md:w-3/4 flex gap-4">
              {navMenuTextColors.map((color) => (
                <label key={color.value} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="navMenuTextColor"
                    value={color.value}
                    checked={formData.navMenuTextColor === color.value}
                    onChange={(e) =>
                      setFormData({ ...formData, navMenuTextColor: e.target.value })
                    }
                  />
                  {color.label}
                </label>
              ))}
            </div>
          </div>

          {/* Header Nav Menu */}
          <label className="font-medium">Header Nav Menu</label>
          <div className="space-y-2 mt-2">
            {formData.header_menu.map((menu, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  type="text"
                  className="form-control w-1/3 border px-2 py-1 rounded"
                  placeholder="Label"
                  value={menu.label}
                  onChange={(e) => handleMenuChange(idx, "label", e.target.value)}
                />
                <input
                  type="text"
                  className="form-control flex-1 border px-2 py-1 rounded"
                  placeholder="Link"
                  value={menu.link}
                  onChange={(e) => handleMenuChange(idx, "link", e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => removeMenuItem(idx)}
                  className="text-red-500 text-lg"
                >
                  &times;
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addMenuItem}
            className="btn btn-sm bg-gray-200 mt-3 px-3 py-1 rounded"
          >
            Add New
          </button>
        </div>

        <div className="mt-4 text-right">
          <button
            type="submit"
            className="btn bg-green-500 text-white px-4 py-2 rounded shadow"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminCreateHeader;
