import { useEffect } from 'react';
import { Handshake, Ship, Train, ArrowRight, Plug } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RelatedSolutions } from '../../components/common/RelatedSolutions';

export const MarineTransportPage = () => {
  useEffect(() => {
    document.title = '船舶与轨道交通清洁动力 - 中氢绿能';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-slate-50 font-sans text-slate-900 pt-20">
      {/* 1. Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* 背景图层 */}
        <div className="absolute inset-0 z-0 bg-slate-950">
          <img
            src="/images/solutions/marine/hero.webp"
            alt=""
            className="w-full h-full object-cover opacity-40"
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/60 via-slate-950/70 to-blue-900/60"></div>
        </div>

        {/* Hero 内容 */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="text-sm font-medium text-cyan-100 tracking-widest uppercase">Marine & Rail Power</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 drop-shadow-lg">重塑大国重器的</span>
            <br />
            绿色心脏
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 font-light max-w-3xl mx-auto leading-relaxed">
            为"难脱碳"的重型交通工具提供大功率、长续航的零碳动力解决方案
          </p>
        </div>
      </section>

      {/* 2. 核心亮点 */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-6">面对全球航运与轨道交通的环保挑战</h2>
            <p className="text-lg text-slate-600">
              全球环保法规日益严苛，中氢绿能为重型交通工具提供切实可行的零碳动力解决方案。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Handshake size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-cyan-600 transition-colors">强强联手，深耕自主制造</h3>
              <p className="text-slate-600 leading-relaxed text-lg">与中船重工712研究所深度战略合作，全面聚焦船用大功率 SOFC 发电系统的联合研发、规模化生产与落地制造，打破国际技术垄断，实现核心动力自主可控。</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Ship size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">远洋脱碳，多燃料灵活适配</h3>
              <p className="text-slate-600 leading-relaxed text-lg">专为复杂海况设计，完美兼容绿色甲醇、绿氨、LNG 及纯氢等多种未来船用清洁燃料，从源头消除硫氧化物与二氧化碳排放。</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Train size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">绿色轨交，无接触网零碳运行</h3>
              <p className="text-slate-600 leading-relaxed text-lg">为干线铁路、城市轻轨及矿区铁路提供"氢燃料电池动力包"，直接替代传统内燃机车，让非电气化铁路区段步入零碳时代。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 技术原理解析 */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-900/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="h-[2px] w-12 bg-cyan-400"></div>
                <span className="text-cyan-400 font-bold uppercase tracking-wider">Technical Principle</span>
              </div>
              <h2 className="text-4xl font-extrabold mb-8 tracking-tight text-white leading-tight">
                🔬 技术原理解析：<br/>零碳动力是如何驱动的？
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed mb-10">
                中氢绿能将庞大的发电设备高度集成化、模块化，打造出适合移动载具的<strong className="text-cyan-400 font-bold">"绿色动力心脏"</strong>。
              </p>

              <div className="space-y-8">
                <div className="flex">
                  <div className="flex-shrink-0 mr-6">
                    <div className="w-12 h-12 rounded-full border-2 border-cyan-500 flex items-center justify-center font-bold text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]">1</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">燃料输入与重整（燃料室）</h4>
                    <p className="text-slate-400">无论是储存在船舱内的绿色甲醇/氨，还是列车顶部的储氢瓶，燃料被安全输入系统。对于甲醇或氨，系统内置的高效重整器会利用系统自身废热将其就地转化为富氢气体。</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-6">
                    <div className="w-12 h-12 rounded-full border-2 border-cyan-500 flex items-center justify-center font-bold text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]">2</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">高效电化学发电（SOFC 电堆）</h4>
                    <p className="text-slate-400">富氢气体进入核心的 SOFC 电堆，与空气中的氧气发生无燃烧的电化学反应，源源不断地输出兆瓦级直流电。</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-6">
                    <div className="w-12 h-12 rounded-full border-2 border-cyan-500 flex items-center justify-center font-bold text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]">3</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">电能驱动与全船供电（动力输出）</h4>
                    <p className="text-slate-400">产生的电能通过变频器，直接驱动船舶推进电机或列车牵引电机；同时，系统为全船（或全车）的照明、空调等"酒店负载"提供稳定且绝对安静的电力保障。</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              {/* 动力系统流程图 */}
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative group bg-gradient-to-br from-slate-800 to-slate-900 p-6">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10"></div>

                <div className="relative z-20 h-full flex flex-col justify-between">
                  {/* 燃料输入 */}
                  <div className="flex justify-center gap-4">
                    <div className="bg-emerald-500/20 border border-emerald-500/50 rounded-xl p-3 text-center">
                      <p className="text-emerald-400 font-bold text-sm">甲醇/氨</p>
                    </div>
                    <div className="bg-blue-500/20 border border-blue-500/50 rounded-xl p-3 text-center">
                      <p className="text-blue-400 font-bold text-sm">氢气</p>
                    </div>
                  </div>

                  {/* 核心转换 */}
                  <div className="flex justify-center items-center gap-3">
                    <div className="bg-cyan-500/30 border-2 border-cyan-400 rounded-xl p-4 text-center">
                      <p className="text-cyan-300 font-bold">重整器</p>
                      <p className="text-cyan-400/80 text-xs">燃料转化</p>
                    </div>
                    <div className="text-slate-500">→</div>
                    <div className="bg-blue-500/30 border-2 border-blue-400 rounded-xl p-4 text-center">
                      <p className="text-blue-300 font-bold">SOFC</p>
                      <p className="text-blue-400/80 text-xs">电堆发电</p>
                    </div>
                    <div className="text-slate-500">→</div>
                    <div className="bg-violet-500/30 border-2 border-violet-400 rounded-xl p-4 text-center">
                      <p className="text-violet-300 font-bold">变频器</p>
                      <p className="text-violet-400/80 text-xs">动力输出</p>
                    </div>
                  </div>

                  {/* 载具输出 */}
                  <div className="flex justify-center gap-6">
                    <div className="bg-cyan-500/20 border border-cyan-500/50 rounded-xl p-4 text-center flex-1 max-w-[45%]">
                      <Ship className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                      <p className="text-cyan-400 font-bold">船舶推进</p>
                    </div>
                    <div className="bg-indigo-500/20 border border-indigo-500/50 rounded-xl p-4 text-center flex-1 max-w-[45%]">
                      <Train className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
                      <p className="text-indigo-400 font-bold">列车牵引</p>
                    </div>
                  </div>
                </div>

                <div className="absolute top-4 right-4 z-20 bg-slate-900/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs text-cyan-300 font-medium">
                  Zero-Carbon Propulsion
                </div>
              </div>

              {/* 装饰性漂浮粒子 */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 核心系统价值 */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-6">⚙️ 核心系统：海陆双栖的清洁动力矩阵</h2>
            <p className="text-lg text-slate-600">
              依托强大的产研制造能力，为不同交通场景提供定制化动力包。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* 船用兆瓦级 SOFC 动力模块 */}
            <div className="bg-gradient-to-b from-slate-50 to-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
              <div className="h-48 overflow-hidden">
                <img
                  src="/images/solutions/marine/ship_sofc.webp"
                  alt="船用 SOFC 动力模块"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-8 text-center">
                <div className="w-12 h-12 bg-cyan-100 text-cyan-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Ship size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">船用兆瓦级 SOFC 动力模块</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  与中船重工712研究所联合研发与制造，获得船级社认证（AIP）。具有极高的抗震、防盐雾能力，可作为远洋巨轮的辅助电源（APU）或内河船舶的主推进动力。
                </p>
              </div>
            </div>

            {/* 轨交大功率零碳动力包 */}
            <div className="bg-gradient-to-b from-slate-50 to-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
              <div className="h-48 overflow-hidden">
                <img
                  src="/images/solutions/marine/rail_power.webp"
                  alt="轨交氢能动力系统"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-8 text-center">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Train size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">轨交大功率零碳动力包</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  专为列车狭窄空间设计的高功率密度氢能动力系统，具备快速加氢、超长续航、耐极寒极热等工业级特性。
                </p>
              </div>
            </div>

            {/* 绿色港口微网 */}
            <div className="bg-gradient-to-b from-slate-50 to-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
              <div className="h-48 overflow-hidden">
                <img
                  src="/images/solutions/marine/port_energy.webp"
                  alt="绿色港口能源系统"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-8 text-center">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Plug size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">绿色港口"冷热电联供"微网</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  延伸服务至港口与车站，利用燃料电池为岸电系统供电，同时回收余热为航站楼供暖或制冷，打造真正的"零碳枢纽"。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 核心应用与服务对象 */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-6">🏢 核心应用与服务对象</h2>
          <p className="text-xl text-slate-300 mb-16">
            与国家级科研院所并肩，推动全球交通网络的绿色革命
          </p>

          <div className="mb-16">
            <h3 className="text-2xl font-bold text-slate-200 mb-8 border-b border-slate-700 pb-4 inline-block">高优适用载具</h3>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {['远洋货轮', '豪华邮轮', '内河游船与驳船', '城市有轨电车', '城际动车组', '重载工矿机车'].map((tag) => (
                <span key={tag} className="bg-slate-800 border border-slate-700 text-cyan-400 px-6 py-3 rounded-full text-lg font-bold hover:bg-slate-700 hover:border-cyan-500 hover:scale-105 transition-all cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-200 mb-8 border-b border-slate-700 pb-4 inline-block">核心服务对象</h3>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {['中船重工712研究所及各大造船厂', '全球航运企业', '港口集团', '铁路局', '大型矿业集团'].map((tag) => (
                <span key={tag} className="bg-cyan-600 text-white px-6 py-3 rounded-full text-lg font-bold hover:bg-cyan-500 hover:scale-105 transition-all cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Section */}
      <section className="relative py-24 overflow-hidden">
        {/* 背景 */}
        <div className="absolute inset-0 bg-slate-950">
          <img
            src="/images/solutions/marine/cta_bg.webp"
            alt=""
            className="w-full h-full object-cover opacity-30"
            aria-hidden="true"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/80 to-blue-600/80"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">准备好为您的船队或轨交系统注入绿色动力了吗？</h2>
          <p className="text-cyan-100 text-lg mb-10">联系我们的技术专家，了解零碳动力如何助力您的交通工具实现环保合规与降本增效。</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-cyan-600 hover:bg-slate-100 px-8 py-4 rounded-full text-lg font-bold transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-cyan-600 group">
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