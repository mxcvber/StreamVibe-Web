import type { ReactNode } from "react"
import { Container } from "@/components/shared/container"

interface MovieDetailBodyProps {
  description: ReactNode
  info: ReactNode
  castCrew: ReactNode
}

export function MovieDetailBody({ description, info, castCrew }: MovieDetailBodyProps) {
  return (
    <Container className="mt-section-laptop grid grid-cols-1 gap-5 lg:mt-20 xl:grid-cols-[minmax(0,1fr)_416px] xl:grid-rows-[auto_1fr] 2xl:mt-25 2xl:grid-cols-[minmax(0,1fr)_519px] 2xl:gap-y-7.5">
      <div className="xl:col-start-1 xl:row-start-1">{description}</div>
      <div className="xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:self-start">{info}</div>
      <div className="xl:col-start-1 xl:row-start-2 xl:self-start">{castCrew}</div>
    </Container>
  )
}
