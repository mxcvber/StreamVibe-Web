const InfoChips = ({ items }: { items: string[] }) => {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-[6px] border border-black-15 bg-black-08 px-2.75 py-1.25 text-14 font-medium 2xl:rounded-sm 2xl:px-3.25 2xl:py-1.75 2xl:text-18"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

export default InfoChips
