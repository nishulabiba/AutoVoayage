import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  PencilSquareIcon,
  TrashIcon,
  PlusCircleIcon,
} from "@heroicons/react/16/solid";
import { Helmet } from "react-helmet-async";
import { ListBulletIcon } from "@heroicons/react/24/outline";
import Swal from "sweetalert2";
import { useGetCarsQuery } from "../../redux/api/api";
import { Car } from "../../types/Types";
import axios from "axios";

const Management = () => {
  const [filterCategory, setFilterCategory] = useState("");
  const { data: cars, isLoading } = useGetCarsQuery();
  const navigate = useNavigate();
  const allcars: Car[] = Array.isArray(cars?.data) ? cars.data : [];
  const filteredItems = filterCategory
    ? allcars.filter((item) => item.color === filterCategory)
    : allcars;
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleDropdownToggle = (productId: string) => {
    setActiveDropdown(activeDropdown === productId ? null : productId);
  };

  const handleDelete = async (id: string) => {
    Swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ff0000",
      cancelButtonColor: "#D1A054",
      confirmButtonText: "Delete",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await axios.delete(
          `https://campershop.vercel.app/api/cars/${id}`
        );
        if (res?.data.success) {
          navigate("/");
          Swal.fire({
            icon: "success",
            titleText: "Item deleted successfully!",
            timer: 800,
            showConfirmButton: false,
          });
        }
      }
    });
  };

  return (
    <div>
      <Helmet title="Management | CampQuest Supplies" />
      <div className="card bg-white p-20 text-center text-slate-500">
        <div className="flex justify-between uppercase">
          <h1 className="text-2xl font-bold">
            Total cars: {filteredItems.length}
          </h1>
          <select
            className="bg-slate-200 px-3 py-2 rounded-xl mb-5"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="">All</option>
            <option value="Electric Vehicles">Electric Vehicles</option>
            <option value="Camping Gear">Camping Gear</option>
          </select>
        </div>
        <div className="divider w-[800px]"></div>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr className="bg-slate-300 text-slate-700 rounded-xl">
                <th className="text-center">#</th>
                <th className="text-start">Product</th>
                <th className="text-start">Name</th>
                <th className="text-start">Category</th>
                <th className="text-center">Actions</th>
                <th onClick={() => navigate(`/add`)}>
                  Add <PlusCircleIcon className="w-6 text-slate-500" />
                </th>
              </tr>
            </thead>
            {isLoading ? (
              <tbody className="loading loading-spinner loading-md text-red-500 flex justify-center md:mx-[600px] mt-10"></tbody>
            ) : (
              <tbody>
                {filteredItems.map((item, index) => (
                  <tr key={item._id}>
                    <td className="text-center">{index + 1}</td>
                    <td
                      className="text-center"
                      onClick={() => navigate(`/product/${item._id}`)}
                    >
                      <img
                        className="w-[100px] rounded-full"
                        src={item.image}
                        alt={item.name}
                      />
                    </td>
                    <td
                      className="text-start"
                      onClick={() => navigate(`/product/${item._id}`)}
                    >
                      <p>{item.name}</p>
                    </td>
                    <td className="text-start">
                      <p>{item.isElectric ? "Electric Vehicle" : "Other"}</p>
                    </td>
                    <td className="text-center relative">
                      <button onClick={() => handleDropdownToggle(item._id)}>
                        <ListBulletIcon className="text-slate-400 w-7" />
                      </button>
                      {activeDropdown === item._id && (
                        <div className="absolute top-0 right-0 mt-6 w-32 bg-white border rounded shadow-md">
                          <Link
                            to={`/update/${item._id}`}
                            className="flex items-center px-4 py-2 hover:bg-gray-200"
                          >
                            <PencilSquareIcon className="w-5 mr-2" /> Update
                          </Link>
                          <button
                            className="flex items-center px-4 py-2 w-full text-left hover:bg-gray-200"
                            onClick={() => handleDelete(item._id)}
                          >
                            <TrashIcon className="w-5 mr-2" /> Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            )}
          </table>
        </div>
      </div>
    </div>
  );
};

export default Management;
