import { HistoryList } from "./components/HistoryList/HistoryList"

import "./App.css"
import { MainPage } from "./pages/MainPage/MainPage"
import { useHistory } from "./hooks/useHistory"

function App() {
  const { isHistoryOpen, history, save, openInfo, addInfo, changeIsHistoryOpen } = useHistory()

  return (
    <div className={isHistoryOpen ? "wrapper" : "wrapper-close"}>
      <MainPage save={save} />

      {isHistoryOpen && <HistoryList history={history} openInfo={openInfo} addInfo={addInfo} />}

      <button onClick={changeIsHistoryOpen} className="btn" style={{ backgroundColor: "#2c2c2c" }}>
        H
      </button>
    </div>
  )
}

export default App
