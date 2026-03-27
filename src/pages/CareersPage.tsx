import { useEffect } from 'react';

export const CareersPage = () => {
  useEffect(() => {
    document.title = '加入我们 - 中氢绿能';
    window.scrollTo(0, 0);
  }, []);

  const jobs = [
    {
      title: '燃料电池研发工程师（SOFC/SOEC方向）',
      location: '武汉',
      reqs: '材料/化工/电化学硕士及以上，有固体氧化物燃料电池研发经验优先',
      duty: '电堆设计、性能测试、工艺优化'
    },
    {
      title: '甲醇制氢工艺工程师',
      location: '武汉',
      reqs: '化学工程本科及以上，熟悉催化反应器设计',
      duty: '撬装设备工艺设计、现场调试、客户技术支持'
    },
    {
      title: '能源解决方案经理',
      location: '武汉（需出差）',
      reqs: '5年以上B2B销售经验，有工业节能/新能源行业背景',
      duty: '客户需求挖掘、方案设计、项目交付管理'
    },
    {
      title: '嵌入式软件工程师',
      location: '武汉',
      reqs: '熟悉C/C++，有工业控制系统开发经验',
      duty: '制氢设备控制系统开发、远程监控平台搭建'
    }
  ];

  return (
    <div className="pt-20">
      <section className="bg-slate-900 text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">加入我们</h1>
          <p className="text-xl text-slate-300 font-light max-w-2xl mx-auto">
            氢能不是未来，而是正在发生的现在。<br/>加入我们，参与定义下一代清洁能源标准。
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 mb-24">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">我们的文化</h2>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-lg mr-4 text-xl">🎯</div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">使命驱动</h3>
                    <p className="text-slate-600">每一行代码、每一次实验都在为地球减碳</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-lg mr-4 text-xl">🔬</div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">技术至上</h3>
                    <p className="text-slate-600">尊重专业，鼓励创新，容忍失败</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-lg mr-4 text-xl">🤝</div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">扁平协作</h3>
                    <p className="text-slate-600">纯粹的工程师文化，以结果和逻辑为导向</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-lg mr-4 text-xl">📈</div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">快速成长</h3>
                    <p className="text-slate-600">高速发展的早期团队，广阔的职业上升空间</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-slate-50 p-8 rounded-xl border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">福利待遇</h2>
              <ul className="list-disc list-inside text-lg text-slate-600 space-y-3">
                <li>具有竞争力的薪酬体系与期权激励</li>
                <li>全额五险一金 + 补充商业医疗保险</li>
                <li>弹性工作制，结果导向管理</li>
                <li>年度高端体检套餐</li>
                <li>定制团建基金与兴趣派对</li>
                <li>顶级技术大会门票及培训学习支持</li>
              </ul>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">热招职位</h2>
          <div className="grid gap-6">
            {jobs.map((job, idx) => (
              <div key={idx} className="bg-white border text-left border-slate-200 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                  <span className="bg-slate-100 text-slate-700 font-medium px-3 py-1 rounded-full text-sm">{job.location}</span>
                </div>
                <div className="space-y-2 text-slate-600 mb-6">
                  <p><span className="font-semibold text-slate-900 mr-2">要求:</span>{job.reqs}</p>
                  <p><span className="font-semibold text-slate-900 mr-2">职责:</span>{job.duty}</p>
                </div>
                <button className="text-blue-600 font-semibold hover:text-blue-700 underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
                  立即申请 &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
