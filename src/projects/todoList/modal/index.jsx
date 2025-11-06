import { useState } from "react";

const Modal = ({ close, submit }) => {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    const timeStamp = Math.floor(Date.now() / 1000);
    const submitPayload = {
      id: timeStamp,
      text,
    };
    console.log("grandis wahyu wardani", submitPayload);
    submit(submitPayload)
  };
  return (
    <>
      <div className=" w-full h-screen bg-white/80 absolute top-0 z-10">
        <div className=" absolute top-[100px] left-[25%] w-[50%] border border-blue-400 rounded-md p-5">
          <div>
            <input
              type="text"
              onChange={(e) => setText(e.target.value)}
              className=" w-full px-4 py-2 border border-blue-400 outline-none"
              placeholder="Grandis Wahyu Wardani"
            />
            {/* button */}
            <div className=" flex justify-end items-center gap-5 mt-5">
              <button
                className=" py-2 px-5 bg-blue-500 rounded-md"
                onClick={handleSubmit}
              >
                <h3 className=" text-lg text-white ">Tambah</h3>
              </button>
              <button
                className=" py-2 px-5 bg-red-500 rounded-md"
                onClick={close}
              >
                <h3 className=" text-lg text-white ">Tutup</h3>
              </button>
            </div>
            {/* button */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Modal;
