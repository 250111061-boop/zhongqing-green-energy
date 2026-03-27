import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutSnapshot = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
              赋能绿色生态，<br />驱动零碳未来
            </h2>
            <div className="w-20 h-1 bg-blue-600 mb-8" aria-hidden="true"></div>
            <p className="text-xl font-medium text-slate-800 mb-6">
              专注清洁能源技术研发与商业化应用。立足湖北，辐射全球，深度打通“制、储、运、加、用”氢能全产业链。
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              在全球碳中和的时代浪潮下，中氢绿能（湖北）科技有限公司应运而生。作为华中地区绿色能源赛道的新锐力量，公司聚焦氢能核心技术的研发与商业化落地。我们通过打通“制氢、储氢、加氢、用氢”的技术壁垒，为交通、工业及储能领域赋能。
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-10">
              我们旨在成为国内领先的氢能综合服务商。
            </p>
            <Link to="/about/profile" className="inline-flex items-center text-blue-600 font-semibold text-lg hover:text-blue-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded">
              了解完整的公司简介 <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1974&auto=format&fit=crop"
              alt="太阳能光伏板和风力发电设施，展示清洁能源技术"
              className="rounded-lg shadow-2xl object-cover h-[500px] w-full"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-8 rounded-lg shadow-xl hidden sm:block">
              <p className="text-2xl font-bold mb-2">华中地区</p>
              <p className="text-sm font-medium opacity-90">领先的氢能综合服务商</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
