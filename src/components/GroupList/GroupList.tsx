import { useState, type ChangeEvent } from "react"
import { useModal } from "../../hooks/useModal"
import type { Group } from "../../types"
import { Modal } from "../Modal/Modal"
import styles from "./GroupList.module.css"

interface Props {
  groups: Group[]
  deleteGroup?: (title: string) => void
  changeGroup?: (title: string, amount: number) => void
}

export function GroupList({ groups, deleteGroup, changeGroup }: Props) {
  const [isModal, openModal, closeModal] = useModal()
  const [input, setInput] = useState(0)
  const [groupChangedTitle, setGroupChangedTitle] = useState("")

  function openModalAndSaveGroup(title: string) {
    setGroupChangedTitle(title)
    openModal()
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setInput(+event.target.value)
  }

  if (!deleteGroup || !changeGroup)
    return (
      <>
        <div className={styles.groups}>
          {groups.map(group => (
            <div className={styles.groupHistory} key={group.title}>
              <span className={styles.title}>{group.title}</span>
              <span className={styles.title}>{group.amount}</span>
            </div>
          ))}
        </div>
      </>
    )

  return (
    <>
      <div className={styles.groups}>
        {groups.map(group => (
          <div className={styles.group} key={group.title}>
            <span className={styles.title}>{group.title}</span>
            <span className={styles.title}>{group.amount}</span>
            <button className="btn" onClick={() => openModalAndSaveGroup(group.title)}>
              Изменить
            </button>
            <button className="btn remove" onClick={() => deleteGroup(group.title)}>
              Удалить
            </button>
          </div>
        ))}
      </div>

      {isModal && (
        <Modal>
          <p>Введите новое значение</p>
          <input type="number" className="input" value={input} onChange={handleChange} />
          <div>
            <button className="btn remove" onClick={closeModal}>
              Отмена
            </button>
            <button
              className="btn"
              onClick={() => {
                changeGroup(groupChangedTitle, input)
                closeModal()
                setInput(0)
              }}>
              Сохранить
            </button>
          </div>
        </Modal>
      )}
    </>
  )
}
