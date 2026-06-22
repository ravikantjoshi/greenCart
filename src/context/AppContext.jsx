import { useContext, createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(false);
  const [isSeller, setIsseller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, SetDebouncedSearchQuery] = useState("")

  // Fetch all products
  const fetchProducts = async () => {
    setProducts(dummyProducts);
  };

   //Debounce search query

     useEffect(()=>{
        const timer = setTimeout(() => {
          SetDebouncedSearchQuery(searchQuery)
        }, 1000);
        return () => clearTimeout(timer)
     },[searchQuery])


  // Add products to cart

  const addToCart = (itemId) => {
    let cartData = structuredClone(cartItems);
    console.log(cartData, "cartData");
    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }
    setCartItems(cartData);
    toast.success("Add to cart");
  };

  //Update cart Item quantity
  const updateCartItems = (itemId, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId] = quantity;
    setCartItems(cartData);
    toast.success("Cart Updated");
  };
  // Remove product from cart

  const removeFromCart = (itemId) => {
    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] -= 1;
      if (cartData[itemId] === 0) {
        delete cartData[itemId];
      }
    }
    toast.success("Remove from cart");
    setCartItems(cartData);
  };

  // Get cart item count

  const getCartCount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      totalAmount += cartItems[item];
    }
    return totalAmount;
  };

  //Get Cart total amount
  const getCartAmount = () => {
    let totalAmount = 0;
    for (let items in cartItems) {
      let itemInfo = products.find((product) => product._id === items);
      if (cartItems[items]) {
        totalAmount = itemInfo.offerPrice * cartItems[items];
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const value = {
    navigate,
    user,
    setUser,
    isSeller,
    setIsseller,
    showUserLogin,
    setShowUserLogin,
    products,
    addToCart,
    updateCartItems,
    removeFromCart,
    cartItems,
    searchQuery,
    setSearchQuery,
    debouncedSearchQuery,
    getCartCount,
    getCartAmount,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};
