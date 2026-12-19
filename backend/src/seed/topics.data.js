const L = String.raw;

export const topicsData = [
  {
    title: "Arximed kuchi", slug: "arximed-kuchi", grade: 7, chapter: "Suyuqlik va gazlar",
    shortDescription: "Nega kema suzadi, tosh esa cho'kadi? Suyuqlik jismni qanday kuch bilan itarishini o'rganamiz.",
    simulationKey: "archimedes", icon: "🛟", difficulty: "medium", order: 1,
    content: "Suyuqlikka tushirilgan jismga **yuqoriga yo'nalgan itaruvchi kuch** ta'sir qiladi. Bu kuch **Arximed kuchi** deyiladi.\n\nU jism siqib chiqargan suyuqlikning og'irligiga teng.\n\n- Agar jism zichligi suyuqlik zichligidan **katta** bo'lsa, jism **cho'kadi**.\n- Agar **kichik** bo'lsa, jism **suzadi** (yuzasiga chiqib qoladi).\n- Agar **teng** bo'lsa, jism suyuqlik ichida **muallaq** turadi.\n\n**Hayotdan misol:** po'lat kema ichi bo'sh bo'lgani uchun uning o'rtacha zichligi suvnikidan kichik, shuning uchun suzadi.",
    formulas: [
      { latex: L`F_A = \rho_s \, g \, V_b`, description: "Arximed kuchi: suyuqlik zichligi, erkin tushish tezlanishi va jismning botgan qismi hajmiga bog'liq.",
        symbols: [{ symbol: "F_A", meaning: "Arximed kuchi (N)" }, { symbol: "\\rho_s", meaning: "suyuqlik zichligi (kg/m³)" }, { symbol: "g", meaning: "erkin tushish tezlanishi, 9,8 m/s²" }, { symbol: "V_b", meaning: "jismning suyuqlikka botgan qismi hajmi (m³)" }] },
      { latex: L`F_g = m \, g`, description: "Jismning og'irlik kuchi.",
        symbols: [{ symbol: "m", meaning: "jism massasi (kg)" }, { symbol: "g", meaning: "erkin tushish tezlanishi" }] },
    ],
  },
  {
    title: "Nyutonning 2-qonuni", slug: "nyuton-2-qonuni", grade: 9, chapter: "Mexanika",
    shortDescription: "Kuch, massa va tezlanish orasidagi bog'lanish.", simulationKey: "newton-second-law", icon: "🚀", difficulty: "medium", order: 2,
    content: "Jismning **tezlanishi** unga ta'sir etuvchi **teng ta'sir etuvchi kuchga to'g'ri proporsional**, **massasiga teskari proporsional**.\n\nBir xil kuch og'ir aravachani sekin, yengil aravachani tez tezlashtiradi.",
    formulas: [{ latex: L`a = \frac{F}{m}`, description: "Tezlanish kuchni massaga bo'lganga teng.",
      symbols: [{ symbol: "a", meaning: "tezlanish (m/s²)" }, { symbol: "F", meaning: "teng ta'sir etuvchi kuch (N)" }, { symbol: "m", meaning: "massa (kg)" }] }],
  },
  {
    title: "Erkin tushish", slug: "erkin-tushish", grade: 9, chapter: "Mexanika",
    shortDescription: "Havo qarshiligisiz jismlar qanday tushadi?", simulationKey: "free-fall", icon: "🍎", difficulty: "easy", order: 3,
    content: "Faqat og'irlik kuchi ta'sirida tushishga **erkin tushish** deyiladi. Bunda barcha jismlar massasidan qat'i nazar **bir xil tezlanish** bilan tushadi: Yer yuzida **g ≈ 9,8 m/s²**.",
    formulas: [
      { latex: L`v = g\,t`, description: "Boshlang'ich tezligi nol bo'lgan jismning tezligi.", symbols: [{ symbol: "v", meaning: "tezlik (m/s)" }, { symbol: "t", meaning: "vaqt (s)" }] },
      { latex: L`h = \frac{g\,t^2}{2}`, description: "Vaqt ichida o'tilgan balandlik.", symbols: [{ symbol: "h", meaning: "tushgan balandlik (m)" }] },
    ],
  },
  {
    title: "Ishqalanish kuchi", slug: "ishqalanish-kuchi", grade: 7, chapter: "Mexanika",
    shortDescription: "Nega mashina tormozlaganda to'xtaydi? Ishqalanish kuchining sirri.", simulationKey: "friction", icon: "🧱", difficulty: "easy", order: 4,
    content: "Bir jism ikkinchisi ustida sirpanganda (yoki sirpanmoqchi bo'lganda) **harakatga qarshi yo'nalgan** kuch paydo bo'ladi. Bu **ishqalanish kuchi**.\n\nU sirtlarning silliqligiga (ishqalanish koeffitsiyentiga) va jismning sirtga bosimiga bog'liq.",
    formulas: [{ latex: L`F_{ish} = \mu \, N`, description: "Sirpanish ishqalanish kuchi.", symbols: [{ symbol: "\\mu", meaning: "ishqalanish koeffitsiyenti" }, { symbol: "N", meaning: "tayanch reaksiya kuchi (N)" }] }],
  },
  {
    title: "Bosim", slug: "bosim", grade: 7, chapter: "Suyuqlik va gazlar",
    shortDescription: "Nega qor poyabzali yengil, igna esa o'tkir?", simulationKey: "pressure", icon: "🔽", difficulty: "easy", order: 5,
    content: "**Bosim** — sirtga perpendikulyar ta'sir etuvchi kuchning shu sirt yuzasiga nisbati. Bir xil kuch kichik yuzaga katta bosim beradi.\n\nSuyuqlik ichida bosim **chuqurlik oshgani sari ortadi**.",
    formulas: [
      { latex: L`p = \frac{F}{S}`, description: "Qattiq jismning bosimi.", symbols: [{ symbol: "p", meaning: "bosim (Pa)" }, { symbol: "F", meaning: "bosim kuchi (N)" }, { symbol: "S", meaning: "yuza (m²)" }] },
      { latex: L`p = \rho \, g \, h`, description: "Suyuqlik ustuni bosimi.", symbols: [{ symbol: "h", meaning: "chuqurlik (m)" }, { symbol: "\\rho", meaning: "suyuqlik zichligi" }] },
    ],
  },
  {
    title: "Matematik mayatnik", slug: "matematik-mayatnik", grade: 9, chapter: "Tebranishlar",
    shortDescription: "Ip osilgan sharcha qanday tebranadi?", simulationKey: "pendulum", icon: "⏱️", difficulty: "medium", order: 6,
    content: "Uzun yengil ipga osilgan kichik og'ir jism **matematik mayatnik** deyiladi. Kichik burchaklarda uning tebranish davri faqat **ip uzunligi**ga va **g** ga bog'liq, massaga bog'liq emas.",
    formulas: [{ latex: L`T = 2\pi \sqrt{\frac{l}{g}}`, description: "Kichik tebranishlar davri.", symbols: [{ symbol: "T", meaning: "tebranish davri (s)" }, { symbol: "l", meaning: "ip uzunligi (m)" }] }],
  },
  {
    title: "Om qonuni", slug: "om-qonuni", grade: 8, chapter: "Elektr",
    shortDescription: "Zanjirdagi tok, kuchlanish va qarshilik orasidagi bog'lanish.", simulationKey: "ohm-law", icon: "💡", difficulty: "medium", order: 7,
    content: "Zanjir qismidagi **tok kuchi** kuchlanishga to'g'ri proporsional, qarshilikka teskari proporsional.\n\nKuchlanish oshsa tok ortadi, qarshilik oshsa tok kamayadi.",
    formulas: [{ latex: L`I = \frac{U}{R}`, description: "Zanjir qismi uchun Om qonuni.", symbols: [{ symbol: "I", meaning: "tok kuchi (A)" }, { symbol: "U", meaning: "kuchlanish (V)" }, { symbol: "R", meaning: "qarshilik (Ω)" }] }],
  },
  {
    title: "Yorug'likning sinishi", slug: "yorug-likning-sinishi", grade: 8, chapter: "Optika",
    shortDescription: "Nega suvdagi qalam sinib ko'rinadi?", simulationKey: "refraction", icon: "🔦", difficulty: "hard", order: 8,
    content: "Yorug'lik bir muhitdan ikkinchisiga o'tganda **yo'nalishini o'zgartiradi**. Bu hodisa **yorug'likning sinishi** deyiladi. Sababi — muhitlarda yorug'lik tezligi har xil.",
    formulas: [{ latex: L`\frac{\sin\alpha}{\sin\beta} = \frac{n_2}{n_1}`, description: "Snellius qonuni.", symbols: [{ symbol: "\\alpha", meaning: "tushish burchagi" }, { symbol: "\\beta", meaning: "sinish burchagi" }, { symbol: "n", meaning: "muhitning sindirish ko'rsatkichi" }] }],
  },
];
