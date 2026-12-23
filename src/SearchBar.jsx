function SearchBar(props) {
  return (
    <input
      type="text"
      placeholder="Search students..."
      value={props.search}
      onChange={(e) => props.setSearch(e.target.value)}
    />
  );
}

export default SearchBar;
