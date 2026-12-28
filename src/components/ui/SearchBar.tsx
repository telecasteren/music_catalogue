import { useState } from "react";
import { InputField } from "./InputField";
import { PrimaryButton } from "./PrimaryButton";
import { SearchIcon } from "./icons";

interface SearchBarProps {
  label: string;
  query: string;
  onSearch: (query: string) => void;
}

export const SearchBar = ({ label, query, onSearch }: SearchBarProps) => {
  const [draft, setDraft] = useState(query);
  const canClear = query !== "" && draft === query;

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = canClear ? "" : draft;
    setDraft(next);
    onSearch(next);
  };

  return (
    <form className="search-container" onSubmit={handleSubmit}>
      <InputField
        label={label}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
      <PrimaryButton
        type="submit"
        text={canClear ? "Clear search" : "Search"}
        icon={<SearchIcon />}
      />
    </form>
  );
};
