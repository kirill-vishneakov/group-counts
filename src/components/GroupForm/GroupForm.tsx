import { useRef, type ChangeEvent, type SubmitEvent } from "react"
import type { Group } from "../../types"

import styles from "./GroupForm.module.css"

interface Props {
  currentGroup: Group
  changeCurrentGroup: (name: string, value: string) => void
  updateGroups: () => void
}

export function GroupForm({ currentGroup, changeCurrentGroup, updateGroups }: Props) {
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    changeCurrentGroup(e.target.name, e.target.value)
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault()

    if (currentGroup.title && currentGroup.amount) updateGroups()

    titleRef.current?.focus()
  }

  const titleRef = useRef<HTMLInputElement>(null)

  return (
    <form onSubmit={handleSubmit} className={styles.container}>
      <input
        placeholder="Название группы"
        ref={titleRef}
        className="input"
        name="title"
        type="text"
        value={currentGroup.title}
        onChange={handleChange}
      />
      <input
        className="input"
        name="amount"
        type="number"
        value={currentGroup.amount}
        onChange={handleChange}
      />
      <button className="btn" type="submit">
        Создать
      </button>
    </form>
  )
}
