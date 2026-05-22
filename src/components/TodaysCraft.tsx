import { useRef } from 'react'
import { flavors } from '../data/flavors'

export function TodaysCraft() {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollByCard = (direction: 'left' | 'right') => {
    const track = trackRef.current

    if (!track) {
      return
    }

    const card = track.querySelector<HTMLElement>('[data-flavor-card]')
    const cardWidth = card?.offsetWidth ?? 260
    const gap = 24

    track.scrollBy({
      left: direction === 'left' ? -(cardWidth + gap) * 2 : (cardWidth + gap) * 2,
      behavior: 'smooth',
    })
  }

  return (
    <section className="overflow-hidden pt-[18px] pb-14" aria-labelledby="craft-title">
      <h1
        id="craft-title"
        className="mb-[22px] text-center text-[clamp(21px,2vw,30px)] font-normal"
      >
        Today's Craft
      </h1>
      <div className="group relative">
        <button
          className="absolute left-2 top-[calc(50%-36px)] z-10 flex h-10 w-[70px] cursor-pointer items-center justify-center border-0 bg-[#dce7eb]/70 p-0 text-white opacity-0 transition duration-200 hover:bg-[#c8d8df] hover:opacity-100 group-hover:opacity-100 active:translate-y-px max-[820px]:left-1 max-[820px]:top-[calc(50%-30px)] max-[820px]:h-9 max-[820px]:w-14"
          type="button"
          aria-label="Previous flavors"
          onClick={() => scrollByCard('left')}
        >
          <span className="relative h-px w-10 bg-white max-[820px]:w-8">
            <span className="absolute top-1/2 left-0 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-b border-l border-white" />
          </span>
        </button>

        <div className="flavor-track" ref={trackRef}>
          {flavors.map((flavor) => (
            <article
              className="min-w-0 snap-start"
              data-flavor-card
              key={flavor.name}
            >
              <img
                className="aspect-square h-auto w-full object-cover"
                src={flavor.image}
                alt={`${flavor.name} gelato`}
              />
              <div className="flex items-start justify-between gap-3.5 pt-3">
                <div>
                  <h2 className="m-0 text-[13px] font-normal">{flavor.name}</h2>
                  <p className="mt-[3px] mb-0 text-[11px] text-[#6d6565]">
                    {flavor.note}
                  </p>
                </div>
                <span className="mt-[3px] text-[11px] text-[#6d6565]">
                  {flavor.price}
                </span>
              </div>
            </article>
          ))}
        </div>

        <button
          className="absolute right-2 top-[calc(50%-36px)] z-10 flex h-10 w-[70px] cursor-pointer items-center justify-center border-0 bg-[#dce7eb]/70 p-0 text-white opacity-0 transition duration-200 hover:bg-[#c8d8df] hover:opacity-100 group-hover:opacity-100 active:translate-y-px max-[820px]:right-1 max-[820px]:top-[calc(50%-30px)] max-[820px]:h-9 max-[820px]:w-14"
          type="button"
          aria-label="Next flavors"
          onClick={() => scrollByCard('right')}
        >
          <span className="relative h-px w-10 bg-white max-[820px]:w-8">
            <span className="absolute top-1/2 right-0 h-2.5 w-2.5 -translate-y-1/2 rotate-[-135deg] border-b border-l border-white" />
          </span>
        </button>
      </div>
    </section>
  )
}
