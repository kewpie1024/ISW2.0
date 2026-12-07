// DSS10149 Introduction to Social Work — Units C1 to C4
// Strictly sourced from Lecture 14 revision.pdf (pp. 4–39) & vocabulary.pdf (pp. 1–3)

window.UNITS_1_4 = [
  // =========================================================================
  // C1: Social Work Definitions
  // =========================================================================
  {
    id: "C1",
    day: 1,
    pdfPage: 4,
    titleEn: "Social Work Definitions",
    titleZh: "社會工作的定義",
    subtitleEn: "SWRB (2021) Definition & Three Core Breakdowns",
    subtitleZh: "社工註冊局 (2021) 官方定義與三大核心拆解",
    icon: "📖",
    sections: [
      {
        id: "C1-S1",
        slideRef: "Slide 5 & Vocab §1",
        titleEn: "1. Official SWRB (2021) Definition",
        titleZh: "一、社工註冊局（SWRB, 2021）官方定義",
        blocks: [
          {
            type: "definition",
            badge: "⭐ 必背核心定義",
            titleEn: "Definition of Social Work (SWRB, 2021)",
            titleZh: "社會工作定義（社工註冊局，2021）",
            htmlEn: `“Social work is a <mark class="must-hl">practice-based profession</mark> that <mark class="must-hl">promotes social change and development, social cohesion, and the empowerment and liberation</mark> of people. Professional social work practice is <mark class="must-hl">guided by social work values and beliefs</mark>, and underpinned by theories of social work, social sciences, humanities and indigenous knowledge.” <span class="ref-tag">(SWRB, 2021)</span>`,
            zh: "「社會工作是一門<mark class=\"must-hl\">以實務為本的專業</mark>，致力<mark class=\"must-hl\">推動社會改變與發展、社會凝聚力，以及充權與解放</mark>民眾。專業的社會工作實務受<mark class=\"must-hl\">社工價值與信念引導</mark>，並以社會工作理論、社會科學、人文學科及本土知識為基礎。」（SWRB, 2021）",
            noteEn: "Exam tip: Memorize the 3 yellow core pillars + the 4 knowledge foundations (theories of social work, social sciences, humanities, indigenous knowledge).",
            noteZh: "溫習提示：背誦這句定義時，緊扣三個金黃色核心支柱，再記住背後四類知識基礎（社工理論、社會科學、人文學科、本土知識）。"
          }
        ],
        checkpoints: [
          {
            id: "C1-CP1",
            questionEn: "According to the SWRB (2021) definition, what underpins professional social work practice alongside social work values and beliefs?",
            questionZh: "根據 SWRB (2021) 定義，專業社工實務除受社工價值與信念引導外，還以哪四類知識作為基礎？",
            options: [
              {
                labelEn: "Theories of social work, social sciences, humanities, and indigenous knowledge",
                labelZh: "社會工作理論、社會科學、人文學科及本土知識"
              },
              {
                labelEn: "Medical diagnosis, corporate management, economics, and criminal law",
                labelZh: "醫學診斷、企業管理、經濟學及刑事法律"
              },
              {
                labelEn: "Charity fundraising, volunteer intuition, religion, and administrative rules",
                labelZh: "慈善籌款、義工直覺、宗教及行政規則"
              }
            ],
            correctIndex: 0,
            explanationEn: "Slide 5 explicitly states that social work practice is underpinned by theories of social work, social sciences, humanities and indigenous knowledge.",
            explanationZh: "第 5 頁明確列出四項基礎：theories of social work（社工理論）、social sciences（社會科學）、humanities（人文學科）及 indigenous knowledge（本土知識）。"
          }
        ]
      },
      {
        id: "C1-S2",
        slideRef: "Slide 6 & Vocab §1",
        titleEn: "2. Pillar 1 & Pillar 2: Practice-Based & Social Change",
        titleZh: "二、支柱一與二：實務為本專業 ＆ 推動社會改變與充權",
        blocks: [
          {
            type: "breakdown",
            titleEn: "Breakdown of the First Two Key Terms",
            titleZh: "首兩項關鍵詞拆解（結合 Lecture 14 筆記及 Vocabulary 表）",
            items: [
              {
                termEn: "1. Practice-based profession",
                termZh: "以實務為本的專業",
                isMust: true,
                points: [
                  {
                    en: `<mark class="must-hl">To have the knowledge required for effective practice.</mark> (Vocab: Require knowledge, abilities and skills.)`,
                    zh: "具備進行有效實務所需的專業知識。（單詞表：需要知識、能力與技巧。）"
                  },
                  {
                    en: `<mark class="must-hl">To show the abilities and skills required in practice.</mark>`,
                    zh: "在實際助人工作中展現所需的專業能力與實務技巧。"
                  }
                ],
                practiceExample: {
                  setting: "駐校社工服務（School Social Work）",
                  en: "A stationed school social worker applies Ecosystems Theory knowledge and counselling skills during intake interviews to assess an S1 student's school adaptation difficulties rather than relying on personal intuition.",
                  zh: "駐校社工在接見中一新生時，運用生態系統理論知識與輔導技巧評估學生的適應困難，而非單憑個人直覺給予建議。"
                }
              },
              {
                termEn: "2. Promote social change and development, social cohesion and the empowerment and liberation of people",
                termZh: "推動社會改變與發展、社會凝聚力，以及人的充權與解放",
                isMust: true,
                points: [
                  {
                    en: `<mark class="must-hl">To advance social justice.</mark> (Vocab: Advance social justice.)`,
                    zh: "促進社會公義。"
                  },
                  {
                    en: `Make changes to improve social situations & enhance the quality of life for people. (Vocab §1)`,
                    zh: "作出改變以改善社會處境，並提升人們的生活質素。（出自 Vocabulary 第 1 節）"
                  },
                  {
                    en: `<mark class="must-hl">To strength [strengthen] relationships among people.</mark> (Vocab: Strengthen people relationship.)`,
                    zh: "加強人與人之間的關係（建立社會凝聚力）。"
                  },
                  {
                    en: `<mark class="must-hl">To develop people’s potentials.</mark> (Vocab: Develop people’s potentials.)`,
                    zh: "發掘及發展服務對象的潛能。"
                  }
                ],
                practiceExample: {
                  setting: "綜合家庭服務中心（IFSC）",
                  en: "An IFSC social worker organizes a mutual-support group for newly arrived grassroots mothers to strengthen neighborhood relationships, develop their vocational potentials, and advocate for accessible childcare resources to improve their living situations.",
                  zh: "綜合家庭服務中心社工為基層新來港母親舉辦互助小組，強化鄰舍支援關係、發掘其就業潛能，並協助爭取社區託兒資源，改善處境及生活質素。"
                }
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C1-CP2",
            questionEn: "An outreach social worker organizes a youth skills workshop to help marginalized youths discover their talents and rebuild peer support. Which breakdown points of SWRB (2021) best match this?",
            questionZh: "外展社工舉辦青年技能工作坊，協助邊緣青年發掘潛能並重建朋輩支援，這最能體現 SWRB 定義中哪兩項解釋？",
            options: [
              {
                labelEn: "Develop people's potentials & strengthen relationships among people",
                labelZh: "發展人的潛能 ＆ 加強人與人之間的關係"
              },
              {
                labelEn: "Enforce agency adjudication & punish deviant behaviour",
                labelZh: "執行機構紀律裁決 ＆ 懲罰偏差行為"
              },
              {
                labelEn: "Replace client self-determination with worker expertise",
                labelZh: "以社工專業權威取代案主自決"
              }
            ],
            correctIndex: 0,
            explanationEn: "Helping youths discover talents directly addresses 'To develop people's potentials', while rebuilding peer support addresses 'To strengthen relationships among people' under promoting social cohesion and empowerment.",
            explanationZh: "發掘才能對應「發展人的潛能（develop people's potentials）」，重建朋輩支援對應「加強人際關係（strengthen relationships among people）」。"
          }
        ]
      },
      {
        id: "C1-S3",
        slideRef: "Slide 7 & Vocab §1",
        titleEn: "3. Pillar 3: Guided by Social Work Values and Beliefs",
        titleZh: "三、支柱三：受社工價值與信念引導",
        blocks: [
          {
            type: "breakdown",
            titleEn: "Breakdown of the Third Key Term",
            titleZh: "第三項關鍵詞拆解",
            items: [
              {
                termEn: "3. Guided by social work values and beliefs",
                termZh: "受社工價值與信念引導",
                isMust: true,
                points: [
                  {
                    en: `<mark class="must-hl">To enhance public trust and confidence</mark> in the social work profession.`,
                    zh: "提升公眾對社會工作專業的信任與信心。"
                  },
                  {
                    en: `<mark class="must-hl">To have the standards of ethical behaviours</mark> for social work relationships with different parties.`,
                    zh: "在與不同持份者（案主、家屬、機構、社會等）的專業關係中，具備倫理行為準則。"
                  }
                ],
                practiceExample: {
                  setting: "長者地區中心（DECC）",
                  en: "When handling a frail elderly client's financial assistance case, the social worker strictly observes confidentiality and avoids personal conflict of interest, upholding ethical standards and maintaining public trust in the profession.",
                  zh: "社工在處理體弱長者的經濟援助申請時，嚴守保密原則及避免任何利益衝突，維持倫理行為準則，鞏固公眾對社工專業的信任。"
                }
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C1-CP3",
            questionEn: "Why must social work practice be 'guided by social work values and beliefs' according to Slide 7?",
            questionZh: "根據第 7 頁，為何社工實務必須「受社工價值與信念引導」？",
            options: [
              {
                labelEn: "To enhance public trust and confidence, and to have standards of ethical behaviours with different parties",
                labelZh: "提升公眾對社工專業的信任與信心，並為與不同持份者的關係訂立倫理行為標準"
              },
              {
                labelEn: "To guarantee every client agrees with the social worker's personal morals",
                labelZh: "確保每位案主都認同社工的個人道德觀"
              },
              {
                labelEn: "To eliminate the need for social work theories in assessment",
                labelZh: "使社工在評估時無需使用理論知識"
              }
            ],
            correctIndex: 0,
            explanationEn: "Slide 7 highlights two core points: (1) enhance public trust and confidence in the social work profession, and (2) have standards of ethical behaviours for social work relationships with different parties.",
            explanationZh: "第 7 頁清楚指出兩大原因：提升公眾對社工專業的信任與信心，以及確保社工與不同對象建立關係時有倫理行為標準。"
          }
        ]
      }
    ],
    recall: {
      stage1: [
        {
          id: "C1-R1-1",
          isMust: true,
          type: "order",
          promptEn: "Arrange the 3 core pillars of the SWRB (2021) social work definition in exact slide order:",
          promptZh: "按投影片順序排列 SWRB (2021) 社工定義的 3 大核心支柱：",
          items: [
            "Practice-based profession",
            "Promote social change and development, social cohesion and empowerment and liberation of people",
            "Guided by social work values and beliefs"
          ],
          hintZh: "先講專業本質（實務為本），再講社會目標（改變、凝聚、充權解放），最後講指引方向（價值與信念）。"
        },
        {
          id: "C1-R1-2",
          isMust: false,
          type: "count",
          promptEn: "Under the SWRB (2021) definition, how many knowledge foundations underpin professional social work practice (social work theories, social sciences, humanities, indigenous knowledge)?",
          promptZh: "在 SWRB (2021) 定義中，專業社工實務共有多少項知識基礎？",
          expectedCount: 4,
          answerLabelEn: "4 foundations: theories of social work, social sciences, humanities, indigenous knowledge",
          hintZh: "數數最後一句：theories of social work / social sciences / humanities / indigenous knowledge。"
        }
      ],
      stage2: [
        {
          id: "C1-R2-1",
          isMust: true,
          titleEn: "Complete the SWRB (2021) Definition Keywords",
          titleZh: "填寫 SWRB (2021) 社工定義必背關鍵字",
          template: `Social work is a ___0___ profession that promotes ___1___ and development, ___2___, and the ___3___ and liberation of people. Professional social work practice is guided by social work ___4___.`,
          orderedMatters: true,
          blanks: [
            { answer: "practice-based", alternatives: ["practice based", "practice-based profession"], label: "實務為本" },
            { answer: "social change", alternatives: ["social change and development"], label: "社會改變" },
            { answer: "social cohesion", alternatives: [], label: "社會凝聚力" },
            { answer: "empowerment", alternatives: [], label: "充權" },
            { answer: "values and beliefs", alternatives: ["values & beliefs"], label: "價值與信念" }
          ],
          modelEn: "Social work is a practice-based profession that promotes social change and development, social cohesion, and the empowerment and liberation of people. Professional social work practice is guided by social work values and beliefs.",
          modelZh: "社會工作是一門以實務為本的專業，推動社會改變與發展、社會凝聚力及人的充權與解放，並受社工價值與信念引導。"
        },
        {
          id: "C1-R2-2",
          isMust: true,
          titleEn: "Complete the Explanations of SWRB (2021) Key Terms",
          titleZh: "填寫定義三大拆解必背關鍵詞",
          template: `1) Practice-based profession: have ___0___, ___1___ and skills required for effective practice.\n2) Promote social change & empowerment: advance ___2___, strengthen ___3___, and develop people's ___4___.\n3) Guided by values & beliefs: enhance ___5___ and have standards of ___6___.`,
          orderedMatters: true,
          blanks: [
            { answer: "knowledge", alternatives: [], label: "知識" },
            { answer: "abilities", alternatives: [], label: "能力" },
            { answer: "social justice", alternatives: [], label: "社會公義" },
            { answer: "relationships", alternatives: ["people relationship", "people relationships"], label: "人際關係" },
            { answer: "potentials", alternatives: ["potential"], label: "潛能" },
            { answer: "public trust and confidence", alternatives: ["public trust"], label: "公眾信任與信心" },
            { answer: "ethical behaviours", alternatives: ["ethical behaviors"], label: "倫理行為" }
          ],
          modelEn: "Require knowledge, abilities and skills; advance social justice, strengthen relationships among people, develop people's potentials; enhance public trust and confidence and have standards of ethical behaviours.",
          modelZh: "需要知識、能力與技巧；促進社會公義、加強人際關係、發展潛能；提升公眾信任與信心及具備倫理行為標準。"
        }
      ],
      stage3: [
        {
          id: "C1-R3-1",
          isMust: true,
          category: "Definition & Explanation",
          promptEn: "Define social work according to SWRB (2021) and explain its three key components with a brief social work practice illustration.",
          promptZh: "默寫 SWRB (2021) 對社會工作的定義，並解釋其三個核心部分（配一個簡短社工實務例子）。",
          hints: {
            category: "SWRB (2021) Official Definition + 3 Key Term Explanations + Practice Example",
            structure: "1) Practice-based profession (knowledge, abilities & skills) → 2) Promote social change/cohesion/empowerment/liberation (social justice, quality of life, relationships, potentials) → 3) Guided by values & beliefs (public trust & confidence, ethical behaviours) + 4 knowledge foundations.",
            firstLetters: "S___ w___ is a p___-b___ p___ that p___ s___ c___ and d___, s___ c___, and the e___ and l___ of p___. P___ s___ w___ p___ is g___ by s___ w___ v___ and b___, and u___ by t___ of s___ w___, s___ s___, h___ and i___ k___."
          },
          modelEn: "Social work is a practice-based profession that promotes social change and development, social cohesion, and the empowerment and liberation of people. Professional social work practice is guided by social work values and beliefs, and underpinned by theories of social work, social sciences, humanities and indigenous knowledge. (SWRB, 2021) First, as a practice-based profession, social workers require professional knowledge, abilities, and skills for effective practice. Second, promoting social change, cohesion, and empowerment means advancing social justice, improving social situations and quality of life, strengthening relationships among people, and developing people's potentials. Third, being guided by values and beliefs enhances public trust and confidence and ensures standards of ethical behaviours with different parties. For example, in an IFSC, a social worker applies ecosystems knowledge and skills to empower low-income parents to form a mutual-help network while upholding confidentiality.",
          modelEnSentences: [
            {
              en: "Social work is a practice-based profession that promotes social change and development, social cohesion, and the empowerment and liberation of people.",
              zh: "社會工作是一門以實務為本的專業，推動社會改變與發展、社會凝聚力，以及人的充權與解放。"
            },
            {
              en: "Professional social work practice is guided by social work values and beliefs, and underpinned by theories of social work, social sciences, humanities and indigenous knowledge. (SWRB, 2021)",
              zh: "專業社工實務受社工價值與信念引導，並以社工理論、社會科學、人文學科及本土知識為基礎。（SWRB, 2021）"
            },
            {
              en: "Practice-based profession requires knowledge, abilities and skills for effective practice.",
              zh: "以實務為本的專業要求具備有效實務所需的知識、能力與技巧。"
            },
            {
              en: "Promoting social change and empowerment advances social justice, improves social situations, enhances quality of life, strengthens relationships and develops people's potentials.",
              zh: "推動社會改變與充權旨在促進社會公義、改善社會處境、提升生活質素、加強人際關係及發展個人潛能。"
            },
            {
              en: "Being guided by values and beliefs enhances public trust and confidence and ensures standards of ethical behaviours with different parties.",
              zh: "受價值與信念引導可提升公眾信任與信心，並確保與不同持份者保持倫理行為標準。"
            }
          ],
          keywords: ["practice-based", "social change", "social cohesion", "empowerment", "liberation", "values and beliefs", "social justice", "potentials", "public trust", "ethical"],
          rubricChecklist: [
            "寫出 SWRB (2021) 定義三大核心詞：practice-based profession / social change, cohesion, empowerment & liberation / values & beliefs",
            "寫出 knowledge, abilities & skills",
            "指出 social justice / relationships / potentials",
            "指出 public trust and confidence / standards of ethical behaviours",
            "舉出真實社工實務場景例子（如 IFSC、駐校或外展）"
          ]
        }
      ]
    }
  },

  // =========================================================================
  // C2: Code of Practice (SWRB)
  // =========================================================================
  {
    id: "C2",
    day: 1,
    pdfPage: 8,
    titleEn: "Code of Practice (SWRB)",
    titleZh: "註冊社工工作守則（SWRB）",
    subtitleEn: "Primary Objective, Purpose & 7 Basic Values and Beliefs",
    subtitleZh: "主要目標、用途（紀律裁決）及 7 大基本價值與信念",
    icon: "⚖️",
    sections: [
      {
        id: "C2-S1",
        slideRef: "Slide 9 & Vocab §2",
        titleEn: "1. Primary Objective & Purpose of the Code of Practice",
        titleZh: "一、工作守則的主要目標（2 項）與用途（1 項）",
        blocks: [
          {
            type: "swrb-items",
            titleEn: "Primary Objective (2 Items) & Purpose (Adjudication)",
            titleZh: "每項均附「簡明中英解釋」＋「真實社工實務例子」",
            items: [
              {
                badge: "Primary Objective 1 ⭐ 必背",
                titleEn: `<mark class="must-hl">Protection of clients and the members of the society at large.</mark>`,
                titleZh: "保護案主（服務使用者）及廣大社會成員。",
                simpleExpEn: "The Code sets binding professional boundaries so clients and the public are safeguarded from exploitation, harm, or incompetent practice.",
                simpleExpZh: "工作守則訂立具約束力的專業底線，確保案主及公眾不會因社工的失當、剝削或疏忽而受到傷害。",
                practiceExample: {
                  setting: "青少年外展隊（Youth Outreach）",
                  en: "An outreach social worker strictly maintains professional boundaries and refuses to accept expensive gifts or enter dual financial relationships with vulnerable youths, protecting both the young clients and public safety.",
                  zh: "外展社工嚴守專業界線，拒絕接受高危青年的貴重禮物或與其建立雙重金錢關係，切實保護弱勢案主及社會大眾權益。"
                }
              },
              {
                badge: "Primary Objective 2 ⭐ 必背",
                titleEn: `<mark class="must-hl">Enhance public trust and confidence in the social work profession.</mark>`,
                titleZh: "提升公眾對社會工作專業的信任與信心。",
                simpleExpEn: "When all registered social workers follow consistent ethical standards, society trusts that social workers act with integrity and accountability.",
                simpleExpZh: "當全體註冊社工都遵守一致的專業倫理標準，社會大眾便能放心向社工求助並信任整個專業。",
                practiceExample: {
                  setting: "綜合家庭服務中心（IFSC）",
                  en: "An IFSC social worker keeps accurate case records, handles service users' confidential data securely, and gives transparent service information, reassuring families in the community to trust social work services.",
                  zh: "綜合家庭服務中心社工妥善保管個案紀錄及保密資料，並向求助家庭清楚交代服務安排，讓社區人士信任社工的專業操守。"
                }
              },
              {
                badge: "Purpose (Adjudication)",
                titleEn: `Used as a <mark class="must-hl">basis for adjudication</mark> when the conduct of a social worker is alleged to have violated the standards.`,
                titleZh: "當社工的操守被指違反標準時，作為紀律裁決（adjudication）的依據。",
                simpleExpEn: "It serves as the formal benchmark for disciplinary hearings by the SWRB if a complaint is filed against a registered social worker's conduct.",
                simpleExpZh: "一旦有市民投訴註冊社工行為不當，社工註冊局會以工作守則作為正式紀律聆訊及裁決的客觀準繩。",
                practiceExample: {
                  setting: "社工註冊局紀律研訊情境（SWRB Disciplinary Context）",
                  en: "If a school social worker is alleged to have improperly disclosed a student's sensitive family record on social media, the SWRB uses the Code of Practice as the formal basis for adjudication to determine whether professional misconduct occurred.",
                  zh: "若駐校社工被投訴在社交平台擅自披露學生的敏感家庭資料，社工註冊局會以《工作守則》作為紀律裁決依據，審視其是否違反專業標準。"
                }
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C2-CP1",
            questionEn: "What is the specific 'Purpose' of the SWRB Code of Practice stated on Slide 9?",
            questionZh: "根據第 9 頁，SWRB《工作守則》的「用途（Purpose）」是什麼？",
            options: [
              {
                labelEn: "Used as a basis for adjudication when the conduct of a social worker is alleged to have violated the standards",
                labelZh: "當社工的操守被指違反標準時，用作紀律裁決的依據"
              },
              {
                labelEn: "Used to calculate the salary scale and annual leave of NGO staff",
                labelZh: "用作計算非政府機構職員的薪酬及年假"
              },
              {
                labelEn: "Used to replace all statutory ordinances in court trials",
                labelZh: "在法庭審訊中取代所有香港成文法例"
              }
            ],
            correctIndex: 0,
            explanationEn: "Slide 9 distinguishes Primary Objective (2 items: protection of clients/society + enhance public trust) from Purpose (1 item: basis for adjudication when conduct is alleged to have violated standards).",
            explanationZh: "第 9 頁清楚區分「主要目標（2項）」與「用途（1項）」：用途是作為當社工操守被指違反標準時的紀律裁決依據（basis for adjudication）。"
          }
        ]
      },
      {
        id: "C2-S2",
        slideRef: "Slides 10–12 & Vocab §2",
        titleEn: "2. SWRB Basic Values & Beliefs (Values 1–4)",
        titleZh: "二、社工基本價值與信念（第 1 至 4 項）",
        blocks: [
          {
            type: "swrb-items",
            titleEn: "Values 1–4 with Simple Explanation & Social Work Practice Example",
            titleZh: "第 1–4 項基本價值（原句＋簡明解釋＋社工實務例子）",
            items: [
              {
                badge: "Value 1 ⭐ 必背",
                titleEn: `<mark class="must-hl">Help people in need.</mark>`,
                titleZh: "幫助有需要的人。",
                fullQuoteEn: "1. Social workers' primary mission is to help people in need and to strive to address social problems.",
                fullQuoteZh: "社工的首要使命是幫助有需要的人，並致力解決社會問題。",
                simpleExpEn: "Putting service users' urgent welfare first by actively assisting vulnerable individuals and tackling broader social difficulties.",
                simpleExpZh: "社工以協助困苦人士和回應社會問題作為核心任務，而非只顧機構行政便利。",
                practiceExample: {
                  setting: "露宿者外展社工服務（Homeless Outreach）",
                  en: "During cold weather warnings, outreach social workers conduct night visits to connect street sleepers with emergency shelters, hot meals, and long-term housing applications.",
                  zh: "寒流襲港期間，外展社工在深宵落區探訪露宿者，即時轉介臨時避寒中心及熱食支援，並協助申請長期住屋，回應迫切需要。"
                }
              },
              {
                badge: "Value 2 ⭐ 必背",
                titleEn: `<mark class="must-hl">Respect the unique value and dignity</mark> (of every human being)`,
                titleZh: "尊重每個人的獨特價值與尊嚴。",
                fullQuoteEn: "2. Social workers respect the unique value and dignity of every human being irrespective of one's ethnicity, colour, family/social/national origin, nationality, culture, birth, sex, age, language, beliefs, political and other opinion, family/social/economic status, disability, educational attainment, contribution to society, or sexual orientation.",
                fullQuoteZh: "社工尊重每個人獨特的價值與尊嚴，不分種族、膚色、家庭／社會／民族出身、國籍、文化、出生、性別、年齡、語言、信仰、政治或其他意見、家庭／社會／經濟地位、殘疾、教育程度、對社會貢獻或性取向。",
                simpleExpEn: "Treat every client equally with courtesy and dignity regardless of their background, ability, identity, or socioeconomic status.",
                simpleExpZh: "不論案主的種族、語言、殘疾、年齡、經濟狀況或性取向等背景，均無條件予以尊重及平等對待。",
                practiceExample: {
                  setting: "綜合家庭服務中心（IFSC）處理少數族裔個案",
                  en: "When working with a South Asian grassroots family who cannot speak Cantonese or English fluently, the IFSC social worker arranges a qualified interpreter and respects their cultural and religious dietary customs during home visits.",
                  zh: "當綜合家庭服務中心社工接見不諳廣東話或英語的南亞裔基層家庭時，主動安排合資格傳譯員並尊重其文化與宗教飲食禁忌，維護其獨特尊嚴。"
                }
              },
              {
                badge: "Value 3 ⭐ 必背",
                titleEn: `<mark class="must-hl">Individuals have the potential to develop</mark>`,
                titleZh: "相信每個人都有發展的潛能。",
                fullQuoteEn: "3. Social workers believe that individuals have the potential to develop and thus accepts a responsibility to encourage and facilitate the self-realization of individuals with due regard to the interest of others.",
                fullQuoteZh: "社工相信每個人都有發展潛能，因此有責任鼓勵並促進個人在兼顧他人利益下實現自我。",
                simpleExpEn: "Clients are not permanently helpless; social workers nurture their capacity to grow and reach self-realization responsibly.",
                simpleExpZh: "案主並非永遠無助；社工有責任發掘並鼓勵其發揮潛能、實現自我，同時顧及他人的合理權益。",
                practiceExample: {
                  setting: "精神健康綜合社區中心／復康服務（Rehab / ICCMW）",
                  en: "Instead of treating persons in recovery from mental illness as passive recipients, a rehabilitation social worker facilitates a peer-mentor training group so members can utilize their lived experience to support newcomers while respecting group boundaries.",
                  zh: "復康中心社工不把精神復元人士視為被動受助者，而是舉辦朋輩導師訓練小組，協助他們發揮自身經歷去支援新會員，促進自我實現。"
                }
              },
              {
                badge: "Value 4 ⭐ 必背",
                titleEn: `<mark class="must-hl">Accept responsibility to advance social justice</mark>`,
                titleZh: "承擔推動社會公義的責任。",
                fullQuoteEn: "4. Social workers accept responsibility to advance social justice and to safeguard the cause of human rights.",
                fullQuoteZh: "社工承擔責任去推動社會公義，並捍衛人權事業。",
                simpleExpEn: "Social workers do not stop at individual comfort; they actively challenge unfair barriers and protect basic human rights for marginalized groups.",
                simpleExpZh: "社工的工作不止於情緒慰藉，更要主動針對不公平制度與邊緣化處境發聲，捍衛弱勢社群的基本權利。",
                practiceExample: {
                  setting: "殘疾人士支援及社區倡議服務（Rehabilitation / Advocacy）",
                  en: "When wheelchair users in a public housing estate face inaccessible clinic entrances, the social worker documents the barrier with residents and submits policy recommendations to relevant authorities to safeguard equal access rights.",
                  zh: "當公屋區的輪椅使用者面對診所無障礙設施不足時，復康社工聯同居民收集實況並向相關部門反映，爭取無障礙通道以捍衛平等就醫權利。"
                }
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C2-CP2",
            questionEn: "An IFSC social worker arranges an Urdu interpreter for a Pakistani mother so she can express her family needs equally without discrimination. Which SWRB value is most directly demonstrated?",
            questionZh: "IFSC 社工為巴基斯坦裔母親安排烏爾都語傳譯，確保她不受語言障礙歧視並平等表達需要，這最直接體現哪項 SWRB 價值？",
            options: [
              {
                labelEn: "Value 2: Respect the unique value and dignity of every human being",
                labelZh: "價值 2：尊重每個人的獨特價值與尊嚴（不分種族、語言等）"
              },
              {
                labelEn: "Value 6: Devote professional knowledge and skills",
                labelZh: "價值 6：致力更新及運用專業知識與技巧"
              },
              {
                labelEn: "Purpose: Basis for adjudication",
                labelZh: "守則用途：作為紀律裁決依據"
              }
            ],
            correctIndex: 0,
            explanationEn: "Value 2 explicitly requires respecting every human being's unique value and dignity irrespective of ethnicity, language, nationality, culture, etc.",
            explanationZh: "價值 2 明確涵蓋不分 ethnicity（種族）、language（語言）、culture（文化）等背景，尊重每個人的獨特價值與尊嚴。"
          }
        ]
      },
      {
        id: "C2-S3",
        slideRef: "Slides 10, 12–13 & Vocab §2",
        titleEn: "3. SWRB Basic Values & Beliefs (Values 5–7)",
        titleZh: "三、社工基本價值與信念（第 5 至 7 項）",
        blocks: [
          {
            type: "swrb-items",
            titleEn: "Values 5–7 with Simple Explanation & Social Work Practice Example",
            titleZh: "第 5–7 項基本價值（原句＋簡明解釋＋社工實務例子）",
            items: [
              {
                badge: "Value 5 ⭐ 必背",
                titleEn: `<mark class="must-hl">Believe that society should provide maximum benefits to its members</mark>`,
                titleZh: "相信社會應為其成員提供最大福祉。",
                fullQuoteEn: "5. Social workers believe that each society, regardless of its form, should provide maximum benefits to its members.",
                fullQuoteZh: "社工相信每個社會無論採取何種形式，都應為其成員提供最大福祉。",
                simpleExpEn: "Social workers hold that social resources, welfare systems, and public institutions should work to maximize citizens' well-being.",
                simpleExpZh: "社工相信社會制度及公共資源分配應以最大化全體成員（尤其是弱勢社群）的福祉為目標。",
                practiceExample: {
                  setting: "基層社區中心／社會福利諮詢（Community Centre）",
                  en: "A community centre social worker assists subdivided-flat families in applying for eligible government subsidies and connects them to community food banks so society's safety net delivers maximum benefit to low-income residents.",
                  zh: "社區中心社工協助劏房家庭申請合資格政府津貼及轉介社區食物銀行，確保社會福利安全網能為基層成員提供最大福祉。"
                }
              },
              {
                badge: "Value 6 ⭐ 必背",
                titleEn: `<mark class="must-hl">Devote professional knowledge and skills</mark>`,
                titleZh: "致力更新、提升並奉獻專業知識與技巧。",
                fullQuoteEn: "6. Social workers accept responsibility to update, upgrade and devote their professional knowledge and skills to the betterment of individuals and society, with the aim to empower people to act on their own behalves as far as possible.",
                fullQuoteZh: "社工承擔責任去更新、提升並奉獻其專業知識與技巧，以改善個人及社會福祉，旨在盡可能充權人們為自己發聲與行動。",
                simpleExpEn: "Continuing professional development (CPD) is an ethical duty—and workers apply that expertise not to create dependency, but to empower clients.",
                simpleExpZh: "社工有責任持續進修提升專業能力，而且運用知識的目的不是令案主依賴，而是充權他們盡可能自主行動。",
                practiceExample: {
                  setting: "駐校社工服務（School Social Work）",
                  en: "A school social worker regularly attends professional training workshops on youth emotional regulation and applies updated group-work skills to equip anxious S1 students with self-help coping tools so they can handle school stress independently.",
                  zh: "駐校社工定期進修青少年情緒支援專業課程，並將最新小組工作技巧應用於中一生減壓小組，充權學生自行掌握減壓方法，而非長期依賴社工。"
                }
              },
              {
                badge: "Value 7 ⭐ 必背",
                titleEn: `<mark class="must-hl">Central importance of human relationships</mark>`,
                titleZh: "重視人際關係的核心重要性。",
                fullQuoteEn: "7. Social workers recognise the central importance of human relationships and seek to strengthen relationships among people in a purposeful effort to promote, maintain and enhance the well-being of individuals, families, social groups, organizations and communities for the prevention and relief of hardship and suffering.",
                fullQuoteZh: "社工確認人際關係的核心重要性，並有意識地加強人與人之間的關係，以促進、維持和提升個人、家庭、群體、組織及社區的福祉，預防及紓緩困苦與痛苦。",
                simpleExpEn: "Relationships are the key vehicle of change; strengthening trust between clients, families, groups, and communities prevents and relieves suffering.",
                simpleExpZh: "人際連結是助人改變的關鍵載體；社工有目的地修復及強化家庭、朋輩與社區關係，從而預防與紓緩困苦。",
                practiceExample: {
                  setting: "綜合家庭服務中心（IFSC）親子關係輔導",
                  en: "When an adolescent is estranged from his parents due to academic conflicts, the IFSC social worker conducts joint family sessions to rebuild parent-child communication and connect the family with a parent support group in the community.",
                  zh: "面對因學業衝突而疏離的青少年與父母，IFSC 社工透過家庭會談重建親子溝通，並連結社區家長支援小組，藉強化人際關係紓緩家庭困苦。"
                }
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C2-CP3",
            questionEn: "Under SWRB Value 6 ('Devote professional knowledge and skills'), what is the ultimate aim of updating and applying social workers' skills?",
            questionZh: "根據 SWRB 價值 6「致力運用專業知識與技巧」，社工更新及奉獻專業知識的最終目標是什麼？",
            options: [
              {
                labelEn: "To empower people to act on their own behalves as far as possible",
                labelZh: "盡可能充權服務對象為自己行事／自主行動"
              },
              {
                labelEn: "To make clients permanently dependent on the social worker's guidance",
                labelZh: "令案主長期依賴社工的指示"
              },
              {
                labelEn: "To avoid consulting colleagues or supervisors",
                labelZh: "避免向同事或督導尋求專業意見"
              }
            ],
            correctIndex: 0,
            explanationEn: "Slide 13 states that social workers update, upgrade and devote their professional knowledge and skills 'with the aim to empower people to act on their own behalves as far as possible.'",
            explanationZh: "第 13 頁原文指出，目標是「with the aim to empower people to act on their own behalves as far as possible」（盡可能充權人們自行處理事務）。"
          }
        ]
      }
    ],
    recall: {
      stage1: [
        {
          id: "C2-R1-1",
          isMust: true,
          type: "order",
          promptEn: "Arrange the 7 SWRB Social Work Basic Values & Beliefs in the exact numbered order on Slide 10:",
          promptZh: "按第 10 頁正確編號順序排列 SWRB 7 大基本價值與信念：",
          items: [
            "Help people in need.",
            "Respect the unique value and dignity",
            "Individuals have the potential to develop",
            "Accept responsibility to advance social justice",
            "Believe that society should provide maximum benefits to its members",
            "Devote professional knowledge and skills",
            "Central importance of human relationships"
          ],
          hintZh: "口訣：幫人(1) → 尊重(2) → 潛能(3) → 公義(4) → 社會福祉(5) → 專業進修(6) → 人際關係(7)。"
        },
        {
          id: "C2-R1-2",
          isMust: true,
          type: "count",
          promptEn: "How many Primary Objectives and how many Basic Values & Beliefs are listed in the SWRB Code of Practice slides?",
          promptZh: "SWRB 工作守則列出多少項「主要目標（Primary Objective）」？多少項「基本價值與信念」？（填基本價值數量）",
          expectedCount: 7,
          answerLabelEn: "2 Primary Objectives + 1 Purpose + 7 Basic Values & Beliefs",
          hintZh: "Primary Objective 有 2 項；Basic Values & Beliefs 共有 7 項。"
        }
      ],
      stage2: [
        {
          id: "C2-R2-1",
          isMust: true,
          titleEn: "Complete Primary Objective & Purpose (SWRB)",
          titleZh: "填寫 SWRB 工作守則「主要目標」與「用途」關鍵詞",
          template: `Primary Objective:\n1. ___0___ of clients and the members of the society at large.\n2. Enhance ___1___ in the social work profession.\nPurpose:\nUsed as a basis for ___2___ when the conduct of a social worker is alleged to have violated the standards.`,
          orderedMatters: true,
          blanks: [
            { answer: "Protection", alternatives: ["protection"], label: "保護" },
            { answer: "public trust and confidence", alternatives: ["public trust"], label: "公眾信任與信心" },
            { answer: "adjudication", alternatives: [], label: "裁決" }
          ],
          modelEn: "Primary Objective: Protection of clients and the members of the society at large; Enhance public trust and confidence in the social work profession. Purpose: Used as a basis for adjudication when the conduct of a social worker is alleged to have violated the standards.",
          modelZh: "主要目標：保護案主及廣大社會成員；提升公眾對社工專業的信任與信心。用途：當社工操守被指違反標準時，作為紀律裁決的依據。"
        },
        {
          id: "C2-R2-2",
          isMust: true,
          titleEn: "Complete the 7 Basic Values & Beliefs (SWRB)",
          titleZh: "填寫 SWRB 7 大基本價值與信念必背關鍵詞",
          template: `1. Help ___0___.\n2. Respect the ___1___ of people.\n3. Individuals have the ___2___.\n4. Accept responsibility to advance ___3___.\n5. Believe that society should provide ___4___ to its members.\n6. Devote ___5___.\n7. Central importance of ___6___.`,
          orderedMatters: true,
          blanks: [
            { answer: "people in need", alternatives: [], label: "有需要的人" },
            { answer: "unique value and dignity", alternatives: ["unique value", "value and dignity"], label: "獨特價值與尊嚴" },
            { answer: "potential to develop", alternatives: [], label: "發展潛能" },
            { answer: "social justice", alternatives: [], label: "社會公義" },
            { answer: "maximum benefits", alternatives: [], label: "最大福祉" },
            { answer: "professional knowledge and skills", alternatives: [], label: "專業知識與技巧" },
            { answer: "human relationships", alternatives: ["relationships"], label: "人際關係" }
          ],
          modelEn: "1. Help people in need. 2. Respect the unique value and dignity. 3. Individuals have the potential to develop. 4. Accept responsibility to advance social justice. 5. Believe that society should provide maximum benefits to its members. 6. Devote professional knowledge and skills. 7. Central importance of human relationships.",
          modelZh: "1. 幫助有需要的人；2. 尊重獨特價值與尊嚴；3. 個人有發展潛能；4. 承擔推動社會公義責任；5. 社會應為成員提供最大福祉；6. 奉獻專業知識與技巧；7. 人際關係的核心重要性。"
        }
      ],
      stage3: [
        {
          id: "C2-R3-1",
          isMust: true,
          category: "Objectives, Purpose & Values",
          promptEn: "State the Primary Objectives, Purpose, and all 7 Basic Values & Beliefs of the SWRB Code of Practice, and illustrate at least 2 values with social work practice examples.",
          promptZh: "默寫 SWRB《工作守則》的主要目標（2項）、用途（1項）及全部 7 項基本價值與信念，並以社工實務例子說明其中至少兩項價值。",
          hints: {
            category: "SWRB Code of Practice: 2 Objectives + 1 Purpose + 7 Values + Practice Examples",
            structure: "Objectives (Protection + Public trust) → Purpose (Basis for adjudication) → 7 Values (In need, Unique value & dignity, Potential to develop, Social justice, Maximum benefits, Professional knowledge & skills, Human relationships).",
            firstLetters: "Objectives: P___ of c___ and s___; E___ p___ t___ and c___. Purpose: basis for a___. Values: 1. H___ p___ in n___; 2. R___ u___ v___ and d___; 3. P___ to d___; 4. S___ j___; 5. M___ b___; 6. D___ p___ k___ & s___; 7. C___ i___ of h___ r___."
          },
          modelEn: "The Primary Objectives of the SWRB Code of Practice are: (1) protection of clients and the members of the society at large, and (2) enhancing public trust and confidence in the social work profession. Its Purpose is to be used as a basis for adjudication when the conduct of a social worker is alleged to have violated the standards. The 7 Basic Values and Beliefs are: (1) Help people in need; (2) Respect the unique value and dignity of people irrespective of background; (3) Individuals have the potential to develop; (4) Accept responsibility to advance social justice and safeguard human rights; (5) Believe that society should provide maximum benefits to its members; (6) Devote professional knowledge and skills to empower people to act on their own behalves; (7) Central importance of human relationships. For example, in an IFSC, a social worker demonstrates Value 2 by arranging a certified interpreter for an ethnic minority parent, and demonstrates Value 6 by attending updated mental health training to empower service users.",
          modelEnSentences: [
            {
              en: "Primary objectives: Protection of clients and the members of the society at large; Enhance public trust and confidence in the social work profession.",
              zh: "主要目標：保護案主及廣大社會成員；提升公眾對社會工作專業的信任與信心。"
            },
            {
              en: "Purpose: Used as a basis for adjudication when the conduct of a social worker is alleged to have violated the standards.",
              zh: "用途：當社工的操守被指違反標準時，作為紀律裁決的依據。"
            },
            {
              en: "The 7 values: (1) Help people in need; (2) Respect the unique value and dignity; (3) Individuals have the potential to develop; (4) Accept responsibility to advance social justice; (5) Believe that society should provide maximum benefits to its members; (6) Devote professional knowledge and skills; (7) Central importance of human relationships.",
              zh: "7 大價值：幫助有需要的人、尊重獨特價值與尊嚴、個人有發展潛能、推動社會公義、社會提供最大福祉、奉獻專業知識技巧、重視人際關係。"
            }
          ],
          keywords: ["protection", "public trust", "adjudication", "people in need", "unique value", "dignity", "potential", "social justice", "maximum benefits", "knowledge and skills", "human relationships"],
          rubricChecklist: [
            "列出 2 項 Primary Objectives（Protection + Public trust）",
            "寫出 Purpose（basis for adjudication）",
            "寫齊 7 項 Basic Values & Beliefs",
            "用真實社工實務場景（如 IFSC、駐校、外展）舉例說明"
          ]
        }
      ]
    }
  },

  // =========================================================================
  // C3: Biestek's Seven Principles
  // =========================================================================
  {
    id: "C3",
    day: 1,
    pdfPage: 14,
    titleEn: "Biestek's Seven Principles",
    titleZh: "Biestek 個案關係七大原則",
    subtitleEn: "Core Concepts, Key Limitations, Practice Examples & Confusing Pairs",
    subtitleZh: "七大原則核心概念、關鍵限制、社工實務例子及易混淆對照",
    icon: "🔑",
    sections: [
      {
        id: "C3-S1",
        slideRef: "Slides 15–18 & Vocab §3",
        titleEn: "1. Principles 1–3: Individualization, Feelings & Controlled Involvement",
        titleZh: "一、原則 1–3：個別化、有目的地表達感受、適度情感介入",
        blocks: [
          {
            type: "biestek-items",
            titleEn: "Principles 1 to 3",
            titleZh: "原則 1 至 3 詳解與社工實務例子",
            items: [
              {
                num: 1,
                nameEn: `<mark class="must-hl">Individualization</mark>`,
                nameZh: "個別化",
                conceptEn: `<mark class="must-hl">Each client is an individual and each problem is specific.</mark> Treatment is on an individual basis through person-to-person relationship.`,
                conceptZh: "每位案主都是獨特個體，每個問題都有其獨特性；協助須透過人與人之間的個別關係因人制宜。",
                simpleExpEn: "Avoid stereotyping or applying a one-size-fits-all solution; understand each service user's unique background and needs.",
                simpleExpZh: "切忌將同一類問題「一刀切」處理或套用標籤，應細心了解每位案主獨特的經歷與處境。",
                limitationsEn: "Not just treating everyone identically; worker must tailor the helping plan to the specific person and problem.",
                limitationsZh: "重點不在「一律平等對待」，而在於針對特定人士與特定處境度身訂造計劃。",
                practiceExample: {
                  setting: "駐校社工服務（School Social Work）",
                  en: "Two S1 students both skip classes frequently. Instead of giving the same detention warning, the school social worker explores each student separately: discovering one faces Cantonese language barriers after arriving from Mainland China, while the other cares for an ill grandparent at home.",
                  zh: "兩名中一學生同樣經常缺課，駐校社工沒有給予同一套訓示，而是個別了解：發現第一位是剛來港未適應廣東話教學，另一位則因在家照顧患病祖父而疲憊，因而分別設計支援。"
                }
              },
              {
                num: 2,
                nameEn: `<mark class="must-hl">Purposeful expression of feelings</mark>`,
                nameZh: "有目的地表達感受",
                conceptEn: `<mark class="must-hl">Know the client’s needs to express his feelings freely, especially his negative feelings.</mark>`,
                conceptZh: "理解案主需要自由地表達感受，尤其是負面情緒（憤怒、恐懼、委屈、內疚等）。",
                simpleExpEn: "Allow and encourage clients to vent their true emotions safely—not aimlessly, but with a therapeutic assessment and healing purpose.",
                simpleExpZh: "容許並鼓勵案主安全地抒發真實（特別是負面）情緒；社工並非無目的聽苦水，而是藉此減壓及掌握核心困擾。",
                limitationsEn: "Must be 'purposeful'—linked to assessment and helping goals, rather than encouraging aimless venting without direction.",
                limitationsZh: "關鍵在「有目的（purposeful）」：須配合評估與助人方向，而非毫無界線地漫無目的宣洩。",
                practiceExample: {
                  setting: "綜合家庭服務中心（IFSC）照顧者輔導",
                  en: "When an overwhelmed caregiver bursts out saying she sometimes resents looking after her spouse with stroke, the IFSC social worker does not silence her, but encourages her to express her exhaustion and frustration openly to relieve emotional burden and clarify stress triggers.",
                  zh: "當壓力爆煲的照顧者吐露對照顧中風配偶感到怨懟與崩潰時，IFSC 社工沒有立即阻止或說教，而是讓她安全說出負面情緒，藉此減壓並釐清壓力源。"
                }
              },
              {
                num: 3,
                nameEn: `<mark class="must-hl">Controlled emotional involvement</mark>`,
                nameZh: "適度／有控制的情感介入",
                conceptEn: `<mark class="must-hl">The emotional involvement is controlled as directed by the overall purpose of the needs for client’s change and worker’s assessment.</mark>`,
                conceptZh: "社工的情感投入須受控，並以案主改變的需要及社工的專業評估為總體導向。",
                simpleExpEn: "Be genuinely warm and empathetic without over-identifying, breaking down emotionally, or becoming cold and detached.",
                simpleExpZh: "保持真誠同理與溫暖回應，但同時維持專業清醒：既不能冷漠無情，也不能過度代入陪哭失控，須服務於案主改變及專業評估。",
                limitationsEn: "Worker's empathy must remain guided by assessment and client's needs for change, avoiding over-involvement or emotional detachment.",
                limitationsZh: "避免兩極：過度情緒化代入（失卻客觀）或過度抽離（顯得冷酷）。",
                practiceExample: {
                  setting: "青少年外展及哀傷輔導（Youth Outreach）",
                  en: "When an outreach youth sobs over losing a close friend, the social worker responds with warm eye contact and gentle validation ('I can see how painful this loss is for you'), while keeping personal emotions steady so the session stays focused on supporting the youth's coping.",
                  zh: "外展青年因摯友離世而痛哭時，社工以溫暖眼神及同理語氣回應其哀傷，但克制自身情緒不致失控，好讓會談繼續聚焦支援青年面對喪親及安全需要。"
                }
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C3-CP1",
            questionEn: "During an intake interview, a client angrily blames his family. According to Principle 2 & 3, how should the social worker respond?",
            questionZh: "初次會面時，案主憤怒地埋怨家人。按原則 2 及原則 3，社工應如何回應？",
            options: [
              {
                labelEn: "Allow him to freely express his negative feelings (Principle 2) while keeping the worker's own emotional response warm yet controlled and guided by assessment (Principle 3)",
                labelZh: "容許他自由抒發負面感受（原則 2），同時社工保持溫暖但受專業評估導向的適度情感投入（原則 3）"
              },
              {
                labelEn: "Tell him anger is unhealthy and immediately stop him from mentioning negative emotions",
                labelZh: "告訴他生氣是不健康的，立即制止他提及負面情緒"
              },
              {
                labelEn: "Get equally angry at his family to show complete solidarity",
                labelZh: "跟著案主一起大罵其家人以示支持"
              }
            ],
            correctIndex: 0,
            explanationEn: "Purposeful expression of feelings values allowing clients to express negative feelings freely, while Controlled emotional involvement ensures the worker's response serves the client's change and worker's assessment.",
            explanationZh: "原則 2 容許案主表達負面感受，原則 3 確保社工維持受評估及助人目標導向的適度情感投入，不冷漠亦不失控。"
          }
        ]
      },
      {
        id: "C3-S2",
        slideRef: "Slides 19–22 & Vocab §3",
        titleEn: "2. Principles 4–7: Acceptance, Nonjudgemental Attitude, Self-Determination & Confidentiality",
        titleZh: "二、原則 4–7：接納、非批判態度、案主自決與保密（含必背限制）",
        blocks: [
          {
            type: "biestek-items",
            titleEn: "Principles 4 to 7 & Crucial Exam Limitations",
            titleZh: "原則 4 至 7 詳解、限制條款及社工實務例子",
            items: [
              {
                num: 4,
                nameEn: `<mark class="must-hl">Acceptance</mark>`,
                nameZh: "接納",
                conceptEn: `<mark class="must-hl">Require complete understanding to embrace both positive and negative sides of the client.</mark> <mark class="must-hl">Accepting the client with deviancy does not mean agree with or approval of the deviancy.</mark>`,
                conceptZh: "需要全面理解案主，並擁抱其正面與負面特質；<mark class=\"must-hl\">接納有偏差行為的案主，並不等於同意或贊成該偏差行為</mark>。",
                simpleExpEn: "Accept the person's worth as a human being (strengths and flaws alike), while separating the person from unacceptable or illegal behaviour.",
                simpleExpZh: "把「人」與「行為」分開：接納案主作為人的價值（包括優點與缺點），但毋須認同其違法或傷害性行為。",
                limitationsEn: "Acceptance ≠ Agreement / Approval of deviancy.",
                limitationsZh: "核心限制：接納 ≠ 贊成／認同偏差行為（Acceptance ≠ Approval）。",
                practiceExample: {
                  setting: "青少年戒毒／外展社工（Youth Outreach / Rehab）",
                  en: "An outreach social worker warmly welcomes a youth with a history of shoplifting into the youth centre and understands his peer pressure and family neglect, yet clearly states that shoplifting is wrong and cannot be endorsed.",
                  zh: "外展社工友善接納曾有高買記錄的青年參與中心輔導，理解其背後的朋輩壓力與家庭忽略，但明確表明並不贊成高買行為。"
                }
              },
              {
                num: 5,
                nameEn: `<mark class="must-hl">Nonjudgemental attitude</mark>`,
                nameZh: "非批判態度",
                conceptEn: `<mark class="must-hl">Understand the causes of the client’s problems without judging the guilt and blaming.</mark> <mark class="must-hl">Maintain objective assessment of the attitudes, standards and actions of the client.</mark>`,
                conceptZh: "理解案主問題的成因，而不去定罪或指責；同時對案主的態度、標準與行為保持客觀評估。",
                simpleExpEn: "Do not act like a moral judge assigning guilt or blame; instead, explore why the difficulty happened and assess actions objectively.",
                simpleExpZh: "社工不是道德法官，不去追究「誰該受罰／責怪誰」，而是探究問題成因並客觀評估案主的行為與標準。",
                limitationsEn: "Nonjudgemental ≠ Ignoring standards. Worker still conducts an objective assessment of the client's attitudes, standards, and actions without moral blaming.",
                limitationsZh: "非批判 ≠ 沒有專業判斷：仍須「客觀評估（objective assessment）」案主的態度、標準與行為，只是不做道德定罪及指責。",
                practiceExample: {
                  setting: "綜合家庭服務中心（IFSC）婚外情／管教困擾個案",
                  en: "When a parent admits yelling harshly at her child after losing her job, the IFSC social worker avoids moralizing or blaming her as a 'bad mother'; instead, the worker explores the financial and emotional causes while objectively assessing child safety.",
                  zh: "當失業家長承認曾向孩子大聲怒罵，IFSC 社工不指責她是「壞媽媽」，而是了解其失業與壓力成因，同時客觀評估兒童安全風險。"
                }
              },
              {
                num: 6,
                nameEn: `<mark class="must-hl">Client self-determination</mark>`,
                nameZh: "案主自決",
                conceptEn: `<mark class="must-hl">Know the clients have right and need to freedom in making decisions.</mark>`,
                conceptZh: "承認案主擁有自由作出決定的權利與需要。",
                simpleExpEn: "Respect clients as the decision-makers of their own lives, unless any of the 4 specific limits apply.",
                simpleExpZh: "尊重案主為自己人生作決定的權利，讓其積極參與選擇介入方案，但並非無限大——受四大因素限制。",
                limitationsEn: `Has 4 limitations: <mark class="must-hl">client’s mental and physical capacity, laws, morals, and agency function.</mark>`,
                limitationsZh: "⭐ 必背 4 大限制：① 案主的心智與身體能力（mental and physical capacity）② 法律（laws）③ 道德（morals）④ 機構功能／職能（agency function）。",
                practiceExample: {
                  setting: "長者院舍／離院規劃社工（Elderly Service）",
                  en: "An alert elderly client with full mental capacity chooses to stay at home with community support rather than move into a care home, and the social worker respects his choice. However, if a client lacks mental capacity due to severe cognitive impairment or requests an illegal act, self-determination is limited.",
                  zh: "心智健全的長者選擇配合社區支援繼續居家安老而非入住安老院，社工尊重其自決；但若案主缺乏心智能力（如嚴重認知障礙無法保障安全）或要求違法行為，自決權便受限制。"
                }
              },
              {
                num: 7,
                nameEn: `<mark class="must-hl">Confidentiality</mark>`,
                nameZh: "保密",
                conceptEn: `<mark class="must-hl">Right to confidentiality is not absolute.</mark> Keeping client information private unless clear exceptions arise.`,
                conceptZh: "為案主個人資料及私隱保密，但<mark class=\"must-hl\">保密權並非絕對（not absolute）</mark>。",
                simpleExpEn: "Clients trust workers with sensitive truths because of confidentiality, yet workers must know the 5 conditions where confidentiality can be limited.",
                simpleExpZh: "保密是建立信任的基石，但當出現以下 5 類較高原則或權益衝突時，保密權並非絕對。",
                limitationsEn: `Limited by 5 conditions (all ⭐ 必背): <mark class="must-hl">1. a higher duty of himself (the client); 2. rights of others; 3. rights of the social worker; 4. right of the social agency; 5. rights of the community.</mark>`,
                limitationsZh: "⭐ 必背 5 大限制：① 對案主自身更高的責任（a higher duty of himself，如防自殺自殘）② 他人的權利（rights of others）③ 社工的權利（rights of the social worker）④ 社福機構的權利（right of the social agency）⑤ 社區的權利（rights of the community）。",
                practiceExample: {
                  setting: "駐校社工服務（School Social Work）",
                  en: "A student tells the school social worker she plans to harm herself tonight and asks the worker to promise secrecy. Because confidentiality is not absolute and is limited by 'a higher duty of himself (the client)' and protection of life, the worker explains why parents/professionals must be informed to ensure safety.",
                  zh: "中學生向駐校社工透露當晚打算自殘並要求「絕對保密」。由於保密並非絕對，受「對案主自身更高的安全責任」限制，社工向學生解釋必須通知家長及相關專業人員以保護生命。"
                }
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C3-CP2",
            questionEn: "Which list accurately states the 4 limitations of Client Self-determination on Slide 21?",
            questionZh: "第 21 頁列出「案主自決（Client self-determination）」哪 4 項限制？",
            options: [
              {
                labelEn: "Client's mental and physical capacity, laws, morals, and agency function",
                labelZh: "案主心智與身體能力、法律、道德、機構功能"
              },
              {
                labelEn: "Client's income, educational attainment, parents' opinion, and cultural habits",
                labelZh: "案主收入、學歷、父母意見、文化習慣"
              },
              {
                labelEn: "Higher duty of himself, rights of others, social worker, agency, and community",
                labelZh: "對自身更高責任、他人權利、社工、機構、社區權利（註：這是保密的 5 大限制！）"
              }
            ],
            correctIndex: 0,
            explanationEn: "Self-determination has 4 limitations (mental & physical capacity, laws, morals, agency function). Option C lists the 5 limitations of Confidentiality—do not mix them up!",
            explanationZh: "切勿混淆！自決有 4 大限制（心智身體能力、法律、道德、機構功能）；C 項是「保密（Confidentiality）」的 5 大限制。"
          }
        ]
      },
      {
        id: "C3-S3",
        slideRef: "Slides 17–22 & Vocab §3",
        titleEn: "3. Easy-to-Confuse Principles Comparison (易混淆對照表)",
        titleZh: "三、高危易混淆原則對照（考場避伏專區）",
        blocks: [
          {
            type: "comparison",
            titleEn: "Side-by-Side Comparison of Commonly Confused Principles",
            titleZh: "考試最易撈亂的 3 組原則比較",
            pairs: [
              {
                pairTitle: "Acceptance (接納) vs. Nonjudgemental Attitude (非批判態度)",
                leftTitle: "4. Acceptance（接納）",
                leftPointsEn: [
                  "Embrace both positive and negative sides of the client.",
                  "Separates the person from the deviant behaviour.",
                  "Key caution: Accepting the client with deviancy ≠ agreeing with or approving the deviancy."
                ],
                leftPointsZh: "「擁抱整個人的好與壞」：理解案主的優點與缺點，但接納有偏差行為的人 ≠ 贊同該偏差行為。",
                rightTitle: "5. Nonjudgemental Attitude（非批判態度）",
                rightPointsEn: [
                  "Understand the causes of the client's problems without judging guilt and blaming.",
                  "Focus on NOT acting as a moral judge assigning blame.",
                  "Still maintains objective assessment of attitudes, standards, and actions."
                ],
                rightPointsZh: "「不定罪不責怪＋客觀評估」：聚焦探究問題成因而非追問誰有罪，但仍保持客觀專業評估。",
                distinctionTip: "記憶法：Acceptance 強調「擁抱正負兩面但唔等於贊同偏差行為」；Nonjudgemental 強調「唔定罪責怪，專心理解成因並客觀評估」。"
              },
              {
                pairTitle: "Purposeful Expression of Feelings (有目的表達感受) vs. Controlled Emotional Involvement (適度情感介入)",
                leftTitle: "2. Purposeful Expression of Feelings",
                leftPointsEn: [
                  "Focuses on the CLIENT's need to express feelings freely.",
                  "Especially negative feelings (anger, fear, guilt).",
                  "Creates a safe space for emotional release."
                ],
                leftPointsZh: "主角是「案主」：案主需要安全地自由抒發感受（尤其是負面情緒）。",
                rightTitle: "3. Controlled Emotional Involvement",
                rightPointsEn: [
                  "Focuses on the SOCIAL WORKER's emotional response.",
                  "Controlled & directed by overall purpose of client's change and worker's assessment.",
                  "Neither cold nor over-reactive."
                ],
                rightPointsZh: "主角是「社工」：社工調節自己的情感投入，受案主改變需要與專業評估引導。",
                distinctionTip: "記憶法：第 2 項係「俾案主講感受」；第 3 項係「社工控制自己情感回應」。"
              },
              {
                pairTitle: "Self-Determination Limitations (4) vs. Confidentiality Limitations (5)",
                leftTitle: "6. Client Self-Determination (4 Limits)",
                leftPointsEn: [
                  "1. Client's mental and physical capacity",
                  "2. Laws",
                  "3. Morals",
                  "4. Agency function"
                ],
                leftPointsZh: "4 大限制：心智身體能力、法律、道德、機構功能。",
                rightTitle: "7. Confidentiality (5 Limits)",
                rightPointsEn: [
                  "1. A higher duty of himself",
                  "2. Rights of others",
                  "3. Rights of the social worker",
                  "4. Right of the social agency",
                  "5. Rights of the community"
                ],
                rightPointsZh: "5 大限制：對自身更高責任、他人權利、社工權利、機構權利、社區權利。",
                distinctionTip: "考場千萬唔好將「4大限制」同「5大限制」調轉！"
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C3-CP3",
            questionEn: "Which statement correctly distinguishes Acceptance from Nonjudgemental Attitude?",
            questionZh: "以下哪項正確區分「接納（Acceptance）」與「非批判態度（Nonjudgemental attitude）」？",
            options: [
              {
                labelEn: "Acceptance embraces positive/negative sides without approving deviancy, whereas Nonjudgemental attitude avoids blaming/judging guilt while maintaining objective assessment",
                labelZh: "接納是擁抱案主正負兩面但不贊成偏差行為；非批判態度是不定罪責怪並探究成因，同時維持客觀評估"
              },
              {
                labelEn: "Acceptance means approving illegal behaviours, whereas Nonjudgemental attitude means never making any professional assessment",
                labelZh: "接納即贊同違法行為；非批判即永遠不做任何專業評估"
              },
              {
                labelEn: "Both terms mean completely ignoring client limitations",
                labelZh: "兩者都指完全忽略案主面對的限制"
              }
            ],
            correctIndex: 0,
            explanationEn: "Acceptance ≠ Approval of deviancy; Nonjudgemental attitude avoids judging guilt/blaming while still conducting an objective assessment of attitudes, standards, and actions.",
            explanationZh: "接納不等於認同偏差行為；非批判態度是不責怪定罪並了解問題成因，同時對態度、標準及行為作客觀評估。"
          }
        ]
      }
    ],
    recall: {
      stage1: [
        {
          id: "C3-R1-1",
          isMust: true,
          type: "order",
          promptEn: "Arrange Biestek's Seven Principles in the exact order shown on Slide 15:",
          promptZh: "按第 15 頁正確順序排列 Biestek 七大原則：",
          items: [
            "Individualization",
            "Purposeful expression of feelings",
            "Controlled emotional involvement",
            "Acceptance",
            "Nonjudgemental attitude",
            "Client self-determination",
            "Confidentiality"
          ],
          hintZh: "口訣：個別化(1) → 表達感受(2) → 情感介入(3) → 接納(4) → 非批判(5) → 自決(6) → 保密(7)。"
        },
        {
          id: "C3-R1-2",
          isMust: true,
          type: "count",
          promptEn: "How many limitations apply to Client self-determination, and how many apply to Confidentiality? (Enter the number of Confidentiality limitations)",
          promptZh: "「保密（Confidentiality）」共受多少項因素限制？（提示：自決有 4 項，保密有多少項？）",
          expectedCount: 5,
          answerLabelEn: "5 limitations (higher duty of himself, rights of others, social worker, social agency, community)",
          hintZh: "第 22 頁有 5 個黃色方格：higher duty / others / social worker / social agency / community。"
        }
      ],
      stage2: [
        {
          id: "C3-R2-1",
          isMust: true,
          titleEn: "Principles 1–5 Key Concepts",
          titleZh: "填寫 Biestek 原則 1–5 必背關鍵字",
          template: `1. Individualization: Each client is an ___0___ and each problem is ___1___.\n2. Purposeful expression of feelings: express feelings freely, especially ___2___.\n3. Controlled emotional involvement: controlled as directed by client's ___3___ and worker's ___4___.\n4. Acceptance: embrace positive & negative sides; accepting deviancy does not mean ___5___.\n5. Nonjudgemental attitude: understand causes without ___6___ and blaming; maintain ___7___ assessment.`,
          orderedMatters: true,
          blanks: [
            { answer: "individual", alternatives: [], label: "個體" },
            { answer: "specific", alternatives: [], label: "獨特／具體" },
            { answer: "negative feelings", alternatives: ["his negative feelings"], label: "負面感受" },
            { answer: "change", alternatives: ["needs for change"], label: "改變" },
            { answer: "assessment", alternatives: ["worker's assessment"], label: "評估" },
            { answer: "approval", alternatives: ["agreeing with or approval", "agree with or approval"], label: "贊成／認同" },
            { answer: "judging the guilt", alternatives: ["judging guilt", "judging"], label: "定罪" },
            { answer: "objective", alternatives: ["objective assessment"], label: "客觀" }
          ],
          modelEn: "Individualization: Each client is an individual and each problem is specific. Purposeful expression of feelings: especially negative feelings. Controlled emotional involvement: directed by needs for client's change and worker's assessment. Acceptance: does not mean approval of the deviancy. Nonjudgemental attitude: without judging the guilt and blaming; maintain objective assessment.",
          modelZh: "個別化：個體與具體問題；表達感受：特別是負面感受；適度情感介入：由改變需要與專業評估導向；接納：不等於贊成偏差行為；非批判：不定罪責怪並維持客觀評估。"
        },
        {
          id: "C3-R2-2",
          isMust: true,
          titleEn: "Self-Determination (4 Limits) & Confidentiality (5 Limits)",
          titleZh: "填寫「案主自決 4 大限制」與「保密 5 大限制」",
          template: `Self-determination is limited by:\n1) client's ___0___, 2) ___1___, 3) ___2___, 4) ___3___.\nConfidentiality is NOT absolute; it is limited by:\n1) ___4___, 2) rights of ___5___, 3) rights of the ___6___, 4) right of the ___7___, 5) rights of the ___8___.`,
          orderedMatters: false,
          blanks: [
            { answer: "mental and physical capacity", alternatives: ["capacity"], label: "心智與身體能力" },
            { answer: "laws", alternatives: ["law"], label: "法律" },
            { answer: "morals", alternatives: ["moral"], label: "道德" },
            { answer: "agency function", alternatives: [], label: "機構功能" },
            { answer: "a higher duty of himself", alternatives: ["higher duty of himself", "higher duty"], label: "對自身更高責任" },
            { answer: "others", alternatives: [], label: "他人" },
            { answer: "social worker", alternatives: [], label: "社工" },
            { answer: "social agency", alternatives: ["agency"], label: "社福機構" },
            { answer: "community", alternatives: [], label: "社區" }
          ],
          modelEn: "Self-determination limitations: client's mental and physical capacity, laws, morals, and agency function. Confidentiality limitations: a higher duty of himself, rights of others, rights of the social worker, right of the social agency, rights of the community.",
          modelZh: "自決四大限制：案主心智及身體能力、法律、道德、機構功能。保密五大限制：對自身更高責任、他人權利、社工權利、社福機構權利、社區權利。"
        }
      ],
      stage3: [
        {
          id: "C3-R3-1",
          isMust: true,
          category: "Principles & Limitations",
          promptEn: "Explain Biestek's Seven Principles (with key limitations on Acceptance, Self-determination, and Confidentiality) and illustrate how a social worker applies them in practice.",
          promptZh: "默寫 Biestek 七大原則的概念與關鍵限制（接納、自決、保密），並配社工實務例子。",
          hints: {
            category: "7 Casework Relationship Principles + Key Limitations + Practice Examples",
            structure: "1. Individualization → 2. Purposeful expression of feelings → 3. Controlled emotional involvement → 4. Acceptance (≠ approval) → 5. Nonjudgemental attitude (no guilt/blame + objective assessment) → 6. Self-determination (4 limits) → 7. Confidentiality (not absolute, 5 limits).",
            firstLetters: "1. I___ (each c___ is i___, problem s___); 2. P___ e___ of f___ (especially n___); 3. C___ e___ i___ (client's c___ & worker's a___); 4. A___ (positive & negative; ≠ a___ of d___); 5. N___ a___ (without j___ g___ & b___; o___ a___); 6. S___-d___ (m___ & p___ c___, l___, m___, a___ f___); 7. C___ (not a___; h___ d___, o___, s___ w___, a___, c___)."
          },
          modelEn: "Biestek's seven principles in the casework relationship are: (1) Individualization: each client is an individual and each problem is specific, requiring person-to-person treatment. (2) Purposeful expression of feelings: recognizing the client's need to express feelings freely, especially negative feelings. (3) Controlled emotional involvement: emotional involvement is controlled and directed by the client's needs for change and the worker's assessment. (4) Acceptance: embracing both positive and negative sides of the client with complete understanding, noting that accepting a client with deviancy does not mean agreeing with or approving the deviancy. (5) Nonjudgemental attitude: understanding the causes of problems without judging guilt and blaming, while maintaining objective assessment of attitudes, standards and actions. (6) Client self-determination: clients have the right and need to freedom in making decisions, limited by mental and physical capacity, laws, morals, and agency function. (7) Confidentiality: the right is not absolute, limited by a higher duty of himself, rights of others, rights of the social worker, right of the social agency, and rights of the community. For example, a school social worker accepts a truant student without endorsing truancy, listens to his negative feelings about family conflict, and explains confidentiality limits when self-harm risk arises.",
          modelEnSentences: [
            {
              en: "1. Individualization: Each client is an individual and each problem is specific.",
              zh: "1. 個別化：每位案主都是獨特個體，每個問題都具有獨特性。"
            },
            {
              en: "2. Purposeful expression of feelings: Know the client's needs to express feelings freely, especially negative feelings.",
              zh: "2. 有目的地表達感受：理解案主需要自由表達感受，尤其是負面情緒。"
            },
            {
              en: "3. Controlled emotional involvement: Controlled as directed by needs for client's change and worker's assessment.",
              zh: "3. 適度情感介入：情感投入受案主改變需要與社工評估引導而受控。"
            },
            {
              en: "4. Acceptance: Embrace both positive and negative sides; accepting deviancy does not mean agreeing with or approving it.",
              zh: "4. 接納：全面擁抱案主正負面特質，但接納有偏差行為的案主不等於同意或贊成該偏差行為。"
            },
            {
              en: "5. Nonjudgemental attitude: Understand causes without judging guilt and blaming, maintaining objective assessment.",
              zh: "5. 非批判態度：了解問題成因而不定罪責怪，同時對態度、標準與行為保持客觀評估。"
            },
            {
              en: "6. Client self-determination: Right and freedom to make decisions, limited by mental & physical capacity, laws, morals, and agency function.",
              zh: "6. 案主自決：案主有自由決定的權利，但受心智與身體能力、法律、道德及機構功能四項限制。"
            },
            {
              en: "7. Confidentiality: Not absolute; limited by a higher duty of himself, rights of others, social worker, social agency, and community.",
              zh: "7. 保密：並非絕對，受對自身更高責任、他人權利、社工權利、社福機構權利及社區權利五項限制。"
            }
          ],
          keywords: ["individualization", "purposeful expression", "controlled emotional involvement", "acceptance", "approval", "nonjudgemental", "objective assessment", "self-determination", "capacity", "agency function", "confidentiality", "higher duty"],
          rubricChecklist: [
            "準確列出 7 項原則英文名稱",
            "指出 Acceptance ≠ Approval of deviancy",
            "寫出 Self-determination 4 大限制（心智身體能力、法律、道德、機構功能）",
            "寫出 Confidentiality 並非絕對及 5 大限制",
            "配合社工實務例子說明"
          ]
        }
      ]
    },
    confusingPairs: [
      {
        title: "Acceptance vs. Nonjudgemental Attitude",
        a: "Acceptance: 擁抱正負兩面，但「接納人 ≠ 贊成偏差行為」。",
        b: "Nonjudgemental attitude: 探究問題成因，「不定罪不責怪」並維持客觀評估。"
      },
      {
        title: "Self-determination (4 Limits) vs. Confidentiality (5 Limits)",
        a: "Self-determination 4 limits: mental & physical capacity, laws, morals, agency function.",
        b: "Confidentiality 5 limits: higher duty of himself, rights of others, social worker, social agency, community."
      }
    ]
  },

  // =========================================================================
  // C4: Ecosystems Theory
  // =========================================================================
  {
    id: "C4",
    day: 2,
    pdfPage: 23,
    titleEn: "Ecosystems Theory",
    titleZh: "生態系統理論",
    subtitleEn: "Social Systems, Structural/Interactional Views, Biopsychosocial & 7 Grouped Concepts",
    subtitleZh: "人於環境中、結構與互動視角、生理心理社會五維度及 7 大概念分組對照",
    icon: "🌐",
    sections: [
      {
        id: "C4-S1",
        slideRef: "Slides 24–26",
        titleEn: "1. Person-in-Environment, Social Systems & Subsystems",
        titleZh: "一、「人於環境中」視角、社會系統與子系統相對性",
        blocks: [
          {
            type: "breakdown",
            titleEn: "Core Foundations of Ecosystems Theory",
            titleZh: "生態系統理論基本概念",
            items: [
              {
                termEn: "Ecosystems Theory & Person-in-Environment Perspective",
                termZh: "生態系統理論與「人於環境中」視角",
                isMust: true,
                points: [
                  {
                    en: "Ecological and systems theories were developed as separate frameworks and are often integrated as <strong>ecosystems theory</strong> (or ecological systems theory).",
                    zh: "生態理論與系統理論原為獨立框架，社工實務中常整合成「生態系統理論」。"
                  },
                  {
                    en: `<mark class="must-hl">“Person-in-environment” perspective</mark>: An individual’s problem can best be explained when looking at the difficulty in the environment.`,
                    zh: "「人於環境中」視角：當我們從個人所處環境中的困難去觀察時，最能解釋個人的問題。"
                  }
                ],
                practiceExample: {
                  setting: "駐校社工服務（School Social Work）",
                  en: "Rather than labeling a newly arrived student as 'lazy' when his grades drop, the school social worker examines classroom language barriers, peer exclusion, and busy working parents in his environment.",
                  zh: "當新來港學生成績滑落時，駐校社工不會只歸咎他「懶惰」，而是從環境檢視課堂語言隔閡、同學排斥及父母工時長缺乏支援等問題。"
                }
              },
              {
                termEn: "Social Systems & Subsystems (Relativity)",
                termZh: "社會系統與子系統（相對性）",
                isMust: false,
                points: [
                  {
                    en: "<strong>Social system</strong>: a structure in which <strong>interdependent</strong> people interact; groups of people identified as systems who interact in some definable way or share attributes, often to accomplish a common purpose (e.g., families, communities, organizations).",
                    zh: "社會系統：由互相依存（interdependent）的人互動組成的結構，以特定方式互動或具共同特徵，常為共同目標而存在（如家庭、社區、組織）。"
                  },
                  {
                    en: "<strong>Subsystems</strong>: all systems have subsystems and environments; <mark class=\"must-hl\">system, subsystem and environment are relative depended on the changes of focus.</mark>",
                    zh: "子系統：所有系統都包含子系統及身處的環境；「系統、子系統與環境」三者是相對的，取決於評估焦點（focus）的轉移。"
                  }
                ],
                practiceExample: {
                  setting: "綜合家庭服務中心（IFSC）評估焦點轉換",
                  en: "If the family is the focal system, the parents' marriage and sibling pair are its subsystems, while the school is its environment. If the school becomes the focal system, a single classroom becomes its subsystem and the Education Bureau its environment.",
                  zh: "若以「家庭」為焦點系統，夫妻與手足就是子系統，學校是外在環境；若把焦點轉為「學校」，班別成為子系統，教育局則變成外在環境。"
                }
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C4-CP1",
            questionEn: "Why are 'system, subsystem, and environment' described as relative on Slide 26?",
            questionZh: "根據第 26 頁，為何「系統、子系統與環境」被形容為「相對的（relative）」？",
            options: [
              {
                labelEn: "Their classification depends on the social worker's change of focus in assessment",
                labelZh: "它們的界定取決於社工評估時焦點（focus）的轉變"
              },
              {
                labelEn: "Only government departments can be systems while families are always subsystems",
                labelZh: "只有政府部門才算系統，家庭永遠只能是子系統"
              },
              {
                labelEn: "Subsystems do not interact with environments at all",
                labelZh: "子系統完全不會與環境有任何互動"
              }
            ],
            correctIndex: 0,
            explanationEn: "Slide 26 states: 'system, subsystem and environment are relative depended on the changes of focus.' Any system can be chosen as the focal system depending on the assessment.",
            explanationZh: "第 26 頁指出系統、子系統與環境的定位會隨社工選取的「評估焦點」而改變。"
          }
        ]
      },
      {
        id: "C4-S2",
        slideRef: "Slides 27–31 & Vocab §4",
        titleEn: "2. Structural View, Interactional View & Biopsychosocial Qualities",
        titleZh: "二、結構視角、互動視角與生理心理社會 5 維度",
        blocks: [
          {
            type: "systems-views-diagram",
            titleEn: "Structural View vs. Interactional View (Slide 27–30)",
            titleZh: "系統的兩大觀察維度：靜態結構 vs. 動態互動",
            structural: [
              {
                termEn: "Boundaries",
                termZh: "界線（Boundaries）",
                descEn: "Distinguish the interior of the system from its environment (closeness / openness).",
                descZh: "區分系統內部與外在環境（反映親密程度與開放度）。"
              },
              {
                termEn: "Hierarchy",
                termZh: "階級／權力架構（Hierarchy）",
                descEn: "Distribute the power within the system.",
                descZh: "分配系統內部的權力與決策位置。"
              }
            ],
            interactional: [
              {
                termEn: "Equilibrium",
                termZh: "平衡（Equilibrium）",
                descEn: "Interact to maintain balance, either the status quo or a new one.",
                descZh: "系統成員互動以維持平衡——可以是維持現狀，或建立新的平衡。"
              },
              {
                termEn: "Feedback",
                termZh: "回饋（Feedback）",
                descEn: "Provides a continuous flow of information to maintain the existing equilibrium or induce changes towards a new equilibrium.",
                descZh: "提供持續的訊息流動，以維持原有平衡或促成改變邁向新平衡。（註：封閉系統缺乏相互回饋！）"
              },
              {
                termEn: "Circular causality",
                termZh: "循環因果（Circular causality）",
                descEn: "Mutually influenced between humans and environments.",
                descZh: "人與環境彼此互相影響、互為因果，而非單向線性指責。"
              },
              {
                termEn: "Wholeness",
                termZh: "整體性（Wholeness）",
                descEn: "A change in one part will activate changes in other parts of the system.",
                descZh: "系統中任何一個部分發生改變，都會牽動其他部分隨之改變。"
              }
            ]
          },
          {
            type: "breakdown",
            titleEn: "Biopsychosocial View of Systems (Slide 31 ⭐ 必背)",
            titleZh: "系統的生理—心理—社會視角（5 大人類特質）",
            items: [
              {
                termEn: `<mark class="must-hl">Five Distinctive Human Qualities Significant to the Change Process</mark>`,
                termZh: "影響改變過程的 5 大人類維度",
                isMust: true,
                points: [
                  { en: `<mark class="must-hl">Biological</mark> — heredity, physical and mental illness, physical outlook`, zh: "生理（Biological）：遺傳、身心疾病、外貌與體格。" },
                  { en: `<mark class="must-hl">Psychological</mark> — cognitive (thoughts/values/belief) & emotional (feelings)`, zh: "心理（Psychological）：認知（想法／價值觀／信念）與情緒（感受）。" },
                  { en: `<mark class="must-hl">Social</mark> — social contexts, social networks, social conditions (living conditions, daily activities, finance, etc.)`, zh: "社會（Social）：社會處境、社交網絡、生活條件（居住環境、日常活動、經濟等）。" },
                  { en: `<mark class="must-hl">Cultural</mark> — race, ethnic groups, family rituals or values, etc.`, zh: "文化（Cultural）：種族、族群、家庭習俗或價值觀等。" },
                  { en: `<mark class="must-hl">Spiritual</mark> — religion (if applicable)`, zh: "靈性（Spiritual）：宗教信仰或精神寄託（如適用）。" }
                ]
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C4-CP2",
            questionEn: "When a father loses his job in a family system, his wife works overtime and their teenager begins acting out at school. Which interactional concept explains how one change activates changes in other parts of the system?",
            questionZh: "家庭中父親失業後，母親被迫超時工作，青少年亦開始在學校出現情緒行為困擾。哪個互動視角概念解釋「一部分改變會觸發其他部分改變」？",
            options: [
              { labelEn: "Wholeness", labelZh: "整體性（Wholeness）" },
              { labelEn: "Hierarchy", labelZh: "權力階級（Hierarchy — 屬於結構視角）" },
              { labelEn: "Spiritual dimension", labelZh: "靈性維度（屬於生理心理社會特質）" }
            ],
            correctIndex: 0,
            explanationEn: "Slide 29 defines Wholeness as: 'a change in one part will activate changes in other parts of the system.'",
            explanationZh: "第 29 頁定義整體性（Wholeness）：系統一部分改變會引發其他部分的改變。"
          }
        ]
      },
      {
        id: "C4-S3",
        slideRef: "Slides 32–39 & Vocab §4 (p. 3)",
        titleEn: "3. Seven Key Concepts of Ecosystems Perspective (環境組 vs 人物組)",
        titleZh: "三、生態系統視角 7 大核心概念（嚴格按 Vocabulary p.3 分兩組比較）",
        blocks: [
          {
            type: "ecosystems-grouped",
            titleEn: "Grouped Strictly by Vocabulary.pdf (Page 3): Related to Environment vs. Related to People",
            titleZh: "根據 Vocabulary 第 3 頁清晰分組：環境相關（2 項）vs. 人本相關（5 項）＋ 社工生活比喻",
            overviewEn: "Ecosystems Perspective: (1) Comprehends human diversity and explicates the relationship between humans and their physical & social environments; (2) Offers an organized framework for comprehensive assessment; (3) Explains each phase of intervention.",
            overviewZh: "生態系統視角三大作用：① 理解人類多元性並闡明人與物理／社會環境的關係；② 提供全面評估的有系統框架；③ 解釋介入的每個階段。",
            environmentGroup: [
              {
                nameEn: `<mark class="must-hl">Focus on context</mark> <span class="alias-tag">(Slide 39: Focus on environment)</span>`,
                nameZh: "聚焦處境／環境（Focus on context / environment）",
                vocabSummaryEn: `<mark class="must-hl">Enable the systems to achieve the goodness of fit. Transforms the persons into contributors.</mark>`,
                vocabSummaryZh: "使系統達到「適切配合（goodness of fit）」；將服務對象轉化為「貢獻者（contributors）」。",
                slideDetailsEn: "A nurturing environment compensates for a system's limitations; a responsive environment transforms persons overwhelmed by challenges into contributors who enrich their environments; dysfunctional behaviour is transitory, changeable and related to responsiveness of the environment.",
                slideDetailsZh: "滋養的環境能彌補系統的限制；有回應的環境能把被困難壓垮的人轉化為回饋環境的貢獻者；所謂失功能行為只是暫時、可改變，並與環境回應度相關。",
                analogyZh: "比喻：好似盆栽葉黃唔係種子壞，只要轉去陽光同肥沃泥土（nurturing environment），植物唔單止生猛返（goodness of fit），仲可以開花淨化空氣（contributor）！",
                practiceExample: {
                  setting: "復康社區中心（Rehab Centre）",
                  en: "By installing accessible ramps and setting up a peer-buddy program at a community centre, a wheelchair user overwhelmed by isolation gains goodness of fit and becomes a volunteer coordinator helping new members.",
                  zh: "社區中心改善無障礙設施並建立朋輩互助計劃後，原本被孤立的輪椅會員得以融入，更轉型成為迎新義工，回饋社區。"
                }
              },
              {
                nameEn: `<mark class="must-hl">Development in context</mark> <span class="alias-tag">(Slide 36)</span>`,
                nameZh: "在處境中發展（Development in context）",
                vocabSummaryEn: `<mark class="must-hl">Social systems act on and respond to environment and individual’s behaviors.</mark>`,
                vocabSummaryZh: "社會系統會對環境及個人行為作出影響與回應。",
                slideDetailsEn: "Other social systems act on and respond to individual's behaviours; neither external nor internal world has total responsibilities for causing any particular human behaviours.",
                slideDetailsZh: "其他社會系統會影響並回應個人行為；無論外在環境或內在世界，都不應對任何人類行為負上「全部責任」。",
                analogyZh: "比喻：好似跳舞，唔係淨係一個人踩錯步，而係伴舞嘅同學、老師、家庭系統一齊互動同回應節拍，冇單方面嘅 100% 責任。",
                practiceExample: {
                  setting: "駐校社工服務（School Social Work）",
                  en: "When an S1 student withdraws in class, teachers' impatient reactions and classmates' silence reinforce his withdrawal; once teachers adjust classroom pairing, the student's participation improves.",
                  zh: "中一生在課室退縮時，老師的不耐煩與同學冷漠會進一步加劇其退縮；當老師調整分組模式作出良性回應，學生的參與度便顯著提升。"
                }
              }
            ],
            peopleGroup: [
              {
                nameEn: `<mark class="must-hl">Human in context</mark> <span class="alias-tag">(Slide 33)</span>`,
                nameZh: "處境中的人（Human in context）",
                vocabSummaryEn: `<mark class="must-hl">Human as multidimensional including biological, psychological, spiritual, social and cultural beings.</mark>`,
                vocabSummaryZh: "人是多維度的存有，包含生理、心理、靈性、社會與文化層面。",
                slideDetailsEn: "Both initiators as well as responders in the same environments; in social work practice, stresses on changing and maintaining both client and environmental systems.",
                slideDetailsZh: "人在環境中既是「主動發起者（initiators）」也是「回應者（responders）」；社工實務強調同時改變及維持案主與環境兩個系統。",
                analogyZh: "比喻：人唔係只得單一開關掣嘅機器，而係集身心社靈文化五個頻道於一身，一邊接收環境訊號，一邊主動改變環境。",
                practiceExample: {
                  setting: "醫務／安老社工（Medical / Elderly Social Work）",
                  en: "Supporting a post-stroke elderly client involves checking her physical mobility (bio), post-stroke anxiety (psycho), Buddhist chanting comfort (spiritual), living alone status (social), and filial values (cultural), while inviting her to voice care preferences.",
                  zh: "支援中風後長者時，社工兼顧其活動能力（生理）、焦慮情緒（心理）、誦經慰藉（靈性）、獨居情況（社會）與孝道觀念（文化），並鼓勵她主動提出照顧偏好。"
                }
              },
              {
                nameEn: `<mark class="must-hl">Development as evolutionary change</mark> <span class="alias-tag">(Slide 35)</span>`,
                nameZh: "視發展為演進式改變（Development as evolutionary change）",
                vocabSummaryEn: `<mark class="must-hl">Human development is evolutionary.</mark>`,
                vocabSummaryZh: "人類的發展是持續演進的。",
                slideDetailsEn: "View human development as evolutionary; internal experience of growth will affect and respond to the contextual events.",
                slideDetailsZh: "人類發展並非一成不變，內在成長經驗會隨時間演進，並與外在處境事件相互影響和回應。",
                analogyZh: "比喻：人生好似河道水流，會隨住經過嘅峽谷同雨季（contextual events）不斷調整流向與演化，唔會停留喺舊年個位。",
                practiceExample: {
                  setting: "青年輔導服務（Youth Service）",
                  en: "A youth who struggled with impulsive anger in junior form gradually develops self-reflection as he transitions into part-time work and mentoring roles.",
                  zh: "初中時容易衝動發怒的青年，隨着踏入兼職工作及擔當師兄角色等處境事件演變，內在逐漸發展出自我反思與情緒調節能力。"
                }
              },
              {
                nameEn: `<mark class="must-hl">Focus on strengths</mark> <span class="alias-tag">(Slide 38)</span>`,
                nameZh: "聚焦優勢（Focus on strengths）",
                vocabSummaryEn: `<mark class="must-hl">Build on strengths and competencies.</mark>`,
                vocabSummaryZh: "建立於案主已具備的優勢與能力之上。",
                slideDetailsEn: "Build on strengths and competencies clients already have available; strengths orientation is an essential tool for successfully applying an ecosystems perspective.",
                slideDetailsZh: "善用案主手上已有的長處與能力；優勢取向是成功實踐生態系統視角不可或缺的工具。",
                analogyZh: "比喻：社工唔係淨係搵屋企邊塊瓦片漏水，而係先睇清楚棟樓本身啲鋼筋有幾穩陣，再用已有材料去加固！",
                practiceExample: {
                  setting: "駐校／青年工作（School / Youth Work）",
                  en: "For an S1 student struggling with academic English, the social worker notices his talent in cooking or basketball and builds a peer group around that strength to boost confidence.",
                  zh: "面對英文科吃力的學生，社工發掘他在烹飪或運動上的長處，藉此組織小組活動建立自信與朋輩圈。"
                }
              },
              {
                nameEn: `<mark class="must-hl">Multiple possibilities for change</mark> <span class="alias-tag">(Slide 34)</span>`,
                nameZh: "改變的多重可能性（Multiple possibilities for change）",
                vocabSummaryEn: `<mark class="must-hl">One positive change initiates cycle of change.</mark>`,
                vocabSummaryZh: "一個正面的改變能啟動一連串的改變循環。",
                slideDetailsEn: "Any person-environment transaction affects the other system elements; workers and clients can choose a particular strategy amongst intervention targets most amenable to change; prompt one positive change initiates a cycle of changes.",
                slideDetailsZh: "任何「人—環境」互動都會影響其他系統元素；社工與案主可挑選「最易於改變（most amenable to change）」的切入點，透過一個正面改變觸發良性循環。",
                analogyZh: "比喻：推冧第一張正向骨牌！你唔一定要一次過拆晒成座山，只要喺最容易郁嘅關節推郁一格，成個系統就會跟住連鎖改善。",
                practiceExample: {
                  setting: "綜合家庭服務中心（IFSC）",
                  en: "When an unemployed mother finds it hard to solve long-term marital tension immediately, the worker starts with a more amenable target—connecting her to morning childcare—which lowers her exhaustion, improves parent-child patience, and opens space for couple talks.",
                  zh: "當失業母親一時難解決長期夫婦矛盾，社工先從最易切入的「日間託兒支援」着手，減輕疲憊後她對子女更有耐性，繼而有餘力改善家庭對話。"
                }
              },
              {
                nameEn: `<mark class="must-hl">Adaptive fit</mark> <span class="alias-tag">(Slide 37)</span>`,
                nameZh: "適應性配合（Adaptive fit）",
                vocabSummaryEn: `<mark class="must-hl">All individuals and social systems evolve to fit the resources and demands of their worlds.</mark>`,
                vocabSummaryZh: "所有個人與社會系統都會演化，以配合其所處世界的資源與要求。",
                slideDetailsEn: "“Dysfunctional” and “maladaptive” do not apply in the ecosystems view; emphasizes reciprocal responsibility of environments for human behaviours; <mark class=\"must-hl\">removes the “blame” by describing the problems as transactional – a “fit” in environment.</mark>",
                slideDetailsZh: "在生態視角下不使用「失功能（dysfunctional）」及「適應不良（maladaptive）」標籤；強調環境對行為負有雙向責任，藉將問題界定為互動中「配合度（fit）」的問題而消除對案主的「指責（blame）」。",
                analogyZh: "比喻：好似隻左腳鞋着落右腳度行路痛，唔代表隻腳「有病或唔正常（maladaptive）」，只係鞋同腳之間嘅「配合（fit）」未調校好，換對合適尺碼就啱！",
                practiceExample: {
                  setting: "駐校社工（School Social Work）",
                  en: "Instead of labeling a newly arrived student as 'maladaptive' for not speaking Cantonese, the social worker frames the difficulty as a mismatch between school language resources and the student's transition needs, removing blame and introducing bilingual buddy support.",
                  zh: "駐校社工不把未懂廣東話的新來港學生標籤為「適應不良」，而是視為學校語言支援與學生過渡需要之間的「配合落差」，消除責怪並安排雙語學長伴讀。"
                }
              }
            ]
          }
        ],
        checkpoints: [
          {
            id: "C4-CP3",
            questionEn: "According to Vocabulary.pdf (p. 3), which TWO concepts belong to 'Related to environment'?",
            questionZh: "根據 Vocabulary 第 3 頁的分組，以下哪兩個概念屬於「環境相關（Related to environment）」？",
            options: [
              {
                labelEn: "Focus on context (environment) & Development in context",
                labelZh: "Focus on context（聚焦處境／環境）＆ Development in context（在處境中發展）"
              },
              {
                labelEn: "Human in context & Adaptive fit",
                labelZh: "Human in context ＆ Adaptive fit（兩者屬 Related to people）"
              },
              {
                labelEn: "Focus on strengths & Multiple possibilities for change",
                labelZh: "Focus on strengths ＆ Multiple possibilities for change（兩者屬 Related to people）"
              }
            ],
            correctIndex: 0,
            explanationEn: "Vocabulary p. 3 places ONLY 2 concepts under 'Related to environment': Focus on context (enable goodness of fit; transforms persons into contributors) and Development in context (social systems act on and respond to environment and individual's behaviors). The other 5 are under 'Related to people'.",
            explanationZh: "Vocabulary 第 3 頁將「環境相關」精準歸納為 2 項：Focus on context 及 Development in context；其餘 5 項（Human in context, Development as evolutionary change, Focus on strengths, Multiple possibilities for change, Adaptive fit）均屬 Related to people！"
          }
        ]
      }
    ],
    recall: {
      stage1: [
        {
          id: "C4-R1-1",
          isMust: true,
          type: "order",
          promptEn: "Arrange the 5 dimensions of the Biopsychosocial view of systems (Slide 31) in order:",
          promptZh: "按第 31 頁順序排列 Biopsychosocial 視角的 5 大人類特質：",
          items: ["Biological", "Psychological", "Social", "Cultural", "Spiritual"],
          hintZh: "Bio（生理）→ Psycho（心理）→ Social（社會）→ Cultural（文化）→ Spiritual（靈性）。"
        },
        {
          id: "C4-R1-2",
          isMust: true,
          type: "order",
          promptEn: "Arrange the 7 Ecosystems Perspective concepts in the exact order shown in Vocabulary.pdf p. 3 (5 People-related then 2 Environment-related, or exact Vocab table order):",
          promptZh: "按 Vocabulary 第 3 頁表格次序排列 7 個生態系統視角概念：",
          items: [
            "Human in context",
            "Development as evolutionary change",
            "Focus on strengths",
            "Multiple possibilities for change",
            "Focus on context",
            "Development in context",
            "Adaptive fit"
          ],
          hintZh: "Vocabulary p.3 表格順序：Human in context → Development as evolutionary change → Focus on strengths → Multiple possibilities for change → Focus on context → Development in context → Adaptive fit。"
        }
      ],
      stage2: [
        {
          id: "C4-R2-1",
          isMust: true,
          titleEn: "Structural vs. Interactional View & Person-in-Environment",
          titleZh: "填寫「人於環境中」、結構視角及互動視角關鍵字",
          template: `1. Person-in-environment: An individual's problem can best be explained when looking at the difficulty in the ___0___.\n2. Structural view: ___1___ (distinguish interior from environment) and ___2___ (distribute power).\n3. Interactional view: ___3___ (maintain balance), ___4___ (continuous flow of information), ___5___ (mutually influenced), and ___6___ (change in one part activates changes in other parts).`,
          orderedMatters: true,
          blanks: [
            { answer: "environment", alternatives: [], label: "環境" },
            { answer: "boundaries", alternatives: ["boundary"], label: "界線" },
            { answer: "hierarchy", alternatives: [], label: "階級／權力架構" },
            { answer: "equilibrium", alternatives: [], label: "平衡" },
            { answer: "feedback", alternatives: [], label: "回饋" },
            { answer: "circular causality", alternatives: [], label: "循環因果" },
            { answer: "wholeness", alternatives: [], label: "整體性" }
          ],
          modelEn: "Person-in-environment: difficulty in the environment. Structural view: boundaries and hierarchy. Interactional view: equilibrium, feedback, circular causality, wholeness.",
          modelZh: "人於環境中：環境中的困難；結構視角：界線與階級；互動視角：平衡、回饋、循環因果、整體性。"
        },
        {
          id: "C4-R2-2",
          isMust: true,
          titleEn: "7 Concepts of Ecosystems Perspective (Vocab p.3 Key Phrases)",
          titleZh: "填寫生態系統視角 7 大概念必背英語關鍵詞",
          template: `[Related to Environment]\n• Focus on context: enable systems to achieve the ___0___, and transforms the persons into ___1___.\n• Development in context: social systems ___2___ environment and individual's behaviors.\n[Related to People]\n• Human in context: human as ___3___ (bio, psycho, spiritual, social, cultural beings).\n• Development as evolutionary change: human development is ___4___.\n• Focus on strengths: build on ___5___.\n• Multiple possibilities for change: ___6___ initiates cycle of change.\n• Adaptive fit: evolve to fit ___7___ of their worlds; removes the ___8___.`,
          orderedMatters: false,
          blanks: [
            { answer: "goodness of fit", alternatives: [], label: "適切配合" },
            { answer: "contributors", alternatives: ["contributor"], label: "貢獻者" },
            { answer: "act on and respond to", alternatives: ["act on and respond"], label: "影響並回應" },
            { answer: "multidimensional", alternatives: ["multi-dimensional"], label: "多維度" },
            { answer: "evolutionary", alternatives: [], label: "演進式" },
            { answer: "strengths and competencies", alternatives: ["strengths"], label: "優勢與能力" },
            { answer: "one positive change", alternatives: ["positive change"], label: "一個正面改變" },
            { answer: "resources and demands", alternatives: [], label: "資源與要求" },
            { answer: "blame", alternatives: [], label: "指責" }
          ],
          modelEn: "Focus on context: goodness of fit & contributors. Development in context: act on and respond to. Human in context: multidimensional. Evolutionary change: evolutionary. Focus on strengths: strengths and competencies. Multiple possibilities: one positive change initiates cycle of change. Adaptive fit: resources and demands; removes the blame.",
          modelZh: "環境相關：適切配合與貢獻者、影響並回應；人物相關：多維度、演進、優勢與能力、一個正面改變啟動循環、資源與要求及消除指責。"
        }
      ],
      stage3: [
        {
          id: "C4-R3-1",
          isMust: true,
          category: "7 Grouped Concepts + Practice Illustration",
          promptEn: "Explain the 7 concepts of Ecosystems Perspective grouped into 'Related to environment' (2) and 'Related to people' (5), and illustrate how Adaptive fit removes blame in a social work setting.",
          promptZh: "按 Vocabulary 第 3 頁分組默寫生態系統視角 7 大概念（「環境相關」2 項 vs「人本相關」5 項），並以社工實務例子說明 Adaptive fit 如何消除指責。",
          hints: {
            category: "Ecosystems Perspective: Environment (2) + People (5) + Adaptive Fit Example",
            structure: "Environment: Focus on context (goodness of fit, contributors) + Development in context (act on & respond). People: Human in context (5D), Evolutionary change, Focus on strengths, Multiple possibilities (cycle of change), Adaptive fit (fit resources & demands, removes blame).",
            firstLetters: "Env: F___ on c___ (g___ of f___, c___); D___ in c___ (s___ s___ act on & r___). People: H___ in c___ (m___ b/p/s/s/c); D___ as e___ c___; F___ on s___ (s___ & c___); M___ p___ for c___ (o___ p___ c___ i___ c___); A___ f___ (r___ & d___, r___ b___)."
          },
          modelEn: "Under the Ecosystems Perspective, the 7 key concepts are grouped into two categories. Related to environment (2 concepts): (1) Focus on context (environment) enables systems to achieve goodness of fit and transforms persons from overwhelmed clients into contributors. (2) Development in context means social systems act on and respond to the environment and individual behaviors, so neither internal nor external world holds total blame. Related to people (5 concepts): (3) Human in context views humans as multidimensional biological, psychological, spiritual, social, and cultural beings who are both initiators and responders. (4) Development as evolutionary change views human development as evolutionary in transaction with contextual events. (5) Focus on strengths builds on strengths and competencies clients already possess. (6) Multiple possibilities for change states that one positive change initiates a cycle of changes. (7) Adaptive fit states that all individuals and social systems evolve to fit the resources and demands of their worlds, replacing 'dysfunctional' or 'maladaptive' labels and removing blame by describing problems as transactional. For instance, a school social worker sees a newly arrived student's academic struggle not as personal laziness but as an adaptive fit gap between school language support and the student's transition needs.",
          modelEnSentences: [
            {
              en: "Related to environment (2): Focus on context enables systems to achieve the goodness of fit and transforms persons into contributors; Development in context states social systems act on and respond to environment and individual's behaviors.",
              zh: "環境相關（2 項）：Focus on context 助系統達到適切配合並轉化人為貢獻者；Development in context 指社會系統會影響並回應環境與個人行為。"
            },
            {
              en: "Related to people (5): Human in context sees humans as multidimensional (biological, psychological, spiritual, social, cultural); Development as evolutionary change views development as evolutionary.",
              zh: "人本相關（5 項）：Human in context 視人為生、心、靈、社、文多維度存有；Development as evolutionary change 視發展為演進式。"
            },
            {
              en: "Focus on strengths builds on strengths and competencies; Multiple possibilities for change means one positive change initiates a cycle of change.",
              zh: "Focus on strengths 建立於優勢與能力之上；Multiple possibilities for change 指一個正面改變會啟動改變循環。"
            },
            {
              en: "Adaptive fit: individuals and social systems evolve to fit resources and demands of their worlds, removing blame by viewing problems as transactional.",
              zh: "Adaptive fit：個人與社會系統均演化以配合世界的資源與要求，藉視問題為互動配合而消除指責。"
            }
          ],
          keywords: ["focus on context", "goodness of fit", "contributors", "development in context", "human in context", "multidimensional", "evolutionary", "strengths", "one positive change", "adaptive fit", "blame"],
          rubricChecklist: [
            "準確分組：環境相關 2 項 vs 人本相關 5 項",
            "寫出 goodness of fit 及 transforms persons into contributors",
            "寫出 multidimensional 五維度及 one positive change initiates cycle of change",
            "寫出 Adaptive fit 消除 blame 及配合 resources and demands",
            "附真實社工實務例子"
          ]
        }
      ]
    },
    ecosystems7Grouped: true
  }
];
