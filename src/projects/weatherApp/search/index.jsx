// import PropTypes from "prop-types";

const SearchForm = ({ search, setSearch, handleSearch,keyPress }) => {
  return (
    <>
      <div className="flex justify-center items-center gap-5">
        <input
          type="text"
          placeholder="type city"
          name="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyPress={keyPress}
          className=" outline-none bg-white bg-opacity-50 my-10 border-none w-[500px] h-[50px] px-5 py-2 rounded-full placeholder-white focus:bg-white focus:placeholder-slate-400"
        />
        <button
          type="button"
          className=" bg-white text-white bg-opacity-50 hover:bg-white hover:text-black px-5 py-2 rounded-full h-[50px]"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>
    </>
  );
};

// SearchForm.propTypes = {
//   search: PropTypes.node,
//   setSearch: PropTypes.node,
//   handleSearch: PropTypes.func,
// };

export default SearchForm;
