import { ScrollReveal } from '../common/ScrollReveal';

export const TrustedBy = () => {
  const partners = ['中船重工712研究所', '华中科技大学', '南方电网', '武汉重工'];

  return (
    <section className="py-16 bg-white border-b border-slate-100">
      <ScrollReveal animation="fade-up">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-slate-500 tracking-wider uppercase mb-8">
            深受行业互信的合作伙伴与标杆客户
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {partners.map((partner, idx) => (
              <div key={idx} className="text-xl md:text-2xl font-bold text-slate-300 grayscale hover:grayscale-0 hover:text-slate-800 hover:scale-105 transition-all duration-300 cursor-default">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
