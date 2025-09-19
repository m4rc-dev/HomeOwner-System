"use client"

import * as React from "react"

type ChartProps = {
  data: any[]
  x: (d: any) => any
  y: (d: any) => any
  children: React.ReactNode
  className?: string
}

const ChartContext = React.createContext<{
  data: any[]
  x: (d: any) => any
  y: (d: any) => any
} | null>(null)

const Chart = ({ data, x, y, children, className }: ChartProps) => {
  const value = React.useMemo(() => ({ data, x, y }), [data, x, y])
  return (
    <ChartContext.Provider value={value}>
      <div className={className}>{children}</div>
    </ChartContext.Provider>
  )
}

const useChartContext = () => {
  const context = React.useContext(ChartContext)
  if (!context) {
    throw new Error("Chart components must be used within a Chart component")
  }
  return context
}

type ChartContainerProps = {
  children: React.ReactNode
  className?: string
}

const ChartContainer = ({ children, className }: ChartContainerProps) => {
  return (
    <svg className={className} width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
      {children}
    </svg>
  )
}

type ChartGridProps = {
  horizontal?: boolean
  vertical?: boolean
  className?: string
}

const ChartGrid = ({ horizontal = true, vertical = false, className }: ChartGridProps) => {
  return (
    <g className={className}>
      {horizontal && (
        <>
          <line x1="0" y1="25%" x2="100%" y2="25%" stroke="currentColor" strokeOpacity={0.1} />
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeOpacity={0.1} />
          <line x1="0" y1="75%" x2="100%" y2="75%" stroke="currentColor" strokeOpacity={0.1} />
        </>
      )}
      {vertical && (
        <>
          <line x1="20%" y1="0" x2="20%" y2="100%" stroke="currentColor" strokeOpacity={0.1} />
          <line x1="40%" y1="0" x2="40%" y2="100%" stroke="currentColor" strokeOpacity={0.1} />
          <line x1="60%" y1="0" x2="60%" y2="100%" stroke="currentColor" strokeOpacity={0.1} />
          <line x1="80%" y1="0" x2="80%" y2="100%" stroke="currentColor" strokeOpacity={0.1} />
        </>
      )}
    </g>
  )
}

type ChartAxisXProps = {
  className?: string
}

const ChartAxisX = ({ className }: ChartAxisXProps) => {
  return <line x1="0" y1="100%" x2="100%" y2="100%" stroke="currentColor" strokeOpacity={0.2} className={className} />
}

type ChartBarProps = {
  x: string
  y: string
  className?: string
  colors?: string[]
}

const ChartBar = ({ x: xKey, y: yKey, className, colors }: ChartBarProps) => {
  const { data, x, y } = useChartContext()

  if (!data || !Array.isArray(data) || data.length === 0) {
    return null
  }

  // Calculate max value for scaling
  const maxValue = Math.max(...data.map((d) => y(d)))

  // Calculate bar width based on data length
  const barWidth = 80 / data.length
  const barGap = 20 / (data.length - 1 || 1)

  return (
    <g className={className}>
      {data.map((d, i) => {
        const xPosition = i * (barWidth + barGap) + 10
        const barHeight = (y(d) / maxValue) * 95
        const yPosition = 100 - barHeight

        // Use color from colors array if provided, otherwise use currentColor
        const fill = colors && colors[i % colors.length] ? colors[i % colors.length] : "currentColor"

        return (
          <rect
            key={i}
            x={`${xPosition}%`}
            y={`${yPosition}%`}
            width={`${barWidth}%`}
            height={`${barHeight}%`}
            fill={fill}
            rx="2"
          />
        )
      })}
    </g>
  )
}

type ChartLineProps = {
  x: string
  y: string
  className?: string
}

const ChartLine = ({ x: xKey, y: yKey, className }: ChartLineProps) => {
  const { data, x, y } = useChartContext()

  if (!data || !Array.isArray(data) || data.length === 0) {
    return null
  }

  // Calculate max value for scaling
  const maxValue = Math.max(...data.map((d) => y(d)))

  // Create path data
  const pathData = data
    .map((d, i) => {
      const xValue = (i / (data.length - 1)) * 100
      const yValue = 100 - (y(d) / maxValue) * 95
      return `${i === 0 ? "M" : "L"} ${xValue} ${yValue}`
    })
    .join(" ")

  return <path d={pathData} stroke="currentColor" strokeWidth="2" fill="none" className={className} />
}

type ChartAreaProps = {
  x: string
  y: string
  className?: string
}

const ChartArea = ({ x: xKey, y: yKey, className }: ChartAreaProps) => {
  const { data, x, y } = useChartContext()

  if (!data || !Array.isArray(data) || data.length === 0) {
    return null
  }

  // Calculate max value for scaling
  const maxValue = Math.max(...data.map((d) => y(d)))

  // Create path data for the area
  const pathData = data
    .map((d, i) => {
      const xValue = (i / (data.length - 1)) * 100
      const yValue = 100 - (y(d) / maxValue) * 95
      return `${i === 0 ? "M" : "L"} ${xValue} ${yValue}`
    })
    .join(" ")

  // Complete the path by adding points at the bottom
  const areaData = `${pathData} L100 100 L0 100 Z`

  return <path d={areaData} fill="currentColor" className={className} opacity={0.1} />
}

type ChartDonutProps = {
  value: number
  max?: number
  className?: string
  strokeWidth?: number
  color?: string
}

const ChartDonut = ({ value, max = 100, className, strokeWidth = 10, color = "currentColor" }: ChartDonutProps) => {
  const percentage = (value / max) * 100
  const radius = 50 - strokeWidth / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <svg className={className} width="100%" height="100%" viewBox="0 0 100 100">
      {/* Background circle */}
      <circle
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeOpacity={0.1}
      />
      {/* Foreground circle */}
      <circle
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
      />
    </svg>
  )
}

export { Chart, ChartArea, ChartAxisX, ChartBar, ChartContainer, ChartDonut, ChartGrid, ChartLine }
