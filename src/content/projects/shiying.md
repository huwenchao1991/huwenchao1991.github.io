---
title: 拾影
nameEn: ShiYing
github: https://github.com/huwenchao1991/ShiYing
summary: 在 Mac 上按 Option + A 就能框选区域或截取窗口。标注后可以复制到剪贴板，也能同时保存为 PNG。
category: macOS 菜单栏截图工具
organization: 个人开发
period: "2026.12"
order: 2
version: "1.2.3"
platform: Apple 芯片或 Intel Mac · macOS 14 及以上
icon: shiying/icon.png
screenLayout: landscape
screens:
  - name: 标注
    file: shiying/editor.png
    alt: 拾影编辑器里，红框和箭头标出了设置中的「选取窗口」按钮。
  - name: 裁剪
    file: shiying/crop.png
    alt: 深色模式下，裁剪框保留了两种截图方式和指向「选取窗口」的箭头。
  - name: 设置
    file: shiying/settings.png
    alt: 拾影设置中可以选择默认截图方式、编辑后的首选操作和 PNG 保存位置。
---

## 用一张图说明该点哪里

按下快捷键后，拖动鼠标就能框选一块区域。想截取整个窗口，按空格键切换模式，再点选窗口。截图会直接在编辑器里打开，默认选中方框工具。

在示例图里，我用红框和箭头标出了「选取窗口」按钮。裁掉无关的部分，就能把图贴进对话框。还可以在图上写说明，或用马赛克遮住个人信息。

## 重新打开上一次截图

发完图才发现漏标了一处，可以从菜单栏选择「编辑上次截图」，接着在图上标注。之前保存的 PNG 也能在拾影里打开，改好后另存一份。

## 保留原图，按步骤撤销

我用 SwiftUI 和 AppKit 实现了编辑器。画面缩小显示时，拾影会把鼠标位置换算成原图的像素坐标，让标注和裁剪落在原图上。

编辑时，拾影保留原图，逐步记录画框、写字和裁剪等操作。撤销时从原图重放保留的步骤，这样就不必为每一步都存一张完整的高分辨率图片。
