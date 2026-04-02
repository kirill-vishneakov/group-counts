import { useState } from "react"

export function useModal(): [boolean, () => void, () => void] {
  const [isModal, setIsModal] = useState(false)

  function openModal() {
    setIsModal(true)
  }

  function closeModal() {
    setIsModal(false)
  }

  return [isModal, openModal, closeModal]
}
