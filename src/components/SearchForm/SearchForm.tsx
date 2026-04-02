import { type ChangeEvent } from "react"

interface Props {
  changeSearch: (str: string) => void
  searchInput: string
}

export function SearchForm({ changeSearch, searchInput }: Props) {
  function handleChangeSearchGroup(e: ChangeEvent<HTMLInputElement>) {
    changeSearch(e.currentTarget.value)
  }

  return (
    <input
      className="input"
      placeholder="Поиск групп"
      style={{ width: "95%" }}
      type="text"
      value={searchInput}
      onChange={handleChangeSearchGroup}
    />
  )
}
