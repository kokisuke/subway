// 名古屋市地下鉄リアルタイム運行状況 - 型定義

export interface Position2D {
  x: number
  y: number
}

export interface Station {
  id: string
  name: string
  position: Position2D
  transferLines?: string[]
  isMainStation?: boolean
}

export interface SubwayLine {
  id: string
  name: string
  color: string
  stations: Station[]
  isLoop?: boolean
  visible?: boolean
}

export interface Train {
  id: string
  lineId: string
  position: Position2D
  targetStationId: string
  progress: number // 0-1
  occupancy: number // 乗車率 0-1
  speed: number // km/h
  direction?: 'forward' | 'backward'
}

export interface RidershipData {
  [stationId: string]: {
    current: number
    capacity: number
    trend: 'up' | 'down' | 'stable'
    waitingCount: number
  }
}

export interface RealtimeData {
  trains: Train[]
  ridership: RidershipData
  systemStatus: 'normal' | 'delayed' | 'disrupted'
  lastUpdated: Date
}

export interface TrainStatus {
  id: string
  nextStation: string
  arrivalTime: string
  delay: number // 分
  carCount: number
  isExpress: boolean
}
