import { GenreCarousel } from '@/components/shared/genre-carousel/genre-carousel'
import { Container } from '@/components/shared/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { genres } from '@/data/genres'

const HEADING_ID = 'categories-heading'

export function CategoriesSection() {
  return (
    <section id='categories'>
      <Container>
        <GenreCarousel
          genres={genres}
          aria-labelledby={HEADING_ID}
          heading={
            <SectionHeading
              titleId={HEADING_ID}
              className='flex-1'
              title='Explore our wide variety of categories'
              description="Whether you're looking for a comedy to make you laugh, a drama to make you think, or a documentary to learn something new"
            />
          }
        />
      </Container>
    </section>
  )
}
