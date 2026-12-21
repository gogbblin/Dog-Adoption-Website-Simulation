# PawHome 浪愛歸途 × 興大浪浪共好網（期末成果）

《給浪浪一個家：從責任飼養、收容治療到認養的興大社區動物友善計畫》期末成果網站（FinalRep0253115AGrp3）。

期中的「興大浪浪共好網」和「PawHome 浪愛歸途」適性配對平台合併成一個多頁網站，可直接用 GitHub Pages 發布。

## 頁面

| 頁面 | 內容 |
| --- | --- |
| `index.html` | 首頁與轉型願景：社區三階段流程、四大核心面向、PawHome 配對入口 |
| `adopt.html` | 適性配對與認養：9 題測驗、62 隻毛孩（52 狗＋10 貓）篩選、比較、收藏、預約見面、花費試算、見證牆與祝福留言板 |
| `map.html` | GIS 熱區通報地圖：興大周邊踏查點與 150 公尺模糊定位保護 |
| `sop.html` | 醫療絕育與申辦 SOP：四階段流程與認養人自我檢核表 |
| `data.html` | 數據分析與志工排班：遊蕩犬趨勢、六都認領養率、巡守班次認領 |
| `quiz.html` | 生命教育與 TNVR 互動測驗 |
| `poster.html` | 35 秒觀念動畫影片、三張宣導海報、平台核心程式碼 |

## 期末新增

- 新增 10 隻待領養貓咪，配對與篩選都支援貓狗
- 適性測驗由 6 題增為 9 題：
  1. 偏好安靜獨立（貓）還是好動活潑（狗）
  2. 一天大約有多長時間不在家（對應毛孩可獨處的程度）
  3. 家裡是否已有其他狗或貓（對應毛孩能否與其他毛孩相處）
- 預約見面時，若 SOP 自我檢核分數未達 80% 會提醒（不阻擋送出）
- 導覽列的比較／收藏／預約數字跨頁同步
- 海報區新增《給流浪的牠們一個安穩的家》
- 見證牆與預設留言標註為「情境示意」

## 檔案結構

```
index.html, adopt.html, map.html, sop.html, data.html, quiz.html, poster.html
css/style.css        共用樣式
js/tw-config.js      Tailwind 顏色設定
js/common.js         導覽列按鈕與計數
js/pawhome.js        適性配對、毛孩資料、預約與收藏
js/community.js      首頁流程、地圖、SOP、數據、測驗、觀念影片
images/              照片與海報
```

## 發布到 GitHub Pages

Settings → Pages → Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾 `/ (root)`，存檔後約一分鐘就能在 `https://<帳號>.github.io/<repo>/` 看到網站。

毛孩檔案、見證與留言為課程專題的模擬資料；預約、收藏與留言只存在瀏覽器的 localStorage，不會傳到任何伺服器。
