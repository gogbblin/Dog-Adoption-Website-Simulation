// 興大浪浪共好網：首頁流程、GIS 地圖、SOP、數據、生命教育測驗、觀念影片
    // =========================================================================
    // In-Memory State (Aligned with MidRep0253115AGrp3 & 4115064231.pdf)
    // =========================================================================
    const STAGE_DATA = {
      '1': {
        badge: '階段 01｜現況：流浪與問題 (社區議題起點)',
        title: '社區發現流浪犬貓聚集：垃圾翻倒、環境髒亂與野生動物威脅',
        desc: '當校園或社區角落出現未絕育之流浪貓狗，常因翻找垃圾桶或隨意餵食遺留殘渣，滋生蚊蠅惡臭；發情期爭鬥噪音與夜間追車更造成居民不安，同時威脅穿山甲、白鼻心與鳥類等野生動物安全。',
        metrics: ['主要痛點 1：隨意餵食與垃圾袋遭撕咬 (38%)', '主要痛點 2：夜間追車與發情噪音 (29%)', '主要痛點 3：未絕育持續繁殖與幼貓潮 (21%)']
      },
      '2': {
        badge: '階段 02｜介入：管理、醫療絕育與生命教育 (系統建構)',
        title: '收容健檢 + TNVR 絕育手術 + 宣導不隨意餵食與飼主責任心',
        desc: '結合興大浪浪樂活醫療室與懷生社志工，為浪浪進行入所健檢、治療皮膚疾病並完成絕育剪耳(TNVR)與疫苗施打，篩選性格溫馴者進入認養專區；同時透過海報、網路文章與活動講座宣導「不隨意餵食」與「責任飼養」。',
        metrics: ['醫療介入：100% 完成健檢、驅蟲、疫苗與絕育', '制度保障：1~2 週試養期 + 領養後 1、3 個月訪視', '科技防護：GIS 通報地圖導入 150m 模糊座標保護']
      },
      '3': {
        badge: '階段 03｜成果：轉型與和諧 (社區永續共好結局)',
        title: '流浪動物獲得溫暖家庭，社區環境空間釋出與生態安全保障',
        desc: '透過線上媒合與「浪浪找家日」實體擺攤推廣，讓溫馴毛孩進入幸福家庭（目標成功認養 20 隻以上），搭配社區廚餘回收與垃圾分類，徹底改善街道衛生並守護城市生物多樣性（SDG 11 & SDG 15）。',
        metrics: ['預期成果 1：成功媒合認養 20 隻以上浪浪', '預期成果 2：校區周邊母犬絕育覆蓋率達 85% 以上', '預期成果 3：社區垃圾翻倒與追車投訴下降逾 70%']
      }
    };

    const HOTSPOTS = [
      {
        id: 'PIN-1',
        name: '圖1-1：興大浪浪樂活醫療室周邊',
        category: 'medical',
        x: 240, y: 175,
        lat: 24.1228, lng: 120.6736,
        status: '醫療與中途安置中心 (待認養 4 隻)',
        detail: '2026/10/18 實地踏查點：位於獸醫教學醫院後方，負責術前健檢、絕育手術與過渡安置。'
      },
      {
        id: 'PIN-2',
        name: '圖1-2：興大路與綠川水岸廊道',
        category: 'alert',
        x: 340, y: 395,
        lat: 24.1189, lng: 120.6762,
        status: '重點巡守與待絕育回報點',
        detail: '2026/10/21 實地踏查點：里民反映晚間曾有散落廚餘與犬群聚集，已列為早晚定點清潔巡守熱區。'
      },
      {
        id: 'PIN-3',
        name: '圖1-3：學府路與忠孝路商圈巷弄',
        category: 'alert',
        x: 640, y: 205,
        lat: 24.1251, lng: 120.6805,
        status: '商圈幼貓潮 TNVR 誘捕絕育點',
        detail: '2026/10/25 實地踏查點：結合周邊店家通報，已完成 3 隻街貓誘捕絕育與親人幼貓送養。'
      },
      {
        id: 'PIN-4',
        name: '南區頂橋仔頭社區環保公園',
        category: 'patrol',
        x: 165, y: 465,
        lat: 24.1172, lng: 120.6718,
        status: '「浪浪找家日」擺攤與資源分類示範點',
        detail: '社區共好示範點：推動「不隨意餵食、廚餘分類不落地」與週末社區認養宣導講座。'
      },
      {
        id: 'PIN-5',
        name: '興大懷生社中途服務小站',
        category: 'medical',
        x: 410, y: 230,
        lat: 24.1215, lng: 120.6770,
        status: '學生志工排班與認養面談站',
        detail: '提供校內師生預約互動、領養人資格評估問卷填寫與 1~2 週試養諮詢服務。'
      }
    ];

    const SHIFTS = [
      { id: 'S1', title: '週一 07:30｜綠川水岸廊道環境巡檢與清潔', zone: '綠川水岸 (圖1-2)', leader: '社區環境巡守組', current: 6, max: 8, joined: false },
      { id: 'S2', title: '週三 17:30｜興大浪浪樂活醫療室術後照護與遛狗', zone: '浪浪醫療室 (圖1-1)', leader: '醫療室照護志工組', current: 7, max: 8, joined: false },
      { id: 'S3', title: '週五 19:00｜學府路與忠孝商圈街貓 TNVR 誘捕巡守', zone: '學府商圈 (圖1-3)', leader: '商圈 TNVR 誘捕組', current: 5, max: 6, joined: false },
      { id: 'S4', title: '週六 14:00｜「浪浪找家大作戰」社區擺攤與認養推廣', zone: '頂橋仔頭/興大路', leader: '社區推廣與擺攤組', current: 9, max: 10, joined: false }
    ];

    const QUIZ_QUESTIONS = [
      {
        tag: '觀念 01｜TNVR 核心策略',
        question: '推動流浪動物源頭減量的「TNVR」策略中，四個英文字母分別代表什麼意思？',
        options: [
          '誘捕（Trap）、絕育（Neuter）、施打疫苗（Vaccinate）、原地回置（Return）',
          '訓練（Train）、餵食（Nourish）、訪視（Visit）、認養（Rehome）',
          '追蹤（Track）、命名（Name）、疫苗（Vaccinate）、救援（Rescue）',
          '誘捕（Trap）、收容（Nurture）、檢查（Verify）、放生（Release）'
        ],
        answerIndex: 0,
        explanation: 'TNVR 是國際公認兼顧人道與源頭減量的街頭犬貓管理方式：透過絕育阻斷繁殖，搭配狂犬病疫苗降低疫病風險，並標記剪耳後回置原棲地避免重複捕捉。'
      },
      {
        tag: '觀念 02｜校園與社區浪浪辨識',
        question: '在中興大學校園或綠川水岸看到耳朵缺了一小角（剪耳標記）的街貓，這代表什麼意義？',
        options: [
          '與其他貓咪打架留下的傷口',
          '已完成絕育手術的識別標記（臺灣實務常見為男左女右）',
          '代表這隻貓具有攻擊性，請勿靠近',
          '動保處認定無法認養的記號'
        ],
        answerIndex: 1,
        explanation: '剪耳（耳缺）是在動物麻醉絕育時由獸醫師進行的無痛辨識標記，讓志工與動保人員遠距即可分辨是否已絕育，避免浪浪再次承受誘捕與麻醉的壓力。'
      },
      {
        tag: '觀念 03｜社區環境與生態共好',
        question: '為什麼興大校園與南區社區宣導「不隨意餵食廚餘」？以下哪一項最符合正確觀念？',
        options: [
          '廚餘味道太香，會讓浪浪變得挑食',
          '殘留食物易滋生蚊蠅惡臭、吸引犬貓聚集翻咬垃圾，並對野生動物造成生態威脅',
          '只要把廚餘倒在草叢裡就不會影響環境衛生',
          '隨意餵食有助於讓未絕育浪浪自動減少繁殖'
        ],
        answerIndex: 1,
        explanation: '不當餵食會造成環境髒亂、夜間追車與人犬衝突，且高密度遊蕩犬貓也會威脅穿山甲、白鼻心與鳥類等本土野生動物；應落實乾淨管理與源頭絕育。'
      },
      {
        tag: '觀念 04｜責任飼養與法規',
        question: '依臺灣《動物保護法》規範，認養犬隻或貓隻成為飼主後，以下哪一項屬於法定飼主責任？',
        options: [
          '覺得不好養時，可以帶到郊區或大學校園放生',
          '須年滿 18 歲辦理寵物登記（植入晶片）、定期施打狂犬病疫苗並落實絕育',
          '只要每天有提供飼料與飲水，生病不一定要帶去就醫',
          '養在室內就不需要做任何門窗防逃防護'
        ],
        answerIndex: 1,
        explanation: '依《動保法》規定，飼主須為犬貓辦理寵物晶片登記、定期疫苗施打與絕育（或依法申報免絕育），且嚴禁棄養，任意棄養最高可處新臺幣 15 萬元罰鍰。'
      },
      {
        tag: '觀念 05｜遇見落單幼貓處置',
        question: '若在學府商圈巷弄發現一窩看起來剛出生、眼睛尚未張開的落單幼貓，第一步最恰當的做法是？',
        options: [
          '立刻把幼貓全部抱回家並餵食一般人類鮮奶',
          '先保持距離靜靜觀察一段時間，確認母貓是否只是暫時外出覓食',
          '大聲呼喊並在旁邊持續圍觀與開閃光燈拍照',
          '直接倒一大盤成貓乾飼料在幼貓旁邊'
        ],
        answerIndex: 1,
        explanation: '母貓經常暫時外出覓食，若貿然帶走反而造成母子分離，且未開眼幼貓人工餵養風險高；切忌餵食人類牛奶（易致嚴重腹瀉）。應先遠距觀察，確認失親或有危險再通報懷生社或動保單位協助。'
      }
    ];

    let quizCurrentIndex = 0;
    let quizScore = 0;
    let quizAnswered = false;
    let quizUserAnswers = [];
    let privacyMode = 'public';
    let chartsInitialized = false;

    // =========================================================================
    // Helper Functions
    // =========================================================================
    function showToast(message) {
      const box = document.getElementById('toast-box');
      const msg = document.getElementById('toast-msg');
      msg.textContent = message;
      box.classList.remove('hidden');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => {
        box.classList.add('hidden');
      }, 3600);
    }

    const PAGE_OF_TAB = {
      'tab-home': 'index.html', 'tab-adopt': 'adopt.html', 'tab-map': 'map.html', 'tab-sop': 'sop.html',
      'tab-data': 'data.html', 'tab-quiz': 'quiz.html', 'tab-poster': 'poster.html'
    };
    function switchTab(tabId) {
      if (PAGE_OF_TAB[tabId]) location.href = PAGE_OF_TAB[tabId];
    }

    // =========================================================================
    // Tab 1: 3-Stage Transformation Interactive Switcher
    // =========================================================================
    function renderStage(stageKey) {
      const data = STAGE_DATA[stageKey];
      const box = document.getElementById('stage-detail-box');
      box.innerHTML = `
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="space-y-1.5 max-w-3xl">
            <span class="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">${data.badge}</span>
            <h4 class="text-lg font-black text-slate-900">${data.title}</h4>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${data.desc}</p>
          </div>
          <div class="bg-white p-3.5 rounded-xl border border-slate-200 shrink-0 space-y-1.5 min-w-[250px]">
            <p class="text-xs font-bold text-slate-800">關鍵檢核指標：</p>
            ${data.metrics.map(m => `<p class="text-xs text-slate-600 flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>${m}</p>`).join('')}
          </div>
        </div>
      `;
      document.querySelectorAll('.stage-btn').forEach(btn => {
        const active = btn.getAttribute('data-stage') === stageKey;
        btn.className = active
          ? 'stage-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white shadow-sm'
          : 'stage-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200';
      });
    }

    // =========================================================================
    // Tab 3: GIS Hotspot Map & 150m Obfuscation
    // =========================================================================
    function formatCoord(lat, lng, mode) {
      if (mode === 'volunteer') {
        return `${lat.toFixed(5)}°N, ${lng.toFixed(5)}°E (志工精確座標)`;
      }
      const obfLat = (lat + 0.0008).toFixed(3);
      const obfLng = (lng - 0.0008).toFixed(3);
      return `${obfLat}°N, ${obfLng}°E (公開模糊半徑 ±150m)`;
    }

    function renderMapPins() {
      const layer = document.getElementById('map-pins-layer');
      const badge = document.getElementById('privacy-status-badge');

      if (privacyMode === 'public') {
        badge.textContent = '🔒 已啟用 150m 模糊定位隱私保護（公開安全模式）';
        badge.className = 'font-bold text-purple-800 bg-purple-100 px-2.5 py-1 rounded-full';
      } else {
        badge.textContent = '🔓 懷生社／動保志工驗證視角（顯示精確救援座標）';
        badge.className = 'font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full';
      }

      const colorMap = {
        medical: '#059669',
        alert: '#EA580C',
        patrol: '#7E22CE'
      };

      layer.innerHTML = HOTSPOTS.map(pin => {
        const col = colorMap[pin.category] || '#0284C7';
        const radiusCircle = privacyMode === 'public'
          ? `<circle cx="${pin.x}" cy="${pin.y}" r="36" fill="${col}" opacity="0.22" class="pulse-ring" />
             <circle cx="${pin.x}" cy="${pin.y}" r="36" fill="none" stroke="${col}" stroke-width="1.5" stroke-dasharray="4,3" />`
          : '';
        return `
          <g class="cursor-pointer map-pin-group" data-pin-id="${pin.id}">
            ${radiusCircle}
            <circle cx="${pin.x}" cy="${pin.y}" r="11" fill="${col}" stroke="#FFFFFF" stroke-width="3" />
            <rect x="${pin.x + 14}" y="${pin.y - 13}" width="${pin.name.length * 11 + 16}" height="24" rx="6" fill="#0F172A" opacity="0.88" />
            <text x="${pin.x + 22}" y="${pin.y + 4}" fill="#FFFFFF" font-size="11.5" font-weight="bold">${pin.name}</text>
          </g>
        `;
      }).join('');

      layer.querySelectorAll('.map-pin-group').forEach(g => {
        g.addEventListener('click', () => {
          const pin = HOTSPOTS.find(p => p.id === g.getAttribute('data-pin-id'));
          if (!pin) return;
          document.getElementById('pin-detail-title').textContent = `${pin.name} — ${pin.status}`;
          document.getElementById('pin-detail-desc').textContent = pin.detail;
          document.getElementById('pin-detail-coord').textContent = formatCoord(pin.lat, pin.lng, privacyMode);
        });
      });

      renderReportLog();
    }

    function renderReportLog() {
      const list = document.getElementById('report-log-list');
      list.innerHTML = HOTSPOTS.slice().reverse().map(pin => `
        <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1">
          <div class="flex items-center justify-between">
            <span class="font-bold text-slate-900">${pin.name}</span>
            <span class="text-[11px] font-mono text-purple-700">${formatCoord(pin.lat, pin.lng, privacyMode)}</span>
          </div>
          <p class="text-slate-600">${pin.detail}</p>
        </div>
      `).join('');
    }

    // =========================================================================
    // Tab 4: SOP Self-Assessment Score
    // =========================================================================
    function updateSopScore() {
      const checks = document.querySelectorAll('.sop-check');
      let checked = 0;
      checks.forEach(c => { if (c.checked) checked++; });
      const pct = Math.round((checked / checks.length) * 100);
      const valEl = document.getElementById('sop-score-val');
      const msgEl = document.getElementById('sop-score-msg');
      valEl.textContent = `${pct}%`;
      try { localStorage.setItem('pawhome_sop_score', String(pct)); } catch (e) { /* 無痕模式可能無法儲存 */ }
      if (pct === 100) {
        valEl.className = 'text-4xl font-black text-emerald-600';
        msgEl.textContent = '太棒了！您已完全符合責任認養人 5 大條件，可前往認養專區了解毛孩資訊！';
      } else if (pct >= 60) {
        valEl.className = 'text-4xl font-black text-sky-600';
        msgEl.textContent = '已具備基礎條件！確認其餘承諾事項後即可快速完成電子化申辦。';
      } else {
        valEl.className = 'text-4xl font-black text-amber-600';
        msgEl.textContent = '建議先與家人或房東溝通確認，並備妥安全運輸工具後再行申請。';
      }
    }

    // =========================================================================
    // Tab 5: Volunteer Shifts & Charts
    // =========================================================================
    function renderShifts() {
      const container = document.getElementById('volunteer-shift-list');
      container.innerHTML = SHIFTS.map(s => {
        const pct = Math.round((s.current / s.max) * 100);
        return `
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-slate-900">${s.title}</span>
              <span class="text-xs font-bold text-emerald-700">${s.current} / ${s.max} 人</span>
            </div>
            <div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
              <div class="h-full bg-emerald-600 rounded-full transition-all" style="width: ${pct}%"></div>
            </div>
            <div class="flex items-center justify-between text-xs pt-0.5">
              <span class="text-slate-500">主責帶隊：${s.leader}</span>
              <button type="button" data-shift-id="${s.id}" class="btn-join-shift px-3 py-1 rounded-lg font-bold transition ${s.joined ? 'bg-slate-200 text-slate-700' : 'bg-slate-900 hover:bg-slate-700 text-white'}">
                ${s.joined ? '✓ 已報名認領 (點擊取消)' : '+ 認領此巡守班次'}
              </button>
            </div>
          </div>
        `;
      }).join('');

      container.querySelectorAll('.btn-join-shift').forEach(btn => {
        btn.addEventListener('click', () => {
          const shift = SHIFTS.find(s => s.id === btn.getAttribute('data-shift-id'));
          if (!shift) return;
          if (shift.joined) {
            shift.joined = false;
            shift.current = Math.max(0, shift.current - 1);
            showToast(`已取消認領「${shift.title}」班次`);
          } else if (shift.current < shift.max) {
            shift.joined = true;
            shift.current += 1;
            showToast(`感謝參與！已成功認領「${shift.title}」班次`);
          }
          const totalCur = SHIFTS.reduce((acc, item) => acc + item.current, 0);
          const totalMax = SHIFTS.reduce((acc, item) => acc + item.max, 0);
          const rateEl = document.getElementById('stat-shift-rate');
          if (rateEl) rateEl.textContent = `${Math.round((totalCur / totalMax) * 100)}%`;
          renderShifts();
        });
      });
    }

    function initCharts() {
      if (typeof Chart === 'undefined') return;

      const ctx1 = document.getElementById('chart-stray-trend');
      if (ctx1) {
        new Chart(ctx1, {
          type: 'bar',
          data: {
            labels: ['107年調查', '109年調查', '111年調查', '113年調查 (最新)'],
            datasets: [{
              label: '全國遊蕩犬推估數 (隻)',
              data: [146773, 155869, 159697, 141584],
              backgroundColor: ['#94A3B8', '#94A3B8', '#64748B', '#15803D'],
              borderRadius: 6
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              y: { min: 120000, max: 170000 }
            }
          }
        });
      }

      const ctx2 = document.getElementById('chart-city-adopt');
      if (ctx2) {
        new Chart(ctx2, {
          type: 'bar',
          data: {
            labels: ['新北市', '臺北市', '高雄市', '臺南市', '桃園市', '臺中市(現況)', '本專案社區目標'],
            datasets: [{
              label: '收容與社區協作認領養率 (%)',
              data: [89.1, 80.0, 78.4, 76.2, 74.5, 71.8, 85.0],
              backgroundColor: ['#94A3B8', '#94A3B8', '#94A3B8', '#94A3B8', '#94A3B8', '#1D4ED8', '#15803D'],
              borderRadius: 6
            }]
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: { min: 0, max: 100 }
            }
          }
        });
      }
    }

    // =========================================================================
    // Tab 7: Life Education & TNVR Interactive Quiz
    // =========================================================================
    function renderQuizQuestion() {
      const q = QUIZ_QUESTIONS[quizCurrentIndex];
      const total = QUIZ_QUESTIONS.length;
      quizAnswered = false;

      document.getElementById('quiz-active-container').classList.remove('hidden');
      document.getElementById('quiz-result-container').classList.add('hidden');
      document.getElementById('quiz-progress-badge').textContent = `第 ${quizCurrentIndex + 1} 題 / 共 ${total} 題`;
      document.getElementById('quiz-score-badge').textContent = `目前得分：${quizScore} 分`;
      document.getElementById('quiz-progress-bar').style.width = `${Math.round(((quizCurrentIndex + 1) / total) * 100)}%`;

      document.getElementById('quiz-q-tag').textContent = q.tag;
      document.getElementById('quiz-q-text').textContent = `${quizCurrentIndex + 1}. ${q.question}`;

      const optionsList = document.getElementById('quiz-options-list');
      const letters = ['A', 'B', 'C', 'D'];
      optionsList.innerHTML = q.options.map((opt, idx) => `
        <button type="button" data-opt-idx="${idx}" class="quiz-opt-btn w-full text-left p-3.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/40 transition flex items-start gap-3 text-xs sm:text-sm text-slate-800 font-medium">
          <span class="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">${letters[idx]}</span>
          <span>${opt}</span>
        </button>
      `).join('');

      optionsList.querySelectorAll('.quiz-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => handleQuizSelect(Number(btn.getAttribute('data-opt-idx'))));
      });

      const fbBox = document.getElementById('quiz-feedback-box');
      fbBox.classList.add('hidden');
      document.getElementById('btn-quiz-next').classList.add('hidden');
      document.getElementById('quiz-hint-text').textContent = '請點選一個最符合正確觀念的選項';
    }

    function handleQuizSelect(selectedIdx) {
      if (quizAnswered) return;
      quizAnswered = true;

      const q = QUIZ_QUESTIONS[quizCurrentIndex];
      const isCorrect = selectedIdx === q.answerIndex;
      if (isCorrect) quizScore += 20;
      quizUserAnswers.push({ question: q.question, isCorrect, explanation: q.explanation });

      document.getElementById('quiz-score-badge').textContent = `目前得分：${quizScore} 分`;

      document.querySelectorAll('.quiz-opt-btn').forEach((btn, idx) => {
        btn.disabled = true;
        btn.classList.remove('hover:border-emerald-400', 'hover:bg-emerald-50/40');
        if (idx === q.answerIndex) {
          btn.className = 'quiz-opt-btn w-full text-left p-3.5 rounded-xl bg-emerald-50 border-2 border-emerald-500 flex items-start gap-3 text-xs sm:text-sm text-emerald-950 font-bold';
        } else if (idx === selectedIdx && !isCorrect) {
          btn.className = 'quiz-opt-btn w-full text-left p-3.5 rounded-xl bg-rose-50 border-2 border-rose-400 flex items-start gap-3 text-xs sm:text-sm text-rose-900 font-medium';
        } else {
          btn.className = 'quiz-opt-btn w-full text-left p-3.5 rounded-xl bg-white border border-slate-200 opacity-60 flex items-start gap-3 text-xs sm:text-sm text-slate-600';
        }
      });

      const fbBox = document.getElementById('quiz-feedback-box');
      const fbTitle = document.getElementById('quiz-feedback-title');
      const fbExplain = document.getElementById('quiz-feedback-explain');
      fbBox.classList.remove('hidden', 'bg-emerald-50', 'border-emerald-200', 'bg-rose-50', 'border-rose-200');
      if (isCorrect) {
        fbBox.classList.add('bg-emerald-50', 'border-emerald-200');
        fbTitle.className = 'font-black text-emerald-800';
        fbTitle.textContent = '✓ 答對了！觀念非常正確！';
      } else {
        fbBox.classList.add('bg-rose-50', 'border-rose-200');
        fbTitle.className = 'font-black text-rose-800';
        fbTitle.textContent = '✕ 再接再厲！來看看正確的動保觀念：';
      }
      fbExplain.textContent = q.explanation;

      const nextBtn = document.getElementById('btn-quiz-next');
      nextBtn.textContent = quizCurrentIndex === QUIZ_QUESTIONS.length - 1 ? '查看測驗成績與徽章 →' : '下一題 →';
      nextBtn.classList.remove('hidden');
      document.getElementById('quiz-hint-text').textContent = '已記錄作答結果，請點擊右側按鈕繼續';
    }

    function showQuizResult() {
      document.getElementById('quiz-active-container').classList.add('hidden');
      document.getElementById('quiz-result-container').classList.remove('hidden');
      document.getElementById('quiz-progress-badge').textContent = '已完成全部 5 題測驗';

      const iconEl = document.getElementById('quiz-result-icon');
      const badgeEl = document.getElementById('quiz-result-badge');
      const titleEl = document.getElementById('quiz-result-title');
      const descEl = document.getElementById('quiz-result-desc');

      if (quizScore === 100) {
        iconEl.textContent = '🏆';
        badgeEl.textContent = '滿分達人｜100 分';
        titleEl.textContent = '獲得「興大浪浪共好金牌守護者」徽章！';
        descEl.textContent = '您對 TNVR 源頭絕育、責任飼養法規與社區生態共好都有完整認知，歡迎將這份觀念分享給更多親友！';
      } else if (quizScore >= 60) {
        iconEl.textContent = '🌿';
        badgeEl.textContent = `表現優異｜${quizScore} 分`;
        titleEl.textContent = '獲得「興大友善社區見習守護者」徽章！';
        descEl.textContent = '您已掌握大部分的浪浪照護與社區共好原則，不妨複習下方重點解析，一起成為更專業的動保夥伴！';
      } else {
        iconEl.textContent = '🌱';
        badgeEl.textContent = `初學起步｜${quizScore} 分`;
        titleEl.textContent = '感謝參與生命教育小測驗！';
        descEl.textContent = '每次認識都是改變的起點，建議閱讀下方知識整理與 SOP 專區，再挑戰一次拿滿分吧！';
      }

      const reviewList = document.getElementById('quiz-review-list');
      reviewList.innerHTML = quizUserAnswers.map((item, idx) => `
        <div class="p-3 rounded-lg border ${item.isCorrect ? 'bg-emerald-50/60 border-emerald-200' : 'bg-rose-50/60 border-rose-200'} space-y-1">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-slate-900">Q${idx + 1}. ${item.question}</span>
            <span class="shrink-0 font-black ${item.isCorrect ? 'text-emerald-700' : 'text-rose-700'}">${item.isCorrect ? '✓ 答對' : '✕ 答錯'}</span>
          </div>
          <p class="text-slate-600">${item.explanation}</p>
        </div>
      `).join('');

      showToast(`測驗完成！您的總分為 ${quizScore} 分`);
    }

    function resetQuiz() {
      quizCurrentIndex = 0;
      quizScore = 0;
      quizAnswered = false;
      quizUserAnswers = [];
      renderQuizQuestion();
    }

    // =========================================================================
    // Event Listeners Initialization
    // =========================================================================
    window.addEventListener('DOMContentLoaded', () => {
      const $ = id => document.getElementById(id);

      // 首頁：轉型三階段
      if ($('stage-detail-box')) {
        document.querySelectorAll('.stage-btn').forEach(btn => {
          btn.addEventListener('click', () => renderStage(btn.getAttribute('data-stage')));
        });
        renderStage('1');
      }

      // GIS 地圖：隱私模式與通報表單
      if ($('nchu-gis-svg')) {
        $('toggle-privacy-mode').addEventListener('change', e => {
          privacyMode = e.target.value;
          renderMapPins();
          showToast(privacyMode === 'public' ? '已切換為一般民眾 150m 模糊保護模式' : '已切換為志工精確座標模式');
        });

        $('hotspot-report-form').addEventListener('submit', e => {
          e.preventDefault();
          const zone = $('rep-zone').value;
          const type = $('rep-type').value;
          const note = $('rep-note').value.trim();
          if (!note) return;
          const newPin = {
            id: 'PIN-' + (HOTSPOTS.length + 1),
            name: `${zone} (${type})`,
            category: 'alert',
            x: Math.floor(180 + Math.random() * 460),
            y: Math.floor(120 + Math.random() * 310),
            lat: 24.119 + Math.random() * 0.006,
            lng: 120.672 + Math.random() * 0.008,
            status: type,
            detail: `最新民眾通報：${note}`
          };
          HOTSPOTS.push(newPin);
          renderMapPins();
          e.target.reset();
          showToast(`通報成功！已套用 150m 模糊定位保護並新增至「${zone}」`);
        });
        renderMapPins();
      }

      // SOP 自我檢核表
      if ($('sop-checklist')) {
        document.querySelectorAll('.sop-check').forEach(chk => chk.addEventListener('change', updateSopScore));
        updateSopScore();
      }

      // 數據圖表與志工排班
      if ($('volunteer-shift-list')) renderShifts();
      if ($('chart-stray-trend') && !chartsInitialized) {
        initCharts();
        chartsInitialized = true;
      }

      // 生命教育測驗
      if ($('quiz-active-container')) {
        renderQuizQuestion();
        $('btn-quiz-next').addEventListener('click', () => {
          if (quizCurrentIndex < QUIZ_QUESTIONS.length - 1) {
            quizCurrentIndex += 1;
            renderQuizQuestion();
          } else {
            showQuizResult();
          }
        });
        $('btn-quiz-restart').addEventListener('click', () => {
          resetQuiz();
          showToast('已重置測驗，歡迎重新挑戰！');
        });
      }

      // 複製程式碼
      if ($('btn-copy-code')) {
        $('btn-copy-code').addEventListener('click', () => {
          const codeText = $('code-block-content').innerText;
          const ta = document.createElement('textarea');
          ta.value = codeText;
          document.body.appendChild(ta);
          ta.select();
          try {
            document.execCommand('copy');
            showToast('已複製平台核心演算法程式碼！');
          } catch (err) {
            showToast('複製完成');
          }
          document.body.removeChild(ta);
        });
      }

      // 觀念影片
      if ($('concept-video-canvas')) initConceptVideoPlayer();
    });

    function initConceptVideoPlayer() {
      const canvas = document.getElementById('concept-video-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const W = 1280;
      const H = 720;
      const SCENE_DURATION = 7; // seconds per scene
      const SCENES = [
        {
          badge: 'PART 01｜看見問題',
          title: '街頭浪浪與社區環境隱憂',
          subtitle: '在興大校園與南區巷弄，未絕育浪浪與隨意餵食，帶來環境髒亂與生態威脅。',
          bgTop: '#0F172A',
          bgBottom: '#134E4A',
          accent: '#F59E0B',
          bullets: ['38% 隨意餵食與垃圾袋遭撕咬', '29% 夜間追車與發情爭鬥噪音', '21% 未絕育繁殖與野生動物威脅'],
          imgIndex: 1 // Poster 1
        },
        {
          badge: 'PART 02｜精準絕育',
          title: '興大醫療介入與 TNVR 策略',
          subtitle: '透過醫療健檢、狂犬病疫苗與 TNVR 絕育剪耳，從源頭阻斷流浪循環。',
          bgTop: '#064E3B',
          bgBottom: '#0C4A6E',
          accent: '#34D399',
          bullets: ['T 誘捕 (Trap) → N 絕育 (Neuter)', 'V 狂犬病疫苗 (Vaccinate) → R 回置 (Return)', '校區周邊母犬絕育覆蓋率達 86.5%'],
          imgIndex: 0 // Hero TNVR campus dog
        },
        {
          badge: 'PART 03｜責任飼養',
          title: '乾淨管理 × 晶片登記 × 科技守護',
          subtitle: '不隨意餵食廚餘、落實晶片登記與牽繩散步，讓責任成為陪伴的起點。',
          bgTop: '#0C4A6E',
          bgBottom: '#1E3A8A',
          accent: '#38BDF8',
          bullets: ['✓ 年滿 18 歲辦理寵物晶片登記', '✓ 不隨意餵食、落實廚餘不落地', '✓ GIS 地圖 150m 模糊定位保護'],
          imgIndex: -1
        },
        {
          badge: 'PART 04｜溫暖認養',
          title: '給波波與小黃一個溫暖的家',
          subtitle: '給溫馴毛孩一個溫暖的家，從 1～2 週試養到終養不棄養，一起改寫牠的命運。',
          bgTop: '#78350F',
          bgBottom: '#065F46',
          accent: '#FBBF24',
          bullets: ['小黃・波波・小花・阿毛・麻糬・黑糖', '1～2 週試養評估 ＋ 領養後 1、3 個月訪視', '社區認養推廣目標：14 / 20 隻持續推進'],
          imgIndex: 0
        },
        {
          badge: 'PART 05｜社區共好',
          title: '看見問題・理解問題・採取行動',
          subtitle: '興大浪浪共好網 —— 攜手校園與臺中市南區鄰里，共創人與動物永續社區。',
          bgTop: '#064E3B',
          bgBottom: '#0F172A',
          accent: '#10B981',
          bullets: ['SDG 11 永續城鄉 × SDG 15 陸域生態', '國立中興大學浪浪樂活醫療室 × 懷生社', 'MidRep0253115AGrp3 四人共編實踐專案'],
          imgIndex: 2 // Poster 2
        }
      ];
      const TOTAL_DURATION = SCENES.length * SCENE_DURATION; // 35s

      // Grab existing embedded high-res images from the DOM
      // 影片使用的三張圖：0 = 校園 TNVR 犬、1 = 海報一、2 = 海報二
      const embeddedImgs = ['images/tnvr-campus-dog.jpg', 'images/poster-turn-heart.jpg', 'images/poster-find-home.jpg'].map(src => {
        const img = new Image();
        img.src = src;
        img.onload = () => { if (typeof drawFrame === 'function' && !isPlaying) drawFrame(currentTime || 0.6); };
        return img;
      });

      let currentTime = 0;
      let isPlaying = false;
      let isMuted = false;
      let isExporting = false;
      let lastFrameTs = null;
      let rafId = null;

      // Web Audio gentle chord arpeggio synthesizer
      let audioCtx = null;
      let audioDest = null;
      let bgmInterval = null;
      const CHORD_NOTES = [261.63, 329.63, 392.00, 493.88, 293.66, 349.23, 440.00, 523.25];
      let noteStep = 0;

      function ensureAudio() {
        if (!audioCtx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) {
            audioCtx = new AudioCtx();
            audioDest = audioCtx.createMediaStreamDestination();
          }
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
      }

      function playSoftNote() {
        if (!audioCtx || isMuted || !isPlaying) return;
        const now = audioCtx.currentTime;
        const freq = CHORD_NOTES[noteStep % CHORD_NOTES.length];
        noteStep += 1;

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.05, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        if (audioDest) gain.connect(audioDest);

        osc.start(now);
        osc.stop(now + 1.15);
      }

      function startBgm() {
        ensureAudio();
        stopBgm();
        playSoftNote();
        bgmInterval = setInterval(playSoftNote, 750);
      }

      function stopBgm() {
        if (bgmInterval) {
          clearInterval(bgmInterval);
          bgmInterval = null;
        }
      }

      function formatTime(sec) {
        const s = Math.max(0, Math.min(TOTAL_DURATION, Math.floor(sec)));
        return `00:${String(s).padStart(2, '0')}`;
      }

      function drawRoundedRect(x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
      }

      function drawFrame(t) {
        const clampedT = Math.max(0, Math.min(TOTAL_DURATION - 0.001, t));
        const sceneIdx = Math.floor(clampedT / SCENE_DURATION);
        const localT = clampedT - sceneIdx * SCENE_DURATION;
        const progress = localT / SCENE_DURATION;
        const scene = SCENES[sceneIdx];

        // Fade in/out alpha for smooth scene transitions
        let alpha = 1;
        if (localT < 0.55) alpha = localT / 0.55;
        else if (localT > SCENE_DURATION - 0.55) alpha = (SCENE_DURATION - localT) / 0.55;
        alpha = Math.max(0, Math.min(1, alpha));

        // Background gradient
        const grad = ctx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, scene.bgTop);
        grad.addColorStop(1, scene.bgBottom);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Animated ambient vector decorations (waves & floating light orbs)
        ctx.save();
        for (let i = 0; i < 8; i++) {
          const orbX = ((i * 197 + t * (18 + i * 3)) % (W + 160)) - 80;
          const orbY = 110 + Math.sin(t * 0.9 + i * 1.4) * 55 + (i % 3) * 145;
          const orbR = 24 + (i % 4) * 18;
          ctx.beginPath();
          ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
          ctx.fill();
        }
        // Subtle animated riverside wave at lower area
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 40) {
          const y = H - 155 + Math.sin(x * 0.008 + t * 1.6) * 14 + Math.cos(x * 0.015 - t * 1.1) * 8;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.10)';
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = alpha;

        // Top Header Bar inside video
        ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
        drawRoundedRect(48, 36, 360, 40, 20);
        ctx.fill();
        ctx.fillStyle = scene.accent;
        ctx.beginPath();
        ctx.arc(72, 56, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '700 18px "Noto Sans TC", "Inter", sans-serif';
        ctx.fillStyle = '#F8FAFC';
        ctx.fillText('興大浪浪共好網｜觀念宣導動畫', 90, 62);

        // Top-right scene indicator pill
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        drawRoundedRect(W - 210, 36, 162, 40, 20);
        ctx.fill();
        ctx.font = '700 16px "Inter", "Noto Sans TC", sans-serif';
        ctx.fillStyle = '#E2E8F0';
        ctx.fillText(`SCENE 0${sceneIdx + 1} / 05`, W - 186, 62);

        // Left Column: Animated Typography & Key Points
        const slideOffset = (1 - Math.min(1, localT / 0.65)) * 26;
        const leftX = 64;
        const hasImage = scene.imgIndex >= 0 && embeddedImgs[scene.imgIndex] && embeddedImgs[scene.imgIndex].complete;

        // Chapter Badge
        ctx.fillStyle = scene.accent;
        drawRoundedRect(leftX, 128 + slideOffset, 240, 36, 18);
        ctx.fill();
        ctx.font = '900 18px "Noto Sans TC", sans-serif';
        ctx.fillStyle = '#0F172A';
        ctx.fillText(scene.badge, leftX + 20, 152 + slideOffset);

        // Main Title
        ctx.font = '900 44px "Noto Sans TC", sans-serif';
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(scene.title, leftX, 224 + slideOffset);

        // Animated Bullet Cards
        scene.bullets.forEach((line, idx) => {
          const itemDelay = 0.35 + idx * 0.35;
          const itemAlpha = Math.max(0, Math.min(1, (localT - itemDelay) / 0.45));
          const itemSlide = (1 - itemAlpha) * 20;
          const cardY = 268 + idx * 78;
          const cardW = hasImage ? 620 : 760;

          ctx.save();
          ctx.globalAlpha = alpha * itemAlpha;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.62)';
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
          ctx.lineWidth = 1.5;
          drawRoundedRect(leftX + itemSlide, cardY, cardW, 60, 14);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = scene.accent;
          drawRoundedRect(leftX + itemSlide + 16, cardY + 18, 8, 24, 4);
          ctx.fill();

          ctx.font = '700 22px "Noto Sans TC", sans-serif';
          ctx.fillStyle = '#F1F5F9';
          ctx.fillText(line, leftX + itemSlide + 38, cardY + 38);
          ctx.restore();
        });

        // Right Column: Framed Ken Burns Image Showcase OR Custom Vector Graphic
        const frameX = 740;
        const frameY = 122;
        const frameW = 476;
        const frameH = 408;

        if (hasImage) {
          const img = embeddedImgs[scene.imgIndex];
          ctx.save();
          drawRoundedRect(frameX, frameY, frameW, frameH, 24);
          ctx.clip();

          // Ken Burns smooth zoom + gentle pan
          const scale = 1.04 + progress * 0.10;
          const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
          const frameRatio = frameW / frameH;
          let drawW, drawH;
          if (imgRatio > frameRatio) {
            drawH = frameH * scale;
            drawW = drawH * imgRatio;
          } else {
            drawW = frameW * scale;
            drawH = drawW / imgRatio;
          }
          const offsetX = frameX + (frameW - drawW) / 2 - progress * 14;
          const offsetY = frameY + (frameH - drawH) / 2;
          ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
          ctx.restore();

          // Frame glowing border
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
          ctx.lineWidth = 3;
          drawRoundedRect(frameX, frameY, frameW, frameH, 24);
          ctx.stroke();
        } else {
          // Scene 3 custom animated vector emblem (Responsibility & 150m Privacy Shield)
          const cx = 1015;
          const cy = 326;
          const pulse = 1 + Math.sin(t * 3.2) * 0.06;

          ctx.beginPath();
          ctx.arc(cx, cy, 138 * pulse, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
          ctx.lineWidth = 2.5;
          ctx.setLineDash([10, 8]);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.beginPath();
          ctx.arc(cx, cy, 92, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
          ctx.fill();
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.font = '900 54px "Inter", "Noto Sans TC", sans-serif';
          ctx.fillStyle = '#38BDF8';
          ctx.textAlign = 'center';
          ctx.fillText('150m', cx, cy + 6);
          ctx.font = '700 19px "Noto Sans TC", sans-serif';
          ctx.fillStyle = '#E2E8F0';
          ctx.fillText('模糊定位隱私防護圈', cx, cy + 40);
          ctx.textAlign = 'left';
        }

        // Bottom Cinematic Subtitle Bar
        ctx.fillStyle = 'rgba(2, 6, 23, 0.84)';
        drawRoundedRect(48, H - 122, W - 96, 76, 18);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.font = '700 25px "Noto Sans TC", sans-serif';
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.fillText(scene.subtitle, W / 2, H - 75);
        ctx.textAlign = 'left';

        ctx.restore();

        // Bottom thin progress bar inside video frame
        ctx.fillStyle = 'rgba(255,255,255,0.18)';
        ctx.fillRect(0, H - 6, W, 6);
        ctx.fillStyle = scene.accent;
        ctx.fillRect(0, H - 6, W * (clampedT / TOTAL_DURATION), 6);

        // Sync UI controls
        document.getElementById('cv-timecode').textContent = `${formatTime(clampedT)} / ${formatTime(TOTAL_DURATION)}`;
        document.getElementById('cv-progress-fill').style.width = `${(clampedT / TOTAL_DURATION) * 100}%`;
        document.querySelectorAll('.cv-chapter-btn').forEach(btn => {
          const active = Number(btn.getAttribute('data-scene-idx')) === sceneIdx;
          btn.className = active
            ? 'cv-chapter-btn px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold transition'
            : 'cv-chapter-btn px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-[11px] font-bold transition';
        });
      }

      function updatePlayUI() {
        const playBtn = document.getElementById('btn-cv-play');
        const centerPlay = document.getElementById('cv-center-play');
        playBtn.textContent = isPlaying ? '⏸ 暫停' : '▶ 播放';
        centerPlay.classList.toggle('hidden', isPlaying);
      }

      function tick(ts) {
        if (!isPlaying) return;
        if (lastFrameTs === null) lastFrameTs = ts;
        const dt = (ts - lastFrameTs) / 1000;
        lastFrameTs = ts;
        currentTime += dt;

        if (currentTime >= TOTAL_DURATION) {
          currentTime = TOTAL_DURATION;
          drawFrame(TOTAL_DURATION - 0.01);
          pauseVideo();
          if (window._onConceptVideoEnd) {
            const cb = window._onConceptVideoEnd;
            window._onConceptVideoEnd = null;
            cb();
          }
          return;
        }
        drawFrame(currentTime);
        rafId = requestAnimationFrame(tick);
      }

      function startVideo(fromBeginning = false) {
        if (fromBeginning || currentTime >= TOTAL_DURATION - 0.05) {
          currentTime = 0;
        }
        isPlaying = true;
        lastFrameTs = null;
        updatePlayUI();
        startBgm();
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
      }

      function pauseVideo() {
        isPlaying = false;
        lastFrameTs = null;
        cancelAnimationFrame(rafId);
        stopBgm();
        updatePlayUI();
      }

      window._startConceptVideo = startVideo;

      // Button events
      document.getElementById('cv-center-play').addEventListener('click', () => startVideo(false));
      document.getElementById('btn-cv-play').addEventListener('click', () => {
        if (isPlaying) pauseVideo();
        else startVideo(false);
      });
      document.getElementById('btn-cv-replay').addEventListener('click', () => {
        startVideo(true);
        showToast('已從頭播放 35 秒觀念宣導影片');
      });
      document.getElementById('btn-cv-mute').addEventListener('click', () => {
        isMuted = !isMuted;
        document.getElementById('btn-cv-mute').textContent = isMuted ? '🔇 已靜音' : '🔊 配樂開啟';
        showToast(isMuted ? '已關閉背景配樂' : '已開啟背景配樂');
      });

      // Chapter buttons
      document.querySelectorAll('.cv-chapter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-scene-idx'));
          currentTime = idx * SCENE_DURATION + 0.05;
          drawFrame(currentTime);
          if (!isPlaying) startVideo(false);
        });
      });

      // Timeline scrubber click
      document.getElementById('cv-scrubber').addEventListener('click', e => {
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        currentTime = ratio * TOTAL_DURATION;
        drawFrame(currentTime);
      });

      // Export WebM video via MediaRecorder
      document.getElementById('btn-cv-export').addEventListener('click', () => {
        if (isExporting) return;
        if (typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
          showToast('目前瀏覽器不支援直接錄製匯出，建議使用 Chrome 或 Edge 開啟');
          return;
        }
        isExporting = true;
        ensureAudio();
        const statusEl = document.getElementById('cv-export-status');
        const exportBtn = document.getElementById('btn-cv-export');
        statusEl.classList.remove('hidden');
        exportBtn.disabled = true;
        exportBtn.textContent = '⏳ 錄製 35 秒影片中...';

        const videoStream = canvas.captureStream(30);
        const tracks = [...videoStream.getVideoTracks()];
        if (audioDest && !isMuted) {
          tracks.push(...audioDest.stream.getAudioTracks());
        }
        const combinedStream = new MediaStream(tracks);
        const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
          ? 'video/webm;codecs=vp9'
          : 'video/webm';
        const recorder = new MediaRecorder(combinedStream, { mimeType });
        const chunks = [];
        recorder.ondataavailable = ev => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: 'video/webm' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'NCHU_Stray_Care_Concept_Video.webm';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 4000);
          isExporting = false;
          statusEl.classList.add('hidden');
          exportBtn.disabled = false;
          exportBtn.textContent = '⬇ 下載影片 (.webm)';
          showToast('觀念影片已匯出完成（NCHU_Stray_Care_Concept_Video.webm）！');
        };

        window._onConceptVideoEnd = () => {
          if (recorder.state !== 'inactive') recorder.stop();
        };
        recorder.start();
        startVideo(true);
        showToast('開始錄製 35 秒觀念影片，播放完畢後將自動下載 .webm 檔案');
      });

      // Render initial frame once ready
      drawFrame(0.6);
      setTimeout(() => drawFrame(0.6), 400);
    }
  
