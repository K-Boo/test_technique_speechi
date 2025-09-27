import type { ChangeEvent, FormEvent} from "react";
import {useState} from "react";

interface SearchBarProps {
    parentFunction :(searchInput:string) => void;
}

const SearchBar = ({parentFunction}: SearchBarProps) => {
    
    const [searchInput, setSearchInput] = useState<string>('');
    
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setSearchInput(e.target.value);
    };

    const onSubmitFunction = (e:FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        parentFunction(searchInput);
    }

    return (
        <form onSubmit={onSubmitFunction}>  
            <input
                type="text"
                placeholder="Titre du film"
                value={searchInput}
                onChange={handleChange}
            />
            <button type="submit">Rechercher</button>
        </form>
    );
};

export default SearchBar;