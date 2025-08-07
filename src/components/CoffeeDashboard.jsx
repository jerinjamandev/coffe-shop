import React from "react";
import { Pencil, Trash2, View } from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";
import { useEffect } from "react";
import Swal from 'sweetalert2'
import axios from "axios";



const CoffeeDashboard = () => {

  const [coffes, setcoffes] = useState([])

  useEffect(() => {
    axios.get('https://coffe-server-alpha.vercel.app/coffe')
      .then(data => {
        console.log(data.data);
        setcoffes(data.data)

      })
      .catch(error => {
        console.log(error.message);


      })
  }, [])

  const handledelet = (id) => {
    axios.delete(`https://coffe-server-alpha.vercel.app/coffe/${id}`)
      .then(data => {
        console.log(data.data);
        setcoffes(pre => pre.filter(item => item._id !== id));
        Swal.fire({
          title: "coffe delelt",
          text: "You clicked the button!",
          icon: "success"
        });
      })

      .catch(error => {
        console.log(error.message);

      })

  }

  return (
    <div className="p-8 mt-[100px]">
      <div className="text-center mb-6">
        <h2 className="text-3xl py-3 text-[#331A15] text-shadow-2xs">Our Popular Products</h2>
        <Link to='/add-coffe'><button className="btn btn-outline  bg-[#E3B577]">Add Coffee ☕</button></Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {coffes.map((coffee, index) => (
          <div key={index} className="flex items-center gap-6 p-4 shadow-md border border-dashed border-slate-300 bg-[#F5F4F1]">
            <img
              src={coffee.photo}
              alt={coffee.name}
              className="w-24 h-32 object-contain rounded"
            />
            <div className="flex-1">
              <p><strong>Name:</strong> {coffee.name}</p>
              <p><strong>Chef:</strong> {coffee.chef}</p>
              <p><strong>Price:</strong> {coffee.price}</p>
            </div>
            <div className="flex flex-col gap-2">
              <Link to={`/details/${coffee._id}`}><button className="text-white bg-[#D2B48C] btn">
                <View size={18} />
              </button></Link>
              <button className="text-white border-white btn bg-black">
                <Pencil size={18} />
              </button>
              <button onClick={() => handledelet(coffee._id)} className="text-white bg-red-400 btn">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoffeeDashboard;
