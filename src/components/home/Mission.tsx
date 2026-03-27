import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../common/ScrollReveal';

export const Mission = () => {
  return (
    <section className="py-24 bg-white" aria-labelledby="mission-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <ScrollReveal animation="fade-right">
            <h2 id="mission-heading" className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
              重新定义能源的<br />产生与消耗方式
            </h2>
            <div className="w-20 h-1 bg-blue-600 mb-8" aria-hidden="true"></div>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              自2010年成立以来，中氢绿能始终走在固态燃料电池技术的最前沿。我们的分布式发电平台可以在客户现场高效、持续地提供清洁电力。
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              在这个气候变化日益严峻的时代，我们相信能源应该是弹性的、可预测的，最重要的是，对我们的星球是负责任的。
            </p>
            <Link to="/about/profile" className="inline-flex items-center text-blue-600 font-semibold text-lg hover:text-blue-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded">
              阅读我们的完整故事 <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
            </Link>
          </ScrollReveal>
          
          <ScrollReveal animation="fade-left" delay={0.2}>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1974&auto=format&fit=crop"
                alt="太阳能光伏板和风力发电设施，展示清洁能源技术"
                className="rounded-lg shadow-2xl object-cover h-[500px] w-full"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-8 rounded-lg shadow-xl hidden sm:block" aria-label="15年技术创新经验">
                <p className="text-4xl font-bold mb-2">15+</p>
                <p className="text-sm font-medium opacity-90">年的技术创新与行业深耕</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
