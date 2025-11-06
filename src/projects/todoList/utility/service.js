import storageManager from "./storageManager";

//buat fungsi untuk menambah list
const addList = (payload) => {
  //variable disini adalah listsekarang yang memiliki value get dari storage manager
  const currentList = storageManager.get();

  // kondisi ini jika tidak currentlist tidak bernilai null
  if (currentList !== null) {
    //maka akan dikombinasi
    // buat variable kombinasi item yang memiliki value
    // spread operator[...blabla] seluruh data array baru , dan
    // parameter payload yang berarti data yang baru
    const combineItem = [...currentList, payload];

    // lalu kita tangkap gabungan value tersebut
    // dan data tsb kita setke storage manager
    storageManager.set(combineItem);
  } else {
    // kondisi ini jika currentlist bernilai null
    // data payload atau data baru kita set ke storage manager
    // dan kita kita kasih kurung kotak supaya tipe datanya array
    // karena sebelumnya paylaod itu tipe daya object
    storageManager.set([payload]);
  }

  // kita return kan supaya datanya terbaca
  return {
    data: payload,
  };
};

const getList = () => {
  const items = storageManager.get();
  const response = {
    data: items !== null ? items : [],
  };
  return response;
};
const deleteList = (listId) => {
  const list = storageManager.get();
  const newList = list.filter((item) => item?.id !== listId);

  storageManager.set(newList);
};

const service = {
  addList,
  getList,
  deleteList,
};

export default service;
