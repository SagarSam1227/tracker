import { useState } from "react";

export default function Navbar() {

    const [isOpen,setIsOpen] = useState(false)

    const handleNav = ()=>{
        setIsOpen(!isOpen)
    }

  return (
    <div className="w-full justify-items-center fixed top-0 z-50 bg-black">
      <div className="w-5/6 mx-auto h-28 text-center content-center relative">
        <h2 className="text-[#f6f2f2] text-xl font-bold">
         Equipment Tracker
        </h2>
        <div onClick={handleNav} className="h-10 w-10 cursor-pointer rounded-full border-[#FFDD33] content-center justify-items-center border-2 absolute top-0 bottom-0 right-0 self-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={30}
            height={30}
            viewBox="0 0 24 24"
          >
            <circle cx={12} cy={6} r={4} fill="#ededed"></circle>
            <path
              fill="#ededed"
              d="M20 17.5c0 2.485 0 4.5-8 4.5s-8-2.015-8-4.5S7.582 13 12 13s8 2.015 8 4.5"
              opacity={0.5}
            ></path>
          </svg>
        </div>
        {isOpen?
            <div className="absolute w-fit h-fit text-black font-bold text-xs rounded-xl bg-[white] flex flex-col right-0 top-24 ">
            <h2 className="rounded-t-xl bg-[#FFDD33]  p-3">sagarsam@gmail.com</h2>
            <button className="   p-3 border-b border-[#FFDD33]">Assets</button>
            <button className=" p-3  ">Logout</button>    
            </div>
            :
            null
        }
      </div>
      <hr className=" w-5/6 border border-[#ffdd3382]"></hr>
    </div>
  );
}
