import LoginBox from "../Components/Login/LoginBox";
import background from "../assets/Images/background.jpg";

export default function Login() {
  return (
    <div className="relative h-screen">
      <div className="w-full h-screen bg-[#FFDD33]">
        <div className="w-1/2 h-screen  bg-[black]"></div>
      </div>
      <div className="z-10 h-screen  absolute top-0 w-full bg-[#ff000000]"></div>
      <div className="w-full h-screen absolute content-center z-20 top-0 justify-items-center bg-[#FFDD33]">
        <div className="bg-[#FFDD33] rounded-lg"
          style={{
            boxShadow: "rgba(0, 0, 0, 0.25) 0px 8px 24px",
          }}
         >
          <LoginBox />
        </div>
      </div>
    </div>
  );
}

//  <div className="w-full h-1/2 bg-[#FFDD33] rounded-bl-full"></div>
//         <div className="w-full h-1/2 bg-[#000000] rounded-tr-[500px]"></div>
