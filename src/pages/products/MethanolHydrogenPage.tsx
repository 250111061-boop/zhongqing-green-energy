import { useEffect } from 'react';
import { Zap, Minimize2, Flame, ShieldAlert, Cpu, Settings, Droplets, Wrench, ArrowRight, CheckCircle2, Leaf, TrendingDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RelatedSolutions } from '../../components/common/RelatedSolutions';

export const MethanolHydrogenPage = () => {
  useEffect(() => {
    document.title = 'BC-QN 甲醇制氢设备 - 中氢绿能';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-slate-50 font-sans text-slate-900 pt-20">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-slate-950">
          <img
            src="/images/products/methanol/hero.webp"
            alt=""
            className="w-full h-full object-cover opacity-40"
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/60 via-slate-950/70 to-blue-900/50"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center py-20">
          <div className="inline-flex items-center space-x-2 bg-cyan-500/20 border border-cyan-400/30 px-5 py-2.5 rounded-full mb-10">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="text-sm font-bold text-cyan-300 tracking-widest">BC-QN 系列智能醇水制氢设备</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight">
            高效、安全、即开即用<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">现场供氢先锋</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 font-light max-w-3xl mx-auto leading-relaxed">
            采用创新低温裂解催化技术，彻底颠覆传统制氢模式。<br className="hidden md:block"/>
            为您提供<strong className="text-white font-medium">占地极小、无需报备、一键出氢</strong>的低成本现场制氢整体解决方案。
          </p>
        </div>
      </section>

      {/* 2. 产品概述 */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-6">💡 产品概述</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                中氢绿能 <strong className="text-cyan-600">BC-QN 系列智能醇水制氢设备</strong>，是为广大中小用氢企业量身定制的现场制氢利器。<br/><br/>
                设备以符合 <code className="bg-slate-100 text-slate-800 px-2 py-1 rounded">GB338-2011 优等品规格</code> 的甲醇和脱盐水为原料，采用先进的甲醇裂解与重整工艺，在您的企业现场直接制取氢气。
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-cyan-100 p-3 rounded-xl text-cyan-600 mr-4 shrink-0">
                    <Settings className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1">灵活匹配产能</h4>
                    <p className="text-slate-600">设计规模范围极广：<strong className="text-slate-800">100 - 2000 Nm³/h</strong>，完美切合各类生产需求。</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-xl text-blue-600 mr-4 shrink-0">
                    <Flame className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1">卓越产品气输出</h4>
                    <p className="text-slate-600">输出约 <strong className="text-cyan-600">70% 纯度的混合氢</strong>，且出气温度严控在 ≤40℃。</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600 mr-4 shrink-0">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1">极致环保标准</h4>
                    <p className="text-slate-600">运行过程对环境极度友好，实现<strong className="text-emerald-600">真正的无三废排放</strong>。</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 relative">
              <div className="aspect-square rounded-3xl shadow-2xl overflow-hidden relative group">
                <img
                  src="/images/products/methanol/equipment.webp"
                  alt="BC-QN 甲醇制氢设备"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-cyan-300 font-mono tracking-widest text-sm">BC-QN SERIES</p>
                  <p className="text-white font-bold text-lg">智能醇水制氢设备</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 核心优势 */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">🚀 核心优势</h2>
            <p className="text-xl text-slate-600">为什么选择中氢绿能？</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all group">
              <Zap className="w-12 h-12 text-amber-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">1. 极速启停，即开即用</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-3">
                <strong className="text-slate-800 block mb-1">秒级出氢（行业领先）：</strong>突破行业开机需 1 小时左右的瓶颈，实现真正的即开即用、秒级出氢。
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                <strong className="text-slate-800 block mb-1">合规免报备：</strong>蒸发器储液设计小于 30 升，直接为用户省去繁琐的报备审批流程。
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all group">
              <Minimize2 className="w-12 h-12 text-blue-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">2. 极限集成，节省空间</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                设备采用高度集成化设计。<br/><br/>
                以 100Nm³/h 规模的制氢机为例，其占地面积<strong className="text-blue-600">仅为同规模传统天然气制氢装置的十分之一</strong>，大幅度降低了厂房空地要求。
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all group">
              <TrendingDown className="w-12 h-12 text-emerald-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">3. 突破性高能效</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                首次创新性地引入<strong className="text-emerald-600">蓄热技术</strong>，深度整合余热利用与换热技术，将整机热效率从传统的 50% 大幅跃升至 80% 以上。<br/><br/>
                显著降低原料消耗（甲醇消耗指标约为极低的 0.6kg/Nm³-H2）。
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all group">
              <ShieldAlert className="w-12 h-12 text-rose-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">4. 固若金汤的安全防护</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-3">
                <strong className="text-slate-800 block mb-1">全流程防爆：</strong>核心单元及所有内部电机等部件均采用防爆设计，符合国家标准。
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                <strong className="text-slate-800 block mb-1">多重智能联锁：</strong>配备超温、超压、泄漏报警。异常时自动断电断料并主动降温，故障响应 &lt;0.5秒保障万无一失。
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all group md:col-span-2 lg:col-span-1">
              <Cpu className="w-12 h-12 text-indigo-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">5. 智能操控，无人值守</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                采用先进的工控一体控制器和触控屏界面，实现一键运行。<br/><br/>
                内嵌自动化控制软件包能自动优化时间，在确保产品合格的前提下追求极高的氢气回收率，彻底解放人工。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 核心技术参数 */}
      <section className="py-24 bg-slate-900 text-white relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-cyan-900/30 to-transparent pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">⚙️ 核心技术参数概览</h2>
          </div>

          <div className="bg-slate-800/80 rounded-3xl border border-slate-700 overflow-hidden shadow-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/50">
                  <th className="py-5 px-8 text-cyan-400 font-bold uppercase tracking-wider border-b border-slate-700 w-1/2">参数名称</th>
                  <th className="py-5 px-8 text-cyan-400 font-bold uppercase tracking-wider border-b border-slate-700 w-1/2">技术指标</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                <tr className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-4 px-8 font-medium text-slate-300">产品气名称</td>
                  <td className="py-4 px-8 font-bold text-white">混合氢</td>
                </tr>
                <tr className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-4 px-8 font-medium text-slate-300">产气规模</td>
                  <td className="py-4 px-8 font-bold text-cyan-300">100 - 2000 Nm³/h</td>
                </tr>
                <tr className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-4 px-8 font-medium text-slate-300">产品气纯度</td>
                  <td className="py-4 px-8 font-bold text-white">≈ 70%</td>
                </tr>
                <tr className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-4 px-8 font-medium text-slate-300">产品气压力</td>
                  <td className="py-4 px-8 font-bold text-white">≤ 0.10 MPa.g</td>
                </tr>
                <tr className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-4 px-8 font-medium text-slate-300">操作弹性</td>
                  <td className="py-4 px-8 font-bold text-white">60% - 110%</td>
                </tr>
                <tr className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-4 px-8 font-medium text-slate-300">催化剂寿命</td>
                  <td className="py-4 px-8 font-bold text-white">≤ 3 年</td>
                </tr>
                <tr className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-4 px-8 font-medium text-slate-300">系统噪音</td>
                  <td className="py-4 px-8 font-bold text-white">＜ 85 dB</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. 黄金搭档 MH-200 */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-100 flex flex-col md:flex-row">
            <div className="w-full md:w-2/5 relative overflow-hidden">
              <img
                src="/images/products/methanol/mh200_unit.webp"
                alt="MH-200 醇水脱盐水制水机"
                className="w-full h-full object-cover min-h-[300px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <Droplets className="w-12 h-12 text-cyan-300 mb-4" />
                <p className="text-sm font-bold tracking-widest text-cyan-200 uppercase mb-1">黄金搭档选配</p>
                <h3 className="text-3xl font-extrabold">MH-200</h3>
                <p className="text-blue-100 text-lg">醇水脱盐水制水机</p>
              </div>
            </div>
            
            <div className="w-full md:w-3/5 p-12 md:p-16 flex flex-col justify-center">
              <div className="space-y-8">
                <div className="flex">
                  <CheckCircle2 className="w-8 h-8 text-blue-600 mr-4 shrink-0" />
                  <div>
                    <h4 className="text-2xl font-bold text-slate-900 mb-2">全自动一体化</h4>
                    <p className="text-slate-600 text-lg">最高每小时可供水 1000L，内置配液罐，一键触控即可自动配比开启。</p>
                  </div>
                </div>
                <div className="flex">
                  <CheckCircle2 className="w-8 h-8 text-blue-600 mr-4 shrink-0" />
                  <div>
                    <h4 className="text-2xl font-bold text-slate-900 mb-2">水质实时监测</h4>
                    <p className="text-slate-600 text-lg">彻底告别人工取样化验，工控屏幕直接实时显示在线水质，确保反应源头纯净无忧。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 售后服务与 CTA */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Wrench className="w-16 h-16 text-slate-900 mx-auto mb-6" />
          <h2 className="text-3xl font-extrabold text-slate-900 mb-8">🛡️ 坚如磐石的售后服务承诺</h2>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 mb-12 flex flex-col sm:flex-row justify-center items-center gap-8 text-left">
            <div className="flex-1 border-b sm:border-b-0 sm:border-r border-slate-200 pb-6 sm:pb-0 sm:pr-8">
              <h4 className="font-bold text-xl text-slate-900 mb-2">终身技术支持</h4>
              <p className="text-slate-600">中氢绿能坚持客户至上，为您提供终身维保方案，<strong className="text-cyan-600">长期优惠提供备品组件</strong>。</p>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-xl text-slate-900 mb-2">极速响应保障</h4>
              <p className="text-slate-600">收到客户通知后 <strong className="text-blue-600 text-xl">48 小时内</strong>，免费上门维护或更换缺陷部件，为连续生产保驾护航。</p>
            </div>
          </div>
          
          <Link to="/contact" className="inline-flex items-center bg-blue-600 text-white hover:bg-blue-700 px-8 py-4 rounded-full text-lg font-bold shadow-lg transition-transform hover:-translate-y-1">
            联系工程师评估现场方案 <ArrowRight className="ml-2" />
          </Link>
        </div>
      </section>

      {/* 7. 相关推荐 */}
      <RelatedSolutions />
    </div>
  );
};
