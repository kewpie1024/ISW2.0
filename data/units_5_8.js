// DSS10149 Introduction to Social Work — Units C5 to C8
// Strictly sourced from Lecture 14 revision.pdf (pp. 40–81) & vocabulary.pdf (pp. 4–7)

window.UNITS_5_8 = [
  // =========================================================================
  // C5: Assessment by using the Ecosystems Theory framework
  // =========================================================================
  {
    id: "C5",
    day: 2,
    pdfPage: 40,
    titleEn: "Assessment & Ecomap",
    titleZh: "生態系統評估與 Ecomap 繪製",
    subtitleEn: "Biopsychosocial Focal System, Concentric Ecomap & Five-Point Schema",
    subtitleZh: "微中宏三層同心圓、五點分析框架（Five-Point Schema）＋ 3 大個案步步教 ＋ 實戰繪圖室",
    icon: "🗺️",
    sections: [
      {
        id: "C5-S1",
        slideRef: "Slides 41–43 & Vocab §5 (p. 4)",
        titleEn: "1. Ecomap Structure & Five-Point Schema Foundations",
        titleZh: "一、Ecomap 三層架構與 Five-Point Schema 五點分析框架",
        blocks: [
          {
            type: "breakdown",
            titleEn: "Ecomap 3 Levels & Client-as-Focal-System Dimensions",
            titleZh: "Ecomap 微觀／中觀／宏觀三層 ＋ 案主五維度拆解",
            items: [
              {
                termEn: `<mark class="must-hl">Ecomap Three Concentric Levels</mark> (Slide 42 & Vocab §5)`,
                termZh: "Ecomap 三大層面（由內到外）",
                isMust: true,
                points: [
                  {
                    en: `<mark class="must-hl">Micro level</mark> (if client is the focal system): Biopsychosocial dimension + Cultural influence + Spiritual (if applicable).`,
                    zh: "微觀層面（Micro）：若案主為焦點系統，拆解生理、心理、社會（Biopsychosocial）、文化影響（Cultural）及靈性（Spiritual，如適用）。"
                  },
                  {
                    en: `<mark class="must-hl">Mezzo level</mark>: parties around the client (e.g., Family [parents & siblings], School [teachers & classmates], NGO & Stationed School Social Worker, Neighbors).`,
                    zh: "中觀層面（Mezzo）：案主身邊直接接觸的人與群體（家庭、學校師生、社福機構與駐校社工、鄰居等）。"
                  },
                  {
                    en: `<mark class="must-hl">Macro level</mark>: farther than the mezzo level, but also related (e.g., Health Care Systems [Hospital Authority, Department of Health], Education Bureau).`,
                    zh: "宏觀層面（Macro）：距離較遠但仍相關的制度與結構（醫療系統如醫管局／衛生署、教育局、福利政策等）。"
                  }
                ]
              },
              {
                termEn: `<mark class="must-hl">Five-Point Schema</mark> (Slide 43 & Vocab §5)`,
                termZh: "分析 Ecomap 與設計介入的 5 個問題（必背次序）",
                isMust: true,
                points: [
                  { en: `1st. <mark class="must-hl">Identify the focal system.</mark> (Remark: any systems can be identified as focal system depending on the assessment.)`, zh: "第 1 點：識別焦點系統（任何系統皆可視評估需要成為焦點系統）。" },
                  { en: `2nd. <mark class="must-hl">What’s happening inside the system?</mark> (Biological, Psychological [cognitive & emotional], Social, Cultural, Spiritual)`, zh: "第 2 點：系統內部發生什麼？（生理、心理［認知＋情緒］、社會、文化、靈性）。" },
                  { en: `3rd. <mark class="must-hl">What’s happening outside the system?</mark> (Analyse BOTH mezzo & macro level: 1. Current situation + 2. Resources; identify closed systems!)`, zh: "第 3 點：系統外部發生什麼？（必須同時寫出「1. 現況 Current situation」＋「2. 可用資源 Resources」，並指出缺乏互動回饋的封閉系統 closed systems）。" },
                  { en: `4th. <mark class="must-hl">How do the inside and outside connect?</mark> (by using the Generalist practice)`, zh: "第 4 點：內外如何連結？（運用通才社工實務 Generalist practice 促成跨系統溝通與服務）。" },
                  { en: `5th. <mark class="must-hl">How does the system move through time?</mark> (Set up Key Performance Indicators [KPIs] & review mechanism)`, zh: "第 5 點：系統如何隨時間演進？（訂立關鍵績效指標 KPI 及定期檢討機制）。" }
                ]
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C5-CP1",
            questionEn: "When answering Point 3 ('What's happening outside the system?') of the Five-Point Schema, what TWO essential elements must be analyzed for each outside system?",
            questionZh: "回答 Five-Point Schema 第 3 題「What's happening outside the system?」時，每個外部系統必須分析哪兩個元素？",
            options: [
              {
                labelEn: "1. Current situation (what is happening now) AND 2. Available resources (also noting closed systems lacking mutual feedback)",
                labelZh: "1. 現況（Current situation）＋ 2. 可用資源（Resources），並指出缺乏相互回饋的封閉系統"
              },
              {
                labelEn: "Only the client's biological diseases and emotional feelings",
                labelZh: "只寫案主的生理疾病與情緒感受（這是第 2 題內部情況！）"
              },
              {
                labelEn: "Only the social worker's personal opinions about the client's parents",
                labelZh: "只寫社工對家長的個人評價"
              }
            ],
            correctIndex: 0,
            explanationEn: "Vocabulary p. 4 bolds Point 3: 'analyse both mezzo and macro level: what is the current situation and what resources?' Slide 44 also notes closed systems that do not interact and provide feedback mutually.",
            explanationZh: "Vocabulary 第 4 頁粗體強調第 3 點須同時分析中觀及宏觀層面的「現況（current situation）」與「資源（resources）」，第 44 頁亦提醒指出 closed systems。"
          }
        ]
      },
      {
        id: "C5-S2",
        slideRef: "Slides 42, 44–45",
        titleEn: "2. Step-by-Step Walkthrough (3 Real Social Work Cases)",
        titleZh: "二、5 步引導教學（3 個社工案例示範＋同心圓 SVG Ecomap）",
        blocks: [
          {
            type: "ecomap-walkthrough",
            titleEn: "Interactive 5-Step Walkthrough across 3 Cases",
            titleZh: "點選案例與步驟（Step 1 → Step 5），配合同心圓 Ecomap 示範圖學習寫出滿分評估",
            infoZh: "包含：① Lecture 14 S1 新來港中一學生 ② Tutorial 5 Marsha ③ 獨居體弱長者陳伯"
          }
        ],
        checkpoints: [
          {
            id: "C5-CP2",
            questionEn: "In Slide 44's S1 student case, parents overlook his coping needs, teachers do not communicate with parents, and the school social worker has not received a referral. What ecosystems term describes these disconnected networks?",
            questionZh: "在第 44 頁 S1 新來港學生案例中，父母忽略需要、老師沒有與家長溝通、駐校社工亦未收到轉介，筆記用哪個詞形容這組缺乏相互回饋的系統網絡？",
            options: [
              {
                labelEn: "Closed systems (they do not interact and provide feedback mutually)",
                labelZh: "封閉系統（Closed systems — 彼此缺乏互動及相互回饋）"
              },
              {
                labelEn: "Spiritual dimension",
                labelZh: "靈性維度"
              },
              {
                labelEn: "Adjudication basis",
                labelZh: "裁決依據"
              }
            ],
            correctIndex: 0,
            explanationEn: "Slide 44 explicitly remarks: '(the networks amongst these systems are closed systems, they do not interact and provide feedback mutually, the socio-cultural factors affect the client's coping with new school)'.",
            explanationZh: "第 44 頁原文清楚標註：這些系統之間的網絡屬於 closed systems，彼此沒有互動與相互回饋。"
          }
        ]
      },
      {
        id: "C5-S3",
        slideRef: "Slides 42–45 & Vocab §5",
        titleEn: "3. Ecomap Practice Lab (Live SVG Builder & Five-Point Schema)",
        titleZh: "三、Ecomap 實戰練習室（即時渲染同心圓 Ecomap＋五點分析批改）",
        blocks: [
          {
            type: "ecomap-lab",
            titleEn: "Build Your Ecomap & Write the Five-Point Schema",
            titleZh: "選擇實戰案例 → 分層填寫 Micro / Mezzo / Macro（即時畫出同心圓預覽圖）→ 填寫 5 點框架並對照評分清單"
          }
        ],
        checkpoints: [
          {
            id: "C5-CP3",
            questionEn: "Which step of the Five-Point Schema focuses on using Generalist Practice to bridge the client's internal needs with external mezzo/macro systems, and which step sets KPIs?",
            questionZh: "Five-Point Schema 中，哪一步運用通才社工實務（Generalist practice）連結內外系統？哪一步訂立 KPI 與檢討機制？",
            options: [
              {
                labelEn: "4th step connects inside & outside (Generalist practice); 5th step sets KPIs for movement through time",
                labelZh: "第 4 步連結內外（Generalist practice）；第 5 步訂立 KPI 追蹤系統隨時間演進"
              },
              {
                labelEn: "1st step sets KPIs; 2nd step connects inside & outside",
                labelZh: "第 1 步訂立 KPI；第 2 步連結內外"
              },
              {
                labelEn: "3rd step sets KPIs; 5th step identifies the focal system",
                labelZh: "第 3 步訂立 KPI；第 5 步才識別焦點系統"
              }
            ],
            correctIndex: 0,
            explanationEn: "Vocabulary p. 4 & Slide 45: 4th = how do the inside and outside connect? (by using the Generalist practice); 5th = How does the system move through time? (KPIs & review mechanism).",
            explanationZh: "第 4 步（How do the inside and outside connect?）運用 Generalist practice；第 5 步（How does the system move through time?）訂立 KPI 與檢討機制。"
          }
        ]
      }
    ],
    recall: {
      stage1: [
        {
          id: "C5-R1-1",
          isMust: true,
          type: "order",
          promptEn: "Arrange the Five-Point Schema questions in exact sequence (Slide 43):",
          promptZh: "按第 43 頁正確順序排列 Five-Point Schema 的 5 條核心問題：",
          items: [
            "Identify the focal system.",
            "What’s happening inside the system?",
            "What’s happening outside the system?",
            "How do the inside and outside connect?",
            "How does the system move through time?"
          ],
          hintZh: "口訣：定焦點(1) → 睇內部(2) → 睇外部(3) → 內外連結(4) → 時間演進 KPI(5)。"
        },
        {
          id: "C5-R1-2",
          isMust: true,
          type: "order",
          promptEn: "Arrange the 3 concentric levels of an Ecomap from innermost to outermost:",
          promptZh: "由內到外排列 Ecomap 三大層面：",
          items: [
            "Micro level (Focal system / client)",
            "Mezzo level (Parties around the client)",
            "Macro level (Farther related institutions & systems)"
          ],
          hintZh: "內圈 Micro（焦點案主）→ 中圈 Mezzo（身邊家庭／學校／社工）→ 外圈 Macro（醫管局／教育局／政策）。"
        }
      ],
      stage2: [
        {
          id: "C5-R2-1",
          isMust: true,
          titleEn: "Complete Inside-the-System Dimensions & Five-Point Schema",
          titleZh: "填寫「系統內部維度」與「Five-Point Schema」必背關鍵字",
          template: `Inside focal system (Micro):\n• Biological (heredity, illness, outlook)\n• Psychological: ___0___ (thoughts/values/belief) & ___1___ (feelings)\n• Social (contexts, networks, conditions)\n• ___2___ (race, ethnic groups, family rituals)\n• Spiritual (religion, if applicable)\n\nOutside the system (3rd point): analyse both ___3___ and ___4___ level — list 1) ___5___ and 2) ___6___ (note ___7___ systems lacking mutual feedback).\n4th point connects inside & outside using ___8___.\n5th point sets up ___9___ as review mechanism.`,
          orderedMatters: true,
          blanks: [
            { answer: "cognitive", alternatives: ["cognition"], label: "認知" },
            { answer: "emotional", alternatives: ["emotion"], label: "情緒" },
            { answer: "Cultural influence", alternatives: ["Cultural", "cultural"], label: "文化影響" },
            { answer: "mezzo", alternatives: ["mezzo level"], label: "中觀" },
            { answer: "macro", alternatives: ["macro level"], label: "宏觀" },
            { answer: "current situation", alternatives: [], label: "現況" },
            { answer: "resources", alternatives: [], label: "可用資源" },
            { answer: "closed", alternatives: ["closed systems"], label: "封閉" },
            { answer: "Generalist practice", alternatives: ["generalist practice"], label: "通才社工實務" },
            { answer: "Key Performance Indicators", alternatives: ["KPI", "KPIs"], label: "關鍵績效指標" }
          ],
          modelEn: "Psychological covers cognitive and emotional; plus Cultural influence. Point 3 analyses mezzo and macro levels for current situation and resources (identifying closed systems). Point 4 uses Generalist practice. Point 5 sets Key Performance Indicators (KPIs).",
          modelZh: "心理分認知與情緒，另加文化影響；第3點分析中觀與宏觀的現況與資源（指出封閉系統）；第4點運用通才實務；第5點訂立 KPI。"
        }
      ],
      stage3: [
        {
          id: "C5-R3-1",
          isMust: true,
          category: "Five-Point Schema & S1 Assessment",
          promptEn: "Explain the Five-Point Schema and apply it to assess the S1 newly arrived student case (including closed systems, inside/outside connections, and KPIs).",
          promptZh: "默寫 Five-Point Schema 的五個步驟，並應用於 S1 新來港中一學生個案（含內部五維度、外部現況＋資源＋封閉系統、Generalist 連結及 KPI）。",
          hints: {
            category: "5-Point Schema Framework + S1 Student Assessment",
            structure: "1. Focal system (S1 student) → 2. Inside (Bio/Psycho [cog+emo]/Social/Cultural) → 3. Outside Mezzo/Macro (Parents, Teachers, Classmates, SSW: Current situation + Resources; closed systems) → 4. Connect (Generalist practice: family comm, teacher training, bilingual school approach, SSW outreach) → 5. Move through time (KPIs & team case review).",
            firstLetters: "1. I___ focal s___ (S1 student); 2. Inside: B___ (adolescence), P___ (lack problem-solving; worried/scared), S___ (friends/study), C___ (new arrival, no Cantonese); 3. Outside: P___/T___/C___/SSW c___ s___ + r___ (c___ s___); 4. Connect via G___ p___; 5. Move through time via K___."
          },
          modelEn: "The Five-Point Schema includes: (1) Identify the focal system: the S1 newly arrived student (micro level). (2) What's happening inside the system? Biological: adolescence; Psychological: lacks problem-solving skills (cognitive) and feels worried and scared of the new school (emotional); Social: cannot make friends and cope with study requirements; Cultural: new arrival from China since P6 who does not speak Cantonese. (3) What's happening outside the system? Mezzo: Parents overlook his coping needs (resources: care & physical support); Teachers overlook difficulties and do not communicate with parents (resources: mobilize class cohesion & offer study help); Classmates do not notice him (resources: make friends & study help); School social worker has not received referral and has many cases (resources: case counseling & programs). Macro: Education Bureau and Health Care Systems. These mezzo networks operate as closed systems lacking mutual interaction and feedback. (4) How do inside and outside connect? Using Generalist practice: increase parent-child communication, train teachers in cultural sensitivity, foster a whole-school Cantonese-Putonghua approach, and have the school social worker engage newly arrived students. (5) How does the system move through time? Set KPIs as a review mechanism: monitor behavioral/emotional responses, review parent-child improvement, assess teachers' strategies, observe classmates' interactions, and hold overall reviews with the support team.",
          modelEnSentences: [
            { en: "1. Identify the focal system: S1 student (micro level).", zh: "1. 識別焦點系統：中一新來港學生（微觀層面）。" },
            { en: "2. Inside the system: Biological (adolescence); Psychological (lacks problem-solving skills; worried and scared); Social (difficulty making friends & coping with study); Cultural (new arrival from China, does not speak Cantonese).", zh: "2. 系統內部：生理（青春期）；心理（欠解難技巧；對新環境焦慮恐懼）；社會（未能交友及應付學業）；文化（小六來港，不諳廣東話）。" },
            { en: "3. Outside the system: Analyse Parents, Teachers, Classmates, School Social Worker (each with current situation + resources) and Macro systems; note these are closed systems lacking mutual feedback.", zh: "3. 系統外部：逐一列出父母、老師、同學、駐校社工的「現況」與「可用資源」及宏觀系統，並指出彼此屬缺乏回饋的封閉系統。" },
            { en: "4. Connect inside and outside via Generalist practice: parent-child communication, teacher cultural sensitivity training, bilingual whole-school facilitation, SSW outreach.", zh: "4. 運用通才實務連結內外：增進親子溝通、培訓教師文化敏感度、全校雙語融合、駐校社工外展介入。" },
            { en: "5. Move through time: Set KPIs at each level (student emotions, parent-child relationship, teacher strategies, peer interaction, team case review).", zh: "5. 隨時間演進：為不同層面訂立 KPI（觀察學生情緒行為、檢討親子關係、評估教師策略、觀察同學互動、團隊個案檢討）。" }
          ],
          keywords: ["focal system", "biopsychosocial", "cognitive", "emotional", "cultural", "current situation", "resources", "closed systems", "generalist practice", "kpi"],
          rubricChecklist: [
            "準確列出 Five-Point Schema 五個問題",
            "系統內部清楚拆解 Bio / Psycho（cognition & emotion）/ Social / Cultural",
            "系統外部每個持份者皆列出「現況」＋「資源」，並指出 closed systems",
            "第 4 步提及運用 Generalist practice 連結內外",
            "第 5 步訂立具體 KPI 與檢討機制"
          ]
        }
      ]
    },
    walkthroughCases: [
      {
        id: "s1-student",
        tabLabel: "① S1 新來港學生（Lecture 14 原例）",
        sourceTag: "revision.pdf Slides 42, 44–45",
        summaryZh: "剛從內地來港（小六起）、不諳廣東話的中一男生，在中學面臨學業與社交適應困難。",
        ecomap: {
          microTitle: "S1 Student (Focal System)",
          microItems: [
            "Bio: Adolescence",
            "Psycho: Lacks problem-solving skills (cog); worried & scared (emo)",
            "Social: Cannot make friends / cope with study",
            "Cultural: New arrival from China (no Cantonese)"
          ],
          mezzoItems: [
            "Family (Parents & siblings)",
            "Secondary School (Teachers & classmates)",
            "NGO & Stationed School Social Worker",
            "Neighbors"
          ],
          macroItems: [
            "Health Care Systems (Hospital Authority, Dept. of Health)",
            "Education Bureau"
          ]
        },
        steps: [
          {
            step: "Step 1：鎖定 Focal System（Micro level）並拆解五維度",
            en: "Focal System: Individual — S1 student (client).\n• Biological: Adolescence.\n• Psychological: Lack problem-solving skills (cognition); feels worried and scared of new school environment (emotion).\n• Social: Cannot make friends and cope with study requirement.\n• Cultural: New arrival from China since P6, does not speak Cantonese.\n• Spiritual: (If applicable — explore any personal/family faith supports.)",
            zh: "焦點系統為「中一學生個人（微觀層面）」。嚴格分拆：① 生理：青春期發展變化；② 心理：認知上欠缺解難技巧，情緒上對新校園感到擔憂恐懼；③ 社會：未能交友及應付中學課程要求；④ 文化：小六起從內地來港，不諳廣東話；⑤ 靈性：如適用可了解家庭宗教信仰支援。"
          },
          {
            step: "Step 2：列出 Mezzo 與 Macro 系統（配合同心圓 Ecomap 圖）",
            en: "Mezzo level: Family (Parents and siblings); Secondary School (Teachers and classmates); NGO and Stationed School Social Worker; Neighbors.\nMacro level: Health Care Systems (Hospital Authority, Department of Health); Education Bureau.",
            zh: "中觀（直接互動群體）：家庭（父母兄弟姊妹）、中學（老師與同學）、NGO 與駐校社工、鄰居；宏觀（大環境制度）：醫療系統（醫管局、衛生署）、教育局。"
          },
          {
            step: "Step 3：寫 Five-Point Schema 第 3 題「What's outside the system?」（現況＋資源＋封閉系統）",
            en: "• Parents — Current situation: overlook the son's coping needs. | Resources: show care and physical support.\n• Teachers — Current situation: overlook client's coping difficulties & do not communicate with his parents. | Resources: mobilize class cohesion to build support network, offer help in study.\n• Classmates — Current situation: do not notice the client in classroom. | Resources: make friends with him & offer help in study.\n• School social worker — Current situation: does not receive teacher's referral & has many cases. | Resources: provide case counseling and programs.\n• Crucial remark: The networks amongst these systems are closed systems—they do not interact and provide feedback mutually, and socio-cultural factors affect coping.",
            zh: "必考寫法：逐一寫明「現況（Current situation）」及「可用資源（Resources）」！最後必須點出這幾個中觀系統屬於「封閉系統（closed systems）」，彼此缺乏溝通與相互回饋，加上社會文化因素影響適應。"
          },
          {
            step: "Step 4：寫第 4 題「How do inside and outside connect?」（運用 Generalist practice）",
            en: "• Distant parent-child relationship → more communications are needed.\n• Teachers are unfamiliar with new arrival students' needs → teacher training/development on cultural sensitivity and support.\n• Classmates use Cantonese → whole-school facilitation using both Putonghua and Cantonese.\n• School social worker engages newly arrivals proactively to provide further service.",
            zh: "運用通才社工實務（Generalist practice）打通封閉系統：改善親子溝通、加強教師對新來港學生的文化敏感度培訓、校本推行普通話與廣東話共融措施，並由駐校社工主動接觸新來港學生提供個案及小組服務。"
          },
          {
            step: "Step 5：寫第 5 題「How does the system move through time?」（KPI 與檢討機制）",
            en: "Set up Key Performance Indicators (KPIs) for different levels' intervention as review mechanism:\n• Observe & review client's behavioral and emotional responses at school.\n• Review improvement in parent-child relationship.\n• Assess & review strategies adopted by teachers.\n• Observe & review changes in classmates' communication with client.\n• Overall case review by school social worker and students' support team.",
            zh: "訂立跨層面關鍵績效指標（KPI）作為檢討機制：定期觀察學生校內情緒與行為表現、檢視親子關係改善幅度、評估教師支援策略成效、觀察同儕互動轉變，並由駐校社工與學生支援團隊作整體個案檢討。"
          }
        ]
      },
      {
        id: "marsha-case",
        tabLabel: "② Marsha（Tutorial 5 案例）",
        sourceTag: "revision.pdf Slides 55–56 (Tutorial 5)",
        summaryZh: "面臨體重過重、自我理解與情緒管理困擾，但具備其他運動及烹飪營養潛能的中學女生 Marsha（嚴格依據 Slide 55–56 資料）。",
        ecomap: {
          microTitle: "Marsha (Focal System)",
          microItems: [
            "Bio: Needs weight deduction; strengths in sports",
            "Psycho: Self-understanding, self-esteem & emotional management",
            "Social: Frequent McDonald's habit; enjoys cooking & sports",
            "Cultural: Youth fast-food & peer dining culture"
          ],
          mezzoItems: [
            "Parents (Parents' Day joint cooking contest)",
            "School (Whole-school nutrition & cooking program)",
            "Peer / Developmental group",
            "Social Worker (Case, group & program)"
          ],
          macroItems: [
            "Education & School Health Promotion Systems",
            "Community Sports & Nutrition Facilities"
          ]
        },
        steps: [
          {
            step: "Step 1：鎖定 Focal System（Marsha）並拆解五維度",
            en: "Focal System: Marsha (client, micro level).\n• Biological: Weight management needs (aiming for healthy weight deduction); has physical strengths in other sports (e.g., Pilates/Yoga).\n• Psychological: Cognition — developing self-understanding and healthy nutrition awareness; Emotion — strengthening self-esteem and emotional management.\n• Social: Habit of eating McDonald's; shows interest and competence in cooking/recipe design and sports.\n• Cultural: Youth fast-food peer habits.\n• Spiritual: (If applicable.)",
            zh: "焦點系統為 Marsha 本人。拆解五維度：① 生理：需要健康減重（weight deduction），但在其他運動上有潛能；② 心理：認知上需要提升自我了解與營養認識，情緒上需建立自尊（self-esteem）及情緒管理；③ 社會：有頻繁進食快餐（McDonald's）習慣，對烹飪、食譜設計及運動有興趣；④ 文化：青少年快餐飲食潮流。"
          },
          {
            step: "Step 2：列出 Mezzo 與 Macro 系統（配合同心圓 Ecomap 圖）",
            en: "Mezzo level: Parents (family meals & Parents' Day); School (teachers, peers, whole-school nutrient & fine-dining program); Developmental group; Stationed Social Worker.\nMacro level: Public health/nutrition education bodies & community sports facilities.",
            zh: "中觀系統：父母（日常飲食安排與家長日）、學校（老師、朋輩與全校營養烹飪活動）、成長發展小組、社工；宏觀系統：社區運動康體設施與健康推廣制度。"
          },
          {
            step: "Step 3：寫第 3 題「What's outside the system?」（現況＋資源＋封閉系統）",
            en: "• Parents — Current situation: busy or unaware of balanced nutrition/emotional stress behind fast-food habits. | Resources: join Parents' Day joint cooking contest & support healthy home meals.\n• School — Current situation: limited everyday nutrition & strength-based activities. | Resources: run whole-school program on nutrient, cooking and fine-dining.\n• Peers/Group — Current situation: fast-food socializing norms. | Resources: join developmental group & Culinary Class Wars (黑白大廚) style peer teamwork.\n• Social Worker — Current situation: needs coordinated plan across micro/mezzo. | Resources: weekly individual counseling, Pilates/Yoga routine, nutrient workshops.\n• Remark: If family, school, and client work separately without communication, they form closed systems.",
            zh: "列明父母、學校、朋輩及社工的「現況」與「可用資源」，並指出若家庭飲食習慣與學校支援欠缺溝通協調，便會成為缺乏相互回饋的封閉系統。"
          },
          {
            step: "Step 4：寫第 4 題「How do inside and outside connect?」（Generalist practice）",
            en: "Using Generalist practice (strength-based + empowerment approach) to connect micro & mezzo:\n• Individual weekly counseling enhances Marsha's self-understanding and emotional management.\n• Nightly 1-hour Pilates/Yoga + balanced diet (without McDonald's) connects biological & psychological goals.\n• Developmental group & nutrient/cooking workshop empower Marsha's skills, while Parents' Day joint cooking contest and whole-school program link family and school systems.",
            zh: "透過通才實務結合優勢與充權取向連結內外：微觀層面安排每週個別輔導、每晚 1 小時普拉提／瑜伽及戒除快餐均衡飲食；中觀層面連結成長小組、營養烹飪工作坊及家長日親子烹飪比賽（黑白大廚活動）。"
          },
          {
            step: "Step 5：寫第 5 題「How does the system move through time?」（KPI 與檢討機制）",
            en: "Set KPIs across levels:\n• Track weekly individual counseling attendance and emotional management self-rating.\n• Review completion of daily 1-hour Pilates/Yoga and balanced meal logs.\n• Measure self-esteem progress in the developmental group & nutrient/cooking training.\n• Review parent-child engagement after Parents' Day joint cooking contest.",
            zh: "訂立各層面 KPI：追蹤每週輔導出席率及情緒管理自評、每日 1 小時運動與均衡飲食紀錄達標率、成長小組前後自尊感評估，以及家長日親子合作互動回顧。"
          }
        ]
      },
      {
        id: "frail-elderly",
        tabLabel: "③ 獨居體弱長者陳伯（社區安老案例）",
        sourceTag: "Social Work Practice Case (DECC / Elderly)",
        summaryZh: "80 歲獨居體弱長者陳伯（喪偶兩年），行動不便兼對外出跌倒感恐懼，子女工作繁忙甚少探望，社工為其進行生態評估。",
        ecomap: {
          microTitle: "Mr. Chan, 80 (Focal System)",
          microItems: [
            "Bio: Frail knees, hypertension, fall risk",
            "Psycho: Believes seeking help is burdensome (cog); lonely & fearful of falling (emo)",
            "Social: Lives alone in old estate, minimal daily social contact",
            "Cultural & Spiritual: Traditional self-reliance; morning incense/ancestral routine"
          ],
          mezzoItems: [
            "Adult children (busy shifts, monthly call)",
            "Next-door neighbors",
            "DECC Elderly Social Worker & Volunteers",
            "Estate Property Management"
          ],
          macroItems: [
            "Hospital Authority (Geriatric Outpatient Clinic)",
            "Social Welfare Department / Community Care Subsidy Policies"
          ]
        },
        steps: [
          {
            step: "Step 1：鎖定 Focal System（陳伯）並拆解五維度",
            en: "Focal System: Mr. Chan, 80-year-old frail elderly living alone (micro level).\n• Biological: Weak knees, hypertension, high fall risk.\n• Psychological: Cognitive — believes asking for help troubles his children; Emotional — feels lonely after spouse's passing and fearful of falling outside.\n• Social: Lives alone in an old public housing unit, narrow social network, relies on basic allowance.\n• Cultural: Traditional Chinese expectation of self-reliance.\n• Spiritual: Finds comfort in daily ancestral worship and peaceful routine at home.",
            zh: "焦點系統為 80 歲獨居長者陳伯。拆解：① 生理：膝關節退化、高血壓、跌倒風險高；② 心理：認知上覺得「求助會麻煩子女」，情緒上喪偶孤單且害怕出門跌倒；③ 社會：獨居舊公屋、社交圈狹窄、靠基本津貼維生；④ 文化：傳統靠自己不求人觀念；⑤ 靈性：在家上香祭祖帶來心靈安穩。"
          },
          {
            step: "Step 2：列出 Mezzo 與 Macro 系統（配合同心圓 Ecomap 圖）",
            en: "Mezzo level: Adult children; Neighbors; District Elderly Community Centre (DECC) Social Worker & Volunteers; Estate Management.\nMacro level: Hospital Authority Outpatient Clinic; Community Care / Elderly Subsidy Policies.",
            zh: "中觀：成年子女、鄰居、長者地區中心（DECC）社工與義工、屋邨管理處；宏觀：醫管局專科門診、社區照顧及長者福利政策。"
          },
          {
            step: "Step 3：寫第 3 題「What's outside the system?」（現況＋資源＋封閉系統）",
            en: "• Adult children — Current situation: work long hours and rarely visit. | Resources: provide financial allowance and escort on weekends if coordinated.\n• Neighbors — Current situation: greet briefly but hesitate to intrude. | Resources: informal daily check-ins in emergencies.\n• DECC Social Worker — Current situation: Mr. Chan has not joined centre activities since bereavement. | Resources: outreach home visits, caregiver/volunteer befriending, home safety referral.\n• Macro (HA Clinic & Welfare Policy) — Current situation: fragmented clinic follow-ups without social updates. | Resources: medical rehabilitation, subsidized community care support.\n• Closed systems: Children, neighbors, clinic, and DECC do not share updates mutually.",
            zh: "逐一列出子女、鄰居、DECC 社工及醫管局門診的「現況」與「資源」，並指出各方互不通報消息，處於「封閉系統（closed systems）」狀態。"
          },
          {
            step: "Step 4：寫第 4 題「How do inside and outside connect?」（Generalist practice）",
            en: "Using Generalist practice:\n• DECC social worker builds trust via home visits and connects Mr. Chan with volunteer befriending & neighbor buddy care.\n• Facilitate a family communication call with adult children to schedule regular weekend visits and escort support.\n• Coordinate referrals to macro community care and home safety modification services.",
            zh: "運用通才實務連結內外：DECC 社工先上門外展建立關係，連結義工探訪與鄰舍互助；與子女協調定期聯絡及陪診安排；並轉介社區照顧及家居安全改善資源。"
          },
          {
            step: "Step 5：寫第 5 題「How does the system move through time?」（KPI 與檢討機制）",
            en: "Set KPIs as review mechanism:\n• Monthly tracking of Mr. Chan's fall-fear score and emotional well-being.\n• Frequency of neighbor/volunteer check-ins and bi-weekly calls from children.\n• Completion of home safety handrail/escort arrangements.\n• Quarterly multi-party review with Mr. Chan, family, and DECC team.",
            zh: "訂立 KPI 與檢討機制：每月追蹤長者外出自信及孤獨感變化、記錄義工／鄰居探訪及子女聯絡次數、確認家居扶手與陪診落實情況，並每季與案主及家人檢討。"
          }
        ]
      }
    ],
    practiceLabs: [
      {
        id: "lab-f2-gaming",
        titleEn: "Lab Case A: S2 Student with Gaming Conflict & Exam Anxiety (Stationed School Social Work)",
        titleZh: "實戰個案 A：中二學生沉迷打機與考前焦慮（駐校社工個案）",
        scenarioEn: "Ah Ho (14, S2 boy) plays online games until 2:00 a.m. every night and sleeps on his desk during classes. Having failed several math quizzes, he feels hopeless (believing 'studying is useless') and anxious before exams. Both parents work long shifts and scold him whenever they see him gaming, leading to a three-month parent-child cold war. His class teacher only presses for homework and assigns detention without referring him to the stationed school social worker (SSW). However, Ah Ho shows strong teamwork in the school basketball team and IT club. A youth centre operates near his housing estate alongside Education Bureau school social work and youth mental health policies.",
        scenarioZh: "阿豪（14 歲，中二男生）每晚打機至凌晨 2 時，日間上課伏案睡覺，數學測驗多次不合格，對自己失去信心（覺得「點讀都冇用」）。父母均為雙職工，放工回家一見阿豪打機便大聲責罵「廢柴」，父子冷戰三個月。班主任只著重催交功課並罰留堂，尚未轉介駐校社工。阿豪在學校電腦學會和籃球校隊其實很有團隊表現。屋邨附近有青年中心，教育局亦有駐校支援政策。",
        defaultMicro: ["14yo S2 boy (Bio: adolescence, sleep-deprived)", "Psycho: cognitive ('useless to study'), emotion (anxious, irritable)", "Social: gaming till 2am, strength in basketball & IT club", "Cultural: youth online gaming peer norms"],
        defaultMezzo: ["Parents (scolding / cold war)", "Class teacher & secondary school", "Basketball teammates / peers", "Stationed School Social Worker & youth centre"],
        defaultMacro: ["Education Bureau (EDB)", "Youth Welfare & Mental Health Policies"],
        modelNotes: {
          focal: "Individual — S2 Student Ah Ho (Micro level).",
          inside: "Biological: Adolescence, chronic sleep deprivation from 2:00 a.m. gaming. Psychological: Cognitive ('studying is useless', low self-efficacy); Emotion (exam anxiety, frustration, irritability). Social: Late-night gaming and three-month parent-child cold war, yet demonstrates teamwork strengths in basketball and IT club. Cultural: Youth online gaming peer culture.",
          outside: "Parents (Current situation: busy shift work, scold Ah Ho without dialogue | Resources: underlying care and ability to co-negotiate sleep/screen rules); Class Teacher (Current situation: relies on detention, no SSW referral, closed communication with parents | Resources: recognize basketball/IT strengths, refer to SSW); Peers/Teammates (Current situation: gaming buddies at night / basketball peers at school | Resources: peer study & sports group); SSW & Youth Centre (Current situation: unreferred | Resources: individual counseling, parent-child mediation, youth centre programs); Macro: Education Bureau & youth mental health support. (Closed systems: parents, teacher, and SSW do not interact mutually.)",
          connect: "Generalist practice (strength-based & ecosystems): SSW builds rapport via Ah Ho's basketball and IT strengths, opens parent-child communication to replace scolding with agreed routines, bridges class teacher with parents for tailored academic support, and links Ah Ho to structured youth centre activities.",
          kpi: "Key Performance Indicators (KPIs): Sleep hours before midnight, math homework/quiz participation and alertness in class, reduction in parent-child scolding frequency, and 6-week review meeting with Ah Ho, parents, and class teacher."
        }
      },
      {
        id: "lab-single-mom",
        titleEn: "Lab Case B: Grassroots Single Mother in Subdivided Flat (IFSC Case)",
        titleZh: "實戰個案 B：劏房基層單親媽媽照顧兩幼子（IFSC 綜合家庭服務中心個案）",
        scenarioEn: "Mrs. Chan (35) raises her 6-year-old and 4-year-old children alone in a cramped subdivided flat while working part-time as a cleaner. Recently informed of a rent hike, she suffers from chronic insomnia and neck/shoulder pain. Cognitively she blames herself ('I am useless and failing my kids'), and emotionally she feels hopeless and tearful. Because she must pick up her children after school, she dares not take full-time employment and isolates herself from neighbors for fear of stigma. Teachers at the children's primary school and kindergarten noticed incomplete homework without contacting the family. Nearby are an IFSC and food bank, alongside Social Welfare Department and Housing Authority transitional housing and childcare subsidy policies.",
        scenarioZh: "陳太（35 歲）獨自照顧 6 歲及 4 歲子女，居住在狹窄劏房，靠兼職清潔維持生計。最近業主通知加租，陳太長期失眠、肩頸痛，心裡自責「冇用、連累仔女」（認知），經常感到絕望想喊（情緒）。她因要遷就接送放學時間而不敢搵全職工作，又怕被鄰居歧視所以很少向人傾訴。兩名子女就讀區內小學及幼稚園，學校老師留意到小朋友功課常欠交但未聯絡家庭；區內有 IFSC 及食物銀行，社署及房委會有過渡性房屋及經濟援助政策。",
        defaultMicro: ["35yo single mom (Bio: insomnia, shoulder pain)", "Psycho: self-blame 'useless' (cog); despair & tearful (emo)", "Social: subdivided flat, part-time work, childcare load", "Cultural: stigma toward single mothers / CSSA"],
        defaultMezzo: ["Two young children (6yo & 4yo)", "Primary school & kindergarten teachers", "IFSC Social Worker & food bank", "Neighbors / landlord"],
        defaultMacro: ["Social Welfare Department & Housing policies", "Education & Childcare Subsidy policies"],
        modelNotes: {
          focal: "Individual — Single Mother Mrs. Chan (Micro level).",
          inside: "Biological: Chronic insomnia, neck and shoulder pain. Psychological: Cognitive (self-blame, catastrophic thinking); Emotion (despair, tearfulness, loneliness). Social: Cramped subdivided flat, impending rent increase, restricted to part-time work by school pickup hours, no confidants. Cultural: Perceived social stigma toward single-parent poverty.",
          outside: "Children (Current situation: homework incomplete | Resources: affectionate mother-child bond); Schools (Current situation: noticed missed homework without family outreach | Resources: subsidized after-school homework care & school social work collaboration); IFSC & Food Bank (Current situation: underutilized | Resources: family casework, emergency food/relief grants, mothers' mutual-support group); Neighbors/Landlord (Current situation: distant / rent pressure | Resources: potential peer mothers network); Macro: SWD childcare subsidies & Housing Authority transitional housing. (Closed systems: schools, family, and IFSC lack mutual feedback.)",
          connect: "Generalist practice: IFSC social worker provides emotional validation and parenting relief, links children to after-school care to free work/rest hours, assists transitional housing and subsidy applications, invites Mrs. Chan to a mothers' mutual-aid group, and bridges school teachers with the family.",
          kpi: "KPIs: Sleep hours and stress self-rating improvement, successful approval of after-school care / transitional housing applications, attendance at mothers' group, and 3-month IFSC multi-system case review."
        }
      },
      {
        id: "lab-s1-newcomer",
        titleEn: "Lab Case C: S1 Mainland Newcomer Student Adapting to HK School (Stationed SSW Practical Case)",
        titleZh: "實戰個案 C：中一內地新來港男生適應困難（校園實戰強化版）",
        scenarioEn: "Ming (12, S1 student) moved to Hong Kong from Guangdong six months ago. Entering adolescence, he worries about falling behind in English-medium classes and feels scared to speak Cantonese in front of local peers, believing 'if I speak wrongly, classmates will laugh at me'. He quietly sits alone during recess, though he excels at table tennis and Chinese calligraphy. Both parents work long restaurant shifts, overlook his school adjustment stress, and rarely contact teachers. Teachers notice his quiet withdrawal without informing his parents or referring him to the stationed school social worker. Nearby are an integrated youth centre, Hospital Authority clinics, and Education Bureau newcomer school support subsidies.",
        scenarioZh: "阿明（12 歲，中一男生）半年前從廣東移居香港，正值青春期。他擔心追不上全英語／本地課程，又怕講錯廣東話會被同學取笑（認知：怕出醜；情緒：焦慮膽怯），小息總是一個人伏在座位，但其實他很擅長乒乓球和書法。父母長時間在食肆輪班，忽略兒子的適應困難，亦甚少聯絡學校；老師只見阿明安靜沉默，卻未主動聯絡家長或轉介駐校社工。區內設有綜合青少年中心，制度層面有醫管局及教育局新來港學童校本支援津貼。",
        defaultMicro: ["12yo S1 boy (Bio: adolescence)", "Psycho: fear of making mistakes (cog); anxious & scared (emo)", "Social: isolated at recess, strengths in table tennis & calligraphy", "Cultural: new arrival from Mainland, limited Cantonese"],
        defaultMezzo: ["Parents (busy restaurant shifts, low communication)", "Secondary teachers & Cantonese-speaking classmates", "Stationed School Social Worker (unreferred)", "Integrated Youth Services Centre"],
        defaultMacro: ["Education Bureau (Newcomer Grant & School Policy)", "Hospital Authority & Welfare Systems"],
        modelNotes: {
          focal: "Individual — S1 Newcomer Student Ming (Micro level).",
          inside: "Biological: Early adolescence physical/developmental transition. Psychological: Cognitive (believes peers will mock his Cantonese, low academic problem-solving confidence); Emotion (worried, scared, lonely at school). Social: Quiet isolation during recess, yet holds interpersonal/talent strengths in table tennis and calligraphy. Cultural: Recent Mainland migration background, unfamiliar with Cantonese and HK curriculum.",
          outside: "Parents (Current situation: long restaurant shifts, overlook son's adjustment needs | Resources: care for Ming's future and physical home support); Teachers (Current situation: view quietness as obedience, closed off from parents & SSW | Resources: use bilingual classroom buddy pairing and School-based Support Scheme); Classmates (Current situation: interact only in Cantonese circles | Resources: peer inclusion via table tennis club); SSW (Current situation: awaits teacher referral | Resources: proactive intake, Cantonese/Putonghua confidence group); Macro: EDB Newcomer Grant & HA healthcare. (Closed systems: parents, teachers, peers, and SSW lack reciprocal feedback.)",
          connect: "Generalist practice: Stationed SSW proactively engages Ming through his table tennis and calligraphy strengths, starts a bilingual peer buddy group with classmates, trains teachers on cultural sensitivity for newcomers, and schedules brief phone/weekend check-ins with parents.",
          kpi: "KPIs: Ming's classroom participation and Cantonese speaking confidence rating, frequency of recess peer interaction, attendance in bilingual table tennis group, teacher/parent communication logs, and half-term case review."
        }
      },
      {
        id: "lab-frail-elderly",
        titleEn: "Lab Case D: Frail Elderly Living Alone After Bereavement (DECC Community Elderly Case)",
        titleZh: "實戰個案 D：喪偶獨居體弱長者陳伯（長者地區中心 DECC 個案）",
        scenarioEn: "Mr. Chan (80) has lived alone in an older public housing flat since his wife passed away two years ago. He has knee osteoarthritis and hypertension, creating a high fall risk outside. Guided by traditional beliefs of self-reliance ('asking help makes me a burden to children'), he refuses home help and feels lonely and fearful of falling outdoors, though he values his morning tai chi routine at home. His married adult children work busy shifts and call only once a month. Polite next-door neighbors greet him in the corridor but hesitate to intrude. He has stopped visiting the District Elderly Community Centre (DECC), while Hospital Authority outpatient follow-ups run separately from Social Welfare Department community care vouchers and estate management.",
        scenarioZh: "陳伯（80 歲）喪偶兩年，獨居舊式公屋。他雙膝退化及有高血壓，外出跌倒風險高；受傳統「靠自己、唔好麻煩仔女」觀念影響（認知及文化），他拒絕申請家居照顧，內心孤單亦怕外出跌傷（情緒），但仍保持每日在家做晨操的規律與心靈寄託。已婚子女忙於輪班，每月僅電話聯絡一次；鄰居雖友善卻怕多事未敢深入關心。陳伯喪偶後再無去長者地區中心（DECC），而醫管局專科覆診、社署社區照顧券及屋邨管理處之間亦缺乏聯繫。",
        defaultMicro: ["80yo widowed man (Bio: knee frailty, hypertension, fall risk)", "Psycho: 'burden to children' belief (cog); lonely & fall-fear (emo)", "Social: lives alone, stopped DECC attendance", "Cultural & Spiritual: self-reliance value; morning tai chi peace"],
        defaultMezzo: ["Adult children (monthly phone calls)", "Corridor neighbors & estate management", "DECC Elderly Social Worker & volunteers", "Hospital outpatient clinic team"],
        defaultMacro: ["Hospital Authority geriatric care system", "SWD Community Care Service Policies"],
        modelNotes: {
          focal: "Individual — Frail Elderly Mr. Chan (Micro level).",
          inside: "Biological: 80 years old, knee osteoarthritis, hypertension, mobility limitation, fall risk. Psychological: Cognitive (equates asking for help with burdening adult children); Emotion (grief/loneliness post-bereavement, fear of falling outdoors). Social: Lives alone in aging flat, withdrew from DECC social network. Cultural & Spiritual: Traditional Chinese pride in self-reliance; finds inner calm in morning tai chi and quiet home routines.",
          outside: "Adult Children (Current situation: work long hours, call monthly without spotting fall risk | Resources: emotional bond, financial support & weekend clinic escort); Neighbors/Estate Office (Current situation: polite corridor greetings, hesitant to intrude | Resources: informal daily emergency check-ins); DECC SW & Volunteers (Current situation: inactive since spouse's passing | Resources: outreach home visits, volunteer befriending, fall-prevention home modification); Macro: HA outpatient clinic & SWD Community Care Vouchers. (Closed systems: family, DECC, neighbors, and clinic operate without shared feedback.)",
          connect: "Generalist practice: DECC social worker uses strength-based home visits (honoring Mr. Chan's autonomy & tai chi routine) to reframe support as preserving independence, connects volunteer/neighbor buddy visits, coordinates children's weekend escort rotation, and links HA clinic with SWD occupational therapy handrail subsidies.",
          kpi: "KPIs: Fall-fear & loneliness scale scores over 8 weeks, number of weekly volunteer/neighbor contacts, completion of bathroom grab-bars & escort schedule, and quarterly case review with Mr. Chan and his children."
        }
      },
      {
        id: "lab-em-youth",
        titleEn: "Lab Case E: Discriminated Ethnic Minority Youth (Youth Outreach & Anti-Oppression Case)",
        titleZh: "實戰個案 E：遭受歧視的少數族裔青年（青少年外展／反壓迫個案）",
        scenarioEn: "Arjun (16, S4 student) was born in Hong Kong to South Asian parents. While fluent in spoken Cantonese, he struggles with written Chinese assignments and recently faced racial stereotyping from classmates and abrupt rejection at a part-time retail interview ('customers prefer local faces'). He feels angry, excluded, and hopeless ('no matter how hard I try, they judge my skin first'), yet shows leadership as school football vice-captain and talent in mobile photography. His parents work low-wage jobs with limited English/Cantonese and feel powerless to question school placement or workplace bias. Nearby are an NGO multicultural youth hub and school social worker, under Education Bureau Chinese-as-a-Second-Language grants and Equal Opportunities Commission anti-discrimination frameworks.",
        scenarioZh: "Arjun（16 歲，南亞裔中四男生）在香港土生土長，日常廣東話流利但中文書寫吃力。他最近在學校遭同學取笑刻板印象，去兼職見工時亦疑似因族裔被拒（「顧客習慣本地面孔」）。他心裡充滿憤怒、受排斥感與無力感（「點努力都被人以貌取人」），但他在學校足球隊任副隊長且擅長手機攝影。父母工時長且不諳中英文，無力向學校或僱主爭取權益。區內有跨文化青年服務中心及駐校社工，宏觀制度包括教育局非華語支援津貼及平機會反歧視保障。",
        defaultMicro: ["16yo S4 EM youth (Bio: adolescence)", "Psycho: hopeless under prejudice (cog); angry, excluded (emo)", "Social: written Chinese gap, retail rejection; football leader & photographer", "Cultural & Spiritual: South Asian heritage & bicultural pride"],
        defaultMezzo: ["Parents (limited local language, low systemic access)", "Classmates & school teachers", "Potential employers / community peers", "School Social Worker & Multicultural Youth NGO"],
        defaultMacro: ["Education Bureau (NCS Chinese Support Policy)", "Equal Opportunities Commission (Anti-Discrimination Framework)"],
        modelNotes: {
          focal: "Individual — 16-year-old Ethnic Minority Youth Arjun (Micro level).",
          inside: "Biological: Mid-adolescence energy and physical vitality. Psychological: Cognitive (internalized helplessness from discrimination—'no use trying'); Emotion (anger, frustration, social exclusion). Social: Written Chinese academic barrier and workplace rejection, yet excels as football vice-captain and mobile photographer. Cultural: Bicultural Hong Kong South Asian identity negotiating between home traditions and mainstream norms.",
          outside: "Parents (Current situation: work long hours with language barriers, disconnected from school | Resources: strong family warmth and encouragement); School Teachers & Peers (Current situation: overlook covert racial teasing & NCS learning gap | Resources: EDB NCS tutorial funding, inclusive football club leadership); Workplace/Community (Current situation: stereotyping in hiring | Resources: youth career mentoring); Multicultural NGO & SSW (Current situation: unlinked | Resources: anti-oppression empowerment group, media workshop, rights literacy); Macro: EDB NCS policies & Equal Opportunities Commission protections. (Closed systems: family, school, employer norms, and NGO support operate separately.)",
          connect: "Generalist practice (empowerment & anti-oppression): SSW connects Arjun to the multicultural NGO's photography/youth advocacy project to externalize discrimination as a systemic issue rather than personal flaw, pairs teachers with EDB NCS resources and translated parent-school updates, and links Arjun to inclusive youth career mentorship.",
          kpi: "KPIs: Perceived social inclusion & self-efficacy rating, written Chinese assignment support attendance, active leadership in multicultural photography/football exchange, parent-school bilingual meetings held, and 8-week empowerment review."
        }
      }
    ]
  },

  // =========================================================================
  // C6: Intervention Strategies
  // =========================================================================
  {
    id: "C6",
    day: 3,
    pdfPage: 46,
    titleEn: "Intervention Strategies",
    titleZh: "社工介入策略與 6 欄介入框架",
    subtitleEn: "Strengths Perspective, Empowerment (3 Dimensions) & 6-Column Intervention Plan",
    subtitleZh: "優勢視角、充權三維度、三大介入策略與標準 6 欄介入表實戰（含防空泛偵測）",
    icon: "⚡",
    sections: [
      {
        id: "C6-S1",
        slideRef: "Slides 47–50",
        titleEn: "1. Strengths Perspective: NASW Values, 7 Built-in Beliefs & Practice Shift",
        titleZh: "一、優勢視角：NASW 核心價值、7 大內置信念與實務語言轉向",
        blocks: [
          {
            type: "breakdown",
            titleEn: "Strengths Perspective Related to Core NASW Values (Slides 47–48)",
            titleZh: "優勢視角對應的 3 大 NASW 核心價值",
            items: [
              {
                termEn: "1. Dignity and worth of the person",
                termZh: "個人尊嚴與價值",
                isMust: true,
                points: [
                  { en: "a. Recognize and value the skills, abilities and experiences (<strong>internal strengths are resources to use</strong>) that clients can foster their self-worth.", zh: "a. 肯定並重視案主的技巧、能力與經驗（內在優勢就是可用資源），藉此培養自我價值。" },
                  { en: "b. Holistic understanding of an individual.", zh: "b. 對個人作整全理解。" }
                ]
              },
              {
                termEn: "2. Importance of human relationships",
                termZh: "人際關係的重要性",
                isMust: true,
                points: [
                  { en: "a. Stress on the collaboration between social workers and clients as <strong>partnership (one of the emancipatory values)</strong> in the change process.", zh: "a. 強調社工與案主在改變過程中建立「夥伴關係（partnership，屬解放性價值之一）」。" },
                  { en: "b. Achieve personal well-being.", zh: "b. 達致個人身心福祉。" }
                ]
              },
              {
                termEn: "3. Social justice",
                termZh: "社會公義",
                isMust: true,
                points: [
                  { en: "a. Combat the marginalization of certain groups of people or communities (<strong>anti-oppression</strong>).", zh: "a. 對抗特定群體或社區被邊緣化（反壓迫 anti-oppression）。" },
                  { en: "b. Empower individuals <strong>to promote social change</strong>.", zh: "b. 充權個人以推動社會改變。" }
                ]
              }
            ]
          },
          {
            type: "breakdown",
            titleEn: "7 Built-in Beliefs & How to Practice Strengths Perspective (Slides 49–50)",
            titleZh: "7 大內置信念 ＆ 實務操作轉向（⭐ 必背黃色標題）",
            items: [
              {
                termEn: "7 Built-in Beliefs in Social Work Practice (Slide 49)",
                termZh: "優勢視角 7 大內置信念",
                isMust: false,
                points: [
                  { en: "1. Internal strengths (competencies).", zh: "1. 內在優勢（能力感）。" },
                  { en: "2. Capacities for growth and change.", zh: "2. 具備成長與改變的能力。" },
                  { en: "3. Externalization of the problems (anti-oppression).", zh: "3. 將問題外在化（反壓迫，問題不等於人本身）。" },
                  { en: "4. Existing strengths to build new resources.", zh: "4. 運用現有優勢去建構新資源。" },
                  { en: "5. Self-determination of the clients.", zh: "5. 尊重案主自決。" },
                  { en: "6. Positive vision of future possibilities.", zh: "6. 對未來可能性抱持正向願景。" },
                  { en: "7. Self-mastery rather than correcting deficits.", zh: "7. 重視自我掌控（self-mastery），而非只糾正缺失。" }
                ]
              },
              {
                termEn: `<mark class="must-hl">How to practice strengths perspective</mark> (Slide 50 ⭐ 必背)`,
                termZh: "如何實踐優勢視角（6 大實務轉向）",
                isMust: true,
                points: [
                  { en: `From <strong>problem-oriented</strong> to <strong>strength-oriented</strong> views.`, zh: "從「問題導向」轉為「優勢導向」。" },
                  { en: `From the <strong>past</strong> to <strong>future</strong>.`, zh: "從「聚焦過去」轉為「面向未來」。" },
                  { en: `Does not mean that the past difficulties fade and fantasize a promising future success (<strong>be realistic</strong>).`, zh: "並非抹煞過去困難或空想美好未來（仍須務實面對限制）。" },
                  { en: `Does not require fixing all past problems before moving forward.`, zh: "不需要先修補好所有過去創傷才向前邁進。" },
                  { en: `<strong>Words construct the meaning</strong> of our experiences.`, zh: "語言會建構我們對經歷的意義。" },
                  { en: `From <strong>“expert treatment”</strong> to a <strong>“strength-promoting” professional language</strong>.`, zh: "從「專家治療式標籤語言」轉為「促進優勢的專業語言」。" }
                ],
                practiceExample: {
                  setting: "青年復康／精神健康中心（ICCMW）",
                  en: "Instead of writing 'client shows chronic deficit in stress management' (expert treatment language), the social worker reframes with the client: 'Even during severe panic episodes, you consistently looked after your younger sibling and attended appointments on time—showing strong persistence we can build on.'",
                  zh: "社工不用「案主有長期情緒管理缺陷」的專家標籤語，而是轉用促進優勢的專業語言與案主對話：「即使在最焦慮的階段，你仍準時覆診並照顧弟妹，展現了很強的責任感與毅力，我們可以從這份力量出發。」"
                }
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C6-CP1",
            questionEn: "Which statement accurately reflects Slide 50 ('How to practice strengths perspective')?",
            questionZh: "根據第 50 頁「如何實踐優勢視角」，以下哪項描述正確？",
            options: [
              {
                labelEn: "Shift from problem-oriented to strength-oriented views, from 'expert treatment' to 'strength-promoting' language, while remaining realistic without requiring all past problems to be fixed first",
                labelZh: "從問題導向轉向優勢導向、從「專家治療」轉為「促進優勢」語言；保持務實，且不必先解決所有過去問題才前進"
              },
              {
                labelEn: "Ignore all past difficulties and tell clients that everything will magically succeed",
                labelZh: "完全否定過去困難，並向案主保證未來一定奇蹟般成功"
              },
              {
                labelEn: "Focus solely on correcting deficits before letting clients make decisions",
                labelZh: "先完全糾正所有缺點後才讓案主參與決策"
              }
            ],
            correctIndex: 0,
            explanationEn: "Slide 50 explicitly warns 'be realistic' (do not fantasize), does not require fixing all past problems before moving forward, and shifts from 'expert treatment' to 'strength-promoting' professional language.",
            explanationZh: "第 50 頁明確指出要「保持務實（be realistic）」，不必先解決所有過去問題才前行，並以促進優勢的專業語言替代專家治療標籤。"
          }
        ]
      },
      {
        id: "C6-S2",
        slideRef: "Slides 51–55 & Vocab §5",
        titleEn: "2. Empowerment (3 Dimensions) & 3 Intervention Strategies",
        titleZh: "二、充權三維度（個人／人際／社會政治）與三大介入策略",
        blocks: [
          {
            type: "breakdown",
            titleEn: "Three Dimensions of Empowerment (Slides 51–53)",
            titleZh: "充權（Empowerment）三個核心維度",
            items: [
              {
                termEn: `1. Empowerment – <mark class="must-hl">personal dimension</mark> (Slide 51)`,
                termZh: "個人維度（Personal dimension）⭐ 必背",
                isMust: true,
                points: [
                  { en: "Sense of <strong>competence, mastery, strength, and ability</strong> to effect change:", zh: "建立促成改變的四大個人感知：勝任感、掌控感、力量與能力：" },
                  { en: "Experience personal power & believe themselves as competent (<strong>competence</strong>); ability to take control (<strong>mastery</strong>); draw resources from other systems (<strong>strength</strong>); contribute to resource pool of social & physical environments (<strong>ability</strong>).", zh: "相信自己有能力（competence）、能掌控生活（mastery）、懂得從其他系統汲取資源（strength），並能回饋環境資源池（ability）。" }
                ]
              },
              {
                termEn: `2. Empowerment – <mark class="must-hl">interpersonal dimension</mark> (Slide 52)`,
                termZh: "人際維度（Interpersonal dimension）⭐ 必背",
                isMust: true,
                points: [
                  { en: "<strong>Ability to influence others</strong>; social power of positions, roles, communication skills, knowledge, and appearance.", zh: "影響他人的能力；來自職位、角色、溝通技巧、知識與外表的社會影響力。" },
                  { en: "Sources of interpersonal power: Social status (race, gender, class); <strong>Learn new skills and secure new positions</strong>.", zh: "人際權力來源：社會身份（種族、性別、階級），以及透過「學習新技能與取得新角色／職位」提升影響力。" }
                ]
              },
              {
                termEn: "3. Empowerment – Sociopolitical dimension (Slide 53)",
                termZh: "社會政治維度（Sociopolitical dimension）",
                isMust: false,
                points: [
                  { en: "Relationships with social and political structures.", zh: "與社會及政治結構之間的關係。" },
                  { en: "At the structural level: increase access to and control of resources and chances; develop individual strengths; stress on interpersonal competence. (The more resources, the more likely people master their challenges.)", zh: "結構層面：增加取得及掌握資源與機會的途徑、發展個人優勢、重視人際能力。（資源越充足，人們越有能力駕馭挑戰。）" }
                ]
              }
            ]
          },
          {
            type: "color-formula",
            titleEn: "3 Intervention Strategies, Levels, Methods & Color-Coded Plan Formula (Slides 54–55)",
            titleZh: "3 大介入策略、3 層面、介入方法與 Slide 55 彩色句式公式",
            strategies: [
              { en: "1. Strength-based", zh: "優勢為本策略" },
              { en: "2. Empowerment approach (can combine into strength-based empowerment)", zh: "充權取向（可結合成「優勢充權取向」）" },
              { en: "3. Ecosystems perspective (refer to the 7 concepts)", zh: "生態系統視角（結合 7 大概念）" }
            ],
            levelsMethods: [
              { en: `<mark class="must-hl">Intervention levels</mark>: micro, mezzo, or macro level.`, zh: "介入層面：微觀（micro）、中觀（mezzo）或宏觀（macro）。" },
              { en: `<mark class="must-hl">Intervention methods</mark>: case (micro), group or programs (mezzo), or community / societal programs / policy (macro).`, zh: "介入方法：個案（微觀）、小組或活動計劃（中觀）、社區／社會計劃／政策倡議（宏觀）。" }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C6-CP2",
            questionEn: "In the Slide 55 example sentence, 'providing a developmental group' represents which element of an intervention plan?",
            questionZh: "在第 55 頁彩色例句中，紅色底的「a developmental group（發展性小組）」屬於介入計劃哪一項要素？",
            options: [
              { labelEn: "Intervention method (mezzo level group)", labelZh: "介入方法（Intervention method — 中觀層面小組）" },
              { labelEn: "Intervention level", labelZh: "介入層面（mezzo level 才是介入層面）" },
              { labelEn: "Intervention strategy", labelZh: "介入策略（strength-based 才是介入策略）" }
            ],
            correctIndex: 0,
            explanationEn: "Slide 55 color-codes: [strength-based] = intervention strategy; [mezzo level] = intervention level; [a developmental group] = intervention method; [an aim of increasing self-esteem] = aim.",
            explanationZh: "第 55 頁彩色對應：綠色是介入策略（strength-based）、青藍是介入層面（mezzo level）、紅色是介入方法（a developmental group）、紫紅是目標（increasing self-esteem）。"
          }
        ]
      },
      {
        id: "C6-S3",
        slideRef: "Slide 56 & Vocab §5 (p. 4)",
        titleEn: "3. The 6-Column Standard Intervention Framework (Marsha Model + Practice Cases)",
        titleZh: "三、標準 6 欄介入框架表（Marsha 原版示範 ＋ 2 大實戰填表練習＋防空泛偵測）",
        blocks: [
          {
            type: "intervention-lab",
            titleEn: "Standard 6-Column Intervention Plan Builder",
            titleZh: "先讀 Marsha 完整 6 欄示範表（對齊 Slide 56 配色），再挑戰「S1 新來港學生」與「壓力爆煲照顧者」填表練習！"
          }
        ],
        checkpoints: [
          {
            id: "C6-CP3",
            questionEn: "What are the EXACT 6 columns in the standard intervention framework on Slide 56 & Vocabulary p. 4?",
            questionZh: "第 56 頁與 Vocabulary 第 4 頁的標準介入框架表必須包含哪 6 欄？",
            options: [
              {
                labelEn: "1. Intervention level, 2. Target, 3. Intervention method, 4. Aim (Bio/Psycho/Social), 5. Intervention strategy, 6. Action plan",
                labelZh: "1. 介入層面、2. 對象、3. 介入方法、4. 目標（按 Bio/Psycho/Social 分類）、5. 介入策略、6. 具體行動計劃"
              },
              {
                labelEn: "1. Dilemma, 2. Laws, 3. EPS, 4. Consequences, 5. Decision, 6. Budget",
                labelZh: "兩難、法律、EPS、後果、決定、預算（這是 C7 倫理表！）"
              },
              {
                labelEn: "1. Name, 2. Age, 3. Diagnosis, 4. Medication, 5. Punishment, 6. Closure",
                labelZh: "姓名、年齡、醫學診斷、藥物、懲罰、結案"
              }
            ],
            correctIndex: 0,
            explanationEn: "Both Slide 56 and Vocabulary p. 4 specify the 6 columns: Intervention level, Target, Intervention method, Aim, Intervention strategy, and Action plan.",
            explanationZh: "第 56 頁及 Vocabulary 第 4 頁明確規定 6 欄：Intervention level / Target / Intervention method / Aim / Intervention strategy / Action plan。"
          }
        ]
      }
    ],
    recall: {
      stage1: [
        {
          id: "C6-R1-1",
          isMust: true,
          type: "order",
          promptEn: "Arrange the 6 columns of the Standard Intervention Plan Table (Slide 56) from left to right:",
          promptZh: "由左至右排列 Slide 56 標準 6 欄介入表的欄位順序：",
          items: [
            "Intervention level (micro, mezzo, macro)",
            "Target",
            "Intervention method (case, group, program etc.)",
            "Aim",
            "Intervention strategy (strength-based, empowerment approach, ecosystems perspective)",
            "Action plan"
          ],
          hintZh: "層面 → 對象 → 方法 → 目標（Bio/Psycho/Social）→ 策略 → 具體行動計劃。"
        },
        {
          id: "C6-R1-2",
          isMust: true,
          type: "order",
          promptEn: "Arrange the 3 dimensions of Empowerment (Slides 51–53) from individual to structural:",
          promptZh: "由個人到社會結構排列「充權（Empowerment）」的 3 個維度：",
          items: [
            "Personal dimension",
            "Interpersonal dimension",
            "Sociopolitical dimension"
          ],
          hintZh: "Personal（個人）→ Interpersonal（人際）→ Sociopolitical（社會政治）。"
        }
      ],
      stage2: [
        {
          id: "C6-R2-1",
          isMust: true,
          titleEn: "Complete Strengths Perspective, Empowerment & 3 Intervention Strategies",
          titleZh: "填寫優勢視角、充權與三大介入策略必背關鍵字",
          template: `• Strengths perspective shifts from problem-oriented to ___0___ views, and from "expert treatment" to a ___1___ professional language.\n• Empowerment personal dimension: sense of ___2___, mastery, strength, and ability.\n• Three intervention strategies (Vocab §5): 1) ___3___, 2) ___4___ (can combine into strength-based empowerment), 3) ___5___.\n• Intervention methods: ___6___ (micro), ___7___ (mezzo), or ___8___ (macro).`,
          orderedMatters: true,
          blanks: [
            { answer: "strength-oriented", alternatives: ["strength oriented", "strengths-oriented"], label: "優勢導向" },
            { answer: "strength-promoting", alternatives: ["strength promoting"], label: "促進優勢" },
            { answer: "competence", alternatives: [], label: "勝任感" },
            { answer: "strength-based", alternatives: ["Strength-based"], label: "優勢為本" },
            { answer: "empowerment approach", alternatives: ["Empowerment approach", "empowerment"], label: "充權取向" },
            { answer: "ecosystems perspective", alternatives: ["Ecosystems perspective"], label: "生態系統視角" },
            { answer: "case", alternatives: [], label: "個案" },
            { answer: "group or programs", alternatives: ["group", "groups or programs", "group and program"], label: "小組或活動計劃" },
            { answer: "community/ societal programs/ policy", alternatives: ["community", "policy", "community/societal programs/policy"], label: "社區／社會計劃／政策" }
          ],
          modelEn: "Strengths perspective: strength-oriented views; strength-promoting language. Empowerment personal: competence, mastery, strength, ability. Three strategies: strength-based, empowerment approach, ecosystems perspective. Methods: case (micro), group or programs (mezzo), community/societal programs/policy (macro).",
          modelZh: "優勢視角：優勢導向、促進優勢語言；個人充權：勝任感；三大策略：優勢為本、充權取向、生態系統視角；方法：個案（微）、小組或計劃（中）、社區／社會計劃／政策（宏）。"
        }
      ],
      stage3: [
        {
          id: "C6-R3-1",
          isMust: true,
          category: "6-Column Plan & Strategies",
          promptEn: "List the 3 intervention strategies, explain how to practice Strengths Perspective & Empowerment, and draft a concrete 6-column intervention entry (e.g., for Marsha or the S1 student).",
          promptZh: "默寫 3 大介入策略、優勢視角與充權要點，並寫出一項具體的 6 欄介入表內容（如 Marsha 或 S1 學生，不可只寫空泛詞語）。",
          hints: {
            category: "3 Strategies + Strengths/Empowerment Principles + Concrete 6-Column Plan",
            structure: "Strategies (Strength-based, Empowerment [personal/interpersonal/sociopolitical], Ecosystems) → Practice shift (problem->strength, past->future, expert->strength-promoting language) → 6 Columns (Level | Target | Method | Aim [Bio/Psycho/Social] | Strategy | Action plan with frequency & concrete activities).",
            firstLetters: "Strategies: S___-b___, E___ a___ (p___/i___/s___), E___ p___. 6 Columns: I___ l___ | T___ | I___ m___ | A___ | I___ s___ | A___ p___."
          },
          modelEn: "The three intervention strategies are: (1) Strength-based, (2) Empowerment approach (which can combine into strength-based empowerment across personal, interpersonal, and sociopolitical dimensions), and (3) Ecosystems perspective. To practice the strengths perspective, social workers shift from problem-oriented to strength-oriented views, from the past to the future realistically, and from 'expert treatment' to a 'strength-promoting' professional language. Using the 6-column framework for Marsha (Micro & Mezzo): Intervention level = Micro and Mezzo; Target = Marsha; Intervention method = Case, group and program; Aim = Biological: weight deduction; Psychological: self-understanding and emotional management; Intervention strategy = Strength-based (increasing self-understanding and developing strengths in sports) & empowerment approach (training on nutrient, recipe design and cooking) plus whole-school program and Parents' Day joint cooking contest; Action plan = Individual counseling once a week, one hour of Pilates or Yoga every night, balanced diet without McDonald's, nutrient class and cooking workshop, and joining Culinary Class Wars (黑白大廚).",
          modelEnSentences: [
            { en: "Three strategies: Strength-based, Empowerment approach (personal, interpersonal, sociopolitical dimensions), and Ecosystems perspective.", zh: "三大策略：優勢為本、充權取向（個人、人際、社會政治維度）及生態系統視角。" },
            { en: "Strengths perspective shifts from problem-oriented to strength-oriented views, past to future, and 'expert treatment' to 'strength-promoting' language.", zh: "優勢視角由問題導向轉為優勢導向、過去轉向未來，並以促進優勢語言代替專家治療標籤。" },
            { en: "6-column framework: Intervention level | Target | Intervention method | Aim (Bio/Psycho/Social) | Intervention strategy | Action plan.", zh: "6 欄框架：介入層面｜對象｜介入方法｜目標（按生/心/社分類）｜介入策略｜具體行動計劃。" },
            { en: "Marsha concrete Action plan: Weekly individual counseling, nightly 1-hour Pilates/Yoga, balanced diet without McDonald's, nutrient & cooking workshop, Parents' Day joint cooking contest.", zh: "Marsha 具體行動：每週個別輔導一次、每晚 1 小時普拉提或瑜伽、戒快餐均衡飲食、營養烹飪工作坊、家長日親子烹飪比賽。" }
          ],
          keywords: ["strength-based", "empowerment approach", "ecosystems perspective", "strength-promoting", "intervention level", "target", "intervention method", "aim", "intervention strategy", "action plan"],
          rubricChecklist: [
            "寫出 3 大策略（Strength-based / Empowerment approach / Ecosystems perspective）",
            "指出優勢視角語言轉向（expert treatment -> strength-promoting language）",
            "寫齊 6 欄名稱及具體內容（Action plan 有頻率、具體活動，無空泛字眼）"
          ]
        }
      ]
    },
    marshaExampleTable: {
      columns: [
        { key: "level", label: "Intervention level (micro, mezzo, macro)", colorClass: "col-orange" },
        { key: "target", label: "Target", colorClass: "col-white" },
        { key: "method", label: "Intervention method (case, group, program etc.)", colorClass: "col-blue" },
        { key: "aim", label: "Aim", colorClass: "col-green" },
        { key: "strategy", label: "Intervention strategy (strength-based, empowerment approach, ecosystems perspective)", colorClass: "col-purple" },
        { key: "action", label: "Action plan", colorClass: "col-peach" }
      ],
      row: {
        level: "For example, Micro and Mezzo",
        target: "Marsha",
        method: "Case, group and program",
        aim: "Biological – weight deduction\nPsychological – self-understanding and emotional management",
        strategy: "Strength-based by increasing self-understanding;\nStrength-based by developing her strengths in other sports, empowerment approach by giving training on nutrient and recipe design as well as cooking;\nWhole-school program on nutrient, cooking and fine-dining;\nParents’ Day – joint cooking contest",
        action: "Individual counseling once a week\nOne hour of Pilates or Yoga every night,\nBalanced diet without McDonald,\nNutrient class and cooking workshop,\nJoin the Culinary Class Wars (黑白大廚)"
      },
      rowZh: {
        level: "微觀及中觀（Micro and Mezzo）",
        target: "Marsha（案主）",
        method: "個案、小組及計劃（Case, group and program）",
        aim: "生理（Biological）— 減重；\n心理（Psychological）— 自我了解及情緒管理",
        strategy: "優勢為本（增進自我了解、發展其他運動強項）；充權取向（提供營養、食譜設計及烹飪訓練）；全校營養、烹飪及餐飲計劃；家長日親子烹飪比賽",
        action: "每週個別輔導一次；每晚一小時普拉提或瑜伽；均衡飲食戒除麥當勞；營養班及烹飪工作坊；參加校內《黑白大廚》烹飪活動"
      }
    },
    interventionPracticeCases: [
      {
        id: "int-s1",
        titleEn: "Practice Case 1: S1 Newly Arrived Mainland Student (School Social Work)",
        titleZh: "實戰填表 1：S1 內地新來港中一學生（駐校社工個案）",
        briefZh: "背景：小六起從內地來港、不諳廣東話，認知上缺乏解難技巧，情緒上擔憂恐懼新環境，未能交友及應付功課；父母忙碌忽略適應需要，教師亦未轉介社工。請用 6 欄框架設計 Micro + Mezzo 介入計劃。",
        modelRow: {
          level: "Micro and Mezzo",
          target: "S1 student (Micro); Parents, Teachers & Classmates (Mezzo)",
          method: "Case (individual counseling), Group (bilingual buddy / adaptation group), Program (whole-school cultural inclusion)",
          aim: "Psychological – reduce school anxiety & build problem-solving skills;\nSocial – expand peer friendship network, improve Cantonese communication & enhance parent-child connection",
          strategy: "Strength-based (value student's Putonghua/resilience strengths); Empowerment approach (personal problem-solving & interpersonal Cantonese skills); Ecosystems perspective (connect family, teachers, classmates & SSW to break closed systems)",
          action: "1) Weekly 45-min individual counseling on problem-solving & emotional coping;\n2) 6-session after-school Cantonese & peer-buddy developmental group;\n3) Bi-weekly parent-teacher-SSW review meeting to guide parental emotional support;\n4) Whole-school Cantonese-Putonghua cultural week program"
        }
      },
      {
        id: "int-caregiver",
        titleEn: "Practice Case 2: Overwhelmed Stroke Caregiver (IFSC / DECC Service)",
        titleZh: "實戰填表 2：壓力爆煲的中風長者照顧者（IFSC / DECC 個案）",
        briefZh: "背景：58 歲陳女士全職照顧中風丈夫，長期腰背痛、失眠（Bio），因丈夫脾氣暴躁而感到內疚與無助（Psycho），沒有社交生活亦不懂申請社區暫託資源（Social），子女甚少分擔。請用 6 欄框架設計介入計劃。",
        modelRow: {
          level: "Micro and Mezzo (linking to Macro)",
          target: "Mrs. Chan (Micro); Family members & Caregiver peers (Mezzo)",
          method: "Casework, Support & skills training group, Family counseling, Referral",
          aim: "Biological – relieve physical exhaustion & back strain;\nPsychological – validate negative feelings & reduce guilt/helplessness;\nSocial – rebuild caregiver peer support & share family caregiving duties",
          strategy: "Strength-based (acknowledge her caregiving competence & resilience); Empowerment approach (personal mastery of lifting/relaxation skills & access to respite resources); Ecosystems perspective (mobilize family & community respite systems)",
          action: "1) Bi-weekly individual counseling to express caregiving stress & reframe self-care;\n2) 6-week caregiver support & safe-transfer skills training group;\n3) Arrange 1 family meeting with adult children to schedule weekend respite rota;\n4) Refer to Macro community respite service and physiotherapy clinic"
        }
      }
    ]
  },

  // =========================================================================
  // C7: An Ethical Decision-Making Model & EPS
  // =========================================================================
  {
    id: "C7",
    day: 4,
    pdfPage: 57,
    titleEn: "Ethical Decision-Making & EPS",
    titleZh: "倫理決策模式與倫理原則篩檢（EPS）",
    subtitleEn: "5-Step Ethical Model, EPS 7-Tier Absolute Order, Jolie Case & Understanding Gauntlet",
    subtitleZh: "5 大步驟（含諮詢督導）、EPS 7 級絕對次序、Jolie 6 欄分析表 ＋「測試係咪真係識」情境闖關",
    icon: "🧭",
    sections: [
      {
        id: "C7-S1",
        slideRef: "Slides 58–62, 64–67 & Vocab §6",
        titleEn: "1. The 5-Step Ethical Decision-Making Model (Steps 1a–5 + Remarks)",
        titleZh: "一、倫理決策五步曲（Step 1a 至 Step 5 ＋ 督導批准關鍵備註）",
        blocks: [
          {
            type: "breakdown",
            titleEn: "Complete 5-Step Model (Slides 58–67 & Vocab §6)",
            titleZh: "5 步倫理決策流程詳解（黃色必背標示）",
            items: [
              {
                termEn: `Step 1 (1a & 1b): <mark class="must-hl">Identify dilemmas and potential issues</mark>`,
                termZh: "第一步：識別兩難境地與潛在議題（兩難境地／左右為難）",
                isMust: true,
                points: [
                  { en: `1a. <mark class="must-hl">Examine the problem from various perspectives</mark>; avoid one-dimensional solution; dilemmas do not have right or wrong answers; <mark class="must-hl">include clients to begin at the initial step and continues throughout the process</mark>; document decisions and actions.`, zh: "1a. 從多角度檢視問題，避免單一答案思維；倫理兩難沒有絕對對錯；從第一步起全程讓案主參與；記錄決定與行動。" },
                  { en: `1b. <mark class="must-hl">List and describe the critical issues</mark> & discard irrelevance; <mark class="must-hl">evaluate the rights, responsibilities and welfare of all those people affected</mark> by the situation; consider cultural context; promote client independence & self-determination; consider least-harm & best-safeguard to client's welfare.`, zh: "1b. 列出關鍵議題並剔除無關資訊；評估所有受影響人士的「權利（rights）、責任（responsibilities）及福祉（welfare）」；顧及文化處境、促進案主自決、尋求傷害最小及最能保障福祉的方案。" }
                ]
              },
              {
                termEn: `Step 2 (2a & 2b): <mark class="must-hl">Apply applicable laws and code of ethics</mark>`,
                termZh: "第二步：應用相關法律與專業倫理守則",
                isMust: true,
                points: [
                  { en: `2a. <mark class="must-hl">Keep up to date on relevant laws</mark>, especially in matters of <mark class="must-hl">keeping or breaking confidentiality</mark>; understand current rules and regulations of the agency.`, zh: "2a. 緊貼相關法律（尤其涉及「保密或打破保密」的法例），並了解所屬機構的現行規章。" },
                  { en: `2b. <mark class="must-hl">Review the code of ethics</mark>; <mark class="must-hl">apply ethical standards</mark> to specify the case; consider whether own values disagree with a standard; consult and seek guidance & approval in resolving the dilemma.`, zh: "2b. 檢視倫理守則並將倫理標準應用於具體個案；省察個人價值觀是否與守則有張力；尋求諮詢、指引與批准。" }
                ]
              },
              {
                termEn: `Step 3: <mark class="must-hl">Apply Ethical Principles Screen (EPS)</mark>`,
                termZh: "第三步：應用倫理原則篩檢（EPS）— 詳見下一節 7 級絕對次序！",
                isMust: true,
                points: [
                  { en: "Rank conflicting ethical principles strictly using the 7-level EPS hierarchy (Protection of life → Beneficence).", zh: "嚴格按 EPS 7 級優先次序排列衝突的倫理原則（由生命保護至善行）。" }
                ]
              },
              {
                termEn: `Step 4 (4a & 4b): <mark class="must-hl">Consider possible actions and explore their consequences</mark>`,
                termZh: "第四步：考慮可行行動及探討不同決定的後果",
                isMust: true,
                points: [
                  { en: `4a. <mark class="must-hl">Brainstorm</mark> possible courses of action; identify a <mark class="must-hl">possibility</mark> most useful; <mark class="must-hl">evaluate each option</mark> wrt potential consequences for all parties; <mark class="must-hl">eliminate</mark> those that <mark class="must-hl">do not promise</mark> desirable results or have more problematic results.`, zh: "4a. 腦力激盪各可行行動；識別最有用的方案；評估每個選項對所有相關方的潛在後果；剔除無法帶來理想結果或後果更惡劣的選項。" },
                  { en: `4b. Think the <mark class="must-hl">implications of each course of action</mark> for the client; <mark class="must-hl">discussion with the client</mark> about the consequences; continue brainstorming, reflection & consultation; <mark class="must-hl">review the consequences</mark> to check if any new ethical problems arise.`, zh: "4b. 思考每個行動對案主的深層影響；與案主討論後果；持續反思及諮詢；檢視主要決定會否衍生新倫理問題。" }
                ]
              },
              {
                termEn: `Step 5 & Important Remarks: <mark class="must-hl">Decide the best course of action & follow up</mark>`,
                termZh: "第五步及重要備註：決定最佳行動、諮詢督導獲批、跟進評估、反思與紀錄",
                isMust: true,
                points: [
                  { en: `5. Carefully consider info from various sources (the <mark class="must-hl">more obvious the dilemma</mark>, the <mark class="must-hl">clearer is the course of the action</mark>; the more subtle, the more difficult). <mark class="must-hl">Follow up on the situation</mark> after action started to evaluate anticipated effect; <mark class="must-hl">reflect on the assessment</mark>; <mark class="must-hl">Documentation</mark>.`, zh: "5. 綜合各方資料作決定（兩難越明顯，行動方向越清晰；越微妙則越困難）。行動展開後跟進評估是否達預期效果、反思評估並作專業紀錄（Documentation）。" },
                  { en: `Important Remark (Slide 67 & Vocab): <mark class="must-hl">Obtain consultation and seek approval whenever it needs</mark> — consult colleagues, supervisor, or expert to <mark class="must-hl">obtain a different perspective</mark> and <mark class="must-hl">view a situation objectively</mark>, avoiding distortions from prejudices, biases, personal needs, or emotional investment.`, zh: "⭐ 必背備註（Slide 67）：必須諮詢同事、督導或專家並取得批准（Consult the supervisor and get approval for the action），藉此獲得不同視角、保持客觀，避免偏見、個人需要或過度情感投入扭曲判斷。" }
                ]
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C7-CP1",
            questionEn: "According to Slide 67 ('Important remarks'), why must a social worker consult colleagues or a supervisor and seek approval?",
            questionZh: "根據第 67 頁重要備註，為何社工處理倫理兩難時必須諮詢同事或督導並尋求批准？",
            options: [
              {
                labelEn: "To obtain a different perspective and view the situation objectively, preventing prejudices, biases, personal needs, or emotional investment from distorting judgment",
                labelZh: "獲得不同視角並客觀審視處境，防止偏見、個人需要或情感投入扭曲對兩難的判斷"
              },
              {
                labelEn: "To shift all legal blame onto the supervisor so the social worker does not need documentation",
                labelZh: "把所有法律責任推給督導，從而免除個案紀錄"
              },
              {
                labelEn: "Because clients should never be included in ethical decision-making",
                labelZh: "因為案主不應參與任何倫理決策過程"
              }
            ],
            correctIndex: 0,
            explanationEn: "Slide 67 highlights obtaining consultation and approval to gain a different perspective and view the situation objectively, avoiding distortion by prejudices, biases, personal needs, or emotional investment.",
            explanationZh: "第 67 頁指出諮詢與獲批能提供不同視角，幫助客觀評估，免受個人偏見或情感投入影響。"
          }
        ]
      },
      {
        id: "C7-S2",
        slideRef: "Slide 63 & Vocab §6 (p. 5)",
        titleEn: "2. Ethical Principles Screen (EPS) — The Absolute 7-Level Hierarchy",
        titleZh: "二、倫理原則篩檢（EPS）7 級絕對次序（次序錯一格即失分！）",
        blocks: [
          {
            type: "eps-ladder",
            titleEn: "EPS Hierarchy (Rank 1 Highest Priority → Rank 7)",
            titleZh: "EPS 7 級優先次序階梯（⭐ 必須一字不漏按次序背熟）",
            tiers: [
              { rank: 1, en: `<mark class="must-hl">Protection of life</mark>`, zh: "生命保護（最高優先！）", descEn: "Prioritizing the safety and well-being of individuals.", descZh: "優先保障個人生命安全與基本安危（高於保密與自決！）。" },
              { rank: 2, en: `<mark class="must-hl">Social justice</mark>`, zh: "社會公義", descEn: "Advocating for fairness and equality in society.", descZh: "倡議社會公平與平等權利（如反歧視、平等就學／醫療）。" },
              { rank: 3, en: `<mark class="must-hl">Confidentiality</mark>`, zh: "保密", descEn: "Upholding the privacy rights of clients.", descZh: "維護案主私隱權（僅次於生命保護與社會公義）。" },
              { rank: 4, en: `<mark class="must-hl">Truthfulness</mark> (誠實)`, zh: "誠實", descEn: "Maintaining honesty in communications.", descZh: "在溝通中保持誠實、不欺瞞案主或相關持份者。" },
              { rank: 5, en: `<mark class="must-hl">Fidelity</mark> (忠誠)`, zh: "忠誠／信守承諾", descEn: "Keeping promises and commitments made to clients.", descZh: "信守對案主作出的專業承諾與責任。" },
              { rank: 6, en: `<mark class="must-hl">Autonomy</mark>`, zh: "自主／自決", descEn: "Respecting client's rights to make their own decisions.", descZh: "尊重案主為自己作決定的權利。" },
              { rank: 7, en: `<mark class="must-hl">Beneficence</mark> (善行)`, zh: "善行（為案主最佳利益行事）", descEn: "Acting in the best interest of clients to promote their welfare.", descZh: "以案主最佳利益出發去促進其福祉。" }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C7-CP2",
            questionEn: "Which EPS rank is higher: Confidentiality or Truthfulness? And which is higher: Autonomy or Fidelity?",
            questionZh: "在 EPS 7 級次序中，Confidentiality 與 Truthfulness 哪一項較優先？Fidelity 與 Autonomy 哪一項較優先？",
            options: [
              {
                labelEn: "Confidentiality (#3) > Truthfulness (#4); Fidelity (#5) > Autonomy (#6)",
                labelZh: "Confidentiality (#3) 高於 Truthfulness (#4)；Fidelity (#5) 高於 Autonomy (#6)"
              },
              {
                labelEn: "Truthfulness (#3) > Confidentiality (#4); Autonomy (#5) > Fidelity (#6)",
                labelZh: "Truthfulness 高於 Confidentiality；Autonomy 高於 Fidelity"
              },
              {
                labelEn: "Beneficence (#1) is highest above Protection of life",
                labelZh: "Beneficence 排第 1 位，高於 Protection of life"
              }
            ],
            correctIndex: 0,
            explanationEn: "Exact order: 1. Protection of life → 2. Social justice → 3. Confidentiality → 4. Truthfulness → 5. Fidelity → 6. Autonomy → 7. Beneficence.",
            explanationZh: "口訣記憶：「生命(1)公義(2)保(3)誠(4)忠(5)，自主(6)善行(7)在最後！」"
          }
        ]
      },
      {
        id: "C7-S3",
        slideRef: "Slides 68–69",
        titleEn: "3. Jolie & Pitt Case Model Table + '測試係咪真係識' Scenario Gauntlet",
        titleZh: "三、Jolie & Pitt 6 欄完整示範表 ＋「測試係咪真係識」倫理實戰闖關",
        blocks: [
          {
            type: "jolie-table",
            titleEn: "Tutorial Six – Jolie's Case: 6-Column Ethical Analysis Table (Slides 68–69)",
            titleZh: "Jolie 個案完整 4 大兩難示範表（Slides 68–69 原版對照）"
          },
          {
            type: "ethical-gauntlet",
            titleEn: "Interactive Mastery Challenge: '測試係咪真係識' (5 Progressive Scenarios)",
            titleZh: "全部答通先算真掌握！逐關拆解 Jolie 四大困境 ＋ 社工自殘保密急症處理"
          }
        ],
        checkpoints: [
          {
            id: "C7-CP3",
            questionEn: "In Jolie's study vs. pregnancy dilemma (Slide 68), which ordinance applies if the school tries to force her withdrawal or expulsion?",
            questionZh: "在 Jolie 個案「學業 vs 懷孕」（Slide 68）的兩難中，若校方企圖以各種藉口逼她退學或開除學籍，涉及哪條法例？",
            options: [
              {
                labelEn: "Sex Discrimination Ordinance (no right for the school to discontinue her study; EPS includes Truthfulness, Social justice, Beneficence, Confidentiality)",
                labelZh: "《性別歧視條例》（Sex Discrimination Ordinance）— 學校無權逼她停學，應探討 Zoom 上課或休學選項"
              },
              {
                labelEn: "Marriage Ordinance",
                labelZh: "《婚姻條例》（註：這是第 4 行討論應否結婚才涉及！）"
              },
              {
                labelEn: "No laws apply; school reputation overrides student study rights",
                labelZh: "不涉及任何法例，學校聲譽高於學生受教育權"
              }
            ],
            correctIndex: 0,
            explanationEn: "Slide 68 explicitly cites 'Sex discrimination ordinance (if using any means to make Jolie's withdrawal or school's expulsion by any excuse)' under column 2, with EPS: Truthfulness; social justice; beneficence; confidentiality.",
            explanationZh: "第 68 頁第 2 欄清楚寫明 Sex discrimination ordinance，EPS 考慮 Truthfulness、social justice、beneficence 及 confidentiality，最終與校方商討 Zoom 或休學安排。"
          }
        ]
      }
    ],
    recall: {
      stage1: [
        {
          id: "C7-R1-1",
          isMust: true,
          type: "order",
          promptEn: "Arrange the 7 principles of the Ethical Principles Screen (EPS) in ABSOLUTE priority order (Rank 1 to 7):",
          promptZh: "按絕對優先次序排列 EPS 7 級倫理原則（第 1 級至第 7 級 — 次序錯即錯！）：",
          items: [
            "Protection of life",
            "Social justice",
            "Confidentiality",
            "Truthfulness",
            "Fidelity",
            "Autonomy",
            "Beneficence"
          ],
          hintZh: "口訣：生命(1) → 公義(2) → 保密(3) → 誠實(4) → 忠誠(5) → 自主(6) → 善行(7)。"
        },
        {
          id: "C7-R1-2",
          isMust: true,
          type: "order",
          promptEn: "Arrange the 5 steps of the Ethical Decision-Making Model (Slide 58) in order:",
          promptZh: "按第 58 頁流程排列倫理決策模式 5 大步驟：",
          items: [
            "Identify dilemmas and potential issues",
            "Apply applicable laws and code of ethics",
            "Apply Ethical Principles Screen (EPS)",
            "Consider possible actions and explore their consequences",
            "Decide the best actions and follow up with assessment"
          ],
          hintZh: "識兩難(1) → 查法例守則(2) → EPS 排序(3) → 想行動評估後果(4) → 決定、跟進評估與紀錄(5)。"
        }
      ],
      stage2: [
        {
          id: "C7-R2-1",
          isMust: true,
          titleEn: "Complete the 7-Tier EPS & 5-Step Ethical Decision-Making Keywords",
          titleZh: "填寫 EPS 7 級次序與 5 步決策模式必背關鍵詞",
          template: `EPS absolute order:\n1. ___0___ → 2. ___1___ → 3. ___2___ → 4. ___3___ → 5. ___4___ → 6. ___5___ → 7. ___6___.\n\nKey Model Actions:\n• Step 1b: Evaluate the ___7___, responsibilities and welfare of all affected people.\n• Step 4b: ___8___ with the client about consequences; consult the ___9___ and get ___10___.\n• Step 5: Follow up, reflect on the assessment, and ___11___.`,
          orderedMatters: true,
          blanks: [
            { answer: "Protection of life", alternatives: [], label: "生命保護" },
            { answer: "Social justice", alternatives: [], label: "社會公義" },
            { answer: "Confidentiality", alternatives: [], label: "保密" },
            { answer: "Truthfulness", alternatives: [], label: "誠實" },
            { answer: "Fidelity", alternatives: [], label: "忠誠" },
            { answer: "Autonomy", alternatives: [], label: "自主" },
            { answer: "Beneficence", alternatives: [], label: "善行" },
            { answer: "rights", alternatives: [], label: "權利" },
            { answer: "Discuss", alternatives: ["Discussion", "discuss"], label: "與案主討論" },
            { answer: "supervisor", alternatives: [], label: "督導" },
            { answer: "approval", alternatives: [], label: "批准" },
            { answer: "documentation", alternatives: ["Documentation"], label: "文件紀錄" }
          ],
          modelEn: "EPS: Protection of life, Social justice, Confidentiality, Truthfulness, Fidelity, Autonomy, Beneficence. Evaluate rights, responsibilities and welfare; discuss with client; consult supervisor and get approval; documentation.",
          modelZh: "EPS：生命保護、社會公義、保密、誠實、忠誠、自主、善行；評估權利責任福祉；與案主討論後果；諮詢督導獲批；文件紀錄。"
        }
      ],
      stage3: [
        {
          id: "C7-R3-1",
          isMust: true,
          category: "5 Steps + EPS + Jolie Case",
          promptEn: "Outline the 5-step Ethical Decision-Making Model (including supervisor consultation & documentation), list the 7 EPS tiers in exact order, and illustrate one dilemma from Jolie's case.",
          promptZh: "默寫倫理決策模式 5 個步驟（含諮詢督導及文件紀錄）、EPS 7 級絕對次序，並舉 Jolie 個案其中一個兩難作 6 欄分析。",
          hints: {
            category: "5-Step Ethical Model + 7-Rank EPS + Jolie Case Illustration",
            structure: "Steps 1–5 (Dilemmas & issues -> Laws & ethics code -> EPS 1..7 -> Brainstorm/evaluate/discuss/consult supervisor & get approval -> Decide, follow up, reflect, document) + Jolie dilemma (e.g., study vs pregnancy -> Sex Discrimination Ordinance).",
            firstLetters: "Step 1: I___ d___ & p___ i___; Step 2: A___ l___ & c___; Step 3 EPS: P___ of l___, S___ j___, C___, T___, F___, A___, B___; Step 4: B___, e___, e___, d___ with c___, c___ s___ & get a___; Step 5: D___, f___ u___, r___, d___."
          },
          modelEn: "The 5-step Ethical Decision-Making Model consists of: Step 1: Identify dilemmas and potential issues (examine from various perspectives, include client from initial step, evaluate rights, responsibilities and welfare of all affected parties). Step 2: Apply applicable laws and code of ethics (especially confidentiality laws and agency regulations; review ethical standards). Step 3: Apply Ethical Principles Screen (EPS) in strict hierarchy: (1) Protection of life, (2) Social justice, (3) Confidentiality, (4) Truthfulness, (5) Fidelity, (6) Autonomy, (7) Beneficence. Step 4: Consider possible actions and explore consequences (brainstorm, evaluate each option, eliminate unpromising options, discuss consequences with client, consult supervisor and get approval). Step 5: Decide the best actions and follow up with assessment (follow up to evaluate effects, reflect on assessment, documentation). For example, in Jolie's study vs. pregnancy dilemma, the school wants to protect its reputation, which triggers the Sex Discrimination Ordinance if forcing withdrawal. Using EPS (Truthfulness, Social justice, Beneficence, Confidentiality), the worker lets Jolie know the school has no right to discontinue her study and discusses Zoom or study leave options with the school.",
          modelEnSentences: [
            { en: "Step 1: Identify dilemmas and potential issues (various perspectives; include clients; evaluate rights, responsibilities & welfare of all affected).", zh: "第一步：識別兩難與潛在議題（多角度審視、讓案主參與、評估所有受影響人士的權利、責任與福祉）。" },
            { en: "Step 2: Apply applicable laws and code of ethics (laws on confidentiality, agency rules, code of ethics).", zh: "第二步：應用相關法例（尤重保密法例與機構守則）及專業倫理守則。" },
            { en: "Step 3 (EPS absolute order): 1. Protection of life → 2. Social justice → 3. Confidentiality → 4. Truthfulness → 5. Fidelity → 6. Autonomy → 7. Beneficence.", zh: "第三步（EPS 絕對次序）：生命保護 → 社會公義 → 保密 → 誠實 → 忠誠 → 自主 → 善行。" },
            { en: "Step 4: Brainstorm actions, evaluate/eliminate options, discuss consequences with client, and consult supervisor to get approval.", zh: "第四步：腦力激盪、評估與淘汰選項、與案主討論後果，並諮詢督導取得批准。" },
            { en: "Step 5: Decide best actions, follow up with assessment, reflect, and documentation.", zh: "第五步：決定最佳行動、跟進評估成效、反思並作專業紀錄。" }
          ],
          keywords: ["protection of life", "social justice", "confidentiality", "truthfulness", "fidelity", "autonomy", "beneficence", "rights, responsibilities", "supervisor", "approval", "documentation", "sex discrimination ordinance"],
          rubricChecklist: [
            "準確列出 5 個步驟及每步核心動作",
            "絕對正確排列 EPS 7 級次序",
            "提及諮詢同事／督導並取得批准、跟進反思與文件紀錄",
            "結合 Jolie 個案至少一個兩難（如父母反對或學校退學與性別歧視條例）說明"
          ]
        }
      ]
    },
    jolieTable: [
      {
        dilemma: "Jolie’s planning vs parents’ objection",
        dilemmaZh: "Jolie 自己的生育／未來計劃 vs 父母反對",
        issues: "Parents – Relationship with daughter breaks up (welfare of parents)",
        issuesZh: "父母：與女兒關係破裂的風險（父母福祉）",
        lawsCode: "No laws violation; self-determination of Jolie",
        lawsCodeZh: "沒有違法；涉及 Jolie 的案主自決權",
        eps: "Protection of life; autonomy; beneficence",
        epsZh: "生命保護；自主；善行",
        actions: "Can parents’ objection be lessened? Then, parent-child relationship can be kept",
        actionsZh: "能否緩和父母反對？從而維繫親子關係",
        decision: "Communications with Jolie’s parents to increase mutual understanding and work out the alternatives",
        decisionZh: "與 Jolie 父母溝通，增進彼此理解並商討折衷替代方案"
      },
      {
        dilemma: "Jolie’s study vs pregnancy",
        dilemmaZh: "Jolie 繼續學業 vs 懷孕",
        issues: "School – Protect reputation (rights of school)",
        issuesZh: "校方：擔心校譽受損（學校權利）",
        lawsCode: "Sex discrimination ordinance (if using any means to make Jolie’s withdrawal or school’s expulsion by any excuse)",
        lawsCodeZh: "《性別歧視條例》（若校方以任何藉口逼 Jolie 退學或開除學籍即屬違法）",
        eps: "Truthfulness; social justice; beneficence; confidentiality",
        epsZh: "誠實；社會公義；善行；保密",
        actions: "Let Jolie know telling the truth to school and no rights of school to discontinue her study. Then, Jolie can have more choices in study",
        actionsZh: "讓 Jolie 明白向校方如實交代後，學校無權終止其學業，從而保住更多升學選擇",
        decision: "Discuss with school to explore study modes like zoom and choice of study leave",
        decisionZh: "與校方商討彈性學習模式（如 Zoom 網課及申請產假／休學選擇）"
      },
      {
        dilemma: "Jolie’s parent objection vs Pitt’s parent support",
        dilemmaZh: "Jolie 父母反對 vs Pitt 父母支持（留胎／撫養分歧）",
        issues: "Jolie’s parents – responsibility to Jolie’s prospect;\nPitt’s parents – right and welfare to secure paternal grandson and safeguard Pitt’s moral of responsibility",
        issuesZh: "Jolie 父母顧慮女兒前途；Pitt 父母關注男家孫兒福祉及維護 Pitt 承擔道德責任",
        lawsCode: "Legal abortion; Custody rights; Human relationships",
        lawsCodeZh: "合法終止懷孕法例；撫養權；人際關係價值",
        eps: "Protection of life; Beneficence",
        epsZh: "生命保護；善行",
        actions: "Open communications between them to seek compromise or consensus: Give birth and joint custody etc., decrease the stress levels of both Jolie and Pitt",
        actionsZh: "促成雙方家長開放溝通尋求共識（如生下孩子及共同撫養等選項），減輕 Jolie 與 Pitt 雙方壓力",
        decision: "Communications to increase mutual understanding and work out the alternatives to avoid all decisions made at once",
        decisionZh: "促進雙方理解並擬訂替代方案，避免倉促一次過作出所有重大決定"
      },
      {
        dilemma: "Jolie and Pitt’s marriage or not (break up)",
        dilemmaZh: "Jolie 與 Pitt 應否結婚（抑或分手）",
        issues: "Jolie’s welfare – prenatal and relationship stress;\nPitt’s welfare – guilt and stress about future’s responsibility",
        issuesZh: "Jolie 產前及感情壓力；Pitt 對未來責任感到的內疚與壓力",
        lawsCode: "Marriage Ordinance",
        lawsCodeZh: "《婚姻條例》",
        eps: "Beneficence; autonomy",
        epsZh: "善行；自主",
        actions: "Counseling about intimacy relationship to enhance understanding of marriage, no impulsive decision",
        actionsZh: "提供親密關係輔導，加深對婚姻承諾的理解，避免衝動結婚或決定",
        decision: "Counseling as individual and couple support to them",
        decisionZh: "為兩人提供個別輔導及情侶伴侶支援"
      }
    ],
    ethicalScenarios: [
      {
        id: "eth-1",
        tag: "闖關 1／5 · Jolie 個案（父母反對 vs 案主自決）",
        scenarioEn: "Jolie wants to continue with her own life/pregnancy plan, but her parents strongly object and threaten to cut ties. Does Jolie's choice break any law? Which EPS principles conflict, and what should the social worker decide?",
        scenarioZh: "Jolie 希望按自己的意願作決定，但父母強烈反對並可能導致親子決裂。按倫理決策模式與 EPS，以下哪個判斷最準確？",
        options: [
          {
            labelEn: "No law violation; involves self-determination (Autonomy) vs Protection of life / Beneficence & parents' welfare → Communicate with Jolie's parents to build mutual understanding and explore alternatives",
            labelZh: "無違反法律；考慮生命保護、自主與善行，同時兼顧親子關係 → 與 Jolie 父母溝通，增進理解並尋求折衷替代方案"
          },
          {
            labelEn: "Parents have absolute legal authority, so the worker must force Jolie to obey her parents immediately",
            labelZh: "父母有絕對話事權，社工應直接要求 Jolie 無條件服從父母"
          },
          {
            labelEn: "Ignore the parents completely and refuse any family communication",
            labelZh: "完全漠視父母感受，拒絕與其父母溝通"
          }
        ],
        correctIndex: 0,
        explanationEn: "Matches Slide 68 Row 1: No laws violation; self-determination of Jolie; EPS (Protection of life, autonomy, beneficence); Decision = communicate with Jolie's parents to lessen objection and preserve the parent-child relationship.",
        explanationZh: "完全吻合第 68 頁第 1 行：無違法且牽涉自決與親子關係，EPS 權衡 Protection of life、autonomy 及 beneficence，透過促進親子溝通降低衝突並保住關係。"
      },
      {
        id: "eth-2",
        tag: "闖關 2／5 · Jolie 個案（學業 vs 懷孕 & 學校逼退學）",
        scenarioEn: "Jolie's school fears damaging its reputation and hints she should 'voluntarily withdraw' due to pregnancy. How should the social worker apply Step 2 (Laws), Step 3 (EPS), and Step 5 (Decision)?",
        scenarioZh: "校方為保護聲譽暗示懷孕的 Jolie「自動退學」。社工應用 Step 2（法律）、Step 3（EPS）及 Step 5（決定）時，最正確的專業行動是什麼？",
        options: [
          {
            labelEn: "Invoke Sex Discrimination Ordinance (school has no right to force withdrawal); apply Truthfulness, Social justice, Beneficence & Confidentiality; negotiate Zoom study or study leave with school",
            labelZh: "引用《性別歧視條例》（校方無權逼迫退學）；按誠實、社會公義、善行及保密原則，讓 Jolie 知道自身權利並與校方商討 Zoom 上課或休學安排"
          },
          {
            labelEn: "Advise Jolie to drop out quietly because school reputation ranks #1 in EPS",
            labelZh: "勸 Jolie 靜靜退學，因為「學校聲譽」在 EPS 排第一位"
          },
          {
            labelEn: "Report the story to newspapers before talking to Jolie or consulting a supervisor",
            labelZh: "未與案主商量及未諮詢督導前先向傳媒公開校方名稱"
          }
        ],
        correctIndex: 0,
        explanationEn: "Slide 68 Row 2: Using any excuse to force withdrawal/expulsion breaches the Sex Discrimination Ordinance. EPS prioritizes Truthfulness, Social justice, Beneficence, and Confidentiality, leading to negotiating flexible study modes (Zoom / study leave).",
        explanationZh: "第 68 頁第 2 行明確指出校方若藉詞逼退學將違反《性別歧視條例》；社工運用 Truthfulness、Social justice、Beneficence 與 Confidentiality 與校方磋商 Zoom 或休學安排。"
      },
      {
        id: "eth-3",
        tag: "闖關 3／5 · Jolie 個案（雙方父母對立：終止懷孕 vs 生下孩子）",
        scenarioEn: "Jolie's parents push for termination to protect her future, whereas Pitt's parents insist on keeping the baby to secure a paternal grandson. How should the worker act under EPS and Step 4/5?",
        scenarioZh: "Jolie 父母反對留胎、Pitt 父母堅持要保住男孫，雙方家庭嚴重對立令兩位年輕人極度受壓。社工應如何處理？",
        options: [
          {
            labelEn: "Review Legal abortion, Custody rights & Human relationships; apply Protection of life & Beneficence; facilitate open communication for compromise (e.g., birth & joint custody) and avoid making all major decisions at once",
            labelZh: "審視合法墮胎、撫養權及人際關係；按生命保護與善行，促進雙方開放溝通尋求共識（如共同撫養等選項），避免一次過倉促作所有決定"
          },
          {
            labelEn: "Side with whichever family shouts louder in the intake room",
            labelZh: "哪一方家長聲勢較大就聽從哪一方"
          },
          {
            labelEn: "Tell Jolie she has no say because Pitt's parents want a grandson",
            labelZh: "告訴 Jolie 因男家想要孫子所以她沒有發言權"
          }
        ],
        correctIndex: 0,
        explanationEn: "Slide 69 Row 1: Weighs Legal abortion, Custody rights & Human relationships under Protection of life & Beneficence; promotes open communication to decrease Jolie & Pitt's stress and avoid rushed all-at-once decisions.",
        explanationZh: "第 69 頁第 1 行考慮合法墮胎、撫養權與人際關係，以 Protection of life 與 Beneficence 為基準，協助雙方尋求妥協與共識，減輕壓力並避免倉促決定。"
      },
      {
        id: "eth-4",
        tag: "闖關 4／5 · Jolie 個案（應否立即結婚抑或分手）",
        scenarioEn: "Under prenatal guilt and relationship stress, Jolie and Pitt wonder whether they should marry immediately or break up. What should the worker prioritize?",
        scenarioZh: "面對產前與感情壓力，Jolie 與 Pitt 猶豫是否立即結婚還是分手。按第 69 頁第 2 行，社工應採取什麼專業介入？",
        options: [
          {
            labelEn: "Consider Marriage Ordinance, Beneficence & Autonomy; offer individual and couple counseling on intimacy & marriage so neither makes an impulsive decision",
            labelZh: "參照《婚姻條例》、善行與自主原則；提供個別及情侶輔導助其理解婚姻與親密關係，避免衝動決定"
          },
          {
            labelEn: "Order them to register their marriage immediately to solve Pitt's guilt",
            labelZh: "命令兩人立即註冊結婚以消除 Pitt 的內疚感"
          },
          {
            labelEn: "Tell them to break up immediately without counseling",
            labelZh: "未經輔導就直接建議兩人立即分手"
          }
        ],
        correctIndex: 0,
        explanationEn: "Slide 69 Row 2: Marriage Ordinance; EPS = Beneficence & Autonomy; Action = counseling about intimacy relationship to avoid impulsive decisions, delivered via individual and couple support.",
        explanationZh: "第 69 頁第 2 行以《婚姻條例》、Beneficence 與 Autonomy 為準，提供個別及伴侶輔導，讓兩人理解婚姻責任而不在壓力下衝動決定。"
      },
      {
        id: "eth-5",
        tag: "闖關 5／5 · 社工緊急倫理實務（自殘威脅 vs 保密承諾）",
        scenarioEn: "An 18-year-old youth client at an IFSC tells the social worker he plans to harm himself tonight and begs: 'You promised confidentiality—don't tell anyone!' According to EPS and Step 4/5, which principle wins AND what immediate professional steps must the worker take?",
        scenarioZh: "18 歲青年案主向 IFSC 社工透露今晚打算自殘，並要求社工「信守保密承諾，千萬別告訴任何人」。按 EPS 次序及倫理決策步驟，社工應如何判斷及行動？",
        options: [
          {
            labelEn: "EPS Rank 1 'Protection of life' overrides Rank 3 'Confidentiality' & Rank 5 'Fidelity'; transparently discuss the protective consequence with the client, consult supervisor & get approval immediately, follow up & document",
            labelZh: "EPS 第 1 級「生命保護（Protection of life）」絕對高於第 3 級「保密」及第 5 級「忠誠」；坦誠向案主解釋為何須打破保密，並立即諮詢督導取得批准、啟動護生跟進及完整紀錄"
          },
          {
            labelEn: "Keep absolute silence because Fidelity (#5) and Confidentiality (#3) come above Protection of life",
            labelZh: "為免破壞信任而絕對保密，因為保密和忠誠排在生命保護之上"
          },
          {
            labelEn: "Break confidentiality behind the client's back without consulting a supervisor or writing records",
            labelZh: "不告知案主、不諮詢督導亦不寫紀錄，私下處理"
          }
        ],
        correctIndex: 0,
        explanationEn: "In EPS, Protection of life is #1 (above Confidentiality #3, Fidelity #5, and Autonomy #6). Step 4b & Slide 67 also require discussing consequences with the client and consulting the supervisor for approval, followed by follow-up & documentation (Step 5).",
        explanationZh: "完美結合 C3 與 C7：在 EPS 中 Protection of life 居首位（第 1 級），壓倒保密（第 3 級）與忠誠（第 5 級）；實務上須按 Step 4b 向案主坦誠交代、諮詢督導及獲批，並在 Step 5 跟進評估及文件紀錄！"
      }
    ]
  },

  // =========================================================================
  // C8: The Helping Process
  // =========================================================================
  {
    id: "C8",
    day: 4,
    pdfPage: 70,
    titleEn: "The Helping Process",
    titleZh: "助人過程四階段與五大介入角色",
    subtitleEn: "4 Phases (Beginning → Contracting → Working → Ending in Transition) & 5 Roles",
    subtitleZh: "助人流程四階段細項、3 類求助者、5 類資料／3 來源、3 類問題定義、3 層介入及 5 大角色任務",
    icon: "🔄",
    sections: [
      {
        id: "C8-S1",
        slideRef: "Slides 71–74 & Vocab §7 (p. 6)",
        titleEn: "1. Overview of 4 Phases & Beginning Phase (Engagement + Initial Assessment)",
        titleZh: "一、助人過程四階段全圖 ＆ 開始階段（接觸與初步評估）",
        blocks: [
          {
            type: "helping-flowchart",
            titleEn: "Complete 4-Phase Map of the Helping Process (Slide 71)",
            titleZh: "助人過程四階段完整結構圖（Slide 71 原版對照）",
            phases: [
              {
                nameEn: "1. Beginning",
                nameZh: "開始階段",
                color: "cyan",
                steps: [
                  { en: `<mark class="must-hl">Engagement</mark>`, zh: "建立接觸／投入關係" },
                  { en: `<mark class="must-hl">Assessment</mark> (Initial assessment)`, zh: "初步評估" }
                ]
              },
              {
                nameEn: "2. Contracting",
                nameZh: "訂立契約階段",
                color: "blue",
                steps: [
                  { en: "Assessment (In-depth assessment)", zh: "深入評估" },
                  { en: "Definition of the problem", zh: "界定問題" },
                  { en: "Setting of goals", zh: "訂立目標" },
                  { en: "Selection of alternative methods", zh: "選擇替代／介入方法" },
                  { en: "Establishment of a contract", zh: "訂立工作契約" }
                ]
              },
              {
                nameEn: "3. Working",
                nameZh: "工作／執行階段",
                color: "indigo",
                steps: [
                  { en: "Action leading towards the desired goal", zh: "朝向目標採取介入行動" },
                  { en: "Evaluation", zh: "檢視／評估成效" },
                  { en: "Continuation of working plan", zh: "延續或調整工作計劃" }
                ]
              },
              {
                nameEn: "4. Ending in transition",
                nameZh: "轉銜結束階段",
                color: "purple",
                steps: [
                  { en: "Continuous evaluation and selection of suitable strategy", zh: "持續評估並揀選合適跟進策略" },
                  { en: "Application of learned strategies in other life situations", zh: "將學到的策略應用於其他生活處境" }
                ]
              }
            ]
          },
          {
            type: "breakdown",
            titleEn: "Beginning Phase Details: Engagement & Initial Assessment (Slides 73–74 & Vocab §7)",
            titleZh: "開始階段必背核心：接觸（Engagement）與初步評估（Initial Assessment）",
            items: [
              {
                termEn: `<mark class="must-hl">Engagement</mark> (3 Key Tasks — Slide 73)`,
                termZh: "接觸階段三大任務 ＋ 3 類求助者（必背！）",
                isMust: true,
                points: [
                  { en: `1. <strong>Involving worker in the situation</strong>: Be aware of the <mark class="must-hl">types of applicants</mark> affecting service users' motivation: <mark class="must-hl">Voluntary, non-voluntary, and involuntary</mark> application for help. Worker has to reach out to involve with service user(s).`, zh: "1. 社工介入處境：分辨 3 類影響動機的求助者——自願（voluntary，主動求助）、非自願／半自願（non-voluntary，受家人／學校勸喻前來）及強制性（involuntary，如法庭感化令）；社工須主動外展接觸案主。" },
                  { en: "2. <strong>Establishing communication</strong>: Establish communication with everyone concerned.", zh: "2. 建立溝通：與所有相關人士建立溝通管道。" },
                  { en: "3. <strong>Formulating preliminary hypotheses</strong>: Understanding the needs/problems & creating an initial working structure.", zh: "3. 擬訂初步假設：理解需要與問題，建立初步工作架構。" }
                ]
              },
              {
                termEn: `<mark class="must-hl">Initial Assessment</mark> — 5 Data Types & 3 Data Sources (Slide 74 & Vocab §7)`,
                termZh: "初步評估：5 類資料 ＋ 3 大資料來源（找到最核心挑戰）",
                isMust: true,
                points: [
                  { en: `Appraising the situation on the basis of <strong>5 data types</strong>: <mark class="must-hl">Facts, Feelings, Systems, People, Circumstances</mark> (Vocab §7: Situations).`, zh: "根據 5 類資料評估處境：事實（Facts）、感受（Feelings）、系統（Systems）、人物（People）、環境處境（Circumstances / Situations）。" },
                  { en: `From <strong>3 sources of data</strong>: <mark class="must-hl">Service users</mark>, <mark class="must-hl">The significant people (informants)</mark>, <mark class="must-hl">Records and documents</mark> (Vocab: Records and files).`, zh: "來自 3 大資料來源：服務使用者本人、重要他人／知情人（informants）、個案紀錄與文件檔案（records and documents / files）。" },
                  { en: `Purpose (Vocab bold): <strong>To find out the main challenges (the most concerned issues that the social worker needs to address)</strong>.`, zh: "目的（單詞表粗體）：找出社工最需要處理的主要挑戰（main challenges）。" }
                ]
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C8-CP1",
            questionEn: "In the Beginning phase (Initial Assessment), what are the 5 types of data and 3 sources of data listed on Slide 74?",
            questionZh: "在開始階段的初步評估中，第 74 頁列出哪 5 類資料與 3 個資料來源？",
            options: [
              {
                labelEn: "5 Data: Facts, Feelings, Systems, People, Circumstances (Situations); 3 Sources: Service users, Significant people (informants), Records and documents",
                labelZh: "5 類資料：Facts, Feelings, Systems, People, Circumstances；3 個來源：服務使用者、重要他人（知情人）、紀錄與文件"
              },
              {
                labelEn: "5 Data: EPS tiers; 3 Sources: Police, Media, Neighbors only",
                labelZh: "5 類資料為 EPS 原則；3 個來源僅限警察、傳媒與鄰居"
              },
              {
                labelEn: "5 Data: Voluntary, non-voluntary, involuntary, age, income; 3 Sources: Phone, Email, Zoom",
                labelZh: "5 類資料為求助類型與年齡收入；3 來源為電話、電郵、Zoom"
              }
            ],
            correctIndex: 0,
            explanationEn: "Slide 74 explicitly depicts the 5 blue/purple boxes (Facts, Feelings, Systems, People, Circumstances) and 3 sources (Service users, The significant people [informants], Records and documents).",
            explanationZh: "第 74 頁五個方格為 Facts, Feelings, Systems, People, Circumstances（Vocab 稱 Situations），三個來源為 Service users、The significant people (informants) 及 Records and documents。"
          }
        ]
      },
      {
        id: "C8-S2",
        slideRef: "Slides 75–78 & Vocab §7 (p. 6)",
        titleEn: "2. Contracting Phase & Working Phase (Problems, Goals, Methods & 3 Levels)",
        titleZh: "二、訂立契約階段（問題定義／目標／方法）與工作階段（三層介入）",
        blocks: [
          {
            type: "breakdown",
            titleEn: "Contracting Phase: Problem Definitions, Goals & Alternative Methods (Slides 76–78)",
            titleZh: "訂立契約階段必背細節（問題 3 層定義、目標設定、方法與服務選擇）",
            items: [
              {
                termEn: `Definition of the Problem/Issue — 3 Types (Slide 76 & Vocab §7 ⭐ 必背)`,
                termZh: "問題界定的 3 個層次（呈現問題／潛在問題／工作問題）",
                isMust: true,
                points: [
                  { en: `<mark class="must-hl">Immediate or presenting problems/issues</mark>: The <mark class="must-hl">most concerned issue</mark> of the service user; usually is part of the whole problem/issue.`, zh: "即時／呈現問題：服務使用者「最關切的問題（most concerned issue）」，通常只是整體問題的冰山一角。" },
                  { en: `<mark class="must-hl">Underlying problems/issues</mark>: The <mark class="must-hl">overall situation</mark> that created and tends to <mark class="must-hl">perpetuate</mark> the immediate problem/issue.`, zh: "潛在／深層問題：促成並持續引發（perpetuate）即時問題的整體處境。" },
                  { en: `Working problems/issues: Those <mark class="must-hl">contributory factors</mark> that stand in the way of both remedy and prevention; have to be dealt with if change is to take place (Vocab: <strong>for goal setting</strong>).`, zh: "工作問題：阻礙補救及預防的「促成因素（contributory factors）」，必須處理才會有改變（用於訂立目標）。" }
                ],
                practiceExample: {
                  setting: "駐校社工服務（School Social Work）",
                  en: "An S1 student asks the school social worker for help because he failed his midterm test (immediate/presenting problem). Assessment reveals prolonged parent-child alienation and language transition barriers at home and school (underlying problem), while lack of study routine and peer isolation are contributory factors blocking improvement (working problems).",
                  zh: "中一學生主動找社工抱怨「期中考不及格」（即時／呈現問題）；評估後發現背後是長期的親子疏離及來港適應隔閡（潛在問題）；而缺乏溫習習慣與課室孤立正是社工與學生訂立目標時須着手處理的工作問題（contributory factors）。"
                }
              },
              {
                termEn: "Setting of Goals (Slide 77) & Selection of Alternative Methods (Slide 78)",
                termZh: "訂立目標與選擇介入方法（必背 5 層面＋ 4 類服務）",
                isMust: true,
                points: [
                  { en: "<strong>Setting of goals</strong>: lends direction to efforts (focal point); includes <strong>short-term goal and long-term goal</strong>; <strong>shared process</strong>; may require redefinition of problem and goal.", zh: "訂立目標：為努力提供方向；分短期目標與長期目標；由社工與案主共同商議（shared process）；過程中可能須重新界定問題與目標。" },
                  { en: "<strong>Selection criteria</strong>: Maximum feasibility; Availability of resources to carry out the plan; The intervention strategies.", zh: "選擇準則：① 最大可行性（Maximum feasibility）、② 可用資源（Availability of resources）、③ 介入策略。" },
                  { en: `<mark class="must-hl">Possible levels of intervention</mark> (5 levels — Slide 78): <strong>An individual, A family, A group, A community, Social policies</strong>.`, zh: "⭐ 必背 5 個介入層面：個人、家庭、小組、社區、社會政策。" },
                  { en: "<strong>Possible kinds of services</strong> (4 kinds — Slide 78): <strong>Specialized knowledge or skills, Consultation, Referral, Inter-disciplinary teamwork</strong>.", zh: "4 類服務形式：專門知識或技巧、諮詢、轉介、跨專業團隊合作（inter-disciplinary teamwork）。" }
                ]
              },
              {
                termEn: "Working Phase: Action Leading Towards Desired Goal (Vocab §7 p. 6 ⭐ 必背)",
                termZh: "工作階段：微觀／中觀／宏觀三層介入對應行動",
                isMust: true,
                points: [
                  { en: `<mark class="must-hl">Micro</mark> – counselling (individual level)`, zh: "微觀層面（Micro）：個人輔導（counselling）。" },
                  { en: `<mark class="must-hl">Mezzo</mark> – family counselling / support group / skills training group / programs (family and group levels)`, zh: "中觀層面（Mezzo）：家庭輔導／支援小組／技巧訓練小組／活動計劃。" },
                  { en: `<mark class="must-hl">Macro</mark> – referral, inter-disciplinary teamwork (community and social policy level)`, zh: "宏觀層面（Macro）：服務轉介、跨專業團隊協作（社區及社會政策層面）。" }
                ]
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C8-CP2",
            questionEn: "According to Slide 76, which type of problem definition refers to 'those contributory factors that stand in the way of both remedy and prevention' (used for goal setting)?",
            questionZh: "根據第 76 頁，「阻礙補救及預防的促成因素（contributory factors）」，在訂立目標時必須處理，屬於哪類問題定義？",
            options: [
              { labelEn: "Working problems/issues", labelZh: "工作問題（Working problems/issues）" },
              { labelEn: "Immediate or presenting problems/issues", labelZh: "即時／呈現問題（這是案主最關切的表層問題）" },
              { labelEn: "Underlying problems/issues", labelZh: "潛在問題（這是形成及延續問題的整體處境）" }
            ],
            correctIndex: 0,
            explanationEn: "Slide 76 & Vocab p. 6: Immediate/presenting = most concerned issue; Underlying = overall situation that created & perpetuates it; Working = contributory factors standing in the way of remedy & prevention (for goal setting).",
            explanationZh: "第 76 頁區分三者：呈現問題是案主最關心的焦點；潛在問題是製造並延續問題的整體處境；工作問題是阻礙解決與預防的促成因素。"
          }
        ]
      },
      {
        id: "C8-S3",
        slideRef: "Slides 79–80 & Vocab §7 (p. 7)",
        titleEn: "3. Five Intervention Roles Across the Helping Process (Slides 79–80)",
        titleZh: "三、助人過程五大介入角色與任務（不限於特定階段！）",
        blocks: [
          {
            type: "roles-table",
            titleEn: "Five Intervention Roles & Related Tasks (Slides 79–80 ⭐ 必背)",
            titleZh: "五大角色名稱＋對應任務＋社工實務例子（註：不限於單一階段，視乎案主需要與實務處境靈活運用）",
            remarkEn: "Important (Slide 79): These roles are NOT restricted to a particular stage of the helping process. The social worker may use one or more roles at different stages depending on the service user's needs, purpose of the work, and practice context. Not every role is needed in every case or stage.",
            remarkZh: "重要提醒（Slide 79）：這 5 個角色並非固定死綁在某個階段；社工可因應案主需要、工作目標與處境同時或分階段使用多個角色，亦不必每個個案用盡全部五個角色。",
            roles: [
              {
                num: 1,
                nameEn: `<mark class="must-hl">Social broker</mark>`,
                nameZh: "社會資源聯繫者／經紀（Social broker）",
                tasksEn: [
                  "Identify suitable services and resources based on assessed needs.",
                  "Provide information about options, facilitate referrals to other agencies."
                ],
                tasksZh: [
                  "根據評估後的需要，識別合適的服務與社區資源。",
                  "提供不同服務選項的資訊，並協助轉介至其他機構。"
                ],
                practiceExample: {
                  setting: "長者地區中心（DECC）",
                  en: "After assessing a frail elderly client's home-care needs, the DECC social worker explains available subsidized meal delivery and respite options and facilitates a formal referral to an integrated home care team.",
                  zh: "評估體弱長者的居家照顧需要後，社工介紹送飯及暫託服務選項，並協助轉介綜合家居照顧服務隊。"
                }
              },
              {
                num: 2,
                nameEn: `<mark class="must-hl">Facilitator</mark>`,
                nameZh: "促進者／促導者（Facilitator）",
                tasksEn: [
                  "Bring others together for a common purpose.",
                  "Support participation and discussion.",
                  "Help them move towards an agreed outcome."
                ],
                tasksZh: [
                  "為共同目標把相關人士凝聚在一起。",
                  "支援各人積極參與及討論。",
                  "協助眾人達成一致同意的共識或成果。"
                ],
                practiceExample: {
                  setting: "綜合家庭服務中心（IFSC）小組工作",
                  en: "An IFSC social worker brings single parents together in a mutual-aid group, encourages shy members to share daily coping tips, and guides the group to co-design a neighborhood babysitting co-op.",
                  zh: "IFSC 社工召集單親家長參與互助小組，鼓勵較被動的組員參與討論，引導大家一起達成建立社區互助託兒輪值表的共識。"
                }
              },
              {
                num: 3,
                nameEn: `<mark class="must-hl">Teacher</mark>`,
                nameZh: "教導者／教育者（Teacher）",
                tasksEn: [
                  "Provide relevant information, model skills or techniques.",
                  "Support learning that may help the service user make changes."
                ],
                tasksZh: [
                  "提供相關資訊，示範實用技巧或方法。",
                  "支援案主學習新知識，協助其作出正向改變。"
                ],
                practiceExample: {
                  setting: "駐校／家庭輔導（School / IFSC）",
                  en: "The social worker teaches anxious parents 'I-message' communication skills, role-models calm listening in session, and coaches them to practice the skill at home with their teenager.",
                  zh: "社工在親子會談中講解「我訊息（I-message）」溝通技巧並親身示範冷靜聆聽，協助家長學以致用來改善親子對話。"
                }
              },
              {
                num: 4,
                nameEn: `<mark class="must-hl">Mediator</mark>`,
                nameZh: "調解者（Mediator）",
                tasksEn: [
                  "Help people or groups in conflict clarify their perspectives.",
                  "Communicate with another and explore mutually acceptable agreements."
                ],
                tasksZh: [
                  "協助處於衝突中的個人或群體釐清各自的觀點與立場。",
                  "促進雙方彼此溝通，探索雙方都能接受的協議。"
                ],
                practiceExample: {
                  setting: "駐校社工服務（School Social Work）",
                  en: "When an S1 student and a strict teacher are locked in conflict over incomplete homework, the school social worker meets both sides to clarify the student's language difficulty and teacher's expectations, helping them reach a mutually acceptable bilingual worksheet agreement.",
                  zh: "面對中一生與嚴格老師因欠交功課起衝突，駐校社工協助雙方各自釐清語言困難與教學期望，促成雙方接受的雙語作業過渡協議。"
                }
              },
              {
                num: 5,
                nameEn: `<mark class="must-hl">Advocate</mark>`,
                nameZh: "倡議者／維權者（Advocate）",
                tasksEn: [
                  "Use professional knowledge to support a service user or group in presenting their case and securing rights or entitlements."
                ],
                tasksZh: [
                  "運用專業知識支持服務使用者或群體陳述其個案處境，並爭取及保障應有的權利或權益（entitlements）。"
                ],
                practiceExample: {
                  setting: "復康或少數族裔支援服務（Rehab / IFSC）",
                  en: "When a pregnant student faces pressured expulsion or when an eligible wheelchair user's subsidy application is unfairly delayed, the social worker uses knowledge of relevant ordinances and welfare entitlements to help the client present her case and safeguard her rights.",
                  zh: "當懷孕學生被校方施壓退學或合資格殘疾人士的津貼申請遭不當延誤時，社工運用專業知識協助案主陳情，保障其應有的受教育或福利權益。"
                }
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C8-CP3",
            questionEn: "A social worker helps two disputing siblings clarify their perspectives and reach a mutually acceptable elder-care roster. Which intervention role is this, and is it locked to the Working phase only?",
            questionZh: "社工協助兩名因照顧年邁母親起爭執的兄妹釐清立場並達成彼此接受的輪班協議。這屬於五大角色中的哪一個？是否只限於 Working phase 使用？",
            options: [
              {
                labelEn: "Mediator; and NO — the 5 intervention roles are not restricted to any particular stage of the helping process",
                labelZh: "調解者（Mediator）；不是——五大角色不限於助人過程的某個特定階段，可跨階段靈活運用"
              },
              {
                labelEn: "Social broker; and YES — it can only be used in the Ending phase",
                labelZh: "Social broker；而且只限於 Ending phase 使用"
              },
              {
                labelEn: "Teacher; and all 5 roles must be used in every single session",
                labelZh: "Teacher；而且每次會談都必須用齊全部 5 個角色"
              }
            ],
            correctIndex: 0,
            explanationEn: "Slide 80 defines Mediator as helping people/groups in conflict clarify perspectives and explore mutually acceptable agreements; Slide 79 stresses these roles are NOT restricted to a particular stage and not every role is needed in every case.",
            explanationZh: "第 80 頁定義 Mediator 負責協助衝突雙方釐清觀點並探索共同協議；第 79 頁明確指出五大角色不限於單一階段，亦不必每個案都用齊。"
          }
        ]
      }
    ],
    recall: {
      stage1: [
        {
          id: "C8-R1-1",
          isMust: true,
          type: "order",
          promptEn: "Arrange the 4 major phases of The Helping Process (Slide 71) in exact sequence:",
          promptZh: "按第 71 頁順序排列助人過程（The Helping Process）4 大階段：",
          items: [
            "Beginning",
            "Contracting",
            "Working",
            "Ending in transition"
          ],
          hintZh: "Beginning（開始）→ Contracting（訂約）→ Working（工作）→ Ending in transition（轉銜結束）。"
        },
        {
          id: "C8-R1-2",
          isMust: true,
          type: "order",
          promptEn: "Arrange the 5 steps inside the Contracting phase (Slide 71) in exact order:",
          promptZh: "排列訂立契約階段（Contracting）內的 5 個工作項目：",
          items: [
            "Assessment",
            "Definition of the problem",
            "Setting of goals",
            "Selection of alternative methods",
            "Establishment of a contract"
          ],
          hintZh: "深入評估 → 界定問題 → 訂立目標 → 選擇介入方法 → 訂立契約。"
        },
        {
          id: "C8-R1-3",
          isMust: true,
          type: "order",
          promptEn: "Arrange the Five Intervention Roles (Slides 79–80) in numbered order:",
          promptZh: "按第 79–80 頁編號順序排列五大介入角色：",
          items: [
            "Social broker",
            "Facilitator",
            "Teacher",
            "Mediator",
            "Advocate"
          ],
          hintZh: "1. Social broker → 2. Facilitator → 3. Teacher → 4. Mediator → 5. Advocate。"
        }
      ],
      stage2: [
        {
          id: "C8-R2-1",
          isMust: true,
          titleEn: "Complete Beginning & Contracting Key Terms",
          titleZh: "填寫開始階段與訂立契約階段必背英語關鍵詞",
          template: `• Engagement: 3 applicant types are ___0___, ___1___, and ___2___.\n• Initial assessment 5 data types: Facts, ___3___, Systems, People, ___4___.\n• 3 data sources: Service users, ___5___ (informants), ___6___.\n• Problem definitions: ___7___ (most concerned issue), ___8___ (overall situation that tends to perpetuate it), and Working problems (___9___ factors).`,
          orderedMatters: true,
          blanks: [
            { answer: "voluntary", alternatives: [], label: "自願" },
            { answer: "non-voluntary", alternatives: ["non voluntary"], label: "非自願" },
            { answer: "involuntary", alternatives: [], label: "強制性" },
            { answer: "Feelings", alternatives: ["feelings"], label: "感受" },
            { answer: "Circumstances", alternatives: ["Situations", "circumstances", "situations"], label: "處境" },
            { answer: "the significant people", alternatives: ["significant people", "important people"], label: "重要他人" },
            { answer: "records and documents", alternatives: ["records and files"], label: "紀錄與文件" },
            { answer: "Immediate or presenting problems", alternatives: ["presenting problems", "Immediate", "presenting"], label: "即時／呈現問題" },
            { answer: "Underlying problems", alternatives: ["Underlying", "underlying"], label: "潛在問題" },
            { answer: "contributory", alternatives: ["contributory factors", "working"], label: "促成" }
          ],
          modelEn: "Applicant types: voluntary, non-voluntary, involuntary. 5 data: Facts, Feelings, Systems, People, Circumstances (Situations). 3 sources: Service users, significant people (informants), records and documents. Problem types: Immediate/presenting, Underlying, Working (contributory factors).",
          modelZh: "求助者三類：自願、非自願、強制；評估五類資料：事實、感受、系統、人物、處境；三來源：案主、重要他人、紀錄文件；問題定義：呈現、潛在、工作（促成因素）。"
        },
        {
          id: "C8-R2-2",
          isMust: true,
          titleEn: "Complete Working Levels & Five Intervention Roles",
          titleZh: "填寫介入層面與五大介入角色必背關鍵字",
          template: `• Working phase interventions: Micro = ___0___; Mezzo = family counselling / support group / ___1___ / programs; Macro = ___2___, ___3___.\n• 5 Possible levels of intervention: An individual, A family, A group, A community, ___4___.\n• Five intervention roles: 1) ___5___ (referrals & resources), 2) ___6___ (bring together for common purpose), 3) ___7___ (model skills), 4) ___8___ (resolve conflict), 5) ___9___ (secure rights or entitlements).`,
          orderedMatters: true,
          blanks: [
            { answer: "counselling", alternatives: ["counseling"], label: "輔導" },
            { answer: "skills training group", alternatives: [], label: "技巧訓練小組" },
            { answer: "referral", alternatives: [], label: "轉介" },
            { answer: "inter-disciplinary teamwork", alternatives: ["interdisciplinary teamwork"], label: "跨專業團隊合作" },
            { answer: "Social policies", alternatives: ["social policies"], label: "社會政策" },
            { answer: "Social broker", alternatives: [], label: "社會資源聯繫者" },
            { answer: "Facilitator", alternatives: [], label: "促進者" },
            { answer: "Teacher", alternatives: [], label: "教導者" },
            { answer: "Mediator", alternatives: [], label: "調解者" },
            { answer: "Advocate", alternatives: [], label: "倡議者" }
          ],
          modelEn: "Micro: counselling; Mezzo: family counselling / support group / skills training group / programs; Macro: referral, inter-disciplinary teamwork. 5th level: Social policies. Five roles: Social broker, Facilitator, Teacher, Mediator, Advocate.",
          modelZh: "微觀：輔導；中觀：家庭輔導／支援小組／技巧訓練小組／計劃；宏觀：轉介、跨專業團隊；第 5 層面：社會政策；五大角色：Social broker, Facilitator, Teacher, Mediator, Advocate。"
        }
      ],
      stage3: [
        {
          id: "C8-R3-1",
          isMust: true,
          category: "4 Phases + 5 Intervention Roles",
          promptEn: "Describe the 4 phases of The Helping Process (with key concepts in Engagement, Assessment, and Problem Definition) and explain all 5 Intervention Roles and their tasks.",
          promptZh: "默寫助人過程 4 大階段（含接觸三類求助者、評估 5 資料＋3 來源、問題 3 定義），並解釋 5 大介入角色及其任務。",
          hints: {
            category: "4 Phases of Helping Process + 5 Intervention Roles & Tasks",
            structure: "1. Beginning (Engagement [voluntary/non-voluntary/involuntary] + Assessment [5 data, 3 sources]) → 2. Contracting (In-depth Assessment, Definition of problem [Immediate/Underlying/Working], Goals, Alternative methods [5 levels/4 services], Contract) → 3. Working (Micro/Mezzo/Macro action, Evaluation, Continuation) → 4. Ending in transition → 5 Roles (Social broker, Facilitator, Teacher, Mediator, Advocate — across stages).",
            firstLetters: "Phases: B___ (E___, A___) -> C___ (A___, D___, S___, S___, E___) -> W___ (A___, E___, C___) -> E___ in t___. Roles: S___ b___, F___, T___, M___, A___."
          },
          modelEn: "The Helping Process has 4 phases: (1) Beginning phase includes Engagement (identifying voluntary, non-voluntary, or involuntary applicants, reaching out, establishing communication, formulating preliminary hypotheses) and Initial Assessment (collecting 5 data types: Facts, Feelings, Systems, People, Circumstances from 3 sources: service users, significant people/informants, and records/documents to find main challenges). (2) Contracting phase covers In-depth Assessment, Definition of the problem (Immediate/presenting = most concerned issue; Underlying = overall situation perpetuating it; Working = contributory factors for goal setting), Setting of goals (short/long-term, shared process), Selection of alternative methods (maximum feasibility, availability of resources, strategies across 5 levels: individual, family, group, community, social policies, and 4 service kinds: specialized skills, consultation, referral, inter-disciplinary teamwork), and Establishment of a contract. (3) Working phase includes Action leading towards desired goal (Micro: counselling; Mezzo: family counselling/support group/skills training group/programs; Macro: referral, inter-disciplinary teamwork), Evaluation, and Continuation of working plan. (4) Ending in transition covers continuous evaluation/strategy selection and application of learned strategies in other life situations. Across any stage, workers flexibly adopt Five Intervention Roles: (1) Social broker (identify resources, facilitate referrals), (2) Facilitator (bring others together, support discussion towards agreed outcome), (3) Teacher (provide info, model skills to support change), (4) Mediator (help conflicting parties clarify perspectives & reach mutually acceptable agreements), and (5) Advocate (use professional knowledge to present client's case and secure rights/entitlements).",
          modelEnSentences: [
            { en: "1. Beginning: Engagement (voluntary, non-voluntary, involuntary) & Initial Assessment (5 data: Facts, Feelings, Systems, People, Circumstances; 3 sources: Service users, Significant people, Records/documents).", zh: "1. 開始階段：接觸（三類求助者）與初步評估（5 類資料、3 大來源）。" },
            { en: "2. Contracting: In-depth Assessment, Problem definition (Immediate/presenting, Underlying, Working/contributory), Goals, Selection of alternative methods (5 levels & 4 service types), Establishment of contract.", zh: "2. 訂約階段：深入評估、問題定義（呈現／潛在／工作問題）、目標設定、方法選擇（5 層面＋4 服務）、訂立契約。" },
            { en: "3. Working: Action (Micro counselling; Mezzo family counselling/groups/programs; Macro referral/inter-disciplinary teamwork), Evaluation, Continuation.", zh: "3. 工作階段：微中宏三層行動、評估、延續計劃。" },
            { en: "4. Ending in transition: Continuous evaluation & selection of suitable strategy; application of learned strategies in other life situations.", zh: "4. 轉銜結束階段：持續評估選策，並將所學應用於其他生活處境。" },
            { en: "5 Roles (across stages): Social broker, Facilitator, Teacher, Mediator, Advocate.", zh: "五大跨階段介入角色：社會資源聯繫者、促進者、教導者、調解者、倡議者。" }
          ],
          keywords: ["beginning", "engagement", "voluntary", "facts, feelings", "contracting", "presenting", "underlying", "working", "social broker", "facilitator", "teacher", "mediator", "advocate"],
          rubricChecklist: [
            "寫齊 4 階段英文名稱及主要子步驟",
            "寫出 3 類求助者、5 類評估資料及 3 類問題定義",
            "寫出 Working phase 三層面介入對應方法",
            "寫齊 5 大角色英文名稱及相關任務（並註明不限於單一階段）"
          ]
        }
      ]
    }
  }
];
