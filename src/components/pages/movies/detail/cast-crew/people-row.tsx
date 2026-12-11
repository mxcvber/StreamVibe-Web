import { CarouselItem } from "@/components/shared/ui/carousel"
import type { MoviePerson } from "@/types/convert-movie"
import { PeopleCarousel } from "./people-carousel"
import { PersonCard } from "./person-card"

interface PeopleRowProps {
  id: string
  title: string
  people: MoviePerson[]
  emptyMessage: string
}

export default function PeopleRow({ id, title, people, emptyMessage }: PeopleRowProps) {
  if (people.length === 0) {
    return (
      <section aria-labelledby={id} className="movie-detail-box gap-4 lg:gap-5 2xl:gap-7.5">
        <h2 id={id} className="movie-detail-label flex-1">
          {title}
        </h2>

        <p className="text-14 font-medium text-grey-60 lg:text-16 2xl:text-18">{emptyMessage}</p>
      </section>
    )
  }

  return (
    <PeopleCarousel id={id} title={title} opts={{ align: "start", slidesToScroll: "auto", active: people.length > 1 }}>
      {people.map((person) => (
        <CarouselItem key={person.id} className="basis-1/4 pl-2.5 sm:basis-1/6 lg:basis-1/8 2xl:pl-5">
          <PersonCard person={person} />
        </CarouselItem>
      ))}
    </PeopleCarousel>
  )
}
