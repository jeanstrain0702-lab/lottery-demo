# 幸运抽奖网页 - Lucky Draw Demo

一个可爱的抽奖网页应用，拥有活泼的配色和有趣的交互效果！

## 📁 项目结构

```
ceshi/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── main.js         # JavaScript逻辑
├── assets/
│   └── images/         # 图片资源文件夹（可放奖品图片）
└── README.md           # 说明文档
```

## 🚀 如何使用

### 方法一：直接打开（最简单）

1. 下载整个项目文件夹
2. 直接双击 `index.html` 文件，用浏览器打开即可！

### 方法二：本地服务器

使用 Python 启动本地服务器：

```bash
# Python 3
python3 -m http.server 8000

# 然后在浏览器访问
http://localhost:8000
```

或者使用 Node.js 的 http-server：

```bash
npm install -g http-server
http-server
```

### 方法三：部署到在线平台

可以部署到以下免费平台：
- GitHub Pages
- Vercel
- Netlify
- Gitee Pages

## 🎨 功能特性

- ✨ 可爱的手绘风格设计
- 🎁 8种不同的奖品
- 🎊 抽奖时的彩花特效
- 🎯 点击按钮开始抽奖
- 📱 响应式设计，支持手机
- 💫 流畅的动画效果

## 🛠️ 自定义修改

### 修改奖品

编辑 `js/main.js` 文件中的 `prizes` 数组：

```javascript
const prizes = [
    { name: '你的奖品名称', emoji: '🏆', tag: '标签' },
    // 添加更多奖品...
];
```

### 修改配色

编辑 `css/style.css` 文件中的颜色值：

```css
/* 主背景 */
background: linear-gradient(180deg, #fffbe6 0%, #ffeb3b 100%);

/* 标题颜色 */
color: #2196f3;

/* 副标题颜色 */
color: #e91e63;
```

### 添加真实图片

1. 将图片放到 `assets/images/` 文件夹
2. 修改 `css/style.css` 或 `js/main.js` 中的图片引用

## 📱 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 📝 许可证

MIT License - 自由使用和修改！

---
Presented by TOMATO DESIGN 🍅
