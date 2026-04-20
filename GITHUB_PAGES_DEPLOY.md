# 部署到 GitHub Pages 指南

按照以下步骤，你可以将抽奖网页部署到 GitHub Pages，让任何人都能通过链接访问！

## 📋 准备工作

1. **注册 GitHub 账号**（如果你还没有）
2. **下载 Git**（如果还没安装）
   - Windows: https://git-scm.com/download/win
   - Mac: 打开终端运行 `xcode-select --install`
   - Linux: `sudo apt install git`

## 🔧 部署步骤

### 步骤 1: 创建 GitHub 仓库

1. 登录 GitHub 账号
2. 点击右上角的 "+", 选择 "New repository"
3. 填写仓库信息：
   - **Repository name**: 例如 `lottery-demo`
   - **Description**: （可选）输入 "幸运抽奖网页 demo"
   - **Visibility**: 选择 "Public"（公开）
   - 勾选 "Add a README file"（可选）
   - 点击 "Create repository"

### 步骤 2: 上传文件到仓库

#### 方法 A: 通过 GitHub 网页上传

1. 进入刚创建的仓库
2. 点击 "Add file" → "Upload files"
3. 拖拽解压后的所有文件到上传区域（包括 index.html, css/, js/, README.md 等）
4. 在 "Commit changes" 下方输入 "Add lottery website files"
5. 点击 "Commit changes"

#### 方法 B: 通过 Git 命令行上传

1. 打开终端/命令提示符
2. 导航到解压后的项目文件夹：
   ```bash
   cd /path/to/lottery-demo
   ```
3. 初始化 Git 仓库：
   ```bash
   git init
   ```
4. 添加所有文件：
   ```bash
   git add .
   ```
5. 提交更改：
   ```bash
   git commit -m "Initial commit: lottery website"
   ```
6. 关联到 GitHub 仓库：
   ```bash
   git remote add origin https://github.com/你的用户名/仓库名.git
   ```
7. 推送到 GitHub：
   ```bash
   git push -u origin main
   ```

### 步骤 3: 开启 GitHub Pages

1. 进入仓库的 "Settings" 选项卡
2. 点击左侧菜单的 "Pages"
3. 在 "Branch" 部分：
   - 选择 "main" 分支
   - 选择 "/ (root)" 目录
   - 点击 "Save"
4. 等待几分钟，GitHub 会生成访问链接
5. 当看到绿色的 "Your site is published at..." 时，就成功了！

## 🌐 访问你的网站

GitHub Pages 生成的链接格式：
```
https://你的用户名.github.io/仓库名/
```

例如：
```
https://username.github.io/lottery-demo/
```

## 🎉 分享给别人

现在你可以把这个链接分享给任何人，他们都可以直接在浏览器中访问你的抽奖网页了！

## 🔄 如何更新内容

如果需要更新网页内容：
1. 修改本地文件
2. 按照步骤 2 的方法重新上传
3. GitHub Pages 会自动更新，通常在几分钟内生效

## 📱 测试网站

部署后，建议测试：
- 在不同浏览器中打开
- 在手机上测试响应式效果
- 点击抽奖按钮测试功能

---

**注意**：GitHub Pages 是免费的，但是有流量限制（每月 100GB），对于个人项目完全足够！
