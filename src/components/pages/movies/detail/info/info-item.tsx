import type { ReactNode } from "react"

interface InfoItemProps {
  icon: ReactNode
  label: string
  children: ReactNode
}

export function InfoItem({ icon, label, children }: InfoItemProps) {
  return (
    <div className="flex flex-col gap-2.5 2xl:gap-3.5">
      <dt className="movie-detail-label flex items-center gap-0.5 2xl:gap-1 [&_svg]:size-5 [&_svg]:shrink-0 2xl:[&_svg]:size-6">
        {icon}
        {label}
      </dt>

      <dd className="text-16 font-semibold 2xl:text-20">{children}</dd>
    </div>
  )
}
