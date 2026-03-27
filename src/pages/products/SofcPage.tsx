import { useEffect } from 'react';
import { Leaf, RefreshCcw, Zap, ShieldCheck, Globe, TrendingDown } from 'lucide-react';
import { RelatedSolutions } from '../../components/common/RelatedSolutions';

export const SofcPage = () => {
  useEffect(() => {
    document.title = '中氢绿能 SOFC - 新一代固体氧化物燃料电池';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-slate-50 font-sans text-slate-900 pt-20">
      {/* 1. Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* 背景图层 */}
        <div className="absolute inset-0 z-0 bg-slate-950">
          <img
            src="/images/products/sofc/hero.jpg"
            alt="SOFC 固体氧化物燃料电池"
            className="w-full h-full object-cover opacity-60"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/70 to-slate-900/50"></div>
        </div>
        
        {/* Hero 内容 */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-sm font-medium text-emerald-100 tracking-widest uppercase">Next-Gen Energy Platform</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-lg">中氢绿能 SOFC</span>
            <br />
            新一代固体氧化物燃料电池
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 font-light max-w-3xl mx-auto leading-relaxed">
            告别传统燃烧，迎接高效、零碳、始终在线的未来能源平台。
          </p>
        </div>
      </section>

      {/* 2. 核心亮点 (Highlights) */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-6">核心亮点：什么是中氢绿能 SOFC？</h2>
            <p className="text-lg text-slate-600">
              中氢绿能的核心是一项先进的固体氧化物燃料电池技术，它能够将燃料直接转化为电能。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Leaf size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors">无燃烧过程</h3>
              <p className="text-slate-600 leading-relaxed text-lg">彻底告别传统燃烧发电，实现极低甚至零 CO₂ 排放。</p>
            </div>
            
            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <RefreshCcw size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">燃料灵活</h3>
              <p className="text-slate-600 leading-relaxed text-lg">兼容天然气、沼气以及零碳的氢气。</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-amber-100 text-amber-500 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Zap size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-amber-500 transition-colors">24/7 永不掉线</h3>
              <p className="text-slate-600 leading-relaxed text-lg">不受极端天气和外界电网影响，提供世界级高效率的现场稳定电力。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 技术原理解析 */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-900/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="h-[2px] w-12 bg-emerald-400"></div>
                <span className="text-emerald-400 font-bold uppercase tracking-wider">Scientific Principle</span>
              </div>
              <h2 className="text-4xl font-extrabold mb-8 tracking-tight text-white leading-tight">🔬 技术原理解析：<br/>它是如何发电的？</h2>
              <p className="text-lg text-slate-300 leading-relaxed mb-10">
                与传统的发电机不同，中氢绿能 SOFC 不依赖“燃烧”。它跳过了将热能转化为机械能的繁琐步骤，直接通过<strong className="text-emerald-400 font-bold">电化学反应</strong>源源不断地产生电力，因此能量损耗极低，发电效率极高。
              </p>
              
              <div className="space-y-8">
                <div className="flex">
                  <div className="flex-shrink-0 mr-6">
                    <div className="w-12 h-12 rounded-full border-2 border-emerald-500 flex items-center justify-center font-bold text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]">1</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">空气输入（阴极）</h4>
                    <p className="text-slate-400">空气（氧气）进入电池的阴极端，氧分子在这里吸收电子，转化为氧离子。</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-6">
                    <div className="w-12 h-12 rounded-full border-2 border-emerald-500 flex items-center justify-center font-bold text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]">2</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">离子穿梭（电解质）</h4>
                    <p className="text-slate-400">在高温环境下，这些氧离子穿过由致密陶瓷材料制成的“固体氧化物电解质”，像通过专属通道一样移动到另一侧。</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-6">
                    <div className="w-12 h-12 rounded-full border-2 border-emerald-500 flex items-center justify-center font-bold text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]">3</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">释放电能（阳极）</h4>
                    <p className="text-slate-400">燃料（如氢气）在阳极与到达的氧离子结合。这一反应过程会生成水、可用热能，并释放出源源不断的电子——这便是我们所需的高效电能。</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              {/* SOFC 技术原理图 */}
              <div className="rounded-3xl overflow-hidden shadow-2xl relative group bg-slate-800">
                <img
                  src="/images/products/sofc/principle.jpg"
                  alt="SOFC 技术原理图"
                  className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 z-20 bg-slate-900/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs text-emerald-300 font-medium">
                  SOFC 原理图
                </div>
              </div>
              
              {/* 装饰性漂浮粒子 */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 核心系统价值 */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-6">⚙️ 核心系统：中氢绿能 SOFC 能源平台</h2>
            <p className="text-lg text-slate-600">
              这是一个高度灵活、可扩展的分布式发电平台。企业可以根据自身需求，定制以下三大价值的组合：
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-b from-slate-50 to-white border border-slate-200 p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all h-full flex flex-col items-center text-center">
              <ShieldCheck className="text-blue-600 w-16 h-16 mb-6" strokeWidth={1.5} />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">极致的安全弹性</h3>
              <p className="text-slate-600 leading-relaxed flex-grow">
                搭载强大的微电网技术，完美抵御自然灾害和电网突发停电，保障电力“始终在线”。
              </p>
            </div>
            <div className="bg-gradient-to-b from-slate-50 to-white border border-slate-200 p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all h-full flex flex-col items-center text-center">
              <Globe className="text-emerald-600 w-16 h-16 mb-6" strokeWidth={1.5} />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">明确的脱碳路径</h3>
              <p className="text-slate-600 leading-relaxed flex-grow">
                支持碳捕集技术，并可通过中氢绿能的电解槽技术制备绿氢，轻松向“零碳”未来过渡。
              </p>
            </div>
            <div className="bg-gradient-to-b from-slate-50 to-white border border-slate-200 p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all h-full flex flex-col items-center text-center">
              <TrendingDown className="text-indigo-600 w-16 h-16 mb-6" strokeWidth={1.5} />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">可预测的能源成本</h3>
              <p className="text-slate-600 leading-relaxed flex-grow">
                摆脱公共电网价格波动的困扰，实现企业能源自主。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 核心应用与服务对象 */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">🏢 核心应用与服务对象</h2>
          <p className="text-xl text-slate-600 mb-16">
            各行各业的创新企业和行业领军者都可以信赖中氢绿能提供的坚实电力保障
          </p>

          <div className="mb-16">
            <h3 className="text-2xl font-bold text-slate-800 mb-8 border-b border-slate-200 pb-4 inline-block">高优适用行业</h3>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {['数据中心', '医疗与医院', '高端制造业', '大型零售', '化工', '通信科技'].map((tag) => (
                <span key={tag} className="bg-white border-2 border-emerald-100 text-emerald-700 px-6 py-3 rounded-full text-lg font-bold shadow-sm hover:bg-emerald-50 hover:border-emerald-200 hover:scale-105 transition-all cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-8 border-b border-slate-200 pb-4 inline-block">主要应用场景</h3>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {['企业主电源', '独立微电网', '热电联产 (CHP)', '沼气能源应用', '船舶动力'].map((tag) => (
                <span key={tag} className="bg-slate-900 text-white border-2 border-slate-800 px-6 py-3 rounded-full text-lg font-bold shadow-md hover:bg-blue-600 hover:border-blue-500 hover:scale-105 transition-all cursor-default relative overflow-hidden group">
                  <span className="relative z-10">{tag}</span>
                  <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. 相关推荐 */}
      <RelatedSolutions />
    </div>
  );
};
