export interface Group {
  title: string
  amount: number
}

export interface GroupsInfo {
  groups: number
  people: number
}

export interface History {
  date: string
  groups: Group[]
  info: GroupsInfo
}
