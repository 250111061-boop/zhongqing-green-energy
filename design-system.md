# 中氢绿能官网设计系统规范

> 本文档定义了中氢绿能官网的核心设计规范，所有新页面必须严格遵循此规范以保持视觉一致性。

---

## 1. 配色系统 (Color System)

### 1.1 主色 (Primary)

| 名称 | Tailwind 类 | HEX 值 | 用途 |
|------|-------------|--------|------|
| Primary-600 | `blue-600` | `#2563eb` | 主要按钮、链接、强调元素 |
| Primary-700 | `blue-700` | `#1d4ed8` | 按钮悬停状态 |
| Primary-500 | `blue-500` | `#3b82f6` | 链接悬停、焦点环 |

**使用示例：**
```tsx
// 主要按钮
<button className="bg-blue-600 hover:bg-blue-700 text-white">

// 链接
<a className="text-blue-600 hover:text-blue-500">
```

### 1.2 辅助色 (Secondary)

| 名称 | Tailwind 类 | HEX 值 | 用途 |
|------|-------------|--------|------|
| Secondary-300 | `teal-300` | `#5eead4` | 渐变终点、装饰元素 |
| Secondary-400 | `teal-400` | `#2dd4bf` | 图标颜色 |

### 1.3 渐变 (Gradients)

```tsx
// Hero 区域标题渐变
className="bg-gradient-to-r from-blue-400 to-teal-300"
```

### 1.4 语义色 (Semantic Colors)

| 类型 | Tailwind 类 | HEX 值 | 用途 |
|------|-------------|--------|------|
| Success | `green-400` | `#4ade80` | 成功状态、环保指标 |
| Info | `indigo-400` | `#818cf8` | 信息图标 |
| Accent | `teal-400` | `#2dd4bf` | 特殊强调 |

### 1.5 中性色 (Neutral / Slate)

| 名称 | Tailwind 类 | HEX 值 | 用途 |
|------|-------------|--------|------|
| Dark | `slate-900` | `#0f172a` | 深色背景、主标题文字 |
| Dark-Mid | `slate-800` | `#1e293b` | 边框、分隔线 |
| Dark-Light | `slate-700` | `#334155` | 导航链接（滚动后） |
| Body | `slate-600` | `#475569` | 正文文字 |
| Muted | `slate-400` | `#94a3b8` | 辅助文字、图标 |
| Light | `slate-100` | `#f1f5f9` | 悬停背景 |
| Lighter | `slate-50` | `#f8fafc` | 浅色区块背景 |
| White | `white` | `#ffffff` | 白色背景、按钮文字 |

### 1.6 背景色层级

```tsx
// 内容区块（白色）
<section className="bg-white">

// 浅灰区块
<section className="bg-slate-50">

// 深色区块
<section className="bg-slate-900">

// 页脚（最深）
<footer className="bg-slate-950">
```

---

## 2. 排版系统 (Typography)

### 2.1 字体

```tsx
// 全局字体设置
className="font-sans"
```

### 2.2 字号层级

| 层级 | 移动端 | 桌面端 | 字重 | 用途 |
|------|--------|--------|------|------|
| Display | `text-4xl` (36px) | `md:text-7xl` (72px) | `font-extrabold` | Hero 主标题 |
| H1 | `text-3xl` (30px) | `md:text-5xl` (48px) | `font-bold` | 区块标题 |
| H2 | `text-3xl` (30px) | `md:text-4xl` (36px) | `font-bold` | CTA 标题 |
| H3 | `text-xl` (20px) | - | `font-bold` | 卡片标题、成员名 |
| H4 | `text-base` (16px) | - | `font-semibold` | 小节标题 |
| Body | `text-lg` (18px) | - | `font-light` | 正文段落 |
| Body-Small | `text-sm` (14px) | - | `font-medium` | 导航、辅助文字 |
| Caption | `text-xs` (12px) | - | `font-medium` | 标签、备注 |

### 2.3 行高与字距

