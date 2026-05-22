import chefImage from '../../assets/chef.jpg'

export function ChefSection() {
  return (
    <section className="grid min-h-screen w-full grid-cols-[minmax(0,0.85fr)_minmax(420px,1.15fr)] items-center gap-[clamp(38px,5vw,76px)] max-[820px]:min-h-0 max-[820px]:grid-cols-1">
      <div className="h-full min-h-screen max-h-[90%]">
        <img
          className="h-[90%] w-full object-cover"
          src={chefImage}
          alt="Chef Andrea plating a dessert"
        />
      </div>
      <div className="w-full max-w-[900px] pr-[clamp(24px,5vw,72px)] max-[820px]:order-first max-[820px]:px-6 max-[520px]:px-[18px] ml-20">
        <h2 className="mb-7 text-[50px] font-bold">
          Chef Andrea
        </h2>
        <p className="mb-5 max-w-[900px] text-[15px] leading-[1.8] text-[#6f6868]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae
          lacus consequat, fermentum tortor ac, congue sem. Integer viverra
          ligula non mi placerat, sed accumsan turpis cursus.      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vitae
          lacus consequat, fermentum tortor ac, congue sem. Integer viverra
          ligula non mi placerat, sed accumsan turpis cursus.
        </p>
        <p className="mb-5 max-w-[760px] text-[15px] leading-[1.8] text-[#6f6868]">
          Praesent vel purus vel magna mollis posuere. Vivamus aliquet tortor
          at ante convallis, ut volutpat lectus vulputate.
        </p>
        <a
          href="/"
          className="mt-[18px] inline-flex min-w-[126px] justify-center border border-current px-[18px] py-3 text-[11px] leading-none tracking-[0.02em] uppercase transition hover:bg-[#231c20] hover:text-white"
        >
          Find Out More
        </a>
      </div>
    </section>
  )
}
