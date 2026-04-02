import type { History } from "../../types"
import { GroupList } from "../GroupList/GroupList"

import styles from "./HistoryList.module.css"

interface Props {
  history: History[]
  openInfo: string
  addInfo: (date: string) => void
}

export function HistoryList({ history, openInfo, addInfo }: Props) {
  return (
    <div className={styles.history}>
      <h2 className="h2">История</h2>
      <div className={styles.content}>
        {history.map(el => (
          <div key={el.date} className={styles.el}>
            <div className={styles.elTitle}>
              <h3>{el.date}</h3>
              <span>
                {el.info.people} человек из {el.info.groups} групп
              </span>
              <button
                onClick={() => addInfo(el.date)}
                className={openInfo === el.date ? "btn remove" : "btn"}>
                {openInfo === el.date ? "Скрыть" : "Открыть"}
              </button>
            </div>
            <div>{openInfo === el.date && <GroupList groups={el.groups} />}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
