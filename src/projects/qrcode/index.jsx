import { useState } from "react";
import SearchCode from "./search";
import QRCode from "react-qr-code";
import { FaQrcode } from "react-icons/fa";

const QrCode = () => {
  const [text, setText] = useState("");
  const [qrCode, setQrCode] = useState("");

  const handleSearch = () => {
    setQrCode(text);
  };
  return (
    <div className=" w-full h-screen flex flex-col justify-center items-center">
      <div className=" rounded-3xl shadow-2xl">
        <div className=" px-7 py-5">
          <div className="  text-center">
            <p className="flex justify-center text-4xl text-[#2D67F6]">
              <FaQrcode />
            </p>
            <div className=" my-5">

            <h1 className=" font-bold text-3xl">Your Name Code</h1>
            <h4>You can scan and share your code name</h4>
            </div>
          </div>
          <div className=" flex justify-center">
            <QRCode
              id="qr-code-value"
              value={qrCode}
              bgColor="white"
              size={150}
            />
          </div>
          <SearchCode
            text={text}
            setText={setText}
            handleSearch={() => handleSearch()}
          />
        </div>
      </div>
    </div>
  );
};

export default QrCode;
