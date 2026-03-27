import { useEffect } from 'react';
import { Zap, Flame, ArrowRight, Factory, Leaf, Battery } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RelatedSolutions } from '../../components/common/RelatedSolutions';

export const SoecPage = () => {
  useEffect(() => {
    document.title = '中氢绿能 SOEC - 高效高温电解制氢技术';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-slate-50 font-sans text-slate-900 pt-20">
      {/* 1. Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* 背景图层 */}
        <div className="absolute inset-0 z-0 bg-slate-950">
          <img
            src="/images/products/soec/hero.webp"
            alt=""
            className="w-full h-full object-cover opacity-40"
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-teal-900/60 via-slate-950/70 to-cyan-900/50"></div>
        </div>

        {/* Hero 内容 */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
            <span className="text-sm font-medium text-teal-100 tracking-widest uppercase">High-Temperature Electrolysis</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 drop-shadow-lg">中氢绿能 SOEC</span>
            <br />
            高效高温电解制氢技术
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 font-light max-w-3xl mx-auto leading-relaxed">
            面向未来的高温电解制氢技术，利用电力和高温热能，将水高效分解为氢气和氧气。
          </p>
        </div>
      </section>

      {/* 2. 核心亮点 (Highlights) */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-6">核心亮点：为什么选择中氢绿能 SOEC？</h2>
            <p className="text-lg text-slate-600">
              中氢绿能 SOEC 是一项革命性的高温电解制氢技术，代表着制氢效率的巅峰。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Zap size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-teal-600 transition-colors">超高效率制氢</h3>
              <p className="text-slate-600 leading-relaxed text-lg">相比传统电解水技术，SOEC 能够利用外部高温（如工业废热），大幅降低制氢所需的电能消耗，是目前效率最高的制氢路线之一。</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Leaf size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors">纯净绿氢制造机</h3>
              <p className="text-slate-600 leading-relaxed text-lg">完美耦合风电、光伏等可再生能源，实现从源头到终端真正零碳排放的"绿氢"生产。</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-orange-100 text-orange-500 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Flame size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-orange-500 transition-colors">废热利用大师</h3>
              <p className="text-slate-600 leading-relaxed text-lg">能够与钢铁、化工等高耗能企业的工业余热系统完美结合，将原本废弃的热能转化为高附加值的氢气。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 技术原理解析 */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-teal-900/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="h-[2px] w-12 bg-teal-400"></div>
                <span className="text-teal-400 font-bold uppercase tracking-wider">Scientific Principle</span>
              </div>
              <h2 className="text-4xl font-extrabold mb-8 tracking-tight text-white leading-tight">
                🔬 技术原理解析：<br/>它是如何制氢的？
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                如果说 SOFC 是"氢气+氧气=电+水"，那么中氢绿能 SOEC 就是它的<strong className="text-teal-400 font-bold">"逆向时钟"</strong>——
              </p>
              <div className="bg-slate-800/50 border border-teal-500/30 rounded-xl p-6 mb-10">
                <p className="text-xl text-teal-300 font-mono text-center">
                  水 + 电 + 热 = 氢气 + 氧气
                </p>
              </div>
              <p className="text-slate-400 mb-10">其核心电解过程只需高效的三步：</p>

              <div className="space-y-8">
                <div className="flex">
                  <div className="flex-shrink-0 mr-6">
                    <div className="w-12 h-12 rounded-full border-2 border-teal-500 flex items-center justify-center font-bold text-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.3)]">1</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">蒸汽输入（阴极）</h4>
                    <p className="text-slate-400">高温水蒸气 (H₂O) 与来自外部的电能一同进入阴极。水分子在这里吸收电子被分解，直接释放出高纯度氢气 (H₂)，并留下氧离子。</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-6">
                    <div className="w-12 h-12 rounded-full border-2 border-teal-500 flex items-center justify-center font-bold text-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.3)]">2</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">离子穿梭（电解质）</h4>
                    <p className="text-slate-400">在高温环境下，氧离子穿过由致密陶瓷材料制成的"固体氧化物电解质"，移动到另一侧。</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-6">
                    <div className="w-12 h-12 rounded-full border-2 border-teal-500 flex items-center justify-center font-bold text-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.3)]">3</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">纯氧释放（阳极）</h4>
                    <p className="text-slate-400">氧离子到达阳极后释放电子，结合生成纯净的氧气 (O₂) 排出。整个过程零碳、高效、无污染。</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              {/* SOEC 流程图示意 */}
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative group">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10"></div>
                <img
                  src="/images/products/soec/electrolysis_process.webp"
                  alt="SOEC 电解制氢流程示意图"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 z-20 bg-slate-900/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs text-teal-300 font-medium">
                  SOEC Electrolysis Process
                </div>
              </div>

              {/* 装饰性漂浮粒子 */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 核心系统价值 */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-6">⚙️ 核心系统：中氢绿能 SOEC 制氢平台</h2>
            <p className="text-lg text-slate-600">
              这是一个高度模块化、专为大规模绿氢生产打造的工业级平台。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-b from-slate-50 to-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-xl transition-all overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img
                  src="/images/products/soec/hydrogen_plant.webp"
                  alt="工业级规模化制氢"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-8 text-center">
                <Factory className="text-teal-600 w-12 h-12 mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold text-slate-900 mb-4">工业级规模化制氢</h3>
                <p className="text-slate-600 leading-relaxed">
                  采用模块化阵列设计，可根据工厂的制氢需求灵活扩展，满足百兆瓦级甚至吉瓦级的大规模绿氢生产。
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-b from-slate-50 to-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-xl transition-all overflow-hidden group">
              <div className="h-48 overflow-hidden bg-gradient-to-br from-emerald-100 to-teal-50 flex items-center justify-center">
                <Leaf className="w-20 h-20 text-emerald-400" strokeWidth={1} />
              </div>
              <div className="p-8 text-center">
                <Leaf className="text-emerald-600 w-12 h-12 mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold text-slate-900 mb-4">重工业脱碳利器</h3>
                <p className="text-slate-600 leading-relaxed">
                  为传统上难以脱碳的"硬骨头"行业（如钢铁、化工）提供清洁的氢能替代方案，助力企业实现双碳目标。
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-b from-slate-50 to-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-xl transition-all overflow-hidden group">
              <div className="h-48 overflow-hidden bg-gradient-to-br from-indigo-100 to-blue-50 flex items-center justify-center">
                <Battery className="w-20 h-20 text-indigo-400" strokeWidth={1} />
              </div>
              <div className="p-8 text-center">
                <Battery className="text-indigo-600 w-12 h-12 mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold text-slate-900 mb-4">长时储能中枢</h3>
                <p className="text-slate-600 leading-relaxed">
                  在风光电富余时，将原本可能被"弃掉"的绿电转化为氢气储存起来，实现跨季节的长时能源储备。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 核心应用与服务对象 */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">🏢 核心应用与服务对象</h2>
          <p className="text-xl text-slate-600 mb-16">
            中氢绿能 SOEC 是推动重工业绿色转型和构建新型电力系统的核心引擎
          </p>

          <div className="mb-16">
            <h3 className="text-2xl font-bold text-slate-800 mb-8 border-b border-slate-200 pb-4 inline-block">高优适用行业</h3>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {['钢铁冶炼', '煤化工与炼化', '合成氨与甲醇', '重型交通运输', '新能源发电与储能'].map((tag) => (
                <span key={tag} className="bg-white border-2 border-teal-100 text-teal-700 px-6 py-3 rounded-full text-lg font-bold shadow-sm hover:bg-teal-50 hover:border-teal-200 hover:scale-105 transition-all cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-8 border-b border-slate-200 pb-4 inline-block">主要应用场景</h3>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {['大规模绿氢/绿氨制备', '工业余热回收与增值利用', '风光绿电消纳', '零碳合成燃料生产'].map((tag) => (
                <span key={tag} className="bg-slate-900 text-white border-2 border-slate-800 px-6 py-3 rounded-full text-lg font-bold shadow-md hover:bg-teal-600 hover:border-teal-500 hover:scale-105 transition-all cursor-default relative overflow-hidden group">
                  <span className="relative z-10">{tag}</span>
                  <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-teal-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-cyan-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">准备好开启高效绿氢生产了吗？</h2>
          <p className="text-teal-100 text-lg mb-10">联系我们的技术专家，了解 SOEC 如何助力您的企业实现绿色转型。</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-teal-600 hover:bg-slate-100 px-8 py-4 rounded-full text-lg font-bold transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-600 group">
            联系销售团队
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 7. 相关推荐 */}
      <RelatedSolutions />
    </div>
  );
};