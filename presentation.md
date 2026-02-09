---
marp: true
theme: classmethod
paginate: true
---

<!-- _class: title -->

# Electronとは何か？
## Webエンジニアがデスクトップアプリを作る方法

Web Application Engineer 向け  
10分概要

---

# 今日話すこと

1. 普通のWebアプリはどう作るか  
2. デスクトップアプリはどう作るか  
3. そのギャップ  
4. Electronとは何か  
5. 仕組み  
6. できること  
7. 簡単なデモ  

---

<!-- _class: section -->

## 普通のWebアプリ開発

---

# 普段のWeb開発の構成

### フロントエンド
- React / Vue  
- HTML / CSS / JavaScript  

### バックエンド
- Node.js / Python / Java  

### 実行環境
- ブラウザ  

---

# Webアプリの特徴

- URLにアクセスすれば使える  
- インストール不要  
- OSに依存しない  
- 配布が簡単  

**＝ ブラウザが実行環境**

---

<!-- _class: section -->

## デスクトップアプリは？

---

# 従来のデスクトップ開発

- Windows → C# / .NET  
- macOS → Swift  
- Linux → C++ / GTK  

問題：

- OSごとに別開発  
- 学習コストが高い  
- チーム構成が複雑  

---

# Webエンジニア視点の課題

- Reactをそのまま使いたい  
- Node.jsを使いたい  
- 1つのコードで全OS対応したい  

そこで登場したのが…

# Electron

---

<!-- _class: section -->

## Electronとは？

---

# Electronの正体

Electron =

- Chromium（ブラウザエンジン）
- Node.js（サーバーランタイム）

を1つにまとめたフレームワーク

---

# 本質

- HTML  
- CSS  
- JavaScript  

で作ったWebアプリを  

**そのままデスクトップアプリにできる**

---

<!-- _class: section -->

## 仕組み

---

# アーキテクチャ

### Main Process
- Node.js環境
- OSとのやり取り
- ウィンドウ管理
- ファイル操作

### Renderer Process
- Chromium環境
- UI表示
- React / Vueが動く

---

# 構造イメージ

- Electron App  
  - Main Process（Node.js）  
    - ウィンドウ作成  
    - OS操作  
    - ファイルアクセス  

  - Renderer Process（Chromium）  
    - Web UI  
    - React / Vue  

---

<!-- _class: section -->

## 何ができる？

---

# Web + OS機能

- ローカルファイル操作  
- ネイティブ通知  
- メニュー作成  
- トレイ常駐  
- オフライン動作  
- 外部プロセス起動  

---

# 有名なElectron製アプリ

- Visual Studio Code  
- Slack  
- Discord  
- Notion  
- Figma  
- GitHub Desktop  

---

<!-- _class: section -->

## メリット

---

# Webエンジニアにとっての強み

- Web技術をそのまま使える  
- クロスプラットフォーム  
- npmエコシステムが使える  
- 開発スピードが速い  

---

# デメリット（軽く）

- アプリサイズが大きい  
- メモリ消費が多め  

それでも：

**生産性はかなり高い**

---

<!-- _class: section -->

## Simple Demo

---

<!-- _class: small-text -->

# 最小コード

```js
const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
  });

  win.loadURL("https://google.com");
}

app.whenReady().then(createWindow);
```
このコードで起きること

アプリが起動

ウィンドウが1つ作られる

Webページが表示される

つまり：

Webがそのままデスクトップになる

---
---

<!-- _class: section -->

まとめ

---

# Electronとは

- Web技術で  
- デスクトップアプリを作れる  
- クロスプラットフォームフレームワーク  

---

# 向いている用途

- 社内ツール  
- 業務アプリ  
- AIローカルアプリ  
- 開発者向けツール  

---

# Webエンジニアにとって

- 既存のスキルがそのまま使える  
- 学習コストが低い  
- 開発スピードが速い  

---

<!-- _class: section -->

Thank You


