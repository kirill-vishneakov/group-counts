import { useState } from "react"
import type { Group } from "../types"

export function useGroupForm() {
  const [currentGroup, setCurrentGroup] = useState<Group>({
    title: "",
    amount: 0,
  })

  function resetCurrentGroup() {
    setCurrentGroup({
      title: "",
      amount: 0,
    })
  }

  function changeCurrentGroup(name: string, value: string) {
    setCurrentGroup(prev => ({ ...prev, [name]: name === "amount" ? +value : value }))
  }

  return {
    currentGroup,
    resetCurrentGroup,
    changeCurrentGroup,
  }
}
