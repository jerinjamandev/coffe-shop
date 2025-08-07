import { Link, useNavigate } from "react-router";
import Sociallogin from "../components/Sociallogin";
import { useForm } from "react-hook-form";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase.init";


const Login = () => {
     const { register, handleSubmit, reset } = useForm();
     const navigate=useNavigate()

     const onSubmit=(data)=>{
      // console.log(data);

      signInWithEmailAndPassword(auth, data.email, data.password)
      .then(result=>{console.log(result.user);
        navigate('/')
      })
      .catch(error=>{console.log(error.massage);
        reset()
      })
      
      
     }
  return (
  <div className="flex flex-col items-center my-6">
      <div className="card w-96 bg-base-100 shadow-xl">
        <form onSubmit={handleSubmit(onSubmit)} className="card-body">
        <h2 className="text-center text-2xl font-bold">Login</h2>
        <input type="email" placeholder="Email"{...register("email")} className="input input-bordered w-full" />
        <input type="password" placeholder="Password"{...register("password")} className="input input-bordered w-full" />
        <button className="btn btn-primary w-full">Login</button>
        <p className="text-sm text-center mt-2">
          Don't have an account? <Link className="text-blue-500" to="/register">Register</Link>
        </p>
      </form>
    </div>

    <Sociallogin></Sociallogin>
  </div>


  );
};

export default Login;
