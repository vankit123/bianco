import heroImage from '../../assets/herosection.jpg'

export function Hero() {
  return (
    <section className=" max-[520px]:px-0" aria-label="Bianco hero">
      <img
        className="h-full min-h-[430px] w-full object-cover object-center max-[820px]:h-[64vh] max-[820px]:min-h-[360px]"
        src={heroImage}
        alt="Woman tasting a Bianco gelato cone"
      />
    </section>
  )
}
