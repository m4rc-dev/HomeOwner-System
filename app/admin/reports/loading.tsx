import { BarChart } from "lucide-react"

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <BarChart className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
        <p className="text-emerald-700 font-medium">Loading reports...</p>
      </div>
    </div>
  )
}
