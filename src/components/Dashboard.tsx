import { useState, useEffect } from 'react'
import { NAGOYA_SUBWAY_LINES, SAMPLE_TRAINS } from '../data/subwayData'
import './Dashboard.css'

interface DashboardProps {
  selectedLine: string | null
  selectedStation: string | null
}

interface RealtimeInfo {
  timestamp: string
  totalTrains: number
  onTimeRate: number
  avgDelay: number
  totalPassengers: number
}

const Dashboard = ({ selectedLine, selectedStation }: DashboardProps) => {
  const [realtimeInfo, setRealtimeInfo] = useState<RealtimeInfo>({
    timestamp: new Date().toLocaleTimeString('ja-JP'),
    totalTrains: SAMPLE_TRAINS.length,
    onTimeRate: 95.2,
    avgDelay: 1.3,
    totalPassengers: 1245689
  })

  const [congestionData, setCongestionData] = useState<{[key: string]: number}>({})

  // リアルタイム情報の更新
  useEffect(() => {
    const interval = setInterval(() => {
      setRealtimeInfo(prev => ({
        ...prev,
        timestamp: new Date().toLocaleTimeString('ja-JP'),
        onTimeRate: Math.max(90, Math.min(100, prev.onTimeRate + (Math.random() - 0.5) * 2)),
        avgDelay: Math.max(0, Math.min(5, prev.avgDelay + (Math.random() - 0.5) * 0.5)),
        totalPassengers: prev.totalPassengers + Math.floor((Math.random() - 0.5) * 100)
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  // 混雑度データの更新
  useEffect(() => {
    const interval = setInterval(() => {
      const newCongestionData: {[key: string]: number} = {}
      NAGOYA_SUBWAY_LINES.forEach(line => {
        line.stations.forEach(station => {
          newCongestionData[station.id] = Math.floor(Math.random() * 100)
        })
      })
      setCongestionData(newCongestionData)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const selectedLineData = selectedLine ? NAGOYA_SUBWAY_LINES.find(line => line.id === selectedLine) : null
  const selectedStationData = selectedStation ? 
    NAGOYA_SUBWAY_LINES.flatMap(line => line.stations).find(station => station.id === selectedStation) : null

  return (
    <div className="dashboard">
      {/* リアルタイム統計 */}
      <div className="dashboard-section">
        <h2>📊 リアルタイム統計</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🚇</div>
            <div className="stat-content">
              <div className="stat-value">{realtimeInfo.totalTrains}</div>
              <div className="stat-label">運行中の電車</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">⏰</div>
            <div className="stat-content">
              <div className="stat-value">{realtimeInfo.onTimeRate.toFixed(1)}%</div>
              <div className="stat-label">定時運行率</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">⚠️</div>
            <div className="stat-content">
              <div className="stat-value">{realtimeInfo.avgDelay.toFixed(1)}分</div>
              <div className="stat-label">平均遅延時間</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <div className="stat-value">{realtimeInfo.totalPassengers.toLocaleString()}</div>
              <div className="stat-label">総乗車人数（今日）</div>
            </div>
          </div>
        </div>
        
        <div className="last-update">
          最終更新: {realtimeInfo.timestamp}
        </div>
      </div>

      {/* 路線情報 */}
      {selectedLineData && (
        <div className="dashboard-section">
          <h2 style={{ color: selectedLineData.color }}>
            🚊 {selectedLineData.name}
          </h2>
          <div className="line-info">
            <div className="info-row">
              <span className="info-label">駅数:</span>
              <span className="info-value">{selectedLineData.stations.length}駅</span>
            </div>
            <div className="info-row">
              <span className="info-label">運行状況:</span>
              <span className="info-value status-normal">正常運行</span>
            </div>
            <div className="info-row">
              <span className="info-label">次の電車:</span>
              <span className="info-value">約2分後</span>
            </div>
          </div>
          
          {/* 路線の駅リスト */}
          <div className="stations-list">
            <h3>駅一覧</h3>
            <div className="stations-grid">
              {selectedLineData.stations.map(station => (
                <div 
                  key={station.id} 
                  className={`station-item ${selectedStation === station.id ? 'selected' : ''}`}
                >
                  <div className="station-info">
                    <span className="station-name">
                      {station.isMainStation && '⭐'} {station.name}
                    </span>
                    <div className="congestion-bar">
                      <div 
                        className="congestion-fill"
                        style={{ 
                          width: `${congestionData[station.id] || 50}%`,
                          backgroundColor: 
                            (congestionData[station.id] || 50) > 80 ? '#ff4757' :
                            (congestionData[station.id] || 50) > 60 ? '#ffa502' : '#2ed573'
                        }}
                      ></div>
                    </div>
                    <span className="congestion-text">
                      {(congestionData[station.id] || 50) > 80 ? '混雑' :
                       (congestionData[station.id] || 50) > 60 ? 'やや混雑' : '空いている'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 駅詳細情報 */}
      {selectedStationData && (
        <div className="dashboard-section">
          <h2>🏢 {selectedStationData.name}駅</h2>
          <div className="station-details">
            <div className="detail-card">
              <h3>混雑状況</h3>
              <div className="congestion-gauge">
                <div className="gauge-bg">
                  <div 
                    className="gauge-fill"
                    style={{ 
                      width: `${congestionData[selectedStationData.id] || 50}%`,
                      backgroundColor: 
                        (congestionData[selectedStationData.id] || 50) > 80 ? '#ff4757' :
                        (congestionData[selectedStationData.id] || 50) > 60 ? '#ffa502' : '#2ed573'
                    }}
                  ></div>
                </div>
                <div className="gauge-label">
                  {congestionData[selectedStationData.id] || 50}% - 
                  {(congestionData[selectedStationData.id] || 50) > 80 ? ' 非常に混雑' :
                   (congestionData[selectedStationData.id] || 50) > 60 ? ' やや混雑' : ' 空いています'}
                </div>
              </div>
            </div>
            
            <div className="detail-card">
              <h3>電車到着情報</h3>
              <div className="arrival-info">
                <div className="arrival-item">
                  <span className="arrival-destination">高畑方面</span>
                  <span className="arrival-time">約2分</span>
                </div>
                <div className="arrival-item">
                  <span className="arrival-destination">藤が丘方面</span>
                  <span className="arrival-time">約5分</span>
                </div>
              </div>
            </div>

            {selectedStationData.transferLines && selectedStationData.transferLines.length > 0 && (
              <div className="detail-card">
                <h3>乗り換え案内</h3>
                <div className="transfer-lines">
                  {selectedStationData.transferLines.map(lineId => (
                    <span key={lineId} className="transfer-line">
                      {lineId}線
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 運行情報 */}
      <div className="dashboard-section">
        <h2>📢 運行情報</h2>
        <div className="operation-info">
          <div className="info-item info-normal">
            <div className="info-icon">✅</div>
            <div className="info-content">
              <div className="info-title">東山線</div>
              <div className="info-desc">正常運行中</div>
            </div>
          </div>
          
          <div className="info-item info-normal">
            <div className="info-icon">✅</div>
            <div className="info-content">
              <div className="info-title">名城線</div>
              <div className="info-desc">正常運行中</div>
            </div>
          </div>
          
          <div className="info-item info-delay">
            <div className="info-icon">⚠️</div>
            <div className="info-content">
              <div className="info-title">桜通線</div>
              <div className="info-desc">約2分の遅れが発生しています</div>
            </div>
          </div>
          
          <div className="info-item info-normal">
            <div className="info-icon">✅</div>
            <div className="info-content">
              <div className="info-title">鶴舞線</div>
              <div className="info-desc">正常運行中</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
