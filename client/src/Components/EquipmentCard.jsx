import cardImage from "../assets/Images/mouse.png";


export default function EquipmentCard() {
  return (
    <div className="max-w-sm overflow-hidden shadow-lg rounded-xl border-2 bg-[#1b1b1b] border-[#ffdd332f] ">
    <div className="p-3">
    <img
      className="w-full rounded-xl"
      src={cardImage}
      alt="Sunset in the mountains "
    ></img>
    </div>
      <div className="px-6 py-4 mt-2 rounded-xl  relative text-[#e9e9e9] ">
        <div className="font-bold text-xl mb-2">Mouse</div>
        <p className="text-base mb-10">
          dfhdfd ididid wlelelele fdidididid
        </p>
        <button className="px-3 text-black mt-5 right-2 absolute bottom-2 py-2 rounded-full text-xs font-bold bg-[#FFDD33]">Request</button>
      </div>
    </div>
  );
}
