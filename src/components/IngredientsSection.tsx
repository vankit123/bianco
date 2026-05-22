import { useState } from 'react'
import mangoesImage from '../../assets/f1.jpg'
import fruitImage from '../../assets/f2.jpg'
import dairyImage from '../../assets/f3.jpg'

const ingredientSlides = [
  {
    image: mangoesImage,
    alt: 'Fresh mangoes used for Bianco gelato',
  },
  {
    image: fruitImage,
    alt: 'Fresh seasonal fruit for Bianco gelato',
  },
  {
    image: dairyImage,
    alt: 'Natural dairy ingredients for Bianco gelato',
  },
]

export function IngredientsSection() {
  const [activeSlide, setActiveSlide] = useState(0)

  return (
    <section className="relative mb-[74px] w-full bg-[#f7f7f3] pb-10 max-[520px]:mb-[46px]">
      <div className="relative min-h-screen overflow-hidden max-[520px]:min-h-[80vh]">
        {ingredientSlides.map((slide, index) => (
          <img
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
              index === activeSlide ? 'opacity-100' : 'opacity-0'
            }`}
            src={slide.image}
            alt={slide.alt}
            key={slide.alt}
          />
        ))}
      </div>

      <div className="absolute top-[clamp(90px,12vw,150px)] left-[clamp(70px,9vw,125px)] max-w-[560px] text-white max-[820px]:right-[38px] max-[820px]:left-[46px] max-[520px]:top-16 max-[520px]:left-9">
        <h2 className="m-0 text-[clamp(24px,3vw,44px)] font-normal">
          Natural Ingredients
        </h2>
        <p className="mt-4 max-w-[540px] text-[13px] leading-[1.7] text-white">
          We use seasonal fruits, fresh dairy, and natural ingredients to craft
          gelato that feels clean, balanced, and true to flavor. Nothing more,
          nothing less.
        </p>
        <a
          href="/"
          className="mt-10 inline-flex min-w-[190px] justify-center border border-current px-[18px] py-4 text-[13px] font-bold leading-none tracking-[0.02em] uppercase transition hover:bg-white hover:text-[#231c20]"
        >
          Find Out More
        </a>
      </div>

      <div className="absolute right-0 bottom-5 left-0 flex justify-center gap-4">
        {ingredientSlides.map((slide, index) => (
          <button
            className={`h-1.5 w-1.5 rounded-full transition ${
              index === activeSlide ? 'bg-[#231c20]' : 'bg-[#d9d9d9]'
            }`}
            type="button"
            aria-label={`Show ingredient slide ${index + 1}`}
            aria-current={index === activeSlide}
            onClick={() => setActiveSlide(index)}
            key={slide.alt}
          />
        ))}
      </div>
    </section>
  )
}
