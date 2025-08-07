import React from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import Sociallogin from "../components/Sociallogin";
import { auth } from "../firebase.init";
import { createUserWithEmailAndPassword } from "firebase/auth";



const Register = () => {
   const { register, handleSubmit, reset } = useForm();
  const navigate=useNavigate()

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    createUserWithEmailAndPassword(auth,data.email,data.password)
    .then(result=>{console.log(result.user);
      navigate('/')
    })

    .catch(error=>{console.log(error.message);
    })
    // Add your register logic here (e.g., API call)
    reset(); // reset form after submit
  };

  




  return (
    <div className="flex flex-col items-center my-6">
        <div className="card w-96 bg-base-100 shadow-xl">
      <form onSubmit={handleSubmit(onSubmit)} className="card-body">
        <h2 className="text-center text-2xl font-bold">Register</h2>
        <input type="text" placeholder="Name"{...register("name")} className="input input-bordered w-full" />
        <input type="email" placeholder="Email"{...register("email")} className="input input-bordered w-full" />
        <input type="password" placeholder="Password"{...register("password")} className="input input-bordered w-full" />
        <button className="btn btn-primary w-full">Register</button>
        <p className="text-sm text-center mt-2">
          Already have an account? <Link className="text-blue-500" to="/">Login</Link>
        </p>
      </form>
    </div>

     <Sociallogin></Sociallogin>
    </div>
  );
};

export default Register;
