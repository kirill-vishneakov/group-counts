import { useState } from "react"
import type { Group } from "../types"

export function useGroups() {
  const [groups, setGroups] = useState<Group[]>([])
  const [searchInput, setSearchInput] = useState("")
  const showGroups = groups.filter(show =>
    show.title.toLocaleLowerCase().includes(searchInput.toLocaleLowerCase())
  )

  function changeSearch(str: string) {
    setSearchInput(str)
  }

  function add(currentGroup: Group) {
    setGroups(prev => [currentGroup, ...prev])
  }

  function update(currentGroup: Group) {
    setGroups(prev =>
      prev.map(group => (group.title === currentGroup.title ? currentGroup : group))
    )
  }

  function changeGroup(title: string, amount: number) {
    setGroups(prev => prev.map(group => (group.title === title ? { title, amount } : group)))
  }

  function deleteGroup(title: string) {
    setGroups(prev => prev.filter(group => group.title !== title))
  }

  return {
    groups,
    showGroups,
    update,
    add,
    changeGroup,
    deleteGroup,
    changeSearch,
    searchInput,
  }
}