```tsx
// 标题：紧凑行高 + 紧凑字距
className="tracking-tight leading-tight"

// 正文：宽松行高
className="leading-relaxed"

// 辅助文字：宽字距（大写）
className="tracking-wider uppercase"
```

### 2.4 标题样式示例

```tsx
// Hero 主标题
<h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight">

// 区块标题
<h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">

// CTA 标题
<h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
```

---

## 3. 间距系统 (Spacing)

### 3.1 基准单位

使用 **4px** 为基准单位，Tailwind 默认间距比例：

| 类名 | 像素值 | 用途 |
|------|--------|------|
| `p-1` / `m-1` | 4px | 微小间距 |
| `p-2` / `m-2` | 8px | 紧凑间距 |
| `p-3` / `m-3` | 12px | 基础间距 |
| `p-4` / `m-4` | 16px | 标准间距 |
| `p-6` / `m-6` | 24px | 卡片内边距 |
| `p-8` / `m-8` | 32px | 大间距 |
| `p-10` / `m-10` | 40px | 按钮内边距 |
| `p-12` / `m-12` | 48px | 区块间距 |

### 3.2 Section 垂直间距

```tsx
// 标准区块
<section className="py-24">  // 96px

// 紧凑区块（如 Stats、CTA）
<section className="py-20">  // 80px

// 页脚顶部
<footer className="pt-16 pb-8">  // 64px + 32px
```

### 3.3 容器宽度与边距

```tsx
// 最大宽度容器
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

// 宽度限制
max-w-7xl  // 1280px - 标准页面
max-w-5xl  // 1024px - Hero 内容
max-w-4xl  // 896px - CTA 内容
max-w-3xl  // 768px - 窄内容区
```

### 3.4 网格间距

```tsx
// 标准网格
<div className="grid gap-8">      // 32px

// 宽松网格
<div className="grid gap-12">     // 48px

// 超宽网格
<div className="grid gap-16">     // 64px
```

### 3.5 元素间距

```tsx
// 标题下边距
mb-4   // 16px - 副标题
mb-6   // 24px - 区块标题
mb-8   // 32px - 主标题

// 段落间距
mb-6   // 16px - 段落间
mb-10  // 40px - 段落到按钮
```

---

## 4. 响应式断点 (Breakpoints)

### 4.1 断点定义

| 断点 | 最小宽度 | 设备类型 |
|------|----------|----------|
| (默认) | 0px | 移动端 |
| `sm:` | 640px | 大手机/小平板 |
| `md:` | 768px | 平板 |
| `lg:` | 1024px | 桌面 |

### 4.2 响应式模式

```tsx
// 字号响应式
className="text-4xl sm:text-5xl md:text-7xl"

// 布局响应式
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"

// 显示/隐藏
className="hidden md:block"           // 桌面显示
className="md:hidden"                 // 移动端显示

// Flex 方向
className="flex flex-col sm:flex-row"

// 文本对齐
className="text-center sm:text-left"
```

### 4.3 导航断点

```tsx
// 桌面导航：md 及以上显示
<div className="hidden md:flex">

// 移动菜单：md 以下显示
<div className="md:hidden">
```

---

## 5. 圆角系统 (Border Radius)

| 类名 | 像素值 | 用途 |
|------|--------|------|
| `rounded` | 4px | 小元素、输入框 |
| `rounded-md` | 6px | 移动端按钮 |
| `rounded-lg` | 8px | 卡片、图片、下拉菜单 |
| `rounded-xl` | 12px | 团队卡片 |
| `rounded-full` | 9999px | 主按钮、头像、徽章 |

**使用示例：**
```tsx
// 主按钮
<button className="rounded-full">

// 卡片
<div className="rounded-xl">

// 图片
<img className="rounded-lg">
```

---

## 6. 阴影系统 (Shadows)

| 类名 | 用途 |
|------|------|
| `shadow-sm` | 卡片默认状态 |
| `shadow-md` | 导航栏滚动后 |
| `shadow-lg` | 下拉菜单、悬浮按钮 |
| `shadow-xl` | 悬浮卡片、数据卡片 |
| `shadow-2xl` | 大图片、强调卡片 |

