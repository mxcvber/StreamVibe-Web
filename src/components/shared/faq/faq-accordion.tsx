import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/shared/ui/accordion"
import { FaqItem } from "@/types/faq"

type FaqAccordionProps = {
  items: FaqItem[]
  defaultValue?: string
  className?: string
}

export function FaqAccordion({ items, defaultValue, className }: FaqAccordionProps) {
  return (
    <Accordion type="single" collapsible defaultValue={defaultValue} className={className}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          value={item.id}
          className="faq-divider px-2.5 py-6 lg:box-content lg:grid lg:min-h-13.5 lg:grid-cols-[auto_1fr_auto] lg:grid-rows-[auto_auto] lg:gap-x-4 lg:px-6 lg:*:data-[slot=accordion-content]:pointer-events-none lg:*:data-[slot=accordion-content]:col-start-2 lg:*:data-[slot=accordion-content]:row-start-2 lg:*:data-[slot=accordion-content]:self-start 2xl:min-h-16.75 2xl:gap-x-6 2xl:px-8.5 2xl:py-7.5 lg:[&>h3]:col-span-3 lg:[&>h3]:col-start-1 lg:[&>h3]:row-span-2 lg:[&>h3]:row-start-1 lg:[&>h3]:grid lg:[&>h3]:grid-cols-subgrid lg:[&>h3]:grid-rows-subgrid"
        >
          <AccordionTrigger className="cursor-pointer lg:col-span-3 lg:row-span-2 lg:grid lg:grid-cols-subgrid lg:grid-rows-subgrid lg:gap-y-0 2xl:gap-y-0 lg:[&>svg]:col-start-3 lg:[&>svg]:row-span-2 lg:[&>svg]:-my-3 lg:[&>svg]:self-center 2xl:[&>svg]:-my-3.75">
            <span className="flex h-11.5 min-w-10.5 shrink-0 items-center justify-center rounded-md border bg-muted px-3 text-16 font-semibold text-foreground lg:col-start-1 lg:row-span-2 lg:-my-6.75 lg:h-13.5 lg:min-w-12.5 lg:self-center lg:px-4 2xl:my-[-33.5px] 2xl:h-16.75 2xl:min-w-16 2xl:px-4.75 2xl:text-20">
              {item.number}
            </span>

            <span className="flex-1 lg:col-start-2 lg:row-start-1 lg:self-end">
              <span className="text-18 font-medium text-foreground lg:text-20 2xl:text-22">{item.question}</span>
            </span>
          </AccordionTrigger>

          <AccordionContent className="pt-3 pb-0 lg:pt-0">{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
