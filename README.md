# 数值计算 · 课件伴读

[在线阅读](https://vanswaston.github.io/numerical-computing-reader/) · [从二分法开始](https://vanswaston.github.io/numerical-computing-reader/#2/p14)

9 份原课件共 675 页，每页配有讲解、公式推导、计算例题和一道可展开答案的自测题。封面、目录和结束页用于预习或复盘。第九章与时间离散专题保留各自的页码，共用小节回顾，分别配有逐页伴读和练习。

可以从[首一正交多项式](https://vanswaston.github.io/numerical-computing-reader/#0/p10)、[梯形法外推](https://vanswaston.github.io/numerical-computing-reader/#1/p55)或[正弦真解](https://vanswaston.github.io/numerical-computing-reader/#8/p29)开始。先看原图，自己算一次例题，再试答自测。

原课件权利归原作者所有。伴读是补充学习材料，含另选参数的演算及原页勘误提示。例如第七章 P64–65 可代入检查方程组的符号，第九章 P43–44 可检查二阶方法的取样点与权重。

下载仓库并解压后，直接打开 index.html 即可离线阅读。使用左右方向键翻页，点击图片放大，按 Esc 关闭。浏览器在本地保存最近阅读页。跨讲搜索支持空格分隔多个词，图片中的文字和特殊公式可能无法检索。

## 内容维护

- 在 `notes/编号.js` 维护逐页内容。两字段记录给出同一主题的背景和相关公式。其后的逐页记录按页码、标题、讲解、推导、本页公式、算例、问题、答案排列。公式按 JavaScript 字符串写入 TeX，反斜杠需转义。
- 更新后运行 `node check.cjs` 核对页数、原件、图片、逐页字段、重复文本和公式语法。计算与推导需另行复核。
- 在 course.js 编辑章节、小节起始页、导读及问答。课件编号对应 ppt 目录下按文件名排序的 PDF，从 0 起算，页码从 1 起算。
- 在 Python 环境中安装 pypdfium2 和 Pillow 后运行 `python3 build.py` 可从原件重建 slides 和 data.js。更新文件名或增减课件时，同步检查编号、首页统计、串读链接和旧预览。
- 静态站点从 main 分支根目录发布，不依赖在线第三方脚本。数学排版使用本地 [KaTeX 0.19.1](vendor/katex/LICENSE) 和 WOFF2 字体。

阅读设计参考[人工智能系统 · 逐页精读](https://char-lotte-xia.github.io/aisys-tutorial-for-babies/index.html)。
