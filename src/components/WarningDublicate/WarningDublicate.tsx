import { Modal } from "../Modal/Modal"

interface Props {
  updateCreatedGroup: () => void
  notUpdateCreatedGroup: () => void
}

export function WarningDublicate({ updateCreatedGroup, notUpdateCreatedGroup }: Props) {
  return (
    <Modal>
      <p>Группа с таким названием существует!</p>
      <button className="btn remove" onClick={notUpdateCreatedGroup}>
        Не изменять
      </button>
      <button className="btn" onClick={updateCreatedGroup}>
        Обновить
      </button>
    </Modal>
  )
}
