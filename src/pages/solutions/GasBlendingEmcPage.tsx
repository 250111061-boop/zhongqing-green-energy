import { useEffect } from 'react';
import { Banknote, ShieldAlert, TrendingDown, Leaf, Award, CheckCircle2, Factory, ArrowRight, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RelatedSolutions } from '../../components/common/RelatedSolutions';

export const GasBlendingEmcPage = () => {
  useEffect(() => {
    document.title = '天然气掺氢改造 EMC - 中氢绿能';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-slate-50 font-sans text-slate-900 pt-20">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-slate-950">
          <img
            src="/images/solutions/emc/hero.webp"
            alt=""
            className="w-full h-full object-cover opacity-40"
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/50 via-slate-950/70 to-blue-900/40"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center py-20">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/20 border border-emerald-400/30 px-5 py-2.5 rounded-full mb-10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-sm font-bold text-emerald-300 tracking-widest">零投资 · 享收益 · 共筑零碳未来</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight">
            中氢绿能 <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">EMC</span> <br className="hidden md:block"/> 合同能源管理方案
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 font-light max-w-3xl mx-auto leading-relaxed">
            依托核心<strong className="text-white font-medium">“甲醇制氢+现制现用”</strong>技术，<br className="hidden md:block" />为您提供从投资、设计、建设到运维的一站式低碳节能服务。
          </p>
        </div>
      </section>

      {/* 2. 什么是 EMC 模式 */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-20">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-6">💡 什么是中氢绿能 EMC 模式？</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              在合同能源管理（EMC）模式下，客户<strong className="text-emerald-600">无需承担任何设备改造和项目建设的初始资金投入</strong>。中氢绿能将全额投资并负责项目的设计、施工与长期运维。项目投产后，双方按照约定的比例分享每年节省下来的能源费用。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Banknote size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">资金零压力</h3>
              <p className="text-slate-600">前期零投资，不占用企业现金流，让您毫无资金负担地完成升级。</p>
            </div>
            
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShieldAlert size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">技术零风险</h3>
              <p className="text-slate-600">中氢绿能承担全部技术及工程风险，长效维保机制保障设备稳定运行。</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <TrendingDown size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">节能即收益</h3>
              <p className="text-slate-600">项目落地立竿见影，大幅降低天然气消耗与用能成本，即刻产生现金流收益。</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-14 h-14 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Leaf size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors">低碳新名片</h3>
              <p className="text-slate-600">轻松应对环保指标，增加碳资产收益，大幅提升企业 ESG (环境、社会和治理) 形象。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 标杆案例展示 */}
      <section className="py-24 bg-slate-900 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center mb-16 text-center">
            <Award className="w-16 h-16 text-amber-400 mb-6" />
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">🏆 标杆案例展示</h2>
            <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
              武汉重工铸锻有限责任公司锻造炉掺氢改造项目
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* 左侧：背景与痛点 / 解决方案 */}
            <div className="space-y-8">
              <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl">
                <h3 className="text-xl font-bold text-white mb-4 border-b border-slate-700 pb-2">【项目背景】</h3>
                <p className="mb-4">
                  传统锻造行业作为高耗能领域，长期依赖天然气，在“双碳”目标下面临严峻的碳排放和环保监管压力。
                </p>
                <p>
                  同时，传统氢能替代方案面临着<strong className="text-amber-400">绿氢成本高</strong>以及<strong className="text-amber-400">氢气储运易燃易爆的安全难题</strong>。
                </p>
              </div>

              <div className="bg-gradient-to-br from-emerald-900/40 to-slate-800/50 border border-emerald-500/20 p-8 rounded-3xl">
                <h3 className="text-xl font-bold text-emerald-400 mb-4 border-b border-emerald-500/20 pb-2 flex items-center">
                  <Factory className="mr-2 w-5 h-5" /> 【中氢绿能专属解决方案】
                </h3>
                <p className="mb-6">针对行业痛点，中氢绿能联合华中科技大学掺氢实验室，为武汉重工量身定制了“甲醇制氢、现制现用、智能控制”的核心技改路径：</p>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block mb-1">现制现用，极致安全：</strong>
                      采用集装箱式模块化甲醇重整制氢设备，彻底改变传统“制氢—储运—用氢”模式，避免了氢气中间储存环节的巨大安全隐患。
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block mb-1">精准掺烧，稳定可靠：</strong>
                      通过仿真模拟确定了最佳掺氢比例区间为10%—15%，并采用氢/气双燃料智能燃烧器，在保障产品质量的前提下实现减排最大化。
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block mb-1">全链条智能防护：</strong>
                      构建了冗余PLC控制系统，实现超温、超压、泄漏三重联锁保护，故障响应时间小于0.5秒。
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* 右侧：成效数据 */}
            <div className="bg-slate-800/80 border border-slate-600 p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <h3 className="text-2xl font-bold text-white mb-8 border-b border-slate-700 pb-4 text-center">
                【EMC 模式卓越成效数据】
              </h3>
              <p className="text-sm text-center text-slate-400 mb-8 max-w-sm mx-auto">
                该项目作为湖北省首个在锻造领域实现全链条应用的示范项目，展现了惊人的经济与环境效益：
              </p>

              <div className="space-y-10 relative z-10">
                {/* 经济回报 */}
                <div>
                  <h4 className="text-lg font-bold text-amber-400 mb-4 flex items-center">
                    💰 超高经济回报
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-900/50 p-5 rounded-2xl border border-slate-700">
                      <p className="text-sm text-slate-400 mb-1">制氢综合成本低至</p>
                      <p className="text-2xl font-bold text-white"><span className="text-amber-400">1.5元</span> /Nm³</p>
                      <p className="text-xs text-slate-500 mt-1">远低于市场3-5元的绿氢</p>
                    </div>
                    <div className="bg-slate-900/50 p-5 rounded-2xl border border-slate-700">
                      <p className="text-sm text-slate-400 mb-1">年节约能源成本</p>
                      <p className="text-2xl font-bold text-white">约 <span className="text-amber-400">1000万元</span></p>
                      <p className="text-xs text-slate-500 mt-1">天然气使用量节省15%</p>
                    </div>
                    <div className="bg-slate-900/50 p-5 rounded-2xl border border-slate-700 sm:col-span-2">
                      <p className="text-sm text-slate-400 mb-1">极速投资回报</p>
                      <div className="flex justify-between items-end mt-1">
                        <p className="text-2xl font-bold text-white">年净收益约 <span className="text-amber-400">600万</span></p>
                        <p className="text-sm font-medium text-slate-300">静态回收期约 <span className="text-amber-400 text-xl font-bold">2.5</span> 年</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 环境效益 */}
                <div>
                  <h4 className="text-lg font-bold text-emerald-400 mb-4 flex items-center">
                    🍃 显著环境效益
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                      <span className="text-slate-300">强势减排 (CO₂减少)</span>
                      <span className="font-bold text-emerald-400">约 3000吨 /年</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                      <span className="text-slate-300">额外碳收益</span>
                      <span className="font-bold text-emerald-400">约 18万元 /年</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                      <span className="text-slate-300">NOx 排放浓度下降</span>
                      <span className="font-bold text-emerald-400">约 35%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 bg-blue-900/30 border border-blue-500/30 p-6 rounded-2xl relative z-10 text-center">
                <p className="text-blue-200 font-medium italic">
                  "本项目经验已在中部地区多家机械制造、有色金属加工企业中推广应用，成为全省工业氢能应用的标杆案例。"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 合作流程 */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">⚙️ 合作流程</h2>
            <p className="text-xl text-slate-600">4步开启您的零碳增效之旅</p>
          </div>

          {/* 流程图片 */}
          <div className="mb-12 rounded-3xl overflow-hidden shadow-lg">
            <img
              src="/images/solutions/emc/process.webp"
              alt="EMC 合作流程示意图"
              className="w-full h-64 object-cover"
              loading="lazy"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* 连接线 (仅在桌面端显示) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-200 -translate-y-1/2 z-0"></div>
            
            <div className="relative z-10 flex flex-col items-center bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow text-center h-full">
              <div className="w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 ring-8 ring-white">1</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">免费评估</h3>
              <p className="text-slate-600 text-sm">我们的专家团队上门，对您的炉窑设备及能耗数据进行详尽调研。</p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow text-center h-full">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 ring-8 ring-white">2</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">方案定制</h3>
              <p className="text-slate-600 text-sm">为您量身定制“甲醇制氢+工业炉窑掺氢”技改方案及 EMC 收益分成模型。</p>
            </div>

            <div className="relative z-10 flex flex-col items-center bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow text-center h-full">
              <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 ring-8 ring-white">3</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">建设交付</h3>
              <p className="text-slate-600 text-sm">中氢绿能全额出资实施。采用撬装化设计，占地仅15平米，安装周期短，不影响正常生产。</p>
            </div>

            <div className="relative z-10 flex flex-col items-center bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow text-center h-full">
              <div className="w-16 h-16 bg-amber-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 ring-8 ring-white">4</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">长效运维</h3>
              <p className="text-slate-600 text-sm">提供全链条实时监控与长效运维机制，全生命周期保障运转，共享节能红利。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950">
          <img
            src="/images/solutions/emc/cta_bg.webp"
            alt=""
            className="w-full h-full object-cover opacity-30"
            aria-hidden="true"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-emerald-600/80"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-8 text-white">📞 立即联系我们，获取专属节能诊断报告！</h2>
          <p className="text-xl text-blue-100 mb-12">专业的能源工程师将在 24 小时内为您响应。</p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <a href="tel:4000270063" className="flex items-center bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md px-8 py-4 rounded-full text-xl font-bold transition-colors">
              400-027-0063
            </a>
            <Link to="/contact" className="flex items-center bg-white text-blue-600 hover:bg-slate-50 px-8 py-4 rounded-full text-xl font-bold shadow-xl transition-transform hover:-translate-y-1">
              <FileText className="mr-2" /> 填写在线顾问表单 <ArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* 相关推荐 */}
      <RelatedSolutions />
    </div>
  );
};
