import { useState, useMemo } from "react";
import CardComponent from "../../Shared/CardComponent";
import { Car } from "../../types/Types";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useGetCarsQuery } from "../../redux/api/api";
import { useTContext } from "../../hooks/useContext";

const Products = () => {
  const { theme } = useTContext();
  const { data, isLoading } = useGetCarsQuery();
  const navigate = useNavigate();

  const cars = useMemo(
    () => (Array.isArray(data?.data) ? data.data : []),
    [data]
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredProducts = useMemo(() => {
    let filtered = [...cars];

    if (searchTerm) {
      filtered = filtered.filter(
        (product: Car) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter(
        (product: Car) => product.type === categoryFilter
      );
    }

    filtered = filtered.filter(
      (product: Car) =>
        product.pricePerHour >= priceRange[0] &&
        product.pricePerHour <= priceRange[1]
    );

    filtered.sort((a: Car, b: Car) =>
      sortOrder === "asc"
        ? a.pricePerHour - b.pricePerHour
        : b.pricePerHour - a.pricePerHour
    );

    return filtered;
  }, [cars, searchTerm, categoryFilter, priceRange, sortOrder]);

  const handleClearFilters = () => {
    setSearchTerm("");
    setCategoryFilter("");
    setPriceRange([0, 1000]);
    setSortOrder("asc");
  };

  return (
    <div className="container mx-auto">
      <Helmet title="Products | CampQuest Supplies" />
      <div className="flex flex-col md:flex-row gap-2 justify-between items-center py-4 text-slate-500">
        <input
          type="text"
          placeholder="Search cars..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded input-sm input-bordered bg-slate-100"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border p-2 rounded bg-slate-100">
          <option value="" disabled>
            All Categories
          </option>
          <option value="suv">Suv</option>
          <option value="hybrid">Hybrid</option>
          <option value="sedan">Sedan</option>
        </select>
        <div className="flex flex-col md:flex-row items-center text-slate-500 gap-2">
          <label className="mr-2">Price Range:</label>
          <input
            type="number"
            value={priceRange[0]}
            onChange={(e) =>
              setPriceRange([Number(e.target.value), priceRange[1]])
            }
            className="border p-2 rounded input-sm input-bordered bg-slate-100"
          />
          <input
            type="number"
            value={priceRange[1]}
            onChange={(e) =>
              setPriceRange([priceRange[0], Number(e.target.value)])
            }
            className="border p-2 rounded input-sm input-bordered bg-slate-100"
          />
        </div>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
          className="border p-2 rounded bg-slate-100"
        >
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>
        <select
          value={viewMode}
          onChange={(e) => setViewMode(e.target.value as "grid" | "list")}
          className="border p-2 rounded bg-slate-100"
        >
          <option value="grid">Grid</option>
          <option value="list">List</option>
        </select>
        <button onClick={handleClearFilters} className="border p-2 rounded">
          Clear
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-3 my-5 justify-items-center mx-auto">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="flex w-52 flex-col gap-4">
              <div className="skeleton h-32 w-full"></div>
              <div className="skeleton h-4 w-28"></div>
              <div className="skeleton h-4 w-full"></div>
              <div className="skeleton h-4 w-full"></div>
            </div>
          ))}
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-3 justify-items-center gap-2 md:gap-4">
          {filteredProducts.map((item: Car) => (
            <div key={item._id} className="-my-20 md:my-0">
              <CardComponent item={item} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4 pb-40">
          {filteredProducts.map((item: Car) => (
            <div
              onClick={() => navigate(`/cars/${item._id}`)}
              key={item._id}
              className={`border  p-4 rounded shadow-md flex items-center gap-4 cursor-pointer hover:bg-gray-100 ${
                theme ? "bg-transparent" : "bg-slate-50"
              }`}
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-20 w-40 rounded"
              />
              <div className="flex flex-col">
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.description}</p>
                <p className="text-md font-bold">${item.pricePerHour}/hour</p>
              </div>
              <Link to={`cars/${item._id}`} className="ml-auto btn btn-warning">View Details</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
