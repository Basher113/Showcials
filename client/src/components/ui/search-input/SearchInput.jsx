import { SearchWrap, SearchField, SearchIcon } from "./SearchInput.styles";
import {Search} from "lucide-react"

const SearchInput = ({ value, onChange, placeholder = "Search..." }) => {
  return (
    <SearchWrap>
      <SearchIcon>
        <Search />
      </SearchIcon>
      <SearchField value={value} onChange={onChange} placeholder={placeholder} />
    </SearchWrap>
  );
};

export default SearchInput;
