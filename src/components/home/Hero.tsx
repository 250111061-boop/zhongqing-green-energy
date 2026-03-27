import { ArrowRight } from 'lucide-react';

// 英雄头图区域组件 (绝对保持不变，原样抽取)
export const Hero = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* 背景视频及遮罩 */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/地球背景图片.avif"
        className="absolute inset-0 z-0 w-full h-full object-cover reduced-motion:hidden"
        aria-hidden="true"
      >
        <source src="/地球视频_pingpong.mp4" type="video/mp4" />
      </video>
      {/* 减少动画时的静态背景 */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center hidden reduced-motion:block"
        style={{ backgroundImage: 'url(/地球背景图片.avif)' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 z-0 bg-slate-900/60 mix-blend-multiply" aria-hidden="true" />

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mt-20">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight">
          赋能全球的 <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
            清洁能源未来
          </span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-slate-100 max-w-3xl mx-auto font-light leading-relaxed">
          我们致力于提供可靠、弹性和可持续的微电网解决方案，帮助企业和社区实现能源独立，迈向零碳排放的新时代。
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all flex items-center justify-center gap-2 group focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900">
            探索我们的使命
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
