import {useState} from "react";

function SearchBar({onSearch}) {
    const [input, setInput] = useState("");
    function handleSubmit(e){
        e.preventDefault();
        onSearch(input);
    }
    return (
        <form className="search-form" onSubmit={handleSubmit}>
            <input type="text"
                placeholder="Search Movie"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">Search</button>
        </form>
    );
}

export default SearchBar;