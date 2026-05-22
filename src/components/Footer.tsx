export function Footer() {
  return (
    <footer className="bg-[#2b2326] text-white">
      <h2 className="border-b border-white/25 px-4 pt-3 pb-4 text-[22px] font-normal tracking-[0.01em]">
        BIANCO THE GELATO LAB
      </h2>
      <div className="mx-auto grid grid-cols-5 items-center gap-6 px-20 py-6 text-[12px] text-[#d8d2d4] max-[820px]:grid-cols-2 max-[520px]:grid-cols-1">
        <a href="/">
          (+84) 1230 123 456
        </a>
        <a href="/">
          info@example@gmail.com
        </a>
        <a href="/">
          FB: biancothegelatolab.com
        </a>
        <a href="/">
          Instagram: biancothegelatolab.com
        </a>
        <a href="/">
          40C Pham Ngoc Thach Street, Ward 6, HCMC
        </a>
      </div>
    </footer>
  )
}
