import { useState, useEffect, useCallback } from 'react'
import type { Train, RidershipData } from '../types'
import { SAMPLE_TRAINS, NAGOYA_SUBWAY_LINES, SAMPLE_RIDERSHIP_DATA } from '../data/subwayData'

/**
 * リアルタイム運行データを管理するカスタムフック
 */
export const useRealtimeData = () => {
  const [trains, setTrains] = useState<Train[]>(SAMPLE_TRAINS)
  const [ridership, setRidership] = useState<RidershipData>(SAMPLE_RIDERSHIP_DATA)
  const [isConnected, setIsConnected] = useState(true)
  const [systemStatus, setSystemStatus] = useState<'normal' | 'delayed' | 'disrupted'>('normal')
  const [lastUpdated, setLastUpdated] = useState(new Date())

  // 2D座標補間のヘルパー関数
  const lerpPosition = useCallback((start: { x: number; y: number }, end: { x: number; y: number }, progress: number) => ({
    x: start.x + (end.x - start.x) * progress,
    y: start.y + (end.y - start.y) * progress
  }), [])

  // 座標のコピー関数
  const clonePosition = useCallback((pos: { x: number; y: number }) => ({ x: pos.x, y: pos.y }), [])

  // 電車の位置を更新するシミュレーション
  useEffect(() => {
    const updateTrainPositions = () => {
      setTrains(currentTrains => 
        currentTrains.map(train => {
          const line = NAGOYA_SUBWAY_LINES.find(l => l.id === train.lineId)
          if (!line) return train

          // 目標駅のインデックスを取得
          const targetStationIndex = line.stations.findIndex(s => s.id === train.targetStationId)
          if (targetStationIndex === -1) return train

          // 現在の出発駅のインデックスを取得（目標駅の前の駅）
          const currentStationIndex = train.direction === 'forward'
            ? targetStationIndex === 0 ? line.stations.length - 1 : targetStationIndex - 1
            : (targetStationIndex + 1) % line.stations.length

          const currentStation = line.stations[currentStationIndex]
          const targetStation = line.stations[targetStationIndex]
          
          let newProgress = train.progress + 0.008 // 約125回の更新で駅間を移動

          if (newProgress >= 1.0) {
            // 目標駅に到着、次の駅を設定
            const nextStationIndex = train.direction === 'forward' 
              ? (targetStationIndex + 1) % line.stations.length
              : targetStationIndex === 0 ? line.stations.length - 1 : targetStationIndex - 1
            
            const nextStation = line.stations[nextStationIndex]
            newProgress = 0
            
            return {
              ...train,
              targetStationId: nextStation.id,
              position: clonePosition(targetStation.position),
              progress: newProgress,
              occupancy: Math.max(0.1, Math.min(0.95, train.occupancy + (Math.random() - 0.5) * 0.1)),
              speed: 45 + Math.floor(Math.random() * 20)
            }
          } else {
            // 駅間を移動中：現在の駅から目標駅に向かって補間
            const interpolatedPosition = lerpPosition(
              currentStation.position,
              targetStation.position,
              newProgress
            )
            
            return {
              ...train,
              position: interpolatedPosition,
              progress: newProgress,
              speed: 50 + Math.floor(Math.random() * 15)
            }
          }
        })
      )
    }

    const trainInterval = setInterval(updateTrainPositions, 125)
    return () => clearInterval(trainInterval)
  }, [lerpPosition, clonePosition])

  // 乗車率データの更新シミュレーション
  useEffect(() => {
    const updateRidership = () => {
      setRidership(current => {
        const updated = { ...current }
        
        Object.keys(updated).forEach(stationId => {
          const station = updated[stationId]
          const change = (Math.random() - 0.5) * 20
          
          updated[stationId] = {
            ...station,
            current: Math.max(0, Math.min(station.capacity, station.current + change)),
            trend: change > 5 ? 'up' : change < -5 ? 'down' : 'stable'
          }
        })
        
        return updated
      })
    }

    const ridershipInterval = setInterval(updateRidership, 5000)
    return () => clearInterval(ridershipInterval)
  }, [])

  // システム状況のシミュレーション
  useEffect(() => {
    const simulateSystemStatus = () => {
      const statusOptions: Array<'normal' | 'delayed' | 'disrupted'> = ['normal', 'normal', 'normal', 'delayed', 'normal']
      setSystemStatus(statusOptions[Math.floor(Math.random() * statusOptions.length)])
    }

    const statusInterval = setInterval(simulateSystemStatus, 15000)
    return () => clearInterval(statusInterval)
  }, [])

  // 接続状況のシミュレーション
  useEffect(() => {
    const simulateConnection = () => {
      setIsConnected(Math.random() > 0.05)
      setLastUpdated(new Date())
    }

    const connectionInterval = setInterval(simulateConnection, 10000)
    return () => clearInterval(connectionInterval)
  }, [])

  return {
    trains,
    ridership,
    isConnected,
    systemStatus,
    lastUpdated
  }
}
