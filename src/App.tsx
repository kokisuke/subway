import { useState } from 'react'
import SubwayMapWithRealImage from './components/SubwayMapWithRealImage'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const [selectedLine, setSelectedLine] = useState<string | null>(null)
  const [selectedStation, setSelectedStation] = useState<string | null>(null)

  return (
    <div className="app-container">
      {/* ヘッダー */}
      <header className="app-header">
        <div className="header-content">
          <h1>🚇 名古屋市地下鉄リアルタイム運行状況</h1>
          <div className="header-status">
            <span className="status-indicator online"></span>
            <span>リアルタイム運行情報</span>
          </div>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="app-main">
        {/* 路線図エリア */}
        <div className="map-container">
          <SubwayMapWithRealImage 
            selectedLine={selectedLine}
            selectedStation={selectedStation}
            onLineSelect={setSelectedLine}
            onStationSelect={setSelectedStation}
          />
        </div>

        {/* ダッシュボードエリア */}
        <div className="dashboard-container">
          <Dashboard 
            selectedLine={selectedLine}
            selectedStation={selectedStation}
          />
        </div>
      </main>
    </div>
  )
}

export default App
