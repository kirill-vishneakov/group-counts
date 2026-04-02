import type { ReactNode } from "react"

import styles from "./Modal.module.css"

interface Props {
  children: ReactNode
}

export function Modal({ children }: Props) {
  return (
    <div className={styles.modal}>
      <div className={styles.modalContent}>{children}</div>
    </div>
  )
}
