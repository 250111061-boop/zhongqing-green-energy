import { Link } from 'react-router-dom';
import { ScrollReveal } from '../common/ScrollReveal';

export const TechMatrix = () => {
  const techs = [
    {
      title: 'SOFC 固体氧化物燃料电池',
      desc: '60%纯电效率，85%热电综合效率，重塑分布式能源效能极限。极致能效，完美兼容纯氢、天然气、甲醇，运行平稳静音。',
      metric: '热电联供综合效率>85%',
      link: '/products/sofc'
    },
    {
      title: 'SOEC 固体氧化物电解池',
      desc: '以热助电，极低能耗，相比传统电解能耗降低20%以上。支持CO₂与水蒸气共电解，模块化阵列适应风光波动。',
      metric: '能耗比传统电解降低20%+',
      link: '/products/soec'
    },
    {
      title: '甲醇制氢撬装设备',
      desc: '液态储运，即开即停。常温常压物流成本断崖式下降，紧凑型撬装化极简部署，产出高纯度氢气。',
      metric: '制氢成本低至1.5元/Nm³',
      link: '/products/methanol-hydrogen'
    },
    {
      title: '智能天然气掺氢',
      desc: '零资本支出，活化万亿管网，开启燃气零碳转型。助力工业窑炉与城市管网深度减碳。',
      metric: '掺氢比例10%-15%',
      link: '/solutions/gas-blending-emc'
    }
  ];

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">核心技术矩阵</h2>
            <p className="text-lg text-slate-600">
              涵盖“制、储、运、加、用”全产业链的领先氢能技术组合
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {techs.map((tech, index) => (
            <ScrollReveal key={index} animation="fade-up" delay={index * 0.1}>
              <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{tech.title}</h3>
                <p className="text-slate-600 mb-6 flex-grow leading-relaxed">{tech.desc}</p>
                <div className="bg-blue-50 text-blue-800 px-4 py-3 rounded-lg font-medium mb-6 inline-block w-max">
                  关键指标：{tech.metric}
                </div>
                <div>
                  <Link to={tech.link} className="text-blue-600 font-bold hover:text-blue-700 hover:underline">
                    了解详情 &rarr;
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
