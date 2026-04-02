import { GroupForm } from "../../components/GroupForm/GroupForm"
import { GroupList } from "../../components/GroupList/GroupList"
import { SearchForm } from "../../components/SearchForm/SearchForm"
import { WarningDublicate } from "../../components/WarningDublicate/WarningDublicate"

import { useGroupForm } from "../../hooks/useGroupForm"
import { useGroups } from "../../hooks/useGroups"
import { useModal } from "../../hooks/useModal"

import type { Group, GroupsInfo } from "../../types"

import styles from "./MainPage.module.css"

interface Props {
  save: (groups: Group[], groupsInfo: GroupsInfo) => void
}

export function MainPage({ save }: Props) {
  const { currentGroup, resetCurrentGroup, changeCurrentGroup } = useGroupForm()
  const [isModal, openModal, closeModal] = useModal()
  const { groups, update, add, deleteGroup, showGroups, changeSearch, searchInput, changeGroup } =
    useGroups()

  const groupsInfo = {
    groups: groups.length,
    people: groups.reduce((acc, { amount }) => acc + amount, 0),
  }

  function updateGroups() {
    if (groups.find(group => group.title === currentGroup.title)) {
      return openModal()
    }
    add(currentGroup)
    resetCurrentGroup()
  }

  function updateCreatedGroup() {
    update(currentGroup)
    resetCurrentGroup()
    closeModal()
  }

  function notUpdateCreatedGroup() {
    resetCurrentGroup()
    closeModal()
  }

  return (
    <div className={styles.conteiner}>
      <div className={styles.page}>
        <h2 className="h2">
          {groupsInfo.people} Человек из {groupsInfo.groups} Групп
        </h2>
        <SearchForm changeSearch={changeSearch} searchInput={searchInput} />
        <GroupList changeGroup={changeGroup} groups={showGroups} deleteGroup={deleteGroup} />
        <GroupForm
          currentGroup={currentGroup}
          changeCurrentGroup={changeCurrentGroup}
          updateGroups={updateGroups}
        />
        <button className="btn" onClick={() => save(groups, groupsInfo)}>
          Сохранить
        </button>

        {isModal && (
          <WarningDublicate
            updateCreatedGroup={updateCreatedGroup}
            notUpdateCreatedGroup={notUpdateCreatedGroup}
          />
        )}
      </div>
    </div>
  )
}
