import { useEffect } from 'react';
import { Zap, Thermometer, Shield, ArrowRight, Server, Battery, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RelatedSolutions } from '../../components/common/RelatedSolutions';

export const PowerStoragePage = () => {
  useEffect(() => {
    document.title = '零碳微电网解决方案 - 中氢绿能';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-slate-50 font-sans text-slate-900 pt-20">
      {/* 1. Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* 背景图层 */}
        <div className="absolute inset-0 z-0 bg-slate-950">
          <img
            src="/images/solutions/microgrid/hero.webp"
            alt=""
            className="w-full h-full object-cover opacity-40"
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-slate-950/70 to-indigo-900/60"></div>
        </div>

        {/* Hero 内容 */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
            <span className="text-sm font-medium text-blue-100 tracking-widest uppercase">Zero-Carbon Microgrid</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 drop-shadow-lg">零碳微电网</span>
            <br />
            与数据中心解决方案
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 font-light max-w-3xl mx-auto leading-relaxed">
            为高耗能的 AI 数据中心提供 24/7 不间断的绿色电力，打造快速部署的现场零碳微电网系统。
          </p>
        </div>
      </section>

      {/* 2. 为什么数据中心需要零碳微电网 */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-6">为什么数据中心需要零碳微电网？</h2>
            <p className="text-lg text-slate-600">
              随着 AI 与大模型时代的到来，算力需求的激增让传统公共电网不堪重负。中氢绿能为数据中心提供了一条现场发电、自给自足的全新路径。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Zap size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">突破电网容量瓶颈</h3>
              <p className="text-slate-600 leading-relaxed text-lg">在园区现场直接部署 SOFC 等绿电设施，无须等待漫长的电网增容审批，让算力设施快速上线。</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Thermometer size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">极致的 PUE 优化</h3>
              <p className="text-slate-600 leading-relaxed text-lg">采用"热电冷联产 (CCHP)"技术。不仅提供电力，还将发电产生的余热收集起来，驱动吸收式制冷机为服务器降温，大幅降低整体能耗。</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-violet-100 text-violet-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Shield size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-violet-600 transition-colors">军工级的高可用性</h3>
              <p className="text-slate-600 leading-relaxed text-lg">摆脱对单一公共电网的依赖。多源互补（燃料电池+储能+市电）的微电网架构，轻松满足 Tier IV 数据中心 99.9999% 的不间断运行要求。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 核心系统价值 */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-white tracking-tight mb-6">⚙️ 核心系统：数据中心的绿色能源底座</h2>
            <p className="text-lg text-slate-300">
              这是一个专为高耗能 IT 基础设施打造的综合能源中枢。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* 算力专属电源岛 */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-3xl overflow-hidden hover:bg-slate-800 transition-all group">
              <div className="h-48 overflow-hidden">
                <img
                  src="/images/solutions/microgrid/sofc_power_unit.webp"
                  alt="SOFC 燃料电池发电设备"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-8 text-center">
                <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Server size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">算力专属电源岛</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  支持高密度机柜（单机柜 20kW-50kW+）的集中式供电，解决传统机房局部过热和供电不足的问题。
                </p>
              </div>
            </div>

            {/* 风光氢储一体化平台 */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-3xl overflow-hidden hover:bg-slate-800 transition-all group">
              <div className="h-48 overflow-hidden">
                <img
                  src="/images/solutions/microgrid/renewable_integration.webp"
                  alt="风光氢储一体化能源系统"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-8 text-center">
                <div className="w-12 h-12 bg-indigo-500/20 text-indigo-400 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Battery size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">风光氢储一体化平台</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  无缝接入屋顶光伏、外部风电与绿氢网络，通过削峰填谷，彻底免疫公共电网的峰谷电价波动。
                </p>
              </div>
            </div>

            {/* 全生命周期碳资产管理 */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-3xl overflow-hidden hover:bg-slate-800 transition-all group">
              <div className="h-48 overflow-hidden">
                <img
                  src="/images/solutions/microgrid/carbon_dashboard.webp"
                  alt="能源管理监控系统"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-8 text-center">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Leaf size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">全生命周期碳资产管理</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  每一度电、每一卡路里热量都可精准计量，为数据中心提供清晰、可追溯的零碳排放认证。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 核心应用与服务对象 */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">🏢 核心应用与服务对象</h2>
            <p className="text-xl text-slate-600">
              用绿色能源驱动数字经济的未来
            </p>
          </div>

          {/* 应用场景图片 */}
          <div className="mb-16">
            <h3 className="text-xl font-bold text-slate-800 mb-8 text-center">典型应用场景</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { title: 'AI 智算中心', img: '/images/solutions/microgrid/case_ai_datacenter.webp' },
                { title: '超大型云数据中心', img: '/images/solutions/microgrid/hero.webp' },
                { title: '边缘计算节点', img: '/images/solutions/microgrid/sofc_power_unit.webp' },
                { title: '绿电改造项目', img: '/images/solutions/microgrid/renewable_integration.webp' },
              ].map((item) => (
                <div key={item.title} className="relative group overflow-hidden rounded-2xl aspect-video">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
                  <p className="absolute bottom-4 left-4 text-white font-bold text-lg">{item.title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 服务对象标签 */}
          <div className="text-center">
            <h3 className="text-xl font-bold text-slate-800 mb-8">核心服务对象</h3>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {['云计算服务商 (CSP)', '电信运营商', '大型互联网企业', '量化金融交易中心', '政府政务云'].map((tag) => (
                <span key={tag} className="bg-slate-900 text-white px-6 py-3 rounded-full text-base font-bold shadow-md hover:bg-blue-600 hover:scale-105 transition-all cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="relative py-24 overflow-hidden">
        {/* 背景 */}
        <div className="absolute inset-0 bg-slate-950">
          <img
            src="/images/solutions/microgrid/cta_bg.webp"
            alt=""
            className="w-full h-full object-cover opacity-30"
            aria-hidden="true"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-indigo-600/80"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">准备好为您的数据中心注入绿色动能了吗？</h2>
          <p className="text-blue-100 text-lg mb-10">联系我们的能源专家，了解零碳微电网如何助力您的数据中心实现高效、稳定、可持续运行。</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-slate-100 px-8 py-4 rounded-full text-lg font-bold transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600 group">
            联系销售团队
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 6. 相关推荐 */}
      <RelatedSolutions />
    </div>
  );
};