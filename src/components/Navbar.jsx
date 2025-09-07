import { AiOutlineUser } from "react-icons/ai";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { IoSearchOutline } from "react-icons/io5";

const Navbar = () => {
  return (
    <nav className="w-full shadow-md bg-white fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Left Menu */}
        <ul className="hidden md:flex items-center gap-[50px] text-[18px] font-normal text-[rgba(26, 26, 26, 1)]">
          <li className="hover:text-green-500 cursor-pointer">Home</li>
          <li className="hover:text-green-500 cursor-pointer">Shop</li>
          <li className="hover:text-green-500 cursor-pointer">Blogs</li>
          <li className="hover:text-green-500 cursor-pointer">Contact</li>
        </ul>

        {/* Logo */}
        <div className="flex items-center justify-center">
          <img 
            src="/src/assets/Frame.png" 
            alt="Logo" 
            className="h-12 w-12 object-contain"
          />
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-[53px] text-[18px] font-normal text-[rgba(26, 26, 26, 1)]">
          <div className="flex gap-2 justify-center items-center">
            <button className="font-medium hover:text-green-500">Login</button>
          < AiOutlineUser className="text-lg w-[24px] h-[24px] cursor-pointer hover:text-green-500" />
          </div>
          <IoSearchOutline className="text-lg w-[24px] h-[24px] cursor-pointer hover:text-green-500" />

          {/* Cart Icon with Badge */}
          <div className="relative cursor-pointer w-[33px] h-[29px]">
            <HiOutlineShoppingBag size={27} className=" hover:text-green-500" />
            <span className="absolute top-0.5 right-0.5 bg-black text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
              0
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
