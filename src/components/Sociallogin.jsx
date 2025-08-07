import { FcGoogle } from "react-icons/fc";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase.init";

    
const Sociallogin = () => {
    const provider = new GoogleAuthProvider();
    const handlegoogle=()=>{
        signInWithPopup(auth,provider)
        .then(result=>{console.log(result.user);
        })
        .catch(error=>{console.log(error.message);
        })
    }
    return (
        <div>
        <div className="divider">OR</div>

        <button onClick={handlegoogle} className="btn btn-outline w-full">
          <FcGoogle className="text-xl" />
          Continue with Google
        </button>
        </div>
    );
};

export default Sociallogin;