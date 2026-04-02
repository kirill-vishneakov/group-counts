import { useState } from "react"
import type { Group, GroupsInfo, History } from "../types"
import { getHistory, saveHistory } from "../api/api"

export function useHistory() {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const [history, setHistory] = useState<History[]>(getHistory())
  const [openInfo, setOpenInfo] = useState<string>("")

  function changeIsHistoryOpen() {
    setIsHistoryOpen(prev => !prev)
  }

  function save(groups: Group[], groupsInfo: GroupsInfo) {
    const date = new Date().toLocaleDateString("ru-RU")

    setHistory(prev => {
      const index = prev.findIndex(p => p.date === date)

      const el: History = {
        date,
        groups,
        info: groupsInfo,
      }

      if (index !== -1) {
        const copy = [...prev]
        copy[index] = el
        saveHistory(copy)
        return copy
      }
      saveHistory([el, ...prev])

      return [el, ...prev]
    })
  }

  function addInfo(date: string) {
    setOpenInfo(prev => (prev ? "" : date))
  }

  return {
    isHistoryOpen,
    history,
    save,
    openInfo,
    addInfo,
    changeIsHistoryOpen,
  }
}
