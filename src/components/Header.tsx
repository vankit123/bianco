import logo from "../../assets/bianco.jpg";

const menuItems = ["Our Story", "Gelato", "Flavors", "Lab"];

export function Header() {
  return (
    <header className="sticky top-0 z-20">
      <div className="bg-[#231c20] px-4 py-4 text-center text-[12px] tracking-[0.1em] text-[#f8f4ee]">
        <p className="m-0 font-thin">
          Free Shipping On Subscriptions And Orders Over $40
        </p>
      </div>
      <nav
        className="grid min-h-12 grid-cols-[1fr_auto_1fr] items-center bg-[#b5d3e3] px-5 max-[820px]:grid-cols-1 max-[820px]:justify-items-center max-[820px]:gap-3 max-[820px]:px-4 max-[820px]:py-2.5"
        aria-label="Main navigation"
      >
        <div className="flex items-center gap-[35px] max-[820px]:flex-wrap max-[820px]:justify-center max-[820px]:gap-x-5 max-[820px]:gap-y-3.5 px-5">
          {menuItems.map((item) => (
            <a
              className="whitespace-nowrap text-[17px] text-[#1f1b1d]"
              href="/"
              key={item}
            >
              {item}
            </a>
          ))}
        </div>
        <a
          className="max-[820px]:order-first"
          href="/"
          aria-label="Bianco home"
        >
          <img
            className="h-[70px] w-[150px] object-contain mix-blend-multiply"
            src={logo}
            alt="Bianco"
          />
        </a>
        <div className="flex items-center justify-end gap-[35px] max-[820px]:flex-wrap max-[820px]:justify-center max-[820px]:gap-x-5 max-[820px]:gap-y-3.5 px-5">
          <a className="whitespace-nowrap text-[17px] text-[#1f1b1d]" href="/">
            Collabs
          </a>
          <a className="whitespace-nowrap text-[17px] text-[#1f1b1d]" href="/">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
