export default function DaikinBanner() {
  return (
    <section className="px-6 pb-7 pt-2">
      <div className="mx-auto grid min-h-[220px] w-full max-w-[1200px] grid-cols-1 overflow-hidden rounded-lg bg-[#eaf4f9] shadow-[0_5px_18px_#183d5b12] min-[641px]:grid-cols-[0.95fr_1.05fr]">
        <div className="relative z-10 self-center px-[23px] py-[25px] min-[641px]:px-[35px] min-[641px]:py-[30px]">
          <h2 className="mb-[9px] mt-[9px] font-[var(--font-poppins)] text-[24px] font-bold leading-[1.2] tracking-[-0.6px] text-[#07558d] min-[641px]:text-[27px]">AC Service for Major Brands</h2>
          <p className="mb-[14px] text-[13px] text-[#536a7b]">Independent repair, installation and maintenance enquiries for home and office air conditioning.</p>
          <a href="/contact" className="inline-flex rounded bg-[#0876b9] px-4 py-2 text-sm font-bold text-white hover:bg-[#075b9c]">Enquire About Service</a>
        </div>
        <div className="relative min-h-[165px] overflow-hidden min-[641px]:min-h-[220px]">
          <img src="/ac.webp" alt="Air conditioning unit" className="absolute inset-0 h-full w-full object-cover object-center" />
        </div>
      </div>
    </section>
  );
}