**卡片悬浮效果：**
```tsx
<div className="shadow-sm hover:shadow-xl transition-all duration-300">
```

---

## 7. 按钮系统 (Buttons)

### 7.1 主要按钮 (Primary)

```tsx
<button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2">
  按钮文字
</button>
```

### 7.2 次要按钮 (Secondary)

```tsx
<button className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-4 rounded-full text-lg font-bold shadow-lg">
  按钮文字
</button>
```

### 7.3 导航按钮 (Nav)

```tsx
<button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-sm font-medium">
  联系我们
</button>
```

### 7.4 按钮尺寸

| 类型 | 内边距 | 字号 |
|------|--------|------|
| 大按钮 | `px-8 py-4` | `text-lg` |
| 标准按钮 | `px-6 py-3` | `text-base` |
| 小按钮 | `px-6 py-2` | `text-sm` |

---

## 8. 卡片系统 (Cards)

### 8.1 标准卡片

```tsx
<div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
  <div className="aspect-[4/5] overflow-hidden">
    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
  </div>
  <div className="p-6">
    <h3 className="text-xl font-bold text-slate-900 mb-1">标题</h3>
    <p className="text-blue-600 font-medium text-sm">副标题</p>
  </div>
</div>
```

### 8.2 数据卡片

```tsx
<div className="bg-blue-600 text-white p-8 rounded-lg shadow-xl">
  <p className="text-4xl font-bold mb-2">15+</p>
  <p className="text-sm font-medium opacity-90">年的技术创新</p>
</div>
```

---

## 9. 图标系统 (Icons)

### 9.1 图标库

使用 **Lucide React** 图标库

```tsx
import { Zap, Globe, ShieldCheck, Leaf, ArrowRight, Menu, X } from 'lucide-react';
```

### 9.2 图标尺寸

| 用途 | 尺寸 |
|------|------|
| 导航图标 | `size={24}` |
| 按钮内图标 | `size={20}` |
| 社交媒体图标 | `size={20}` |
| 统计区图标 | `w-8 h-8` (32px) |

### 9.3 图标颜色

```tsx
// 统计区图标
<Zap className="w-8 h-8 text-blue-400" />
<Leaf className="w-8 h-8 text-green-400" />
<Globe className="w-8 h-8 text-indigo-400" />
<ShieldCheck className="w-8 h-8 text-teal-400" />
```

---

## 10. 动效系统 (Motion)

### 10.1 过渡时长

| 类名 | 时长 | 用途 |
|------|------|------|
| `duration-150` | 150ms | 快速反馈 |
| `duration-300` | 300ms | 标准过渡 |
| `duration-500` | 500ms | 图片缩放 |

### 10.2 常用动效

```tsx
// 颜色过渡
className="transition-colors"

// 全属性过渡
className="transition-all"

// 变换过渡
className="transition-transform"

// 悬浮上移
className="hover:-translate-y-1"

// 箭头右移
className="group-hover:translate-x-1"

// 图片缩放
className="group-hover:scale-105"
```

---

## 11. 无障碍规范 (Accessibility)

### 11.1 焦点状态

```tsx
// 标准焦点
className="focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"

// 深色背景焦点
className="focus:ring-offset-slate-900"

// 内嵌焦点（移动菜单）
className="focus:ring-inset focus:ring-blue-500"
```

### 11.2 ARIA 标签

```tsx
// 区域标签
<section aria-labelledby="section-heading">
<h2 id="section-heading">标题</h2>

// 导航标签
<nav aria-label="主导航">

// 按钮标签
<button aria-label="打开菜单">
<button aria-expanded={isOpen}>
```

---

## 12. 组件模板 (Component Templates)

### 12.1 页面区块模板

