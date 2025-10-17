"use client"

import * as React from "react"

export interface GaugeProps extends React.SVGAttributes<SVGSVGElement> {
  value: number
  size?: number
  strokeWidth?: number
}

const Gauge = React.forwardRef<SVGSVGElement, GaugeProps>(
  ({ value, size = 120, strokeWidth = 10, className, ...props }, ref) => {
    const center = size / 2
    const radius = center - strokeWidth
    const circumference = 2 * Math.PI * radius
    const offset = circumference - (value / 100) * circumference

    return (
      <svg ref={ref} width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={className} {...props}>
        <circle
          stroke="hsl(var(--secondary))"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={center}
          cy={center}
        />
        <circle
          stroke="hsl(var(--primary))"
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          r={radius}
          cx={center}
          cy={center}
          transform={`rotate(-90 ${center} ${center})`}
          style={{ transition: "stroke-dashoffset 0.35s ease-in-out" }}
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dy=".3em"
          className="text-2xl font-bold fill-foreground"
        >
          {`${Math.round(value)}%`}
        </text>
      </svg>
    )
  }
)
Gauge.displayName = "Gauge"

export { Gauge }
