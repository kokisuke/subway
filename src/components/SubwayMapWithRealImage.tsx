// 実際の名古屋市地下鉄路線図を背景として使用するコンポーネント
import React, { useState, useRef, useCallback } from 'react'
import { useRealtimeData } from '../hooks/useRealtimeData'
import './SubwayMapRealImage.css'

interface SubwayMapWithRealImageProps {
  selectedLine: string | null
  selectedStation: string | null
  onLineSelect: (lineId: string | null) => void
  onStationSelect: (stationId: string | null) => void
}

// 実際の路線図画像上での正確な座標（1200×1200の最適化された画像に基づく）
const REAL_MAP_STATIONS = {
  // 東山線（オレンジ色の線） - 最適化された座標（約0.528倍に縮小）
  'takabata': { x: 91, y: 800 },
  'hatta': { x: 91, y: 718 },
  'iwatsuka': { x: 91, y: 647 },
  'nakamura-koen': { x: 91, y: 562 },
  'nakamura-nisshin': { x: 91, y: 493 },
  'honjin': { x: 91, y: 435 },
  'kameshima': { x: 202, y: 419 },
  'nagoya': { x: 276, y: 492 },
  'fushimi': { x: 366, y: 557 },
  'sakae': { x: 463, y: 557 },
  'shinyakusa': { x: 554, y: 557 },
  'sengen': { x: 604, y: 557 },
  'imaike': { x: 646, y: 557 },
  'ikeshita': { x: 737, y: 557 },
  'kakuozan': { x: 782, y: 557 },
  'motoyama': { x: 832, y: 557 },
  'higashiyama-koen': { x: 896, y: 557 },
  'hoshigaoka': { x: 937, y: 557 },
  'ipponmatsu': { x: 977, y: 557 },
  'kamisya': { x: 1016, y: 557 },
  'hongo': { x: 1054, y: 557 },
  'fujigaoka': { x: 1096, y: 557 },

  // 名城線（紫色の環状線） - 1200×1200に最適化された座標
  'kanayama': { x: 276, y: 732 },
  'nippombashi': { x: 366, y: 678 },
  'yaba': { x: 412, y: 626 },
  'sakae-meijo': { x: 463, y: 557 }, // 栄駅（東山線と共通）
  'hisaya-odori': { x: 463, y: 492 },
  'city-hall': { x: 463, y: 419 },
  'meijo-koen': { x: 463, y: 347 },
  'kurokawa': { x: 463, y: 275 },
  'shiga': { x: 463, y: 203 },
  'heian-dori': { x: 463, y: 130 },
  'daikan-cho': { x: 554, y: 130 },
  'yada': { x: 646, y: 203 },
  'sunada': { x: 581, y: 238 },
  'chayagasaka': { x: 607, y: 264 },
  'jiyugaoka-meijo': { x: 634, y: 317 },
  'motoyama-meijo': { x: 832, y: 557 }, // 本山駅（東山線と共通）
  'yagoto': { x: 782, y: 678 },
  'mizuho-kuyakusho': { x: 737, y: 732 },
  'shin-mizuho': { x: 646, y: 800 },
  'sakurayama': { x: 554, y: 800 },
  'nishitakakura': { x: 463, y: 800 },

  // 桜通線（赤色の線） - 1200×1200に最適化された座標
  'nakamura-kuyakusho-sakura': { x: 132, y: 317 },
  'kokusai-center-sakura': { x: 185, y: 343 },
  'marunouchi-sakura': { x: 238, y: 370 },
  'hisaya-odori-sakura': { x: 463, y: 492 }, // 久屋大通（名城線と共通）
  'takebashi': { x: 422, y: 433 },
  'yoshino': { x: 449, y: 449 },
  'imaike-sakura': { x: 646, y: 557 }, // 今池（東山線と共通）
  'fukiage': { x: 607, y: 554 },
  'gokiso': { x: 634, y: 607 },
  'sakurayama-sakura': { x: 554, y: 800 }, // 桜山（名城線と共通）
  'shin-mizuho-sakura': { x: 646, y: 800 }, // 新瑞橋（名城線と共通）
  'mizuho': { x: 554, y: 739 },
  'sogo-rehab': { x: 528, y: 792 },
  'shibata': { x: 502, y: 845 },

  // 鶴舞線（青色の線） - 1200×1200に最適化された座標
  'kami-otai': { x: 158, y: 106 },
  'shonai': { x: 185, y: 132 },
  'shonai-dori': { x: 211, y: 158 },
  'asano': { x: 238, y: 185 },
  'marunouchi-tsurumai': { x: 238, y: 370 }, // 丸の内（桜通線と近接）
  'osu-kannon': { x: 291, y: 422 },
  'kami-maezucho': { x: 306, y: 449 },
  'tsurumai': { x: 328, y: 475 },
  'kanayama-tsurumai': { x: 276, y: 732 }, // 金山（名城線と共通）
  'yaba-tsurumai': { x: 412, y: 626 }, // 八事（名城線と共通）
  'tsukayama': { x: 317, y: 739 },
  'harada': { x: 370, y: 792 },
  'hirabari': { x: 422, y: 845 },
  'akaike': { x: 475, y: 872 },

  // 上飯田線（ピンク色の短い線） - 1200×1200に最適化された座標
  'kamiida': { x: 317, y: 185 },
  'heian-dori-kamiida': { x: 463, y: 130 }, // 平安通（名城線と共通）

  // 名港線（グリーン色の線） - 1200×1200に最適化された座標
  'kanayama-meiko': { x: 276, y: 732 }, // 金山（名城線・鶴舞線と共通）
  'nisshin': { x: 185, y: 686 },
  'tokai': { x: 158, y: 739 },
  'oto': { x: 132, y: 792 },
  'minami-kagota': { x: 106, y: 819 },
  'namiko': { x: 79, y: 845 }
}

