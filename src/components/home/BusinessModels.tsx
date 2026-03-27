import { Link } from 'react-router-dom';
import { ScrollReveal } from '../common/ScrollReveal';

export const BusinessModels = () => {
  const models = [
    {
      title: '装备智造与交付',
      desc: '核心系统的全流程定制与部署，涵盖从设计方案到现场交付的完整生命周期。',
      target: '有技术团队的大型企业'
    },
    {
      title: 'EMC 能源服务',
      desc: '零投资降碳，我们将全额承担设备投资，通过全生命周期运营与客户进行节能分成。',
      target: '希望轻资产运营的企业'
    },
    {
      title: '零碳微电网运营',
      desc: '社区级、园区级微电网顶层设计与长期运维，保障闭环的100%绿色电力供应。',
      target: '园区开发商、地产商'
    },
    {
      title: 'AI 数据中心绿电',
      desc: '提供快速部署的 onsite (现场) 绿色电力，满足AI智算全天候无间断高耗能运转。',
      target: '智算中心、数据中心'
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">商业模式与生态</h2>
            <p className="text-lg text-slate-300">
              灵活务实的商业合作模式，精准匹配您的零碳升级战略
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {models.map((model, index) => (
            <ScrollReveal key={index} animation="fade-up" delay={index * 0.1}>
              <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 hover:border-slate-500 transition-colors h-full flex flex-col">
                <h3 className="text-xl font-bold text-white mb-4">{model.title}</h3>
                <p className="text-slate-400 mb-6 flex-grow">{model.desc}</p>
                <div className="border-t border-slate-700 pt-4 mt-auto">
                  <p className="text-sm font-semibold text-teal-400">适合客户</p>
                  <p className="text-slate-300">{model.target}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal animation="fade-up" delay={0.4}>
          <div className="mt-16 text-center">
            <Link to="/contact" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-bold transition-colors">
              联系我们定制方案
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
