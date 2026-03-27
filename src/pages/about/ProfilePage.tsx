import { useEffect } from 'react';

export const ProfilePage = () => {
  useEffect(() => {
    document.title = '公司简介 - 中氢绿能';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <section className="bg-slate-900 text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">公司简介</h1>
          <p className="text-xl text-slate-300 font-light max-w-2xl mx-auto">
            赋能绿色生态，驱动零碳未来
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-lg text-slate-600 leading-relaxed mb-16">
            <p className="mb-6">
              在全球碳中和的时代浪潮下，中氢绿能（湖北）科技有限公司应运而生。作为华中地区绿色能源赛道的新锐力量，公司聚焦氢能核心技术的研发与商业化落地。我们通过打通"制氢、储氢、加氢、用氢"的技术壁垒，为交通、工业及储能领域赋能。
            </p>
            <p>
              中氢绿能以"赋能绿色生态，驱动零碳未来"为使命，旨在成为国内领先的氢能综合服务商。我们期待与各界资本及生态伙伴深度合作，抢占新能源万亿级市场先机，共创绿色经济新增长极。
            </p>
          </div>

          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">我们的优势</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-50 p-8 rounded-xl text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">技术领先</h3>
              <p className="text-sm text-slate-600">掌握SOFC/SOEC核心材料与电堆工艺</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-xl text-center">
              <div className="text-4xl mb-4">🏭</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">商业验证</h3>
              <p className="text-sm text-slate-600">标杆项目已跑通，客户复购率高</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-xl text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">产学研融合</h3>
              <p className="text-sm text-slate-600">与华中科技大学共建联合实验室</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-xl text-center">
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">政策红利</h3>
              <p className="text-sm text-slate-600">湖北省"五个一"重点示范工程承建方</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
