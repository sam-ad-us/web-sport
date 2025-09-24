"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
  XAxis,
  YAxis,
} from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const performanceData = [
  { month: "January", performance: 186 },
  { month: "February", performance: 305 },
  { month: "March", performance: 237 },
  { month: "April", performance: 73 },
  { month: "May", performance: 209 },
  { month: "June", performance: 214 },
]

const attendanceData = [{ month: "june", attendance: 250, fill: "var(--color-attendance)" }]


const chartConfig = {
  performance: {
    label: "Performance",
    color: "hsl(var(--primary))",
  },
  attendance: {
    label: "Attendance",
    color: "hsl(var(--accent))",
  },
}

export default function PlayerPerformancePage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <h1 className="text-2xl font-bold">Your Performance</h1>
      <p className="text-muted-foreground">
        Track your progress and attendance.
      </p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Performance Over Time</CardTitle>
            <CardDescription>January - June 2024</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig}>
              <BarChart accessibilityLayer data={performanceData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <YAxis />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dashed" />}
                />
                <Bar
                  dataKey="performance"
                  fill="var(--color-performance)"
                  radius={4}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Attendance</CardTitle>
            <CardDescription>Your attendance for the current month.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ChartContainer
              config={chartConfig}
              className="mx-auto aspect-square h-[250px]"
            >
              <RadialBarChart
                data={attendanceData}
                startAngle={-90}
                endAngle={270}
                innerRadius="60%"
                outerRadius="100%"
              >
                <PolarGrid
                  gridType="circle"
                  radialLines={false}
                  stroke="none"
                  className="first:fill-muted last:fill-background"
                  polarRadius={[100, 75]}
                />
                <RadialBar dataKey="attendance" background cornerRadius={10} />
                <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
                </PolarRadiusAxis>
                 <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel nameKey="attendance" />}
                />
              </RadialBarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
