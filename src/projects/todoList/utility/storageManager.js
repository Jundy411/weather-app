// const course = [{
//     id:1,
//     title: "grandis wahyu wardani",
//     description: "jadi istri ya allah"
// }]

const storageName = "grandis";

const setItem = (value) => {
  const valueToString = JSON.stringify(value);
  localStorage.setItem(storageName, valueToString);
};

const getItem = () => {
  const localData = localStorage.getItem(storageName);
  if (localData) {
    return JSON.parse(localData);
  }
  return null;
};

const removeItem = () => {
  localStorage.remove(storageName);
};

const storageManager = {
  set: setItem,
  get: getItem,
  delete: removeItem,
};

export default storageManager;
