import PropTypes from 'prop-types';

const SearchCode = ({ text, setText, handleSearch }) => {
  return (
    <div className=" flex flex-col items-center justify-center my-5 gap-3">
      <input
        name="text"
        placeholder="input text here"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className=" outline-none bg-slate-300 bg-opacity-50 border-none w-[350px] h-[50px] px-5 py-2 rounded-lg border placeholder-black"
      />
      <button
        
        type="button"
        onClick={handleSearch}
        className=" bg-[#2D67F6] w-full px-5 py-2 rounded-lg h-[50px] cursor-pointer text-white text-center"
      >
        Search
      </button>
    </div>
  );
};

SearchCode.propTypes = {
    text:PropTypes.string,
    setText:PropTypes.func,
    handleSearch:PropTypes.func
}

export default SearchCode;