```tsx
<section className="py-24 bg-white" aria-labelledby="section-heading">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center max-w-3xl mx-auto mb-16">
      <h2 id="section-heading" className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
        标题
      </h2>
      <p className="text-lg text-slate-600">
        描述文字
      </p>
    </div>
    {/* 内容区 */}
  </div>
</section>
```

### 12.2 页面结构模板

```tsx
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-200 selection:text-blue-900">
      <Navbar />
      <main id="main-content">
        <Hero />
        {/* 其他区块 */}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
```

---

## 13. 快速参考 (Quick Reference)

### 颜色速查

```
Primary:    blue-600 (#2563eb)
Secondary:  teal-300 (#5eead4)
Text:       slate-900, slate-600, slate-400
Background: white, slate-50, slate-900, slate-950
```

### 间距速查

```
Section:    py-24 (96px)
Container:  max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
Gap:        gap-8 (32px), gap-12 (48px)
```

### 断点速查

```
sm: 640px  |  md: 768px  |  lg: 1024px
```

### 按钮速查

```
Primary: bg-blue-600 hover:bg-blue-700 text-white rounded-full
Size:    px-8 py-4 text-lg (大) | px-6 py-2 text-sm (小)
```

---

## 14. 样式隔离与冲突避免 (CSS Architecture)

### 14.1 全局样式原则

全局 CSS (`src/index.css`) 仅包含以下内容：

- Tailwind 基础指令 (`@tailwind base/components/utilities`)
- 减少动画偏好支持 (`prefers-reduced-motion`)
- 焦点可见性后备样式
- 滚动条样式
- 打印样式

### 14.2 焦点样式策略

**规则**：组件级别样式优先于全局样式

```css
/* 全局：仅对没有自定义 focus 的元素生效 */
*:focus-visible {
  outline: 2px solid #3b82f6;
}

/* 组件级：有 focus:ring 的元素隐藏 outline 避免重复 */
[class*="focus:ring"]:focus-visible {
  outline: none;
}
```

**组件中必须包含**：

```tsx
className="focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
```

### 14.3 组件样式隔离

**使用 Tailwind @layer components**：

```css
@layer components {
  .btn-primary { ... }
  .card-hover { ... }
}
```

**避免**：

- ❌ 直接修改全局元素样式（如 `button { ... }`）
- ❌ 使用过低特异度的选择器
- ❌ 使用 `!important`（除非覆盖第三方库）

### 14.4 命名约定

| 类型 | 前缀 | 示例 |
| --- | --- | --- |
| 组件 | 无 | `Button`, `Card` |
| 布局 | 无 | `Container`, `Section` |
| 工具类 | `u-` | `u-sr-only` |
| 状态 | `is-` / `has-` | `is-active`, `has-icon` |

### 14.5 Tailwind 类名顺序

推荐按以下顺序组织类名：

```tsx
<div className="
  /* 1. 布局 */
  flex flex-col
  /* 2. 尺寸 */
  w-full h-screen
  /* 3. 间距 */
  p-4 m-2 gap-4
  /* 4. 排版 */
  text-lg font-bold
  /* 5. 颜色 */
  bg-white text-slate-900
  /* 6. 边框/圆角 */
  border rounded-lg
  /* 7. 阴影 */
  shadow-md
  /* 8. 变换/过渡 */
  transition-all duration-300
  /* 9. 状态 */
  hover:shadow-xl focus:ring-2
">
```

### 14.6 组件复用样式

使用 `@apply` 提取复用样式：

```css
@layer components {
  .card-base {
    @apply bg-white rounded-xl shadow-sm overflow-hidden;
  }

  .card-interactive {
    @apply card-base hover:shadow-xl transition-all duration-300;
  }
}
```

或在组件中使用组合：

```tsx
const baseStyles = 'bg-white rounded-xl shadow-sm overflow-hidden';
const interactiveStyles = 'hover:shadow-xl transition-all duration-300';

<div className={`${baseStyles} ${interactiveStyles}`} />
```

---

**版本**: 1.1.0
**更新日期**: 2026-03-27
**维护者**: 中氢绿能前端团队