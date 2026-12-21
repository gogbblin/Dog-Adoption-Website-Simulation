// PawHome 浪愛歸途：適性配對、毛孩資料庫、預約與收藏
    // =========================================================================
    // 1. 待領養毛孩資料庫：52 隻狗狗 + 10 隻貓咪（期末新增）
    // =========================================================================
    const rawDogProfiles = [
      // --- 陽光戶外 / 極低掉毛 / 健康無虞 (1-20) ---
      { n:"米果", e:"Migo", age:"1.5歲", g:"男生", sz:"中型", reg:"中部", loc:"台中南區中途", br:"梗犬米克斯", em:"🐕‍🦺", bg:"from-amber-100 to-orange-100", sh:12, act:95, hf:96, diff:1, cost:3200, sp:"healthy", spTag:"健康無虞", tags:["極低掉毛","爬山神隊友","開朗愛笑"],
        story:"颱風後在台中大坑步道口被山友發現，渾身泥濘仍拼命搖尾巴。剛硬短毛幾乎不掉毛，體力極佳，超愛陪人慢跑與露營。",
        rehab:"已完成結紮、十合一疫苗與心絲蟲陰性檢驗，已學會隨行散步與基礎坐下。",
        advice:"每天建議給予 40 分鐘以上散步或週末戶外活動，非常適合熱愛陽光的領養人。" },
      { n:"布丁", e:"Pudding", age:"2歲", g:"女生", sz:"小型", reg:"北部", loc:"台北內湖基地", br:"貴賓米克斯", em:"🐩", bg:"from-yellow-100 to-amber-100", sh:8, act:86, hf:98, diff:1, cost:3400, sp:"healthy", spTag:"健康無虞", tags:["幾乎不掉毛","聰明愛露營","小巧親人"],
        story:"曾被棄養在河濱公園長椅旁，獲救時捲毛打結。修剪整理後是個眼神閃亮的小女生，體力完全不輸中型犬。",
        rehab:"全套血檢正常、已結紮植入晶片，定點尿布成功率 95%。",
        advice:"捲毛雖幾乎不掉毛，但每 1.5 個月需定期美容修剪以防打結。" },
      { n:"阿樂", e:"Ale", age:"1歲", g:"男生", sz:"中型", reg:"中部", loc:"台中西屯中途", br:"雪納瑞米克斯", em:"🐕", bg:"from-emerald-100 to-teal-100", sh:18, act:92, hf:94, diff:1, cost:3300, sp:"healthy", spTag:"健康無虞", tags:["低掉毛","單車慢跑控","陽光少年"],
        story:"以前總在自行車道旁追著車友跑，只為討摸。獲救後把熱情化作招牌笑容，是絕佳的運動夥伴。",
        rehab:"疫苗與驅蟲齊全，社會化良好，對其他狗狗友善。",
        advice:"適合喜歡晨跑或騎單車的飼主，記得補充關節保養品。" },
      { n:"豆花", e:"Tofu", age:"3歲", g:"女生", sz:"小型", reg:"南部", loc:"高雄左營驛站", br:"比熊米克斯", em:"🐶", bg:"from-stone-100 to-amber-50", sh:10, act:52, hf:95, diff:1, cost:3100, sp:"healthy", spTag:"健康無虞", tags:["極低掉毛","溫柔安靜","公寓首選"],
        story:"從不當飼養環境救出的溫柔女孩，不愛亂叫，最喜歡傍晚慢慢散步與在咖啡廳腳邊打盹。",
        rehab:"洗牙與結紮已完成，健康狀況極佳。",
        advice:"非常適合公寓上班族，每天早晚各散步 20 分鐘就很滿足。" },
      { n:"奶茶", e:"Milktea", age:"2.5歲", g:"女生", sz:"中型", reg:"中部", loc:"彰化員林中途", br:"台灣米克斯", em:"🐕", bg:"from-orange-100 to-amber-200", sh:45, act:90, hf:92, diff:1, cost:3000, sp:"healthy", spTag:"健康無虞", tags:["短毛好整理","登山健將","忠誠穩重"],
        story:"在工業區流浪時總把食物讓給幼犬，極有靈性。焦糖色短毛體格健美，耐力十足。",
        rehab:"心絲蟲陰性、已結紮，對指令反應極快。",
        advice:"換毛季每週梳毛兩次即可，喜歡與主人一起探索郊山。" },
      { n:"歐告", e:"OGao", age:"1.5歲", g:"男生", sz:"大型", reg:"北部", loc:"新北汐止中途", br:"台灣黑犬", em:"🐕‍🦺", bg:"from-slate-200 to-stone-200", sh:50, act:96, hf:93, diff:2, cost:4200, sp:"healthy", spTag:"健康無虞", tags:["亮黑短毛","超聰明","戶外探險王"],
        story:"在山區露營地自己走進志工帳篷躲雨的大男孩，學指令三次就會，內心住著愛撒嬌的寶寶。",
        rehab:"體格健壯、疫苗齊全，已學會不爆衝牽繩散步。",
        advice:"體型較大且精力旺盛，建議有寬敞居住空間或高頻率戶外活動。" },
      { n:"橘子", e:"Tangerine", age:"4歲", g:"男生", sz:"小型", reg:"南部", loc:"台南東區中途", br:"柯基米克斯", em:"🦊", bg:"from-orange-100 to-yellow-100", sh:85, act:65, hf:97, diff:1, cost:3500, sp:"healthy", spTag:"健康無虞", tags:["短腿萌臀","親人開心果","毛量豐厚"],
        story:"原飼主搬家被迫送養，樂天的牠很快重展笑顏，每天搖著屁股迎接你回家。",
        rehab:"關節檢查正常、體重控制良好，已完成年度健檢。",
        advice:"掉毛量高，需備好吸塵器與日常梳毛；避免頻繁上下樓梯保護脊椎。" },
      { n:"芝麻", e:"Sesame", age:"2歲", g:"女生", sz:"中型", reg:"北部", loc:"桃園中壢中途", br:"柴犬米克斯", em:"🐕", bg:"from-amber-100 to-stone-200", sh:88, act:72, hf:80, diff:2, cost:3400, sp:"healthy", spTag:"健康無虞", tags:["個性獨立","超愛乾淨","飛機耳萌娃"],
        story:"曾獨自在夜市周邊流浪半年，機警又愛乾淨，從不在睡窩附近上廁所。",
        rehab:"已完成結紮與驅蟲，混熟後非常黏人。",
        advice:"有典型柴犬的獨立性格與驚人換毛量，不強迫抱抱會讓牠更信任你。" },
      { n:"可可", e:"Cocoa", age:"3.5歲", g:"男生", sz:"大型", reg:"南部", loc:"高雄鳳山中途", br:"拉不拉多米克斯", em:"🦮", bg:"from-amber-200 to-orange-100", sh:60, act:45, hf:99, diff:1, cost:4500, sp:"healthy", spTag:"健康無虞", tags:["溫和暖男","小孩友善","居家慢活"],
        story:"從偏鄉收容所轉介的溫柔大暖男，個性穩重不爆衝，對小朋友與其他狗狗都極為友善。",
        rehab:"全數疫苗完成，情緒極度穩定。",
        advice:"食量較大需注意體重控制，是絕佳的家庭陪伴犬。" },
      { n:"波比", e:"Bobby", age:"1歲", g:"男生", sz:"小型", reg:"東部", loc:"花蓮吉安中途", br:"約克夏米克斯", em:"🐶", bg:"from-yellow-100 to-lime-100", sh:14, act:78, hf:91, diff:1, cost:3000, sp:"healthy", spTag:"健康無虞", tags:["極低掉毛","活力滿滿","愛追球"],
        story:"在花蓮海濱公園被發現的小毛球，精力充沛，最喜歡在草地上玩你丟我撿。",
        rehab:"健康活潑、已完成結紮與晶片植入。",
        advice:"適合喜歡互動遊戲的家庭，幾乎不掉毛好打理。" },
      { n:"麻糬", e:"Mochi", age:"2歲", g:"女生", sz:"小型", reg:"北部", loc:"新竹竹北中途", br:"瑪爾濟斯米克斯", em:"🐩", bg:"from-rose-50 to-amber-50", sh:9, act:42, hf:96, diff:1, cost:3200, sp:"healthy", spTag:"健康無虞", tags:["幾乎不掉毛","愛撒嬌","居家小甜心"],
        story:"在社區地下室被好心住戶拾獲，個性甜美溫順，喜歡窩在人腿上看電視。",
        rehab:"淚痕已改善、疫苗齊全。",
        advice:"極低掉毛且運動量需求低，非常適合新手與公寓生活。" },
      { n:"小麥", e:"Wheat", age:"1.5歲", g:"男生", sz:"中型", reg:"中部", loc:"南投草屯中途", br:"傑克羅素米克斯", em:"🐕‍🦺", bg:"from-lime-100 to-emerald-100", sh:22, act:98, hf:90, diff:2, cost:3300, sp:"healthy", spTag:"健康無虞", tags:["低掉毛","超級運動員","飛盤高手"],
        story:"在田埂邊長大的陽光小子，彈跳力驚人，需要大量奔跑與嗅聞消耗體力。",
        rehab:"體能極佳、已完成基礎召回訓練。",
        advice:"強烈推薦給每天跑步或週末爬山的戶外愛好者，室內關太久會無聊拆家喔。" },
      { n:"奇異果", e:"Kiwi", age:"2.5歲", g:"女生", sz:"中型", reg:"東部", loc:"宜蘭羅東中途", br:"邊境米克斯", em:"🐕", bg:"from-emerald-100 to-sky-100", sh:72, act:95, hf:92, diff:2, cost:3800, sp:"healthy", spTag:"健康無虞", tags:["智商超高","牧羊魂","愛接飛盤"],
        story:"在農場附近流浪的聰明女孩，看一眼就知道怎麼開門，需要動腦玩具與戶外運動。",
        rehab:"已結紮，學習指令速度全園區第一。",
        advice:"需要高運動量與心智刺激，適合喜歡訓練狗狗技能的飼主。" },
      { n:"湯圓", e:"Tangyuan", age:"3歲", g:"男生", sz:"小型", reg:"中部", loc:"台中北屯中途", br:"法鬥米克斯", em:"🐶", bg:"from-stone-100 to-orange-100", sh:38, act:35, hf:95, diff:1, cost:3600, sp:"healthy", spTag:"健康無虞", tags:["居家沙發馬鈴薯","憨厚可愛","不愛亂叫"],
        story:"被遺棄在寵物店門口的憨厚男孩，喜歡吹冷氣打呼，對每個人都露出憨笑。",
        rehab:"呼吸道與皮膚檢查皆正常。",
        advice:"怕熱，夏天散步請避開正午高溫，室內建議維持涼爽通風。" },
      { n:"可樂", e:"Cola", age:"2歲", g:"男生", sz:"大型", reg:"南部", loc:"屏東潮州中途", br:"黃金米克斯", em:"🦮", bg:"from-amber-100 to-yellow-200", sh:90, act:85, hf:99, diff:1, cost:4600, sp:"healthy", spTag:"健康無虞", tags:["超級暖男","愛玩水","毛量爆炸"],
        story:"在墾丁海邊被衝浪客救起的大男孩，看到水就開心，對全世界都充滿善意。",
        rehab:"健康滿分，親人親狗親貓。",
        advice:"掉毛量極高，請做好每天與毛毛共存的心理準備，但牠的愛絕對雙倍奉還。" },
      { n:"芒果", e:"Mango", age:"1歲", g:"女生", sz:"中型", reg:"南部", loc:"台南安平中途", br:"米克斯", em:"🐕", bg:"from-yellow-100 to-orange-200", sh:42, act:84, hf:94, diff:1, cost:3100, sp:"healthy", spTag:"健康無虞", tags:["活潑少女","海邊踏浪","好相處"],
        story:"在漁港邊吃魚乾長大的樂天女孩，毛色像成熟芒果般亮眼，最愛吹海風。",
        rehab:"疫苗驅蟲完成，已適應牽繩散步。",
        advice:"適應力極強，適合喜歡帶狗到處旅遊的家庭。" },
      { n:"雪球", e:"Snowball", age:"2歲", g:"男生", sz:"中型", reg:"北部", loc:"台北文山中途", br:"薩摩耶米克斯", em:"🐺", bg:"from-sky-50 to-indigo-100", sh:95, act:80, hf:97, diff:2, cost:4800, sp:"healthy", spTag:"健康無虞", tags:["微笑天使","超多毛","溫柔大狗"],
        story:"原飼主無力負擔美容與冷氣費而送養，擁有治癒人心的招牌微笑。",
        rehab:"已結紮，健康狀況良好。",
        advice:"雙層厚毛極度會掉毛且怕熱，夏天需常開冷氣並勤梳毛。" },
      { n:"芋圓", e:"Taro", age:"3歲", g:"女生", sz:"小型", reg:"中部", loc:"苗栗頭份中途", br:"臘腸米克斯", em:"🐶", bg:"from-amber-100 to-rose-100", sh:30, act:55, hf:90, diff:1, cost:3100, sp:"healthy", spTag:"健康無虞", tags:["長身萌犬","嗅聞小偵探","黏人精"],
        story:"在果園附近流浪被農夫送來中途，喜歡用鼻子探索草叢，回家就愛鑽進被窩。",
        rehab:"脊椎健康、已結紮植入晶片。",
        advice:"注意不要讓牠從高處跳下，日常散步即可滿足活動量。" },
      { n:"多多", e:"Dodo", age:"1.5歲", g:"男生", sz:"小型", reg:"北部", loc:"基隆暖暖中途", br:"雪納瑞貴賓混", em:"🐩", bg:"from-teal-50 to-emerald-100", sh:11, act:82, hf:93, diff:1, cost:3300, sp:"healthy", spTag:"健康無虞", tags:["極低掉毛","愛爬山","機靈聰明"],
        story:"在山城雨中獨自徘徊被愛媽救回，毛質微捲幾乎不掉毛，體力驚人又愛跟著人走步道。",
        rehab:"健檢全過關，親人度高。",
        advice:"戶外開朗族群的夢幻夥伴，定期修毛即可保持帥氣。" },
      { n:"花生", e:"Peanut", age:"2歲", g:"男生", sz:"中型", reg:"東部", loc:"台東市區中途", br:"米克斯", em:"🐕", bg:"from-orange-50 to-amber-100", sh:35, act:75, hf:91, diff:1, cost:2900, sp:"healthy", spTag:"健康無虞", tags:["短毛好顧","陽光開朗","不挑食"],
        story:"在台東池上稻田旁被單車環島客發現，個性像東部陽光一樣純粹開朗。",
        rehab:"疫苗、結紮、驅蟲皆已完成。",
        advice:"非常好照顧的新手友善米克斯，每天帶出門散步就會露出大大的笑容。" },

      // --- 皮膚病照護中 (21-30) ---
      { n:"豆皮", e:"Doupi", age:"2歲", g:"男生", sz:"中型", reg:"南部", loc:"高雄三民中途", br:"台灣米克斯", em:"🐕", bg:"from-amber-100 to-yellow-100", sh:55, act:70, hf:92, diff:2, cost:4500, sp:"skin", spTag:"皮膚病照護", tags:["毛囊蟲治療中","溫馴乖巧","需定期藥浴"],
        story:"在廢棄工地獲救時因免疫力低下感染毛囊蟲，背部大面積脫毛紅腫。牠非常乖巧，每次洗藥浴都不會掙扎。",
        rehab:"口服驅蟲藥與每週兩次藥浴進行中，紅腫已消退 70%，細毛正陸續長出。",
        advice:"領養後需持續洗藥浴 1-2 個月並搭配低敏魚油飼料，痊癒後就會是隻帥氣小生！" },
      { n:"斑斑", e:"Spot", age:"3歲", g:"女生", sz:"小型", reg:"北部", loc:"新北板橋中途", br:"法鬥米克斯", em:"🐶", bg:"from-orange-100 to-rose-100", sh:40, act:45, hf:94, diff:2, cost:4800, sp:"skin", spTag:"皮膚病照護", tags:["異位性皮膚炎","低敏飲食","超愛撒嬌"],
        story:"因嚴重皮膚過敏被前飼主棄養在動物醫院門口。雖然常覺得癢，但只要有人摸牠下巴就會開心地呼嚕。",
        rehab:"目前服用抗過敏藥控制良好，改吃水解蛋白處方飼料後抓癢大幅減少。",
        advice:"需維持室內乾燥（建議開除濕機），嚴禁餵食人類食物與高過敏零食。" },
      { n:"小花", e:"Flower", age:"4歲", g:"女生", sz:"中型", reg:"中部", loc:"台中大里中途", br:"米克斯", em:"🐕", bg:"from-amber-50 to-orange-100", sh:48, act:60, hf:89, diff:2, cost:4200, sp:"skin", spTag:"皮膚病照護", tags:["慢性濕疹","需保持乾爽","溫柔媽媽"],
        story:"長期在潮濕山溝流浪導致四肢與腹部反覆濕疹，個性極度溫柔，曾照顧過整窩流浪幼犬。",
        rehab:"皮膚黴菌已清除，目前以草本藥浴與保持腳掌乾燥為主。",
        advice:"雨天散步回家務必吹乾腳縫，定期補充皮膚益生菌即可穩定控制。" },
      { n:"肉鬆", e:"Rousong", age:"1.5歲", g:"男生", sz:"小型", reg:"南部", loc:"嘉義市區中途", br:"貴賓米克斯", em:"🐩", bg:"from-yellow-100 to-orange-100", sh:12, act:72, hf:95, diff:2, cost:4400, sp:"skin", spTag:"皮膚病照護", tags:["極低掉毛","黴菌復健中","活潑親人"],
        story:"被關在陰暗鐵籠裡獲救，全身沾滿排泄物引發嚴重黴菌感染。剃光毛治療後其實是個愛跑愛跳的小甜心。",
        rehab:"抗黴菌療程已完成 80%，預計下個月即可完全停藥。",
        advice:"幾乎不掉毛，治療期間接觸後請勤洗手並定期消毒牠的睡墊。" },
      { n:"皮蛋", e:"Pidan", age:"2.5歲", g:"男生", sz:"大型", reg:"北部", loc:"桃園八德中途", br:"拉不拉多混血", em:"🦮", bg:"from-stone-200 to-amber-100", sh:65, act:78, hf:96, diff:2, cost:5200, sp:"skin", spTag:"皮膚病照護", tags:["脂漏性皮膚炎","體味較重","溫和大暖男"],
        story:"在魚市場旁流浪，吃太油膩導致嚴重脂漏性皮膚炎。個性超級好，洗澡時會乖乖站著不動。",
        rehab:"改吃清淡低脂飼料搭配控油藥浴，皮膚出油與皮屑已明顯改善。",
        advice:"需每週固定使用專用控油洗毛精洗澡一次，不可偷餵油膩食物。" },
      { n:"奶油", e:"Butter", age:"3歲", g:"女生", sz:"小型", reg:"中部", loc:"彰化鹿港中途", br:"西施米克斯", em:"🐶", bg:"from-amber-100 to-yellow-50", sh:20, act:40, hf:93, diff:2, cost:4300, sp:"skin", spTag:"皮膚病照護", tags:["低掉毛","過敏體質","安靜乖巧"],
        story:"繁殖場淘汰犬，剛來時耳朵發炎加上全身紅疹，現在已經能在冷氣房裡安穩睡午覺。",
        rehab:"耳道炎已痊癒，皮膚過敏以低敏飼料穩定維持中。",
        advice:"需每週清耳朵一次，選擇單一肉源（如鹿肉或鮭魚）飼料最合適。" },
      { n:"阿寶", e:"ABao", age:"2歲", g:"男生", sz:"中型", reg:"東部", loc:"花蓮壽豐中途", br:"台灣米克斯", em:"🐕", bg:"from-orange-100 to-amber-100", sh:45, act:82, hf:91, diff:2, cost:4100, sp:"skin", spTag:"皮膚病照護", tags:["疥癬痊癒期","愛奔跑","樂觀派"],
        story:"獲救時因疥癬全身結痂像穿了盔甲，但他依然對志工搖尾巴。現在結痂已全數脫落，正重新長出光亮新毛。",
        rehab:"已完成三次體外殺蟲療程，已無傳染力，僅剩局部乾燥脫皮保養中。",
        advice:"多補充 Omega-3 魚油能幫助毛髮長得更快更亮麗。" },
      { n:"焦糖", e:"Caramel", age:"4歲", g:"女生", sz:"中型", reg:"北部", loc:"新竹市區中途", br:"米克斯", em:"🐕", bg:"from-amber-200 to-orange-100", sh:50, act:64, hf:88, diff:2, cost:4300, sp:"skin", spTag:"皮膚病照護", tags:["季節性過敏","親人穩定","散步好伴侶"],
        story:"每到春夏交替皮膚就容易起紅疹，前飼主嫌看醫生麻煩而棄養。其實只要換季注意除濕就很好照顧。",
        rehab:"目前皮膚狀態穩定，無開放性傷口。",
        advice:"換季時期建議每月回診追蹤或備妥獸醫開立的止癢噴霧。" },
      { n:"小饅頭", e:"Mantou", age:"1.5歲", g:"男生", sz:"小型", reg:"南部", loc:"台南永康中途", br:"比熊貴賓混", em:"🐩", bg:"from-amber-50 to-stone-100", sh:10, act:68, hf:95, diff:2, cost:4200, sp:"skin", spTag:"皮膚病照護", tags:["極低掉毛","腳掌濕疹","愛笑小狗"],
        story:"因焦慮愛舔腳導致趾間炎與濕疹，來到中途後戴上軟頭套配合藥膏，現在已經很少舔腳了。",
        rehab:"趾間紅腫已消退 85%，正搭配轉移注意力玩具戒除舔腳習慣。",
        advice:"回家後若發現舔腳需溫柔轉移注意力，散步後保持腳底乾爽。" },
      { n:"黑糖", e:"BrownSugar", age:"3.5歲", g:"男生", sz:"大型", reg:"中部", loc:"雲林斗六中途", br:"高山犬混血", em:"🐕‍🦺", bg:"from-stone-200 to-amber-200", sh:58, act:75, hf:87, diff:2, cost:5000, sp:"skin", spTag:"皮膚病照護", tags:["陽光皮膚炎","忠心守護","需防曬保養"],
        story:"長期被鍊在無遮蔽的空地暴曬，鼻樑與背部有日光性皮膚炎。性格憨厚忠心，非常懂得報恩。",
        rehab:"傷口已結痂癒合，目前塗抹寵物專用修復膏保養。",
        advice:"白天避免烈日曝曬，建議清晨與傍晚出門散步。" },

      // --- 心理陰影修復中 (31-40) ---
      { n:"阿福", e:"AFu", age:"3歲", g:"男生", sz:"中型", reg:"北部", loc:"新北中和中途", br:"台灣米克斯", em:"🐕", bg:"from-purple-100 to-indigo-100", sh:42, act:55, hf:48, diff:3, cost:3500, sp:"trauma", spTag:"心理陰影修復", tags:["曾遭家暴","極度怕掃把","混熟超黏人"],
        story:"從施暴飼主手中救出，看到長條狀物品（掃把、雨傘）會嚇到縮在角落發抖漏尿。但只要你蹲下來輕聲說話，牠會鼓起勇氣舔你的手。",
        rehab:"正向減敏訓練進行第 3 個月，對固定志工已能主動翻肚討摸。",
        advice:"家裡打掃時請讓牠先待在安心的房間，絕不可大聲喝斥，需給牠 2-3 個月建立信任。" },
      { n:"躲躲", e:"Hide", age:"2歲", g:"女生", sz:"小型", reg:"中部", loc:"台中豐原中途", br:"吉娃娃米克斯", em:"🐶", bg:"from-violet-100 to-purple-100", sh:25, act:35, hf:42, diff:3, cost:3200, sp:"trauma", spTag:"心理陰影修復", tags:["極度膽小","怕巨響鞭炮","需安靜家庭"],
        story:"曾在除夕夜被鞭炮嚇到衝上馬路車禍獲救，對打雷、摩托車排氣管聲有嚴重創傷反應。",
        rehab:"已完成籠內安全屋訓練，聽到巨響會自動躲進自己的安心小帳篷。",
        advice:"非常需要安靜、無幼童尖叫的居住環境，外出務必使用雙牽繩防掙脫。" },
      { n:"雨滴", e:"Raindrop", age:"2.5歲", g:"女生", sz:"中型", reg:"北部", loc:"宜蘭市區中途", br:"米克斯", em:"🐕", bg:"from-indigo-100 to-sky-100", sh:46, act:50, hf:55, diff:3, cost:3600, sp:"trauma", spTag:"心理陰影修復", tags:["嚴重分離焦慮","曾被棄養三次","渴望陪伴"],
        story:"短短兩年被退養三次，導致牠只要看到主人穿鞋出門就會哀鳴抓門，深怕自己又被丟下。",
        rehab:"正在進行短時間獨處減敏訓練與搭配抗焦慮舒緩費洛蒙。",
        advice:"極度適合居家辦公（WFH）、退休族或家裡隨時有人陪伴的家庭。" },
      { n:"小影", e:"Shadow", age:"4歲", g:"男生", sz:"中型", reg:"南部", loc:"高雄楠梓中途", br:"台灣黑犬", em:"🐕", bg:"from-purple-100 to-stone-200", sh:45, act:65, hf:45, diff:3, cost:3400, sp:"trauma", spTag:"心理陰影修復", tags:["害怕男性","溫柔敏感","慢熱型"],
        story:"曾遭男性酒醉毆打，目前對聲音低沉的男性仍會警戒退縮，但對溫柔的女性非常快就能卸下心防。",
        rehab:"對女性志工已能開心散步，對男性正在透過拋投零食建立正向連結。",
        advice:"女性飼主或願意蹲低、不直視眼睛、用零食慢慢交朋友的家庭最合適。" },
      { n:"棉棉", e:"Cotton", age:"3歲", g:"女生", sz:"小型", reg:"中部", loc:"台中南屯中途", br:"貴賓米克斯", em:"🐩", bg:"from-fuchsia-50 to-purple-100", sh:10, act:40, hf:58, diff:3, cost:3500, sp:"trauma", spTag:"心理陰影修復", tags:["極低掉毛","繁殖場創傷","不習慣草地"],
        story:"一輩子被關在窄小籠子當種母，獲救時甚至不敢踏在草地上，也不太會表達開心。",
        rehab:"已經學會搖尾巴與吃零食，正在練習享受散步的樂趣。",
        advice:"極低掉毛且非常安靜，需要主人用極大的耐心教牠「原來當一隻狗可以這麼幸福」。" },
      { n:"栗子", e:"Chestnut", age:"1.5歲", g:"男生", sz:"中型", reg:"北部", loc:"桃園龍潭中途", br:"柴犬米克斯", em:"🦊", bg:"from-purple-50 to-amber-100", sh:82, act:68, hf:50, diff:3, cost:3600, sp:"trauma", spTag:"心理陰影修復", tags:["怕生退縮","防備心重","熟了超忠心"],
        story:"在山區捕獸夾旁驚險獲救，對陌生人的手伸過來會本能閃躲，但從未主動咬人。",
        rehab:"已適應室內生活，喜歡跟著熟識的狗狗一起散步。",
        advice:"若家裡已有情緒穩定的原住民狗狗帶領，栗子會進步得非常快！" },
      { n:"星光", e:"Starlight", age:"2歲", g:"女生", sz:"小型", reg:"南部", loc:"台南善化中途", br:"瑪爾米克斯", em:"🐶", bg:"from-indigo-50 to-purple-100", sh:15, act:45, hf:60, diff:2, cost:3300, sp:"trauma", spTag:"心理陰影修復", tags:["極低掉毛","怕黑怕孤單","輕微焦慮"],
        story:"被關在暗房遺棄整整四天，獲救後晚上關燈會小聲嗚咽，開一盞小夜燈就能安心入睡。",
        rehab:"飲食與作息已恢復正常，非常喜歡靠著人睡覺。",
        advice:"晚上留一盞小夜燈就能給牠滿滿安全感，極低掉毛適合公寓。" },
      { n:"阿呆", e:"ADai", age:"3.5歲", g:"男生", sz:"大型", reg:"東部", loc:"台東關山中途", br:"米克斯", em:"🐕", bg:"from-slate-100 to-purple-100", sh:52, act:60, hf:52, diff:3, cost:4100, sp:"trauma", spTag:"心理陰影修復", tags:["曾遭驅趕","不敢進室內","溫馴大個子"],
        story:"流浪時常被店家潑水驅趕，剛到中途連門口都不敢跨進來，其實個性溫順到像隻大綿羊。",
        rehab:"已經學會進屋吹冷氣與在軟墊上睡覺，對牽繩接受度高。",
        advice:"需要溫柔鼓勵，別強拉牠進陌生空間，多給零食稱讚牠就會勇敢起來。" },
      { n:"泡泡", e:"Bubble", age:"2歲", g:"女生", sz:"小型", reg:"北部", loc:"台北大安中途", br:"雪納瑞米克斯", em:"🐶", bg:"from-purple-100 to-pink-100", sh:16, act:55, hf:54, diff:3, cost:3400, sp:"trauma", spTag:"心理陰影修復", tags:["低掉毛","怕吹風機","敏感小女孩"],
        story:"曾有不愉快的美容經驗，聽到吹風機聲音會極度恐慌，但平常在家非常乖巧貼心。",
        rehab:"正在進行低噪音烘箱與毛巾擦乾減敏練習。",
        advice:"建議使用超靜音吹風機或尋找願意花時間安撫的友善美容師。" },
      { n:"阿默", e:"Silent", age:"5歲", g:"男生", sz:"中型", reg:"中部", loc:"南投埔里中途", br:"台灣米克斯", em:"🐕", bg:"from-indigo-100 to-stone-200", sh:44, act:48, hf:46, diff:3, cost:3300, sp:"trauma", spTag:"心理陰影修復", tags:["沉默觀察家","不愛社交","需要空間"],
        story:"長期獨自在墓園附近流浪，習慣了孤獨，不喜歡被陌生人突然撫摸，但會默默坐在你身旁守護你。",
        rehab:"健康良好，已建立固定散步路線。",
        advice:"適合不強求狗狗一定要熱情撒嬌、懂得尊重邊界感的成熟領養人。" },

      // --- 攻擊性 / 護食 / 暴力傾向需專業引導 (41-46) ---
      { n:"雷神", e:"Thor", age:"3歲", g:"男生", sz:"大型", reg:"北部", loc:"新北林口訓練中途", br:"狼犬米克斯", em:"🐺", bg:"from-rose-100 to-red-100", sh:75, act:90, hf:35, diff:5, cost:5500, sp:"aggression", spTag:"攻擊／護食需訓練", tags:["⚠️領地意識極強","曾有低吼咬人紀錄","需專業訓犬經驗"],
        story:"原被綁在工廠當看門狗，從未社會化，導致對踏入領地的陌生人有強烈防禦與攻擊行為。面對認可的主人其實極度忠誠。",
        rehab:"已由專業行為訓練師進行戴嘴套正向訓練與減敏課程 4 個月，穩定度提升中。",
        advice:"⚠️ 強烈提醒：不建議新手或有幼童家庭！需具備大型犬行為管理經驗，外出務必配戴透氣嘴套與防暴衝胸背。" },
      { n:"霸王", e:"Rex", age:"2.5歲", g:"男生", sz:"中型", reg:"中部", loc:"台中烏日訓練中途", br:"柴犬米克斯", em:"🦊", bg:"from-red-100 to-orange-100", sh:85, act:75, hf:40, diff:5, cost:4600, sp:"aggression", spTag:"攻擊／護食需訓練", tags:["⚠️嚴重護食護玩具","不可隨意伸手搶食","需經驗飼主"],
        story:"流浪時期曾餓到差點喪命，養成極度嚴重的護食與護資源傾向，吃飯時若有人靠近會立刻低吼露齒甚至出嘴警告。",
        rehab:"目前進行『手餵與高價值交換』行為矯正中，吃飯時給予獨立空間即可和平共處。",
        advice:"⚠️ 強烈提醒：不建議有小孩的家庭！領養人需懂得讀懂犬隻安定訊號，並持續配合行為訓練師做資源交換練習。" },
      { n:"辣妹", e:"Spicy", age:"2歲", g:"女生", sz:"小型", reg:"南部", loc:"高雄仁武訓練中途", br:"臘腸梗犬混", em:"🐶", bg:"from-rose-100 to-amber-100", sh:22, act:70, hf:42, diff:4, cost:3800, sp:"aggression", spTag:"攻擊／護食需訓練", tags:["⚠️討厭被強抱","摸腳會咬人","低掉毛小辣椒"],
        story:"體型雖小但脾氣火爆，過去曾被小孩粗魯拉扯尾巴，現在只要有人強行抱起或碰觸後腳就會立刻反擊咬人。",
        rehab:"正在練習『自願配合觸摸』正向訓練，只要不強迫抱抱，牠其實很喜歡在旁邊玩球。",
        advice:"⚠️ 不建議新手與有幼童家庭！需尊重牠的身體界線，配合正向訓練建立信任感。" },
      { n:"黑豹", e:"Panther", age:"3.5歲", g:"男生", sz:"大型", reg:"南部", loc:"屏東內埔訓練中途", br:"比特混血米克斯", em:"🐕‍🦺", bg:"from-red-200 to-stone-200", sh:30, act:92, hf:55, diff:5, cost:5200, sp:"aggression", spTag:"攻擊／護食需訓練", tags:["⚠️對其他狗具攻擊性","咬合力強","對人其實很撒嬌"],
        story:"曾遭不肖人士逼迫打鬥，導致牠看到其他狗會立刻情緒激動爆衝攻擊。但令人心疼的是，牠對熟悉的人類非常溫柔黏人。",
        rehab:"已完成嘴套脫敏與專注主人訓練，避開其他狗時散步非常穩定。",
        advice:"⚠️ 必須為『單狗家庭』，絕不可去狗公園放繩！需體力與控犬能力俱佳的資深飼主。" },
      { n:"刺蝟", e:"Hedgehog", age:"4歲", g:"男生", sz:"中型", reg:"北部", loc:"桃園大溪訓練中途", br:"台灣米克斯", em:"🐕", bg:"from-rose-100 to-purple-100", sh:45, act:65, hf:38, diff:4, cost:4200, sp:"aggression", spTag:"攻擊／護食需訓練", tags:["⚠️恐懼型攻擊","逼近角落會反擊","需耐心減敏"],
        story:"因長期被追捕產生恐懼型攻擊，當牠覺得無路可退時會先發制人低吼咬人。給牠足夠退路後，牠其實只是隻害怕的孩子。",
        rehab:"訓練師協助建立安全撤退區，過去兩個月已無咬人紀錄。",
        advice:"⚠️ 不建議新手！領養前需至少來中途園區上 3 次互動磨合課，確認能穩定接手。" },
      { n:"將軍", e:"General", age:"3歲", g:"男生", sz:"中型", reg:"中部", loc:"彰化秀水訓練中途", br:"高山米克斯", em:"🐕‍🦺", bg:"from-red-100 to-amber-100", sh:50, act:80, hf:44, diff:4, cost:4400, sp:"aggression", spTag:"攻擊／護食需訓練", tags:["⚠️嚴格護主護家","排斥陌生訪客","忠誠度100%"],
        story:"對認定的人極度保護，但若家裡有陌生訪客或外送員按門鈴會激烈吠叫並試圖驅趕。",
        rehab:"正在練習『聽到門鈴回墊子領零食』的替代行為訓練。",
        advice:"⚠️ 適合訪客少、有經驗管理犬隻界線的家庭，家裡有客人時需妥善隔離。" },

      // --- 高齡 / 殘疾 / 慢性病天使 (47-52) ---
      { n:"三寶", e:"Tripod", age:"2歲", g:"男生", sz:"中型", reg:"中部", loc:"台中西區中途", br:"台灣米克斯", em:"🐕", bg:"from-sky-100 to-teal-100", sh:40, act:75, hf:98, diff:1, cost:3500, sp:"senior_disabled", spTag:"高齡／殘疾天使", tags:["三腳小天使","依然愛奔跑","樂觀治癒"],
        story:"幼犬時期誤踩捕獸夾失去左前腳，但牠完全不覺得自己少了什麼，用三隻腳在草地上跑得比誰都快！",
        rehab:"截肢傷口早已完全癒合，體能與心理都極度陽光。",
        advice:"需控制體重減輕其餘三肢負擔，日常補充葡萄糖胺與軟骨素，居家地板建議鋪防滑墊。" },
      { n:"海盜", e:"Pirate", age:"3歲", g:"男生", sz:"小型", reg:"北部", loc:"台北松山中途", br:"貴賓米克斯", em:"🐩", bg:"from-sky-100 to-indigo-100", sh:10, act:60, hf:96, diff:1, cost:3400, sp:"senior_disabled", spTag:"高齡／殘疾天使", tags:["極低掉毛","單眼天使","親人撒嬌"],
        story:"流浪時右眼遭感染摘除，像個帥氣的小海盜。視力完全不影響牠的日常生活，而且幾乎不掉毛。",
        rehab:"眼窩已癒合良好，左眼視力正常。",
        advice:"靠近牠右側時請先輕聲叫牠的名字，避免突然驚嚇到牠。" },
      { n:"老爹", e:"Grandpa", age:"11歲", g:"男生", sz:"小型", reg:"南部", loc:"高雄苓雅安養中途", br:"馬爾濟斯", em:"🐶", bg:"from-blue-50 to-sky-100", sh:12, act:20, hf:97, diff:2, cost:5200, sp:"senior_disabled", spTag:"高齡／殘疾天使", tags:["11歲高齡","心臟病用藥中","極度安靜溫柔"],
        story:"原飼主年邁過世後被送到中途，雖然耳朵有點重聽、心臟瓣膜閉鎖不全，但每天還是喜歡慢慢走來靠在你腳邊睡覺。",
        rehab:"每日早晚規律服用心臟藥，呼吸與食慾非常穩定。",
        advice:"需按時餵藥並每 3 個月回診心臟超音波，適合想給高齡毛孩一個溫暖晚年的你。" },
      { n:"奶奶", e:"Granny", age:"10歲", g:"女生", sz:"中型", reg:"北部", loc:"新北淡水安養中途", br:"米克斯", em:"🐕", bg:"from-sky-50 to-amber-50", sh:45, act:25, hf:95, diff:2, cost:5000, sp:"senior_disabled", spTag:"高齡／殘疾天使", tags:["10歲高齡","慢性腎病二期","溫柔如水"],
        story:"在淡水老街流浪了大半輩子，牙齒都磨平了，現在只想找一張軟軟的床安穩度過餘生。",
        rehab:"改吃腎臟處方飼料與多喝水後，腎指數維持在二期穩定狀態。",
        advice:"需定期血檢追蹤腎指數並鼓勵多喝水，幾乎不用大運動量，非常乖巧。" },
      { n:"輪輪", e:"Wheely", age:"4歲", g:"女生", sz:"小型", reg:"中部", loc:"彰化市區中途", br:"臘腸米克斯", em:"🐶", bg:"from-cyan-100 to-sky-100", sh:28, act:55, hf:98, diff:3, cost:4800, sp:"senior_disabled", spTag:"高齡／殘疾天使", tags:["後肢癱瘓","輪椅小飆仔","愛笑黏人"],
        story:"因車禍傷及脊椎導致後肢無力，裝上專屬小輪椅後重獲新生，在公園裡飆起車來笑容燦爛到讓人融化。",
        rehab:"已熟練使用輪椅，志工會完整教學人工擠尿與後肢按摩。",
        advice:"需要每天協助清潔與擠尿，適合有時間與愛心照顧癱瘓天使的家庭。" },
      { n:"微光", e:"Glimmer", age:"8歲", g:"女生", sz:"中型", reg:"東部", loc:"花蓮市區中途", br:"黃金米克斯", em:"🦮", bg:"from-sky-100 to-amber-100", sh:75, act:35, hf:99, diff:2, cost:4600, sp:"senior_disabled", spTag:"高齡／殘疾天使", tags:["雙眼白內障","嗅覺超靈敏","超級溫柔"],
        story:"因年紀漸長雙眼白內障視力模糊，但只要聞到你的味道就會開心地搖尾巴走過來。",
        rehab:"已適應室內空間，家中家具只要不隨意更動位置，牠就能走得很穩。",
        advice:"家裡動線保持固定、尖銳桌角貼防撞條，給牠一個充滿安全感的家。" }
    ];

    // 轉換為完整結構並加上初始打氣罐頭數
    // --- 10 隻待領養貓咪（期末新增）---
    // 額外欄位：alone = 可獨處程度（short / medium / long）、pd = 能否與狗相處、pc = 能否與貓相處（yes / unknown / no）
    const rawCatProfiles = [
      { n:"花捲", e:"Hanami", age:"2歲", g:"女生", sz:"貓", reg:"中部", loc:"興大浪浪樂活醫療室", br:"三花米克斯貓", em:"🐈", bg:"from-orange-100 to-amber-100", sh:35, act:30, hf:93, diff:1, cost:2200, sp:"healthy", spTag:"健康無虞", tags:["安靜愛乾淨","會用貓砂","學生套房OK"],
        alone:"long", pd:"unknown", pc:"yes",
        story:"在學府路商圈巷弄被店家通報救援的溫馴三花，總是安靜地窩在紙箱裡看人，摸頭就會瞇眼。",
        rehab:"已絕育剪耳、三合一疫苗完成、已植晶片，會用貓砂且不亂抓沙發。",
        advice:"很適合學生租屋或上班族，準備貓抓板與一個能曬太陽的窗邊就很滿足。" },
      { n:"橘醬", e:"Marmalade", age:"8個月", g:"男生", sz:"貓", reg:"中部", loc:"懷生社合作中途小站", br:"橘白虎斑貓", em:"🐈", bg:"from-orange-100 to-yellow-100", sh:55, act:62, hf:97, diff:1, cost:2300, sp:"healthy", spTag:"健康無虞", tags:["一摸就呼嚕","親人親貓","活潑小橘"],
        alone:"medium", pd:"unknown", pc:"yes",
        story:"南區幼貓潮救援安置的小橘貓，一摸就翻肚呼嚕，和中途的其他貓咪感情很好。",
        rehab:"已絕育、完成體內外驅蟲與疫苗，食慾超好。",
        advice:"幼貓精力旺盛，每天陪玩逗貓棒 15 分鐘，晚上會睡得很香。" },
      { n:"墨墨", e:"Inky", age:"3歲", g:"男生", sz:"貓", reg:"北部", loc:"台北文山貓咪中途", br:"黑貓米克斯", em:"🐈‍⬛", bg:"from-stone-200 to-slate-100", sh:30, act:40, hf:90, diff:1, cost:2200, sp:"healthy", spTag:"健康無虞", tags:["黑貓福氣","穩定獨立","不愛亂叫"],
        alone:"long", pd:"yes", pc:"yes",
        story:"因為「黑貓不吉利」的迷思被冷落了一整年，其實是個會跟到門口迎接、超級穩重的暖男。",
        rehab:"健檢全數正常，已絕育植晶片，曾與中途犬同住相處融洽。",
        advice:"獨立但不冷漠，適合白天上班、晚上想要安靜陪伴的家庭。" },
      { n:"雪糕", e:"Gelato", age:"1.5歲", g:"女生", sz:"貓", reg:"北部", loc:"新北中和貓舍", br:"白色長毛米克斯貓", em:"🐈", bg:"from-sky-50 to-slate-100", sh:85, act:35, hf:88, diff:2, cost:2800, sp:"healthy", spTag:"健康無虞", tags:["蓬鬆長毛","溫柔黏人","需要梳毛"],
        alone:"medium", pd:"unknown", pc:"unknown",
        story:"被發現時躲在機車坐墊下，長毛打結成一團。整理乾淨後是隻雪白蓬鬆、很愛撒嬌的小公主。",
        rehab:"已絕育、疫苗齊全，正在練習每天梳毛。",
        advice:"長毛貓掉毛量大，需要每天梳毛並定期化毛，不在意毛的人會很幸福。" },
      { n:"阿虎", e:"Tiger", age:"4歲", g:"男生", sz:"貓", reg:"南部", loc:"台南東區貓咪中途", br:"棕虎斑米克斯貓", em:"🐅", bg:"from-amber-100 to-orange-200", sh:45, act:55, hf:84, diff:2, cost:2300, sp:"healthy", spTag:"健康無虞", tags:["親狗","大隻好抱","好奇寶寶"],
        alone:"long", pd:"yes", pc:"unknown",
        story:"原本在社區停車場當「巡邏隊長」，跟附近的狗狗一起長大，完全不怕狗。",
        rehab:"已絕育剪耳、疫苗與驅蟲完成，體重控制中。",
        advice:"家中已經有狗的領養人首選，記得控制飼料份量避免過胖。" },
      { n:"可頌", e:"Croissant", age:"2.5歲", g:"女生", sz:"貓", reg:"中部", loc:"興大浪浪樂活醫療室", br:"玳瑁米克斯貓", em:"🐈", bg:"from-amber-200 to-stone-200", sh:40, act:30, hf:72, diff:3, cost:2600, sp:"skin", spTag:"皮膚病照護中", tags:["黴菌治療中","安靜乖巧","需要擦藥"],
        alone:"medium", pd:"no", pc:"unknown",
        story:"在興大校園草叢被發現，耳後與下巴有一圈圈的黴菌脫毛，非常乖巧地讓志工擦藥。",
        rehab:"黴菌已治療六週、九成好轉，需再持續藥浴約一個月。",
        advice:"治療期間建議與其他寵物隔離，每週藥浴一次，痊癒後就是健康漂亮的玳瑁妹。" },
      { n:"豆漿", e:"Soymilk", age:"5歲", g:"男生", sz:"貓", reg:"北部", loc:"桃園中壢貓咪中途", br:"白底灰斑米克斯貓", em:"🐈", bg:"from-slate-100 to-stone-100", sh:40, act:20, hf:60, diff:3, cost:2300, sp:"trauma", spTag:"心理陰影修復中", tags:["怕生會躲","慢熟","需要耐心"],
        alone:"long", pd:"no", pc:"unknown",
        story:"從囤積飼養現場救出，剛到中途時整整兩週躲在籠子最裡面，有人靠近就哈氣。",
        rehab:"目前已敢在志工面前吃零食，開始願意讓熟悉的人摸頭。",
        advice:"請給牠一個能躲的角落與不被打擾的時間，信任建立後會是很貼心的室友。" },
      { n:"呼嚕", e:"Purr", age:"10歲", g:"男生", sz:"貓", reg:"東部", loc:"花蓮吉安貓咪中途", br:"橘貓米克斯", em:"🐈", bg:"from-orange-50 to-amber-100", sh:50, act:12, hf:95, diff:2, cost:3500, sp:"senior_disabled", spTag:"高齡／慢性病", tags:["慢性腎病","超愛被摸","安養天使"],
        alone:"medium", pd:"unknown", pc:"yes",
        story:"十歲時因飼主搬家被留在空屋裡，鄰居聽到叫聲才救出。依然很愛人，一坐下就跳上大腿。",
        rehab:"慢性腎病第二期，需吃腎臟處方飼料並每三個月抽血追蹤。",
        advice:"適合想給老貓安穩晚年的家庭，請預留定期回診與處方飼料預算。" },
      { n:"小米", e:"Millet", age:"6個月", g:"女生", sz:"貓", reg:"南部", loc:"高雄鳳山貓咪中途", br:"灰虎斑米克斯貓", em:"🐈", bg:"from-stone-100 to-emerald-50", sh:35, act:70, hf:96, diff:1, cost:2200, sp:"healthy", spTag:"健康無虞", tags:["活潑好動","愛玩逗貓棒","親人親貓"],
        alone:"medium", pd:"unknown", pc:"yes",
        story:"在雨天的水溝蓋旁被學生撿到，當時只有巴掌大，如今是中途裡最會跑酷的小霸王。",
        rehab:"已完成第二劑疫苗與驅蟲，滿 6 個月即安排絕育。",
        advice:"精力旺盛的幼貓，建議準備貓跳台；若家中已有一隻貓，兩隻作伴會更好。" },
      { n:"三腳貓", e:"Tripaw", age:"3歲", g:"女生", sz:"貓", reg:"中部", loc:"綠川水岸中途觀察站", br:"賓士貓米克斯", em:"🐈‍⬛", bg:"from-slate-200 to-stone-100", sh:30, act:35, hf:90, diff:2, cost:2400, sp:"senior_disabled", spTag:"肢體殘疾天使", tags:["三腳也很靈活","溫柔親人","需要低跳台"],
        alone:"long", pd:"unknown", pc:"yes",
        story:"被捕獸夾所傷，左後腳截肢後恢復得很好，用三隻腳也能在家裡自在地走來走去。",
        rehab:"傷口已完全癒合，已絕育植晶片，行動自如。",
        advice:"家中跳台請改成低矮階梯式，其餘照顧方式和一般貓咪一樣。" }
    ];

    // 狗狗的「可獨處程度」與「能否和其他毛孩同住」由檔案內容推估（貓咪檔案則直接填寫）
    function profileText(d) { return `${d.story} ${d.rehab} ${d.advice} ${d.tags.join(' ')}`; }
    function deriveAlone(d) {
      if (d.sp === 'trauma' || d.sp === 'senior_disabled') return 'short';
      if (d.act >= 90) return 'short';
      return 'medium';
    }
    function derivePetDog(d) {
      if (d.sp === 'aggression') return 'no';
      return /親狗|對其他狗狗友善|狗狗友善/.test(profileText(d)) ? 'yes' : 'unknown';
    }
    function derivePetCat(d) {
      if (d.sp === 'aggression') return 'no';
      if (/追貓/.test(profileText(d))) return 'no';
      return /親貓/.test(profileText(d)) ? 'yes' : 'unknown';
    }

    const dogsData = [
      ...rawDogProfiles.map(p => ({ ...p, species: 'dog' })),
      ...rawCatProfiles.map(p => ({ ...p, species: 'cat' }))
    ].map((d, index) => ({
      id: index + 1,
      name: `${d.n} ${d.e}`,
      cnName: d.n,
      enName: d.e,
      age: d.age,
      gender: d.g,
      size: d.sz,
      region: d.reg,
      location: d.loc,
      breed: d.br,
      emoji: d.em,
      bg: d.bg,
      shedding: d.sh,
      activity: d.act,
      humanFriendly: d.hf,
      difficulty: d.diff,
      monthlyCost: d.cost,
      special: d.sp,
      specialTag: d.spTag,
      tags: d.tags,
      story: d.story,
      rehab: d.rehab,
      advice: d.advice,
      species: d.species,
      alone: d.alone || deriveAlone(d),
      petDog: d.pd || derivePetDog(d),
      petCat: d.pc || derivePetCat(d),
      baseTreats: 12 + ((index * 17) % 68)
    }));

    // =========================================================================
    // 2. 狀態管理與 localStorage
    // =========================================================================
    let favorites = JSON.parse(localStorage.getItem('pawpro_favs') || '[]');
    let compareList = JSON.parse(localStorage.getItem('pawpro_compare') || '[]');
    let bookings = JSON.parse(localStorage.getItem('pawpro_bookings') || '[]');
    let userTreats = JSON.parse(localStorage.getItem('pawpro_treats') || '{}');
    let guestbook = JSON.parse(localStorage.getItem('pawpro_guestbook') || 'null') || [
      { name: "愛爬山的小晴", msg: "看到這麼多毛孩的故事好感動！希望米果跟布丁都能快點找到愛牠們的家！", time: "2 小時前" },
      { name: "資深狗奴阿凱", msg: "很欣賞網站誠實寫出護食與皮膚病狀況，這才是真正對生命負責的領養平台！", time: "5 小時前" },
      { name: "台中志工小美", msg: "謝謝大家每天點罐頭幫園區的毛孩打氣，三腳天使三寶今天又在草地跑得好開心！", time: "1 天前" }
    ];

    let currentActivityFilter = 'all';
    let visibleCount = 12;
    let matchResults = {}; // { dogId: { score, highlight, caution } }
    let quizCompleted = false;

    // =========================================================================
    // 3. 9 步驟互動式「個性與領養適性測驗」（期末新增 3 題）
    // =========================================================================
    const quizQuestions = [
      {
        key: 'species',
        title: '1. 你偏好安靜獨立的動物，還是好動活潑的夥伴？',
        desc: '貓咪大多安靜獨立、能自己顧家；狗狗大多好動活潑、需要每天出門散步。',
        options: [
          { val: 'cat', icon: '🐈', label: '安靜獨立派！喜歡各自做事、偶爾撒嬌', sub: '優先推薦貓咪' },
          { val: 'dog', icon: '🐕', label: '好動活潑派！想要一起出門散步玩耍', sub: '優先推薦狗狗' },
          { val: 'any', icon: '🐾', label: '都可以，看緣分', sub: '貓狗一起配對' }
        ]
      },
      {
        key: 'activity',
        title: '2. 你的戶外運動與日常活動量是？',
        desc: '這能幫我們配對體力步調與你最合拍的毛孩。',
        options: [
          { val: 'high', icon: '🏔️', label: '熱愛戶外！常爬山、慢跑、露營', sub: '需要高體力陽光夥伴' },
          { val: 'medium', icon: '🚶', label: '中等！每天公園散步 30-40 分鐘', sub: '動靜皆宜最剛好' },
          { val: 'low', icon: '🛋️', label: '居家慢活！喜歡在家追劇放鬆陪伴', sub: '偏好安靜低運動量毛孩' }
        ]
      },
      {
        key: 'shedding',
        title: '3. 你對「滿天飛毛」的忍受程度？',
        desc: '誠實回答！這非常影響領養後的日常生活品質。',
        options: [
          { val: 'low', icon: '✨', label: '很在意！希望極低掉毛、清爽好整理', sub: '優先篩選掉毛率 ≤25% 毛孩' },
          { val: 'medium', icon: '🧹', label: '普通，定期梳毛吸地我可以接受', sub: '一般短毛米克斯沒問題' },
          { val: 'high', icon: '🐻', label: '完全不介意！毛越多越蓬鬆越療癒', sub: '歡迎所有毛量爆棚毛孩' }
        ]
      },
      {
        key: 'alone',
        title: '4. 你平常一天大約有多長時間不在家？',
        desc: '有些毛孩能安心自己顧家，有些需要人常常陪伴，否則容易焦慮或拆家。',
        options: [
          { val: 'short', icon: '🏠', label: '4 小時以內（常在家、遠距工作或上課）', sub: '適合需要陪伴的毛孩' },
          { val: 'medium', icon: '🕓', label: '大約 4 – 8 小時', sub: '一般上課上班族' },
          { val: 'long', icon: '🌙', label: '8 小時以上（整天在外）', sub: '優先推薦能獨處的毛孩' }
        ]
      },
      {
        key: 'experience',
        title: '5. 你的飼養經驗與行為引導耐心？',
        desc: '幫助評估你適合新手友善的毛孩，還是能挑戰需要較多引導的毛孩。',
        options: [
          { val: 'beginner', icon: '🌱', label: '第一次養毛孩，希望乖巧好上手', sub: '優先推薦穩定親人毛孩' },
          { val: 'intermediate', icon: '📘', label: '有飼養經驗，願意花時間學習正向訓練', sub: '可接納輕度磨合期' },
          { val: 'expert', icon: '🏆', label: '資深飼主／具備行為矯正與訓練知識', sub: '能成為高難度浪浪的貴人' }
        ]
      },
      {
        key: 'medical',
        title: '6. 是否願意接納「皮膚病／高齡慢性病」需定期回診的毛孩？',
        desc: '例如需要每週洗藥浴、吃處方飼料或按時吃藥的毛孩。',
        options: [
          { val: 'yes', icon: '💛', label: '願意！我有預算與耐心陪牠慢慢康復', sub: '為特殊醫療需求毛孩加分' },
          { val: 'maybe', icon: '🤔', label: '輕微皮膚病可考慮，但暫不考慮重症', sub: '適度開放照護型毛孩' },
          { val: 'no', icon: '🌿', label: '目前希望以健康無虞的毛孩為主', sub: '優先推薦健康毛孩' }
        ]
      },
      {
        key: 'behavior',
        title: '7. 是否願意接納「心理陰影／膽小」或「護食與攻擊傾向」毛孩？',
        desc: '曾受傷的浪浪需要更多時間卸下心防或專業行為管理。',
        options: [
          { val: 'all', icon: '🛡️', label: '願意！我能理解並配合訓練師引導（含護食／警戒犬）', sub: '高難度行為毛孩的專屬守護者' },
          { val: 'trauma_only', icon: '💜', label: '願意陪伴「膽小／心理陰影」毛孩，但暫不接納攻擊傾向', sub: '溫柔治癒型配對' },
          { val: 'stable_only', icon: '😊', label: '希望以情緒穩定、開朗親人的毛孩為主', sub: '避開高難度行為風險' }
        ]
      },
      {
        key: 'home',
        title: '8. 你的居住環境與家庭成員組成？',
        desc: '確認空間與安全條件。',
        options: [
          { val: 'apt_no_kids', icon: '🏢', label: '公寓／大樓／學生套房，無幼童', sub: '適合貓咪或中小型安靜犬' },
          { val: 'house_no_kids', icon: '🏡', label: '透天／有院子，無幼童', sub: '各種體型皆可自由活動' },
          { val: 'with_kids', icon: '👨‍👩‍👧', label: '家中有幼童（10歲以下）', sub: '自動過濾具攻擊／護食風險犬' }
        ]
      },
      {
        key: 'pets',
        title: '9. 家裡目前有其他毛孩嗎？',
        desc: '最後一題！新成員要能和原本的毛孩和平相處，大家才會幸福。',
        options: [
          { val: 'none', icon: '🙋', label: '沒有，牠會是家裡唯一的毛孩', sub: '不需考慮相處問題' },
          { val: 'dog', icon: '🐕', label: '家裡已經有狗狗', sub: '優先推薦親狗的毛孩' },
          { val: 'cat', icon: '🐈', label: '家裡已經有貓咪', sub: '優先推薦親貓的毛孩' }
        ]
      }
    ];

    let currentQuizStep = 0;
    let quizAnswers = {};

    function renderQuizStep() {
      const q = quizQuestions[currentQuizStep];
      const pct = Math.round(((currentQuizStep + 1) / quizQuestions.length) * 100);
      document.getElementById('quiz-step-label').textContent = `第 ${currentQuizStep + 1} 題 / 共 ${quizQuestions.length} 題`;
      document.getElementById('quiz-percent-label').textContent = `${pct}%`;
      document.getElementById('quiz-progress-bar').style.width = `${pct}%`;
      document.getElementById('quiz-prev-btn').disabled = currentQuizStep === 0;

      const selectedVal = quizAnswers[q.key];
      document.getElementById('quiz-question-box').innerHTML = `
        <h3 class="text-xl sm:text-2xl font-extrabold text-white mb-1">${q.title}</h3>
        <p class="text-xs sm:text-sm text-pine-100/80 mb-5">${q.desc}</p>
        <div class="grid sm:grid-cols-3 gap-3">
          ${q.options.map(opt => `
            <button onclick="selectQuizAnswer('${q.key}', '${opt.val}')"
              class="text-left p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${selectedVal === opt.val ? 'bg-amberbrand-500 border-amber-300 text-white shadow-lg scale-[1.01]' : 'bg-white/10 border-white/15 hover:bg-white/20 text-white'}">
              <div class="text-2xl mb-2">${opt.icon}</div>
              <div>
                <p class="font-extrabold text-sm sm:text-base leading-snug">${opt.label}</p>
                <p class="text-[11px] mt-1 ${selectedVal === opt.val ? 'text-amber-100' : 'text-pine-100/75'}">${opt.sub}</p>
              </div>
            </button>
          `).join('')}
        </div>
      `;
    }

    function selectQuizAnswer(key, val) {
      quizAnswers[key] = val;
      if (currentQuizStep < quizQuestions.length - 1) {
        currentQuizStep++;
        renderQuizStep();
      } else {
        completeQuiz();
      }
    }

    function prevQuizStep() {
      if (currentQuizStep > 0) {
        currentQuizStep--;
        renderQuizStep();
      }
    }

    function resetQuiz() {
      currentQuizStep = 0;
      quizAnswers = {};
      quizCompleted = false;
      matchResults = {};
      document.getElementById('quiz-progress-wrapper').classList.remove('hidden');
      document.getElementById('quiz-question-box').classList.remove('hidden');
      document.getElementById('quiz-nav-controls').classList.remove('hidden');
      document.getElementById('quiz-result-box').classList.add('hidden');
      renderQuizStep();
      renderDogGrid();
    }

    // 一鍵體驗：戶外開朗＋低掉毛女生
    function runQuickOutdoorPreset() {
      quizAnswers = {
        activity: 'high',
        shedding: 'low',
        experience: 'beginner',
        medical: 'no',
        behavior: 'stable_only',
        home: 'apt_no_kids',
        species: 'dog',
        alone: 'medium',
        pets: 'none'
      };
      completeQuiz();
      document.getElementById('quiz-section').scrollIntoView({ behavior: 'smooth' });
      showToast(`✨ 已完成「戶外開朗＋低掉毛女生」測驗並排序全部 ${dogsData.length} 隻毛孩！`);
    }

    function completeQuiz() {
      quizCompleted = true;
      matchResults = {};

      // 計算全部毛孩（52 狗 + 10 貓）的契合度
      dogsData.forEach(dog => {
        let score = 55;
        let highlights = [];
        let caution = '';

        // 1. 活動量
        const dogAct = dog.activity >= 70 ? 'high' : (dog.activity >= 40 ? 'medium' : 'low');
        if (dogAct === quizAnswers.activity) {
          score += 18;
          if (dogAct === 'high') highlights.push('戶外體力超合拍');
          else if (dogAct === 'medium') highlights.push('散步步調剛剛好');
          else highlights.push('居家慢活好伴侶');
        } else if (Math.abs((dogAct === 'high' ? 2 : dogAct === 'medium' ? 1 : 0) - (quizAnswers.activity === 'high' ? 2 : quizAnswers.activity === 'medium' ? 1 : 0)) === 2) {
          score -= 10;
        }

        // 2. 掉毛
        if (quizAnswers.shedding === 'low') {
          if (dog.shedding <= 25) { score += 18; highlights.push('極低掉毛超清爽'); }
          else if (dog.shedding <= 55) { score += 2; }
          else { score -= 18; caution = '掉毛量較高，需留意清掃'; }
        } else if (quizAnswers.shedding === 'medium') {
          if (dog.shedding <= 60) { score += 12; highlights.push('毛量好整理'); }
          else score += 2;
        } else {
          score += 12;
        }

        // 3. 特殊醫療 (皮膚病/高齡殘疾)
        if (dog.special === 'skin' || dog.special === 'senior_disabled') {
          if (quizAnswers.medical === 'yes') { score += 14; highlights.push('急需你的溫柔醫療陪伴'); }
          else if (quizAnswers.medical === 'maybe' && dog.special === 'skin') { score += 4; }
          else { score -= 15; caution = caution || `需額外${dog.specialTag}預算與心力`; }
        } else if (dog.special === 'healthy' && quizAnswers.medical === 'no') {
          score += 6;
        }

        // 4. 行為與心理 (心理陰影 / 攻擊護食)
        if (dog.special === 'aggression') {
          if (quizAnswers.home === 'with_kids') {
            score -= 45;
            caution = '⚠️ 家中有幼童，強烈不建議領養具護食／攻擊傾向犬';
          } else if (quizAnswers.behavior === 'all' && quizAnswers.experience === 'expert') {
            score += 20;
            highlights.push('極需你的專業訓犬引導');
          } else if (quizAnswers.behavior === 'all') {
            score += 5;
            caution = '⚠️ 需配合訓犬師上課，切勿輕忽行為風險';
          } else {
            score -= 35;
            caution = '⚠️ 具護食／警戒紀錄，不建議新手嘗試';
          }
        } else if (dog.special === 'trauma') {
          if (quizAnswers.behavior === 'all' || quizAnswers.behavior === 'trauma_only') {
            score += 14;
            highlights.push('需要你的耐心療癒陰影');
          } else {
            score -= 16;
            caution = caution || '有心理陰影，需較長信任建立期';
          }
        } else if (dog.special === 'healthy' && quizAnswers.experience === 'beginner') {
          score += 6;
          highlights.push('新手友善好上手');
        }

        // 5. 居住空間
        if (quizAnswers.home === 'apt_no_kids' && dog.size === '大型' && dog.activity >= 85) {
          score -= 6;
        }


        // 6. 偏好：安靜獨立（貓）或好動活潑（狗）
        if (quizAnswers.species === 'cat') {
          if (dog.species === 'cat') { score += 15; highlights.unshift('安靜獨立的好室友'); }
          else score -= 30;
        } else if (quizAnswers.species === 'dog') {
          if (dog.species === 'dog') score += 10;
          else score -= 30;
        }

        // 7. 每天不在家的時間 vs. 毛孩能獨處的程度
        const aloneRank = { short: 0, medium: 1, long: 2 };
        const away = aloneRank[quizAnswers.alone];
        const tolerance = aloneRank[dog.alone];
        if (away === 2) {
          if (tolerance === 2) { score += 10; highlights.push('能安心自己顧家'); }
          else if (tolerance === 1) score -= 6;
          else { score -= 20; caution = caution || '需要有人常陪伴，長時間獨處容易焦慮'; }
        } else if (away === 1) {
          if (tolerance === 0) { score -= 8; caution = caution || '較需要陪伴，下班後請多花時間互動'; }
          else score += 4;
        } else if (away === 0) {
          if (tolerance === 0) { score += 8; highlights.push('需要陪伴，你剛好常在家'); }
          else score += 2;
        }

        // 8. 家中其他毛孩
        if (quizAnswers.pets === 'dog' || quizAnswers.pets === 'cat') {
          const fit = quizAnswers.pets === 'dog' ? dog.petDog : dog.petCat;
          const who = quizAnswers.pets === 'dog' ? '狗狗' : '貓咪';
          if (fit === 'no') { score -= 40; caution = `⚠️ 不建議與${who}同住`; }
          else if (fit === 'yes') { score += 12; highlights.unshift(`能和家裡的${who}好好相處`); }
          else { score -= 4; caution = caution || `與${who}相處情形未知，建議先試養磨合`; }
        }

        // 9 題的加減分比原本 6 題多，先縮放再限制在 18–99%，避免大家都卡在 99%
        score = Math.max(18, Math.min(99, Math.round(50 + (score - 55) * 0.6)));
        matchResults[dog.id] = {
          score,
          highlight: highlights[0] || '個性獨特值得認識',
          caution
        };
      });

      // 決定領養人性格稱號
      let persona = { title: '陽光戶外探險家', badge: '🏔️ 活力低敏派', desc: '你熱愛大自然與清爽的生活空間！系統已將體力充沛、極低掉毛且開朗親人的毛孩排在最前面。' };
      if (quizAnswers.behavior === 'all' && quizAnswers.experience === 'expert') {
        persona = { title: '資深行為引導大師', badge: '🏆 浪浪的超級英雄', desc: '你擁有難得的經驗與同理心！系統特別為你標記了最需要專業陪伴的護食警戒犬與創傷毛孩。' };
      } else if (quizAnswers.medical === 'yes' || quizAnswers.behavior === 'trauma_only') {
        persona = { title: '溫柔療癒守護者', badge: '💜 暖心照護派', desc: '你願意接納不完美的靈魂，用愛陪伴毛孩走出皮膚病或心理陰影。牠們一定會用一輩子的忠誠回報你！' };
      } else if (quizAnswers.activity === 'low') {
        persona = { title: '居家慢活陪伴家', badge: '🛋️ 療癒宅家派', desc: '你喜歡平靜溫暖的居家生活，系統已優先為你挑出安靜、低運動量、適合公寓陪伴的溫柔毛孩。' };
      }

      if (quizAnswers.species === 'cat' && !['資深行為引導大師', '溫柔療癒守護者'].includes(persona.title)) {
        persona = { title: '安靜療癒貓奴', badge: '🐈 獨立陪伴派', desc: '你喜歡彼此有空間、又能在回家時被溫柔迎接的生活！系統已優先為你挑出安靜親人、會用貓砂、適合室內生活的貓咪。' };
      }

      // 取出前 3 名
      const top3 = [...dogsData].sort((a, b) => matchResults[b.id].score - matchResults[a.id].score).slice(0, 3);

      document.getElementById('quiz-progress-wrapper').classList.add('hidden');
      document.getElementById('quiz-question-box').classList.add('hidden');
      document.getElementById('quiz-nav-controls').classList.add('hidden');

      const resBox = document.getElementById('quiz-result-box');
      resBox.innerHTML = `
        <div class="bg-white/10 border border-white/20 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span class="inline-block px-3 py-1 rounded-full bg-amberbrand-500 text-white text-xs font-extrabold mb-2">${persona.badge}</span>
            <h3 class="text-2xl font-black text-amber-300">你的領養人屬性：${persona.title}</h3>
            <p class="text-xs sm:text-sm text-pine-100 mt-1 max-w-2xl">${persona.desc}</p>
          </div>
          <button onclick="resetQuiz()" class="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold shrink-0">
            <i class="fa-solid fa-rotate-right mr-1"></i> 重新測驗
          </button>
        </div>

        <div>
          <p class="text-xs font-bold text-amber-300 mb-3"><i class="fa-solid fa-crown mr-1"></i> 從 ${dogsData.length} 隻毛孩中為你精選的 Top 3 命定夥伴（下方完整列表也已同步排序）：</p>
          <div class="grid md:grid-cols-3 gap-4">
            ${top3.map((dog, idx) => `
              <div class="bg-white text-stone-800 rounded-2xl p-4 shadow-lg flex flex-col justify-between border-2 ${idx === 0 ? 'border-amberbrand-400' : 'border-transparent'}">
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <span class="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-xs font-black">契合度 ${matchResults[dog.id].score}%</span>
                    <span class="text-xs font-bold text-stone-500">${dog.location}</span>
                  </div>
                  <div class="flex items-center gap-3 mb-2">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${dog.bg} flex items-center justify-center text-3xl shrink-0">${dog.emoji}</div>
                    <div>
                      <h4 class="font-black text-base text-pine-800">${dog.name}</h4>
                      <p class="text-[11px] font-bold text-stone-500">${dog.breed}・掉毛 ${dog.shedding}%</p>
                    </div>
                  </div>
                  <p class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg mb-2">
                    <i class="fa-solid fa-check mr-1"></i>${matchResults[dog.id].highlight}
                  </p>
                </div>
                <div class="grid grid-cols-2 gap-2 pt-2 border-t border-stone-100">
                  <button onclick="openDetailModal(${dog.id})" class="py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold">看故事</button>
                  <button onclick="openBookingModal(${dog.id})" class="py-1.5 rounded-lg bg-amberbrand-500 hover:bg-amberbrand-600 text-white text-xs font-bold">預約見面</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      resBox.classList.remove('hidden');

      // 自動切換排序為測驗契合度並重繪列表
      document.getElementById('filter-sort').value = 'match';
      document.getElementById('list-subtitle').textContent = `✨ 已依據你的 ${quizQuestions.length} 步驟測驗結果，將全部 ${dogsData.length} 隻毛孩由高到低完成排序！`;
      renderDogGrid();
    }

    // =========================================================================
    // 4. 篩選、排序與渲染全部毛孩卡片
    // =========================================================================
    function quickFilterSpecial(type) {
      document.getElementById('filter-special').value = type;
      visibleCount = 12;
      renderDogGrid();
      document.getElementById('dogs-section').scrollIntoView({ behavior: 'smooth' });
    }

    function quickFilterSpecies(type) {
      document.getElementById('filter-species').value = type;
      visibleCount = 12;
      renderDogGrid();
      document.getElementById('dogs-section').scrollIntoView({ behavior: 'smooth' });
    }

    function setActivityFilter(val) {
      currentActivityFilter = val;
      document.querySelectorAll('.act-pill').forEach(btn => {
        btn.className = 'act-pill px-3 py-1 rounded-full bg-stone-100 text-stone-600 hover:bg-amber-100 transition';
      });
      document.getElementById(`act-btn-${val}`).className = 'act-pill px-3 py-1 rounded-full bg-pine-700 text-white transition';
      visibleCount = 12;
      renderDogGrid();
    }

    function handleFilterChange() {
      visibleCount = 12;
      renderDogGrid();
    }

    function resetAllFilters() {
      document.getElementById('filter-search').value = '';
      document.getElementById('filter-species').value = 'all';
      document.getElementById('filter-region').value = 'all';
      document.getElementById('filter-shedding').value = 'all';
      document.getElementById('filter-special').value = 'all';
      document.getElementById('filter-sort').value = quizCompleted ? 'match' : 'urgent';
      setActivityFilter('all');
    }

    function getDogTreats(dog) {
      return dog.baseTreats + (userTreats[dog.id] || 0);
    }

    function getSpecialBadgeStyle(sp) {
      const map = {
        healthy: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        skin: 'bg-amber-100 text-amber-900 border-amber-300',
        trauma: 'bg-purple-100 text-purple-900 border-purple-200',
        aggression: 'bg-rose-100 text-rose-800 border-rose-300',
        senior_disabled: 'bg-sky-100 text-sky-900 border-sky-200'
      };
      return map[sp] || 'bg-stone-100 text-stone-700';
    }

    function renderDogGrid() {
      const q = document.getElementById('filter-search').value.trim().toLowerCase();
      const reg = document.getElementById('filter-region').value;
      const shed = document.getElementById('filter-shedding').value;
      const sp = document.getElementById('filter-special').value;
      const sort = document.getElementById('filter-sort').value;
      const spc = document.getElementById('filter-species').value;

      let filtered = dogsData.filter(d => {
        if (q) {
          const hay = `${d.name} ${d.breed} ${d.location} ${d.specialTag} ${d.tags.join(' ')} ${d.story}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        if (spc !== 'all' && d.species !== spc) return false;
        if (reg !== 'all' && d.region !== reg) return false;
        if (shed === 'low' && d.shedding > 25) return false;
        if (shed === 'medium' && (d.shedding <= 25 || d.shedding > 65)) return false;
        if (shed === 'high' && d.shedding <= 65) return false;
        if (sp !== 'all' && d.special !== sp) return false;
        if (currentActivityFilter === 'high' && d.activity < 70) return false;
        if (currentActivityFilter === 'medium' && (d.activity < 40 || d.activity >= 70)) return false;
        if (currentActivityFilter === 'low' && d.activity >= 40) return false;
        return true;
      });

      // 排序
      const urgencyWeight = { aggression: 5, senior_disabled: 4, trauma: 3, skin: 2, healthy: 1 };
      filtered.sort((a, b) => {
        if (sort === 'match' && quizCompleted) return (matchResults[b.id]?.score || 0) - (matchResults[a.id]?.score || 0);
        if (sort === 'shedding_asc') return a.shedding - b.shedding;
        if (sort === 'activity_desc') return b.activity - a.activity;
        if (sort === 'urgent') return urgencyWeight[b.special] - urgencyWeight[a.special];
        if (sort === 'treats_desc') return getDogTreats(b) - getDogTreats(a);
        return a.id - b.id;
      });

      const showing = filtered.slice(0, visibleCount);
      document.getElementById('dog-count-badge').textContent = `顯示 ${showing.length} / 符合 ${filtered.length} 隻（共 ${dogsData.length} 隻）`;

      const grid = document.getElementById('dogs-grid');
      if (showing.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full bg-white rounded-3xl p-12 text-center border border-amber-200">
            <div class="text-5xl mb-3">🐾</div>
            <p class="font-extrabold text-lg text-pine-800">找不到符合條件的毛孩</p>
            <p class="text-sm text-stone-500 mt-1">試著放寬篩選條件，或許有意外的緣分正在等你！</p>
            <button onclick="resetAllFilters()" class="mt-4 px-5 py-2 rounded-xl bg-amberbrand-500 text-white text-sm font-bold">重設所有篩選</button>
          </div>
        `;
        document.getElementById('pagination-controls').innerHTML = '';
        return;
      }

      grid.innerHTML = showing.map(d => {
        const isFav = favorites.includes(d.id);
        const isComp = compareList.includes(d.id);
        const mInfo = matchResults[d.id];
        const treats = getDogTreats(d);
        const stars = '★'.repeat(d.difficulty) + '☆'.repeat(5 - d.difficulty);

        return `
          <div class="dog-card bg-white rounded-3xl border border-amber-200/80 overflow-hidden flex flex-col relative">
            <!-- 頂部視覺區 -->
            <div class="relative h-40 bg-gradient-to-br ${d.bg} flex items-center justify-center cursor-pointer" onclick="openDetailModal(${d.id})">
              <span class="text-7xl drop-shadow-sm select-none">${d.emoji}</span>

              <!-- 左上：特殊狀況標籤或契合度 -->
              <div class="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                ${mInfo ? `<span class="px-2.5 py-1 rounded-full bg-pine-800 text-amber-300 text-xs font-black shadow">✨ 契合度 ${mInfo.score}%</span>` : ''}
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${getSpecialBadgeStyle(d.special)}">${d.specialTag}</span>
              </div>

              <!-- 右上：收藏愛心 -->
              <button onclick="event.stopPropagation(); toggleFavorite(${d.id})" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center transition active:scale-90" title="加入收藏">
                <i class="${isFav ? 'fa-solid text-rose-500' : 'fa-regular text-stone-500'} fa-heart"></i>
              </button>

              <!-- 左下：地區 -->
              <span class="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-full bg-white/85 text-stone-700 text-[11px] font-bold">
                <i class="fa-solid fa-location-dot text-amberbrand-500 mr-1"></i>${d.location}
              </span>
            </div>

            <!-- 卡片內容 -->
            <div class="p-4 sm:p-5 flex-1 flex flex-col">
              <div class="flex items-start justify-between gap-2 mb-1">
                <h3 class="text-lg font-black text-pine-800 hover:text-amberbrand-600 cursor-pointer" onclick="openDetailModal(${d.id})">${d.name}</h3>
                <span class="text-[11px] font-bold text-stone-500 shrink-0">${d.age}・${d.gender}・${d.size}</span>
              </div>
              <p class="text-xs font-semibold text-stone-500 mb-2">${d.breed}｜訓練難度 <span class="text-amberbrand-500">${stars}</span></p>

              <!-- 標籤 -->
              <div class="flex flex-wrap gap-1 mb-3">
                ${d.tags.map(t => `<span class="px-2 py-0.5 rounded-md bg-cream-100 text-stone-700 text-[11px] font-bold">#${t}</span>`).join('')}
              </div>

              <!-- 測驗亮點或新手警示 -->
              ${mInfo && mInfo.caution ? `
                <div class="text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-2.5 py-1.5 mb-3">${mInfo.caution}</div>
              ` : mInfo ? `
                <div class="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-2.5 py-1.5 mb-3"><i class="fa-solid fa-sparkles mr-1"></i>${mInfo.highlight}</div>
              ` : ''}

              <!-- 雙核心數值條 -->
              <div class="space-y-1.5 text-[11px] font-bold text-stone-600 mb-3">
                <div>
                  <div class="flex justify-between mb-0.5"><span>掉毛指數（越低越少毛）</span><span>${d.shedding}%</span></div>
                  <div class="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden"><div class="h-full ${d.shedding <= 25 ? 'bg-emerald-500' : 'bg-amber-400'} rounded-full" style="width:${d.shedding}%"></div></div>
                </div>
                <div>
                  <div class="flex justify-between mb-0.5"><span>運動需求</span><span>${d.activity}%</span></div>
                  <div class="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden"><div class="h-full bg-amberbrand-500 rounded-full" style="width:${d.activity}%"></div></div>
                </div>
              </div>

              <p class="text-xs text-stone-600 line-clamp-2 mb-4 flex-1 leading-relaxed">${d.story}</p>

              <!-- 互動按鈕列：送罐頭 + 比較 + 故事 + 預約 -->
              <div class="pt-3 border-t border-stone-100 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <button onclick="sendTreat(${d.id}, this)" class="relative flex-1 py-1.5 px-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amberbrand-600 text-xs font-extrabold transition flex items-center justify-center gap-1">
                    🍖 打氣罐頭 (<span id="treat-count-${d.id}">${treats}</span>)
                  </button>
                  <button onclick="toggleCompare(${d.id})" class="py-1.5 px-3 rounded-xl border text-xs font-bold transition ${isComp ? 'bg-pine-700 text-white border-pine-700' : 'bg-white text-stone-600 border-stone-200 hover:border-pine-600'}">
                    ${isComp ? '✓ 已選比較' : '+ 比較'}
                  </button>
                </div>
                <div class="grid grid-cols-2 gap-2">
                  <button onclick="openDetailModal(${d.id})" class="py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-extrabold transition">完整故事與檔案</button>
                  <button onclick="openBookingModal(${d.id})" class="py-2 rounded-xl bg-pine-700 hover:bg-pine-800 text-white text-xs font-extrabold transition">預約見面</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');

      // 分頁 / 載入更多按鈕
      const pagBox = document.getElementById('pagination-controls');
      if (filtered.length > visibleCount) {
        pagBox.innerHTML = `
          <button onclick="loadMoreDogs()" class="px-6 py-3 rounded-2xl bg-white hover:bg-amber-50 border-2 border-amberbrand-500 text-amberbrand-600 font-extrabold text-sm shadow-sm transition">
            載入更多毛孩（還有 ${filtered.length - visibleCount} 隻）
          </button>
          <button onclick="showAllDogs(${filtered.length})" class="px-6 py-3 rounded-2xl bg-pine-700 hover:bg-pine-800 text-white font-extrabold text-sm shadow-sm transition">
            一次展開全部 ${filtered.length} 隻
          </button>
        `;
      } else if (filtered.length > 12) {
        pagBox.innerHTML = `<span class="text-xs font-bold text-stone-400">已顯示全部 ${filtered.length} 隻符合條件的毛孩 🐾</span>`;
      } else {
        pagBox.innerHTML = '';
      }
    }

    function loadMoreDogs() {
      visibleCount += 12;
      renderDogGrid();
    }

    function showAllDogs(total) {
      visibleCount = total;
      renderDogGrid();
    }

    // =========================================================================
    // 5. 雲端送罐頭打氣互動
    // =========================================================================
    function sendTreat(dogId, btnEl) {
      userTreats[dogId] = (userTreats[dogId] || 0) + 1;
      localStorage.setItem('pawpro_treats', JSON.stringify(userTreats));

      const dog = dogsData.find(d => d.id === dogId);
      const countEl = document.getElementById(`treat-count-${dogId}`);
      if (countEl) countEl.textContent = getDogTreats(dog);
      updateHeroStats();

      // 飄浮動畫
      const pop = document.createElement('span');
      pop.textContent = '+1 🍖';
      pop.className = 'treat-pop absolute -top-3 left-1/2 -translate-x-1/2 text-sm font-black text-amberbrand-600';
      btnEl.appendChild(pop);
      setTimeout(() => pop.remove(), 750);
    }

    function updateHeroStats() {
      const totalTreats = dogsData.reduce((sum, d) => sum + getDogTreats(d), 0);
      const specialCount = dogsData.filter(d => d.special !== 'healthy').length;
      document.getElementById('hero-total-treats').textContent = totalTreats.toLocaleString();
      document.getElementById('hero-special-count').textContent = `${specialCount} 隻`;
    }

    // =========================================================================
    // 6. 詳細檔案 Modal 與 社群海報複製
    // =========================================================================
    function openDetailModal(dogId) {
      const d = dogsData.find(x => x.id === dogId);
      if (!d) return;

      const posterText = `🐾【浪愛歸途 PawHome 領養海報】\n大家好，我是「${d.name}」（${d.breed}／${d.age}／${d.gender}）\n📍中途地點：${d.location}\n🏷️狀態：${d.specialTag}（掉毛指數 ${d.shedding}%｜運動需求 ${d.activity}%）\n💛我的故事：${d.story}\n🩺復健進度：${d.rehab}\n歡迎來 PawHome 預約跟我見面，幫我轉發找個永遠的家！`;

      const metricBar = (label, val, color) => `
        <div>
          <div class="flex justify-between text-xs font-bold text-stone-700 mb-1"><span>${label}</span><span>${val}%</span></div>
          <div class="w-full h-2 bg-stone-100 rounded-full overflow-hidden"><div class="h-full ${color} rounded-full" style="width:${val}%"></div></div>
        </div>
      `;

      document.getElementById('detail-modal-body').innerHTML = `
        <div class="grid md:grid-cols-12 gap-6">
          <div class="md:col-span-5 space-y-4">
            <div class="h-52 rounded-2xl bg-gradient-to-br ${d.bg} flex flex-col items-center justify-center relative border border-amber-200/60">
              <span class="text-8xl">${d.emoji}</span>
              <span class="mt-2 px-3 py-0.5 rounded-full text-xs font-extrabold border ${getSpecialBadgeStyle(d.special)}">${d.specialTag}</span>
            </div>
            <div class="bg-cream-50 p-4 rounded-2xl border border-amber-200/70 space-y-2 text-xs">
              <div class="flex justify-between"><span class="text-stone-500 font-bold">所在中途</span><span class="font-extrabold text-pine-800">${d.location}</span></div>
              <div class="flex justify-between"><span class="text-stone-500 font-bold">訓練難度</span><span class="font-extrabold text-amberbrand-500">${'★'.repeat(d.difficulty)}${'☆'.repeat(5-d.difficulty)}</span></div>
              <div class="flex justify-between"><span class="text-stone-500 font-bold">預估月花費</span><span class="font-extrabold text-pine-800">約 NT$ ${d.monthlyCost.toLocaleString()}</span></div>
            </div>
          </div>

          <div class="md:col-span-7 space-y-4">
            <div>
              <h3 class="text-2xl sm:text-3xl font-black text-pine-800">${d.name}</h3>
              <p class="text-sm font-bold text-stone-500 mt-0.5">${d.breed}・${d.age}・${d.gender}・${d.species === 'cat' ? '貓咪' : d.size + '犬'}</p>
              <div class="flex flex-wrap gap-1.5 mt-2">
                ${d.tags.map(t => `<span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">#${t}</span>`).join('')}
              </div>
            </div>

            <div class="p-4 rounded-2xl bg-cream-50 border border-amber-100 space-y-2.5 text-sm">
              <div>
                <h4 class="text-xs font-black text-amberbrand-600 mb-0.5">📖 街頭救援故事</h4>
                <p class="text-stone-700 leading-relaxed text-xs sm:text-sm">${d.story}</p>
              </div>
              <div>
                <h4 class="text-xs font-black text-emerald-700 mb-0.5">🩺 目前醫療與行為復健進度</h4>
                <p class="text-stone-700 leading-relaxed text-xs sm:text-sm">${d.rehab}</p>
              </div>
              <div>
                <h4 class="text-xs font-black text-rose-700 mb-0.5">💡 給未來主人的照護建議</h4>
                <p class="text-stone-700 leading-relaxed text-xs sm:text-sm">${d.advice}</p>
              </div>
            </div>

            <div class="space-y-2">
              ${metricBar('掉毛指數（越低越少毛）', d.shedding, d.shedding <= 25 ? 'bg-emerald-500' : 'bg-amber-400')}
              ${metricBar('戶外運動需求', d.activity, 'bg-amberbrand-500')}
              ${metricBar('親人友善度', d.humanFriendly, 'bg-pine-600')}
            </div>

            <div class="grid sm:grid-cols-2 gap-2.5 pt-2">
              <button onclick="copyTextToClipboard(\`${posterText.replace(/`/g, '')}\`)" class="py-2.5 px-4 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-extrabold text-xs sm:text-sm transition">
                📋 複製社群領養海報文案
              </button>
              <button onclick="closeModal('detail-modal'); openBookingModal(${d.id});" class="py-2.5 px-4 rounded-xl bg-amberbrand-500 hover:bg-amberbrand-600 text-white font-extrabold text-xs sm:text-sm shadow transition">
                📅 預約現場見面互動
              </button>
            </div>
          </div>
        </div>
      `;
      openModal('detail-modal');
    }

    function copyTextToClipboard(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('📋 已複製領養海報文案！快貼到 IG / FB 幫牠找家吧！');
      } catch (e) {
        showToast('複製失敗，請手動選取');
      }
      document.body.removeChild(ta);
    }

    // =========================================================================
    // 7. 並排比較功能（最多 3 隻）
    // =========================================================================
    function toggleCompare(dogId) {
      const idx = compareList.indexOf(dogId);
      if (idx > -1) {
        compareList.splice(idx, 1);
        showToast('已從比較清單移除');
      } else {
        if (compareList.length >= 3) {
          showToast('⚠️ 最多只能同時比較 3 隻毛孩喔！');
          return;
        }
        compareList.push(dogId);
        showToast(`✓ 已加入比較（目前 ${compareList.length}/3 隻）`);
      }
      localStorage.setItem('pawpro_compare', JSON.stringify(compareList));
      updateBadges();
      renderDogGrid();
    }

    function openCompareModal() {
      const body = document.getElementById('compare-modal-body');
      const items = dogsData.filter(d => compareList.includes(d.id));
      if (items.length === 0) {
        body.innerHTML = `<p class="text-center text-sm text-stone-500 py-10">目前尚未勾選任何毛孩！在毛孩卡片上點擊「+ 比較」即可並排對比各項指標。</p>`;
      } else {
        body.innerHTML = `
          <table class="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr class="border-b border-stone-200">
                <th class="p-3 text-stone-500 font-bold w-28">比較項目</th>
                ${items.map(d => `
                  <th class="p-3 text-center">
                    <div class="text-4xl mb-1">${d.emoji}</div>
                    <div class="font-black text-pine-800">${d.name}</div>
                    <button onclick="toggleCompare(${d.id}); openCompareModal();" class="text-[11px] text-rose-500 hover:underline mt-0.5">移除</button>
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-100 font-bold">
              <tr><td class="p-3 text-stone-500">特殊狀況</td>${items.map(d => `<td class="p-3 text-center"><span class="px-2 py-0.5 rounded-full text-xs border ${getSpecialBadgeStyle(d.special)}">${d.specialTag}</span></td>`).join('')}</tr>
              <tr><td class="p-3 text-stone-500">體型 / 年齡</td>${items.map(d => `<td class="p-3 text-center">${d.species === 'cat' ? '貓咪' : d.size + '犬'}・${d.age}</td>`).join('')}</tr>
              <tr><td class="p-3 text-stone-500">掉毛指數</td>${items.map(d => `<td class="p-3 text-center ${d.shedding <= 25 ? 'text-emerald-600' : 'text-amberbrand-600'}">${d.shedding}%</td>`).join('')}</tr>
              <tr><td class="p-3 text-stone-500">運動需求</td>${items.map(d => `<td class="p-3 text-center">${d.activity}%</td>`).join('')}</tr>
              <tr><td class="p-3 text-stone-500">親人友善度</td>${items.map(d => `<td class="p-3 text-center">${d.humanFriendly}%</td>`).join('')}</tr>
              <tr><td class="p-3 text-stone-500">訓練難度</td>${items.map(d => `<td class="p-3 text-center text-amberbrand-500">${'★'.repeat(d.difficulty)}${'☆'.repeat(5-d.difficulty)}</td>`).join('')}</tr>
              <tr><td class="p-3 text-stone-500">預估月花費</td>${items.map(d => `<td class="p-3 text-center">NT$ ${d.monthlyCost.toLocaleString()}</td>`).join('')}</tr>
              <tr><td class="p-3 text-stone-500">操作</td>${items.map(d => `<td class="p-3 text-center"><button onclick="closeModal('compare-modal'); openBookingModal(${d.id});" class="px-3 py-1.5 rounded-lg bg-pine-700 text-white text-xs">預約見面</button></td>`).join('')}</tr>
            </tbody>
          </table>
        `;
      }
      openModal('compare-modal');
    }

    // =========================================================================
    // 8. 預約實體見面系統（含特殊需求行前須知確認）
    // =========================================================================
    function openBookingModal(dogId) {
      const d = dogsData.find(x => x.id === dogId);
      if (!d) return;

      document.getElementById('book-dog-id').value = d.id;
      document.getElementById('booking-subtitle').textContent = `預約對象：${d.name}（${d.location}）`;
      document.getElementById('booking-form').classList.remove('hidden');
      document.getElementById('booking-success-box').classList.add('hidden');

      const warnBox = document.getElementById('booking-special-warning');
      const ackCheck = document.getElementById('book-special-ack');
      if (d.special !== 'healthy') {
        warnBox.classList.remove('hidden');
        ackCheck.required = true;
        ackCheck.checked = false;
        document.getElementById('booking-warning-text').textContent = `此毛孩目前標註為「${d.specialTag}」。照護提醒：${d.advice}`;
      } else {
        warnBox.classList.add('hidden');
        ackCheck.required = false;
      }

      // 認養自我檢核提醒：只提醒，不阻擋
      const sopBox = document.getElementById('booking-sop-reminder');
      const sopRaw = localStorage.getItem('pawhome_sop_score');
      const sopScore = Number(sopRaw);
      if (sopRaw === null) {
        sopBox.classList.remove('hidden');
        document.getElementById('booking-sop-text').textContent = '你還沒填過「認養人責任與準備度自我檢核表」，花 1 分鐘確認一下會更安心。仍可直接送出預約。';
      } else if (sopScore < 80) {
        sopBox.classList.remove('hidden');
        document.getElementById('booking-sop-text').textContent = `你的自我檢核分數目前是 ${sopScore}%，建議補齊尚未確認的項目。仍可直接送出預約。`;
      } else {
        sopBox.classList.add('hidden');
      }

      openModal('booking-modal');
    }

    function submitBooking(e) {
      e.preventDefault();
      const dogId = Number(document.getElementById('book-dog-id').value);
      const d = dogsData.find(x => x.id === dogId);
      const record = {
        id: 'PAW-' + Math.floor(100000 + Math.random() * 900000),
        dogId: d.id,
        dogName: d.name,
        location: d.location,
        specialTag: d.specialTag,
        date: document.getElementById('book-date').value,
        time: document.getElementById('book-time').value,
        name: document.getElementById('book-name').value.trim(),
        phone: document.getElementById('book-phone').value.trim(),
        note: document.getElementById('book-note').value.trim()
      };

      bookings.unshift(record);
      localStorage.setItem('pawpro_bookings', JSON.stringify(bookings));
      updateBadges();

      document.getElementById('booking-form').classList.add('hidden');
      const box = document.getElementById('booking-success-box');
      box.innerHTML = `
        <div class="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl mx-auto">
          <i class="fa-solid fa-check"></i>
        </div>
        <h4 class="text-xl font-black text-pine-800">見面會預約成功！</h4>
        <div class="text-left bg-cream-50 border-2 border-dashed border-amber-300 rounded-2xl p-4 space-y-2 text-xs sm:text-sm">
          <div class="flex justify-between"><span class="text-stone-500 font-bold">預約憑證編號</span><span class="font-black text-amberbrand-600">${record.id}</span></div>
          <div class="flex justify-between"><span class="text-stone-500 font-bold">互動毛孩</span><span class="font-extrabold text-pine-800">${record.dogName}</span></div>
          <div class="flex justify-between"><span class="text-stone-500 font-bold">中途地點</span><span class="font-bold">${record.location}</span></div>
          <div class="flex justify-between"><span class="text-stone-500 font-bold">預約時段</span><span class="font-bold">${record.date} ${record.time}</span></div>
          <div class="flex justify-between"><span class="text-stone-500 font-bold">預約人</span><span class="font-bold">${record.name} (${record.phone})</span></div>
        </div>
        <button onclick="closeModal('booking-modal')" class="w-full py-2.5 rounded-xl bg-pine-700 text-white font-bold text-sm">完成並關閉</button>
      `;
      box.classList.remove('hidden');
      e.target.reset();
      showToast(`🎉 已成功預約與 ${record.dogName} 見面！`);
    }

    // =========================================================================
    // 9. 收藏、預約紀錄、花費小算盤、留言板
    // =========================================================================
    function toggleFavorite(dogId) {
      const idx = favorites.indexOf(dogId);
      const d = dogsData.find(x => x.id === dogId);
      if (idx > -1) {
        favorites.splice(idx, 1);
        showToast(`已移除收藏：${d.name}`);
      } else {
        favorites.push(dogId);
        showToast(`❤️ 已收藏 ${d.name} 到口袋名單`);
      }
      localStorage.setItem('pawpro_favs', JSON.stringify(favorites));
      updateBadges();
      renderDogGrid();
    }

    function openFavoritesModal() {
      const body = document.getElementById('favorites-modal-body');
      const list = dogsData.filter(d => favorites.includes(d.id));
      body.innerHTML = list.length === 0
        ? `<p class="text-center text-sm text-stone-500 py-8">目前口袋名單是空的，快去幫喜歡的毛孩點愛心吧！</p>`
        : list.map(d => `
          <div class="flex items-center justify-between gap-3 p-3 rounded-2xl bg-cream-50 border border-amber-200/70">
            <div class="flex items-center gap-3 cursor-pointer" onclick="closeModal('favorites-modal'); openDetailModal(${d.id});">
              <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${d.bg} flex items-center justify-center text-2xl">${d.emoji}</div>
              <div>
                <p class="font-extrabold text-sm text-pine-800">${d.name}</p>
                <p class="text-[11px] font-bold text-stone-500">${d.specialTag}・掉毛 ${d.shedding}%</p>
              </div>
            </div>
            <div class="flex gap-1.5">
              <button onclick="closeModal('favorites-modal'); openBookingModal(${d.id});" class="px-3 py-1.5 rounded-lg bg-pine-700 text-white text-xs font-bold">預約</button>
              <button onclick="toggleFavorite(${d.id}); openFavoritesModal();" class="w-8 h-8 rounded-lg bg-white border border-stone-200 text-rose-500 text-xs">✕</button>
            </div>
          </div>
        `).join('');
      openModal('favorites-modal');
    }

    function openBookingsModal() {
      const body = document.getElementById('bookings-modal-body');
      body.innerHTML = bookings.length === 0
        ? `<p class="text-center text-sm text-stone-500 py-8">目前尚無預約紀錄，挑選有緣的毛孩預約見面吧！</p>`
        : bookings.map(b => `
          <div class="p-4 rounded-2xl bg-cream-50 border border-amber-200 space-y-1">
            <div class="flex justify-between items-center">
              <span class="text-xs font-black text-amberbrand-600">${b.id}</span>
              <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">已確認預約</span>
            </div>
            <p class="font-extrabold text-pine-800">🐾 ${b.dogName}</p>
            <p class="text-xs text-stone-600">${b.date} ${b.time}｜${b.location}</p>
          </div>
        `).join('');
      openModal('bookings-modal');
    }

    function updateCostCalculator() {
      const size = document.getElementById('calc-size').value;
      const care = document.getElementById('calc-care').value;
      const groom = document.getElementById('calc-groom').checked;
      const ins = document.getElementById('calc-insurance').checked;

      let base = size === 'cat' ? 1800 : size === 'small' ? 2000 : size === 'medium' ? 2800 : 3800;
      let emergency = size === 'cat' ? 20000 : size === 'small' ? 25000 : size === 'medium' ? 30000 : 40000;
      let notes = [size === 'cat' ? '飼料、貓砂與驅蟲' : '飼料與驅蟲預防藥'];

      if (care === 'skin') { base += 1500; emergency += 10000; notes.push('低敏飼料＋藥浴'); }
      if (care === 'senior') { base += 2200; emergency += 25000; notes.push('處方用藥＋定期回診'); }
      if (care === 'behavior') { base += 2000; notes.push('行為訓練課程'); }
      if (groom) { base += size === 'large' ? 1200 : size === 'cat' ? 500 : 800; notes.push('定期美容洗澡'); }
      if (ins) { base += 600; notes.push('寵物醫療險'); }

      document.getElementById('calc-monthly-total').textContent = `NT$ ${base.toLocaleString()}`;
      document.getElementById('calc-emergency').textContent = `NT$ ${emergency.toLocaleString()}`;
      document.getElementById('calc-breakdown').textContent = `包含：${notes.join('、')}`;
    }

    function renderGuestbook() {
      document.getElementById('guestbook-list').innerHTML = guestbook.map(g => `
        <div class="bg-white/10 border border-white/15 rounded-2xl p-4">
          <div class="flex items-center justify-between mb-1.5">
            <span class="font-extrabold text-xs text-amber-300">${g.name}</span>
            <span class="text-[10px] text-pine-100/70">${g.time}</span>
          </div>
          <p class="text-xs text-white/90 leading-relaxed">${g.msg}</p>
        </div>
      `).join('');
    }

    function submitGuestbook(e) {
      e.preventDefault();
      const name = document.getElementById('gb-name').value.trim();
      const msg = document.getElementById('gb-msg').value.trim();
      if (!name || !msg) return;
      guestbook.unshift({ name, msg, time: '剛剛' });
      localStorage.setItem('pawpro_guestbook', JSON.stringify(guestbook));
      renderGuestbook();
      e.target.reset();
      showToast('💌 謝謝你的溫暖祝福，已貼上祝福牆！');
    }

    function updateBadges() {
      document.getElementById('fav-badge').textContent = favorites.length;
      document.getElementById('compare-badge').textContent = compareList.length;
      document.getElementById('booking-badge').textContent = bookings.length;
    }

    // Modal & Toast 工具
    function openModal(id) {
      const el = document.getElementById(id);
      el.classList.remove('hidden');
      el.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    function closeModal(id) {
      const el = document.getElementById(id);
      el.classList.add('hidden');
      el.classList.remove('flex');
      document.body.style.overflow = '';
    }

    function showToast(msg) {
      const container = document.getElementById('toast-container');
      const t = document.createElement('div');
      t.className = 'px-4 py-3 rounded-2xl bg-pine-800 text-white text-xs sm:text-sm font-bold shadow-xl border border-white/15 transition-all duration-300 translate-y-2 opacity-0';
      t.textContent = msg;
      container.appendChild(t);
      requestAnimationFrame(() => t.classList.remove('translate-y-2', 'opacity-0'));
      setTimeout(() => {
        t.classList.add('translate-y-2', 'opacity-0');
        setTimeout(() => t.remove(), 300);
      }, 2800);
    }

    // 初始化
    window.onload = function () {
      renderQuizStep();
      renderDogGrid();
      updateCostCalculator();
      renderGuestbook();
      updateBadges();
      updateHeroStats();

      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const dateStr = tomorrow.toISOString().split('T')[0];
      document.getElementById('book-date').value = dateStr;
      document.getElementById('book-date').min = dateStr;

      ['detail-modal', 'compare-modal', 'booking-modal', 'favorites-modal', 'bookings-modal'].forEach(id => {
        document.getElementById(id).addEventListener('click', e => {
          if (e.target.id === id) closeModal(id);
        });
      });

      // 從其他頁面點導覽列的「比較／收藏／預約」按鈕過來時，自動打開對應視窗
      const open = new URLSearchParams(location.search).get('open');
      if (open === 'compare') openCompareModal();
      if (open === 'fav') openFavoritesModal();
      if (open === 'bookings') openBookingsModal();
    };
  
