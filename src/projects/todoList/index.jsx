import { useEffect, useState } from "react";
import Modal from "./modal";
import service from "./utility/service";

const TodoList = () => {
  const [list, setList] = useState([]);
  const [isOpenModal, setIsOpenModal] = useState(false);
  
  

  const handleClose = () => {
    setIsOpenModal(!isOpenModal);
  };

  const handleAddList = (payload) => {
    service.addList(payload);
    fetchList();
    handleClose();
  };

  const handleDelete = (id) => {
    service.deleteList(id)
    fetchList()
  }

  
  const fetchList = () => {
    const response = service.getList();
    setList(response.data);
  };
  
  useEffect(() => {
    fetchList();
  }, []);

  return (
    <>
      {/* parents*/}
      <div className=" flex flex-col justify-center items-center">
        <h1 className=" font-bold text-center text-3xl">List</h1>
        
        
        <div className=" w-[50%] p-5 border rounded-md ">
          {/* start parent button create*/}
          
          <button
            type="button"
            onClick={handleClose}
            className=" py-2 px-5 bg-blue-500 rounded-md"
          >
            <h3 className=" text-lg text-white ">Tambah</h3>
          </button>

          {/* start parent button create*/}

          {/* start parent form dan button edit dan delete */}
          <div className=" flex justify-between items-center p-2 bg-slate-200 rounded-md my-2">
            <div >
            {list.map((item,index) => {
          return (
            <div key={index} className=" flex items-center justify-center gap-3">
              <div>{item?.text}</div>
              <button
                type="button"
                className=" py-2 px-5 rounded-md bg-green-400"
              >
                v
              </button>
              <button
                type="button"
                className=" py-2 px-5 rounded-md bg-red-400"
                onClick={() => handleDelete(item?.id)}
              >
                x
              </button>
              <button
                type="button"
                className=" py-2 px-5 rounded-md bg-yellow-400"
                
              >
                e
              </button>
            </div>
          )
        })}
              
            </div>
          </div>
          {/* end parent form dan button edit dan delete */}
        </div>
      </div>
      {isOpenModal ? (
        <Modal close={handleClose} submit={handleAddList} />
      ) : null}
    </>
  );
};

export default TodoList;
