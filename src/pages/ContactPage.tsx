import { useEffect } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export const ContactPage = () => {
  useEffect(() => {
    document.title = '联系我们 - 中氢绿能';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <section className="bg-slate-900 text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">联系我们</h1>
          <p className="text-xl text-slate-300 font-light max-w-2xl mx-auto">
            开启您的零碳转型之旅，我们的能源专家随时为您解答
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-16">
            
            {/* 联系方式信息 */}
            <div className="md:col-span-1 space-y-12">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-8">联系方式</h2>
                <div className="space-y-6 text-slate-600 text-lg">
                  <div className="flex items-start">
                    <MapPin className="text-blue-600 mt-1 mr-4 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-slate-900 mb-1">总部地址</p>
                      <p>湖北省武汉市江夏区<br/>阳光创谷7号楼7楼</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="text-blue-600 mt-1 mr-4 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-slate-900 mb-1">全国服务热线</p>
                      <p className="text-blue-600 font-semibold">400-027-0063</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="text-blue-600 mt-1 mr-4 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-slate-900 mb-1">官方邮箱</p>
                      <p>contact@zhongqyu.com</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-4">关注我们</h3>
                <img src="/wechat-qr.jpg" alt="微信公众号二维码" className="w-32 h-32 rounded object-cover border border-slate-200" />
                <p className="text-sm text-slate-500 mt-2">扫码关注官方微信公众号</p>
              </div>
            </div>

            {/* 表单 */}
            <div className="md:col-span-2">
              <div className="bg-slate-50 p-8 md:p-12 rounded-2xl border border-slate-100 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900 mb-8">商务合作意向表</h2>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">企业名称 *</label>
                      <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" placeholder="请输入企业完整名称" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">所属行业 *</label>
                      <select className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" required>
                        <option value="">请选择行业</option>
                        <option value="冶金">冶金</option>
                        <option value="化工">化工</option>
                        <option value="电力">电力</option>
                        <option value="交通">交通</option>
                        <option value="数据中心">数据中心</option>
                        <option value="其他">其他</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">联系人姓名 *</label>
                      <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">联系电话 *</label>
                      <input type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" required />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">意向产品 / 方案 *</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {['SOFC燃料电池', 'SOEC电解池', '甲醇制氢装备', '天然气掺氢', '零碳微电网', '其他'].map(item => (
                        <label key={item} className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" value={item} />
                          <span className="text-slate-600">{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">项目需求简述 *</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" placeholder="请简要描述您的用能场景、降碳目标或技术需求..." required></textarea>
                  </div>

                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                    提交需求
                  </button>
                  <p className="text-xs text-slate-500 text-center">提交代表您同意我们的隐私政策，您的信息将严格保密。</p>
                </form>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
};