const SubwayMapWithRealImage = ({ selectedLine, selectedStation, onLineSelect, onStationSelect }: SubwayMapWithRealImageProps) => {
  const { trains, ridership, isConnected, systemStatus } = useRealtimeData()
  const [imageLoaded, setImageLoaded] = useState(false)
  const [zoomLevel, setZoomLevel] = useState(1)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleImageLoad = useCallback(() => {
    setImageLoaded(true)
  }, [])

  const handleZoom = useCallback((delta: number) => {
    setZoomLevel(prev => Math.max(0.5, Math.min(3, prev + delta)))
  }, [])

  // ホイールによるズーム
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? -0.1 : 0.1
    handleZoom(delta)
  }, [handleZoom])

  return (
    <div className="subway-map-with-real-image">
      <div className="map-header">
        <h2>名古屋市営地下鉄 リアルタイム運行状況</h2>
        <div className="map-controls">
          <button 
            className={`control-btn ${!selectedLine ? 'active' : ''}`}
            onClick={() => onLineSelect(null)}
          >
            全路線表示
          </button>
          <div className="zoom-controls">
            <button onClick={() => handleZoom(0.1)} className="zoom-btn">+</button>
            <span className="zoom-level">{Math.round(zoomLevel * 100)}%</span>
            <button onClick={() => handleZoom(-0.1)} className="zoom-btn">-</button>
          </div>
          <div className={`connection-status ${isConnected ? 'online' : 'offline'}`}>
            <span className={`status-dot ${systemStatus}`}></span>
            {systemStatus === 'normal' ? '正常運行' : 
             systemStatus === 'delayed' ? '遅延' : '運休'}
          </div>
        </div>
      </div>

      {/* 実際の路線図画像を背景として使用 */}
      <div 
        className="real-map-container" 
        ref={containerRef}
        onWheel={handleWheel}
        style={{
          transform: `scale(${zoomLevel})`
        }}
      >
        <img 
          src="/map.png" 
          alt="名古屋市地下鉄路線図" 
          className="route-map-background"
          onLoad={handleImageLoad}
          style={{ width: '100%', height: 'auto' }}
        />
        
        {/* リアルタイム情報をオーバーレイ */}
        {imageLoaded && (
          <svg
            className="realtime-overlay"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none'
            }}
            viewBox="0 0 1200 1200"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* リアルタイム電車表示 */}
            {trains.map(train => {
              const stationCoord = REAL_MAP_STATIONS[train.targetStationId as keyof typeof REAL_MAP_STATIONS]
              if (!stationCoord) return null
              
              // 進行方向と進捗に基づいて電車の位置を計算
              const x = train.position.x
              const y = train.position.y
              
              return (
                <g key={train.id} className="train-realtime" style={{ pointerEvents: 'all' }}>
                  {/* 電車アイコン */}
                  <circle
                    cx={x}
                    cy={y}
                    r="12"
                    fill="#4A90E2"
                    stroke="white"
                    strokeWidth="3"
                    className="train-icon-circle"
                  />
                  
                  {/* 電車アイコン内部 */}
                  <text
                    x={x}
                    y={y + 4}
                    textAnchor="middle"
                    className="train-icon-text"
                    fontSize="18"
                    fill="white"
                    fontWeight="bold"
                  >
                    🚇
                  </text>
                  
                  {/* 乗車率インジケーター */}
                  <rect
                    x={x - 25}
                    y={y + 18}
                    width="50"
                    height="6"
                    fill="rgba(0,0,0,0.3)"
                    rx="3"
                  />
                  <rect
                    x={x - 25}
                    y={y + 18}
                    width={50 * train.occupancy}
                    height="6"
                    fill={
                      train.occupancy > 0.8 ? '#ff4444' :
                      train.occupancy > 0.6 ? '#ffaa00' : '#44ff44'
                    }
                    rx="3"
                  />
                  
                  {/* 乗車率パーセンテージ */}
                  <text
                    x={x}
                    y={y + 35}
                    textAnchor="middle"
                    className="occupancy-text"
                    fontSize="14"
                    fill="#333"
                    fontWeight="bold"
                  >
                    {Math.round(train.occupancy * 100)}%
                  </text>
                  
                  {/* 速度表示 */}
                  <text
                    x={x + 30}
                    y={y - 15}
                    textAnchor="start"
                    className="speed-text"
                    fontSize="12"
                    fill="#666"
                  >
                    {train.speed}km/h
                  </text>
                </g>
              )
            })}
            
            {/* 駅の混雑状況表示（主要駅のみ） */}
            {Object.entries(REAL_MAP_STATIONS).map(([stationId, coord]) => {
              const stationRidership = ridership[stationId]
              if (!stationRidership) return null
              
              const congestionLevel = stationRidership.current / stationRidership.capacity
              const color = congestionLevel > 0.8 ? '#ff4444' :
                           congestionLevel > 0.6 ? '#ffaa00' : '#44ff44'
              
              return (
                <g key={stationId} className="station-congestion" style={{ pointerEvents: 'all' }}>
                  <circle
                    cx={coord.x + 30}
                    cy={coord.y - 30}
                    r="10"
                    fill={color}
                    stroke="white"
                    strokeWidth="3"
                    opacity="0.8"
                    onClick={() => onStationSelect(stationId)}
                  />
                  
                  {/* 混雑率テキスト */}
                  <text
                    x={coord.x + 30}
                    y={coord.y - 50}
                    textAnchor="middle"
                    className="congestion-text"
                    fontSize="12"
                    fill="#333"
                    fontWeight="bold"
                  >
                    {Math.round(congestionLevel * 100)}%
                  </text>
                </g>
              )
            })}
            
            {/* 選択された駅のハイライト */}
            {selectedStation && REAL_MAP_STATIONS[selectedStation as keyof typeof REAL_MAP_STATIONS] && (
              <circle
                cx={REAL_MAP_STATIONS[selectedStation as keyof typeof REAL_MAP_STATIONS].x}
                cy={REAL_MAP_STATIONS[selectedStation as keyof typeof REAL_MAP_STATIONS].y}
                r="25"
                fill="none"
                stroke="#ffdc00"
                strokeWidth="4"
                className="selected-station-highlight"
                style={{ pointerEvents: 'none' }}
              />
            )}
          </svg>
        )}
      </div>

      {/* 凡例とコントロール */}
      <div className="map-legend">
        <h4>凡例</h4>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#44ff44' }}></span>
            <span>空いている (0-60%)</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#ffaa00' }}></span>
            <span>やや混雑 (60-80%)</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#ff4444' }}></span>
            <span>混雑 (80%以上)</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubwayMapWithRealImage
