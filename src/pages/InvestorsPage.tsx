import { useEffect } from 'react';

export const InvestorsPage = () => {
  useEffect(() => {
    document.title = '投资者关系 - 中氢绿能';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <section className="bg-slate-900 text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">投资者关系</h1>
          <p className="text-xl text-slate-300 font-light">携手推进万亿级绿色能源市场</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-16">
          <div className="md:col-span-1 border-r border-slate-100 pr-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">概况速览</h2>
            <ul className="space-y-6 text-slate-600">
              <li>
                <span className="block text-sm text-slate-400 mb-1">成立时间</span>
                <span className="font-semibold text-lg text-slate-900">2026年</span>
              </li>
              <li>
                <span className="block text-sm text-slate-400 mb-1">总部地址</span>
                <span className="font-semibold text-lg text-slate-900">湖北省武汉市江夏区<br />阳光创谷7号楼7楼</span>
              </li>
              <li>
                <span className="block text-sm text-slate-400 mb-1">员工规模</span>
                <span className="font-semibold text-lg text-slate-900">15人 (研发占比70%+)</span>
              </li>
              <li>
                <span className="block text-sm text-slate-400 mb-1">专利数量</span>
                <span className="font-semibold text-lg text-slate-900">13项发明专利<br />46项实用新型</span>
              </li>
              <li>
                <span className="block text-sm text-slate-400 mb-1">融资阶段</span>
                <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-bold">未融资 / 开放沟通中</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold text-slate-900 mb-10">投资亮点</h2>
            
            <div className="space-y-10">
              <div className="bg-slate-50 p-8 rounded-xl border-l-4 border-blue-600">
                <h3 className="text-xl font-bold flex items-center text-slate-900 mb-3"><span className="text-2xl mr-3">🚀</span>赛道红利</h3>
                <ul className="list-disc list-inside text-slate-600 space-y-2">
                  <li>中国氢能产业规模预计2030年突破万亿元。</li>
                  <li>工业领域碳减排政策倒逼，高耗能企业寻求绿电的刚性需求爆发。</li>
                </ul>
              </div>

              <div className="bg-slate-50 p-8 rounded-xl border-l-4 border-blue-600">
                <h3 className="text-xl font-bold flex items-center text-slate-900 mb-3"><span className="text-2xl mr-3">🔬</span>技术壁垒</h3>
                <ul className="list-disc list-inside text-slate-600 space-y-2">
                  <li>全面掌握SOFC/SOEC核心材料与电堆工艺，打破国际垄断。</li>
                  <li>甲醇制氢技术成本全行业领先，低至1.5元/Nm³。</li>
                  <li>产学研深度融合：依托华中科技大学联合实验室持续输出创新成果。</li>
                </ul>
              </div>

              <div className="bg-slate-50 p-8 rounded-xl border-l-4 border-blue-600">
                <h3 className="text-xl font-bold flex items-center text-slate-900 mb-3"><span className="text-2xl mr-3">📈</span>商业验证</h3>
                <ul className="list-disc list-inside text-slate-600 space-y-2">
                  <li>多个标杆项目已跑通EMC商业模式，具备大规模可复制性。</li>
                  <li>客户复购率高，单项目建设周期短，IRR回报优厚。</li>
                  <li>核心方案已纳入省市政府重点示范工程名录。</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-12">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-colors">
                获取商业计划书 (BP)
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
