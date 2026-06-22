import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets"

const SellerLogin = () => {
  const { isSeller, setIsseller, navigate,  } = useAppContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 

  useEffect(() => {
    if (isSeller) {
      navigate("/seller");
    }
  }, [isSeller]);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setIsseller(true);
  };
  

  return (
    !isSeller && (
      <form
        onSubmit={onSubmitHandler}
        className="relative flex flex-col gap-4 mt-16 m-auto items-start p-8 py-12 w-80 sm:w-[352px] text-gray-500 rounded-lg shadow-xl border border-gray-200 bg-white"
      >
         <img
          src={assets.cross_icon}
          alt="cross-icon"
          onClick={()=>navigate("/")}
          className="absolute top-4 right-4 w-4 h-4 cursor-pointer"
        />
        <p className="text-2xl font-medium m-auto"> Seller
          <span className="text-primary">Login</span>
        </p>
        <div className="w-full ">
          <p>Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="type here"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary"
            type="email"
          />
        </div>
        <div className="w-full ">
          <p>Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            placeholder="type here"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary"
            type="password"
          />
        </div>

        <button className="bg-primary  hover:bg-primary-dull transition-all text-white w-full py-2 rounded-md cursor-pointer">
          Login
        </button>
      </form>
    )
  );
};

export default SellerLogin;
