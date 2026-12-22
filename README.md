# Lightbox 图片画廊

一个无需构建工具的轻量 GitHub Pages 图片画廊。

## 部署

1. 在 GitHub 创建一个仓库并上传这些文件。
2. 打开仓库的 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 `Deploy from a branch`。
4. 选择 `main` 分支和 `/ (root)`，保存。

几分钟后即可通过 `https://<用户名>.github.io/<仓库名>/` 访问。

## 添加图片

1. 将图片放入 `images/`。
2. 在 `gallery.js` 的 `galleryItems` 数组中添加一条记录：

```js
{
  src: "images/你的图片.jpg",
  title: "作品标题",
  category: "分类",
  meta: "作品说明",
  alt: "图片的文字描述",
},
```

支持 JPG、PNG、WebP、SVG 等浏览器可直接显示的图片格式。建议使用压缩后的 WebP 或 JPG。
