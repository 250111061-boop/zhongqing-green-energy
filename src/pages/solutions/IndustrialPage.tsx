import { useEffect } from 'react';
import { RefreshCw, Flame, Zap, Droplets, BatteryCharging, Factory, Server, MapPin, Target, ShieldCheck, ArrowRight } from 'lucide-react';
import { RelatedSolutions } from '../../components/common/RelatedSolutions';

export const IndustrialPage = () => {
  useEffect(() => {
    document.title = '工业降碳与零碳升级 - 中氢绿能';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-slate-50 font-sans text-slate-900 pt-20">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-slate-950">
          <img
            src="/images/solutions/industrial/hero.webp"
            alt=""
            className="w-full h-full object-cover opacity-50"
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/40 via-slate-950/70 to-amber-900/30"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center py-20">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-400/20 px-5 py-2.5 rounded-full mb-10 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-sm font-bold text-emerald-300 tracking-widest uppercase">Zero-Carbon Industrial Upgrade</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight">
            工业降碳与零碳升级
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 mb-8">
            打造“绿电—绿氢—绿甲醇”零碳闭环
          </p>
          <p className="text-lg md:text-xl text-slate-200 font-light max-w-3xl mx-auto leading-relaxed">
            面对钢铁、化工、建材等传统高耗能行业的脱碳焦虑，<br className="hidden md:block"/>
            中氢绿能将 <strong className="text-white">SOEC、SOFC 与甲醇重整技术</strong>深度耦合，<br className="hidden md:block"/>
            提供覆盖“制、储、运、加、用”的全栈式工业脱碳方案。
          </p>
        </div>
      </section>

      {/* 2. 核心亮点 */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-6">直击痛点，重塑能源循环</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-100/50 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-cyan-200/50 transition-colors"></div>
              <div className="relative z-10">
                <RefreshCw className="w-14 h-14 text-cyan-600 mb-8 group-hover:rotate-180 transition-transform duration-700" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold text-slate-900 mb-4">完美闭环，破解储运难题</h3>
                <p className="text-slate-600 leading-relaxed">
                  氢气极难储运，但甲醇在常温常压下是液体。<br/><br/>我们利用绿电制氢合成绿甲醇，在终端再将甲醇重整产氢发电，完美实现了<strong className="text-cyan-700">“以液态甲醇为载体的高效氢能流转”</strong>。
                </p>
              </div>
            </div>
            
            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/50 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-amber-200/50 transition-colors"></div>
              <div className="relative z-10">
                <Flame className="w-14 h-14 text-amber-500 mb-8 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold text-slate-900 mb-4">变废为宝，碳捕集增值</h3>
                <p className="text-slate-600 leading-relaxed">
                  利用工厂原有的工业废热提升 SOEC 电解制氢的效率。<br/><br/>同时捕集工厂排放的二氧化碳 (CO₂)，使其与绿氢结合合成绿甲醇，<strong className="text-amber-600">真正实现“碳循环”利用</strong>。
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100/50 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-emerald-200/50 transition-colors"></div>
              <div className="relative z-10">
                <Zap className="w-14 h-14 text-emerald-600 mb-8 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold text-slate-900 mb-4">破除限制，重塑园区能源</h3>
                <p className="text-slate-600 leading-relaxed">
                  通过“零碳微网+热电冷联产”，为工业园区提供完全<strong className="text-emerald-700">不受公共电网容量限制</strong>的低成本绿色电能与热能，助力企业从容应对国际碳关税（CBAM）壁垒。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 技术原理解析 */}
      <section className="py-24 bg-slate-900 text-white relative border-y border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-slate-900 to-cyan-900/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-20">
            <h2 className="text-4xl font-extrabold tracking-tight mb-6 flex items-center justify-center">
              <span className="mr-3">🔬 技术原理解析</span>
            </h2>
            <p className="text-2xl text-emerald-400 font-bold mb-4">零碳工业生态是如何运转的？</p>
            <p className="text-lg text-slate-400">
              这不是单一设备的更迭，而是一个相互赋能的工业能源新生态。其运转逻辑分为高效的三步循环：
            </p>
          </div>

          <div className="relative">
            {/* 连线背景 */}
            <div className="hidden lg:block absolute top-[60px] left-[15%] right-[15%] h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 opacity-30"></div>

            <div className="grid lg:grid-cols-3 gap-12 text-center lg:text-left">
              <div className="relative group">
                <div className="bg-slate-800/80 backdrop-blur-md p-8 rounded-3xl border border-slate-700 h-full hover:border-emerald-500/50 transition-colors z-10 relative">
                  <div className="w-20 h-20 bg-emerald-900/50 text-emerald-400 rounded-2xl flex items-center justify-center mb-8 mx-auto lg:mx-0 border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.2)] group-hover:scale-110 transition-transform">
                    <Droplets className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">源头零碳制取</h3>
                  <p className="text-sm font-bold text-emerald-400 mb-4 inline-block bg-emerald-950/50 px-3 py-1 rounded">SOEC + 碳捕集</p>
                  <p className="text-slate-400 leading-relaxed">
                    当风电/光伏富余时，中氢绿能 SOEC 系统利用绿电和工厂余热<strong className="text-slate-200">高效电解水制取“绿氢”</strong>。这些绿氢与工厂烟气中捕集的 CO₂ 反应，合成常温下易于储存的绿甲醇。
                  </p>
                </div>
              </div>

              <div className="relative group">
                <div className="bg-slate-800/80 backdrop-blur-md p-8 rounded-3xl border border-slate-700 h-full hover:border-cyan-500/50 transition-colors z-10 relative mt-0 lg:mt-12">
                  <div className="w-20 h-20 bg-cyan-900/50 text-cyan-400 rounded-2xl flex items-center justify-center mb-8 mx-auto lg:mx-0 border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.2)] group-hover:scale-110 transition-transform">
                    <MapPin className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">安全储运枢纽</h3>
                  <p className="text-sm font-bold text-cyan-400 mb-4 inline-block bg-cyan-950/50 px-3 py-1 rounded">液态甲醇</p>
                  <p className="text-slate-400 leading-relaxed">
                    绿甲醇作为<strong className="text-slate-200">超级“液态氢储罐”</strong>，通过常规的管道或液罐车，极低成本地储存并安全调配至各个高耗能车间或周边零碳产业园区。
                  </p>
                </div>
              </div>

              <div className="relative group">
                <div className="bg-slate-800/80 backdrop-blur-md p-8 rounded-3xl border border-slate-700 h-full hover:border-blue-500/50 transition-colors z-10 relative mt-0 lg:mt-24">
                  <div className="w-20 h-20 bg-blue-900/50 text-blue-400 rounded-2xl flex items-center justify-center mb-8 mx-auto lg:mx-0 border border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.2)] group-hover:scale-110 transition-transform">
                    <BatteryCharging className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">终端热电联产</h3>
                  <p className="text-sm font-bold text-blue-400 mb-4 inline-block bg-blue-950/50 px-3 py-1 rounded">甲醇重整 + SOFC</p>
                  <p className="text-slate-400 leading-relaxed">
                    在用能端，绿甲醇通过一体化的高效重整模块就地释放出富氢气体，随后直接送入 SOFC 燃料电池。<strong className="text-slate-200">产出高品质直流电与蒸汽</strong>，重新反哺工厂生产。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 核心系统 */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">⚙️ 核心系统交付方案</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">依托全产业链的技术积累，我们为工业客户提供三大<strong className="text-slate-900">交钥匙工程</strong>，作为重工业的零碳转型引擎</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border hover:border-emerald-300 shadow-sm hover:shadow-xl rounded-3xl transition-all group overflow-hidden relative">
              <div className="h-48 overflow-hidden">
                <img
                  src="/images/solutions/industrial/steel_plant.webp"
                  alt="绿甲醇合成工厂"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-8">
                <Factory className="w-12 h-12 text-emerald-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-4">Power-to-Methanol (P2M)<br/>绿甲醇合成工厂</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  集成兆瓦级 SOEC 电解槽与撬装式甲醇合成塔，直接对接新能源大基地或工厂自建光伏，实现绿电到高附加值化工原料的转化。
                </p>
              </div>
            </div>

            <div className="bg-white border hover:border-blue-300 shadow-sm hover:shadow-xl rounded-3xl transition-all group overflow-hidden relative">
              <div className="h-48 overflow-hidden">
                <img
                  src="/images/solutions/industrial/green_hydrogen.webp"
                  alt="综合能源站"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-8">
                <BatteryCharging className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-4">甲醇重整制氢-SOFC<br/>综合能源站</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  高度集成的分布式供能舱。无需铺设昂贵的储氢罐，只要接入甲醇管线，即可全天候输出零碳电力与高品位工业蒸汽。
                </p>
              </div>
            </div>

            <div className="bg-white border hover:border-indigo-300 shadow-sm hover:shadow-xl rounded-3xl transition-all group overflow-hidden relative">
              <div className="h-48 overflow-hidden bg-gradient-to-br from-indigo-100 to-slate-100 flex items-center justify-center">
                <Server className="w-20 h-20 text-indigo-400" strokeWidth={1} />
              </div>
              <div className="p-8">
                <Server className="w-12 h-12 text-indigo-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-4">工业级源网荷储<br/>智慧中枢</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  搭载 AI 预测算法，动态平衡工厂的用电负荷、绿电波动、氢/甲醇储量与 SOFC 发电功率，实现整座工厂碳排与能耗的最优解。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 应用与服务对象 */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">🏢 拯救“难脱碳”行业</h2>
          <p className="text-xl text-slate-600 mb-16 max-w-2xl mx-auto">
            构筑下一代零碳工业大动脉，为以下高优场景与核心对象提供降维打击式的碳中和方案：
          </p>

          <div className="grid md:grid-cols-2 gap-12 text-left">
            <div className="bg-slate-50 p-10 rounded-3xl border border-slate-200">
              <div className="flex items-center mb-6">
                <Target className="w-8 h-8 text-rose-500 mr-4 shrink-0" />
                <h3 className="text-2xl font-bold text-slate-900">高优适用场景</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 mr-3 shrink-0"></div>
                  <span className="text-slate-700 text-lg">零碳工业园区、生态示范区</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 mr-3 shrink-0"></div>
                  <span className="text-slate-700 text-lg">钢铁深加工与高温冶炼基地</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 mr-3 shrink-0"></div>
                  <span className="text-slate-700 text-lg">传统煤化工与石化炼油厂改造</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 mr-3 shrink-0"></div>
                  <span className="text-slate-700 text-lg">大型玻璃与陶瓷建材工厂</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-900 p-10 rounded-3xl border border-slate-800 shadow-xl">
              <div className="flex items-center mb-6">
                <ShieldCheck className="w-8 h-8 text-emerald-400 mr-4 shrink-0" />
                <h3 className="text-2xl font-bold text-white">核心服务对象</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 mr-3 shrink-0"></div>
                  <span className="text-slate-300 text-lg"><strong className="text-white">重点排放企业</strong>（面临紧迫的碳配额与环保考核压力）</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 mr-3 shrink-0"></div>
                  <span className="text-slate-300 text-lg"><strong className="text-white">出口导向型制造企业</strong>（需突破欧盟 CBAM 等国际碳关税壁垒）</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 mr-3 shrink-0"></div>
                  <span className="text-slate-300 text-lg"><strong className="text-white">重型化工集团及地方政府</strong>（需打造千万级零碳示范区）</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950">
          <img
            src="/images/solutions/industrial/cta_bg.webp"
            alt=""
            className="w-full h-full object-cover opacity-30"
            aria-hidden="true"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/80 to-cyan-600/80"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">准备好开启工业零碳转型了吗？</h2>
          <p className="text-emerald-100 text-lg mb-10">联系我们的技术专家，获取专属的工业脱碳解决方案。</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-emerald-600 hover:bg-slate-100 px-8 py-4 rounded-full text-lg font-bold transition-colors shadow-lg"
          >
            联系销售团队
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* 相关推荐 */}
      <RelatedSolutions />
    </div>
  );
};
