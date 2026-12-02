 
function SearchBar({ searchQuery, onSearchChange }) {
const  handleChange = (event) => {
    onSearchChange(event.target.value)
  }
  return (
    <input
        type="text"
        value={searchQuery}
        onChange={handleChange}
        placeholder="Search students..."
        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  )
}

export default SearchBar