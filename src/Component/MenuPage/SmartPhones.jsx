// import Card from '@/ProductCard/Card';
import React, { useEffect, useState } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import Wishlistcard from "../WhishlistComp/Wishlistcard";

const SmartPhones = () => {
  const [selectedDropdownItem, setSelectedDropdownItem] = useState(""); // Default is empty for showing all cards
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [dropdowns, setDropdowns] = useState({
    Availability: false,
    Price: false,
  });
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });

  const [selectedRadio, setSelectedRadio] = useState({
    Availability: "", // No default selected radio button
  });

  const [selectedSort, setSelectedSort] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [sliderData, setSliderData] = useState([]);

  useEffect(() => {
    // Fetch cards data
    fetch("src/Component/MenuPage/slideData.json")
      .then((res) => res.json())
      .then((data) => setSliderData(data))
      .catch((err) => console.error("Error loading cards data:", err));

  }, []);
  const tabs = [
    {
      icon: "<RxDashboard />",
      id: "Availability",
      label: "Availability",
      dropdownItems: ["In stock ", "Out of stock "],
    },
    { icon: "<LuBookOpen />", id: "Price", label: "Price", dropdownItems: [] }, // Price doesn't need dropdown items; it's a form
    {
      icon: "<LuSortAsc />",
      id: "Sort",
      label: "Sort",
      dropdownItems: ["Low to High", "High to Low"],
    },
    {
      icon: "<LuTag />",
      id: "Brand",
      label: "Brand",
      dropdownItems: ["Sunstar", "Tropicana", "Real"],
    },
  ];

 

  const handleTabClick = (tabId) => {
    setDropdowns((prevState) => ({
      ...prevState,
      [tabId]: !prevState[tabId],
    }));
  };

  const handleDropdownItemClick = (dropdownId, item) => {
    const trimmedItem = item.trim();

    if (dropdownId === "Sort") {
      setSelectedSort(trimmedItem);
    } else if (dropdownId === "Brand") {
      setSelectedBrand(trimmedItem);
    } else {
      setSelectedDropdownItem(trimmedItem);
      setSelectedRadio((prev) => ({
        ...prev,
        [dropdownId]: trimmedItem,
      }));
    }
  };

  const handlePriceRangeChange = (e) => {
    const { name, value } = e.target;
    setPriceRange((prev) => ({ ...prev, [name]: value }));
  };

  const filterCards = () => {
    let filteredCards = sliderData;

    // Filter by availability
    if (selectedDropdownItem === "In stock") {
      filteredCards = filteredCards.filter((item) => item.unit === "2 unit");
    } else if (selectedDropdownItem === "Out of stock") {
      filteredCards = filteredCards.filter((item) => item.unit === "1 unit");
    }

    // Filter by price range
    if (priceRange.min && priceRange.max) {
      filteredCards = filteredCards.filter((item) => {
        const price = parseFloat(item.price.replace("$", ""));
        return (
          price >= parseFloat(priceRange.min) &&
          price <= parseFloat(priceRange.max)
        );
      });
    }

    // Filter by brand
    if (selectedBrand) {
      filteredCards = filteredCards.filter((item) =>
        item.title.toLowerCase().includes(selectedBrand.toLowerCase())
      );
    }

    // Sort by price
    if (selectedSort === "Low to High") {
      filteredCards.sort(
        (a, b) =>
          parseFloat(a.price.replace("$", "")) -
          parseFloat(b.price.replace("$", ""))
      );
    } else if (selectedSort === "High to Low") {
      filteredCards.sort(
        (a, b) =>
          parseFloat(b.price.replace("$", "")) -
          parseFloat(a.price.replace("$", ""))
      );
    }
    return filteredCards;
  };

  return (
    <div className="max-w-6xl mx-auto  m-auto flex justify-between items-start gap-2 pt-[0px] mb-4">
      <div
        className={`relative w-[20%] h-fit bg-[#fff]  border rounded-xl mt-6 mb-6 flex flex-col items-center py-4 `}
      >
        <div className="w-full max-w-lg mx-auto">
          <div className="flex justify-between px-4">
            <h2 className="font-semibold text-lg ml-3 mb-4 ">Filter:</h2>
          </div>

          {tabs.map((tab) => (
            <div key={tab.id} className="mb-4">
              <button
                onClick={() => handleTabClick(tab.id)}
                className={`w-full flex items-center justify-between px-4 py-2 text-left  `}
              >
                <span className="flex items-center">
                  <span className="ml-2 text-[15px]">{tab.label}</span>
                </span>
                {tab.id === "Price" || tab.dropdownItems.length > 0 ? (
                  dropdowns[tab.id] ? (
                    <IoIosArrowUp />
                  ) : (
                    <IoIosArrowDown />
                  )
                ) : null}
              </button>

              {tab.id === "Availability" && dropdowns[tab.id] && (
                <div className="ml-6">
                  {tab.dropdownItems.map((item, index) => (
                    <label
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <span
                        onClick={() => handleDropdownItemClick(tab.id, item)}
                        className={`block text-sm w-full px-4 py-2 text-left hover:bg-gray-100 cursor-pointer`}
                      >
                        {item}
                      </span>
                      <input
                        type="radio"
                        name={tab.id}
                        checked={selectedRadio[tab.id] === item.trim()}
                        onChange={() => handleDropdownItemClick(tab.id, item)}
                        className="mr-4"
                      />
                    </label>
                  ))}
                </div>
              )}

              {tab.id === "Price" && dropdowns[tab.id] && (
                <div className="ml-6 px-4 py-2">
                  <label className="block mb-2">
                    <span className="block text-sm ">Min Price</span>
                    <input
                      type="number"
                      name="min"
                      value={priceRange.min}
                      onChange={handlePriceRangeChange}
                      placeholder="Min"
                      className={`w-full p-2 border rounded-md  `}
                    />
                  </label>
                  <label className="block mb-4">
                    <span className="block text-sm ">Max Price</span>
                    <input
                      type="number"
                      name="max"
                      value={priceRange.max}
                      onChange={handlePriceRangeChange}
                      placeholder="Max"
                      className={`w-full p-2 border rounded-md  `}
                    />
                  </label>
                </div>
              )}

              {(tab.id === "Sort" || tab.id === "Brand") &&
                dropdowns[tab.id] && (
                  <div className="ml-6">
                    {tab.dropdownItems.map((item, index) => (
                      <label
                        key={index}
                        className="flex items-center justify-between"
                      >
                        <span
                          onClick={() => handleDropdownItemClick(tab.id, item)}
                          className={`block text-sm  w-full px-4 py-2 text-left hover:bg-gray-100 cursor-pointer`}
                        >
                          {item}
                        </span>
                        <input
                          type="radio"
                          name={tab.id}
                          checked={
                            (tab.id === "Sort" &&
                              selectedSort === item.trim()) ||
                            (tab.id === "Brand" &&
                              selectedBrand === item.trim())
                          }
                          onChange={() => handleDropdownItemClick(tab.id, item)}
                          className="mr-4"
                        />
                      </label>
                    ))}
                  </div>
                )}
            </div>
          ))}
        </div>
      </div>

      <div
        className={`transition-all duration-300 ${
          isSidebarOpen
            ? "w-[80%]  mt-6 rounded-xl "
            : "w-full h-full"
        } `}
      >
        <div className="">
          <Wishlistcard data={filterCards()} />
          </div>
      </div>
    </div>
  );
};

export default SmartPhones;
