import Image from "next/image"
import Link from "next/link"
import { UserIcon } from "@/components/icons/user"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/shared/ui/tooltip"
import type { MoviePerson } from "@/types/convert-movie"

interface PersonCardProps {
  person: MoviePerson
}

export function PersonCard({ person }: PersonCardProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          href={`/people/${person.id}`}
          className="flex flex-col gap-2 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:gap-2.5 2xl:rounded-lg"
        >
          <div className="relative aspect-70/75 overflow-hidden rounded-md bg-black-15 lg:aspect-87.5/89 2xl:aspect-[102.13/109] 2xl:rounded-lg">
            {person.photoUrl ? (
              <Image
                src={person.photoUrl}
                alt={person.name}
                fill
                sizes="(min-width: 1536px) 103px, (min-width: 1280px) 99px, (min-width: 1024px) 121px, (min-width: 768px) 141px, (min-width: 640px) 106px, calc(25vw - 28px)"
                className="object-cover"
              />
            ) : (
              <span className="flex size-full items-center justify-center text-grey-60 [&_svg]:size-1/2">
                <UserIcon />
                <span className="sr-only">{person.name}</span>
              </span>
            )}
          </div>

          {person.role && <p className="line-clamp-2 text-12 font-medium text-grey-60 lg:text-14">{person.role}</p>}
        </Link>
      </TooltipTrigger>

      <TooltipContent side="top" sideOffset={4}>
        {person.name}
      </TooltipContent>
    </Tooltip>
  )
}
