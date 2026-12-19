export const ARCHIMEDES_CONFIG = {
  slug: 'arximed-kuchi',
  title: 'Arximed kuchi',
  section: 'Suyuqlik va gazlar',
  grade: 7,
  theory:
    "Suyuqlik yoki gazga botirilgan jismga pastdan yuqoriga yo'nalgan itaruvchi kuch — Arximed kuchi ta'sir qiladi. Uning qiymati jism siqib chiqargan suyuqlik (yoki gaz) og'irligiga teng: F_A = ρ · g · V_bot.",
  didYouKnow: [
    "O'lik dengiz suvi juda sho'r (zichligi ~1240 kg/m³) bo'lgani uchun odam unda cho'kmaydi.",
    "Kema po'latdan yasalgan bo'lsa ham, ichida katta havo bo'shlig'i borligi uchun o'rtacha zichligi suvnikidan kichik.",
  ],
  examples: [
    'Suv osti kemalari ballast tsisternalariga suv olib yoki chiqarib chuqurlikni boshqaradi.',
    'Havo sharlari (aerostatlar) issiq havo yoki geliy hisobiga yuqoriga ko‘tariladi.',
  ],
  quiz: [
    {
      question: 'Arximed kuchi qaysi formuladan topiladi?',
      options: ['F = m · g', 'F_A = ρ · g · V', 'p = F / S', 'F = μ · N'],
      correctIndex: 1,
    },
    {
      question: 'Jism suyuqlikda suzib yurishi uchun qanday shart bajarilishi kerak?',
      options: ['ρ_jism > ρ_suyuqlik', 'ρ_jism ≤ ρ_suyuqlik', 'g = 0', 'V = 0'],
      correctIndex: 1,
    },
    {
      question: 'Suvning zichligi taxminan nechaga teng?',
      options: ['100 kg/m³', '500 kg/m³', '1000 kg/m³', '13600 kg/m³'],
      correctIndex: 2,
    },
    {
      question: 'Dengiz suvida suzish chuchuk suvga qaraganda nega osonroq?',
      options: [
        'Dengiz suvi iliqroq',
        'Dengiz suvining zichligi kattaroq',
        'Dengizda g kichikroq',
        'To‘lqinlar ko‘taradi',
      ],
      correctIndex: 1,
    },
    {
      question: 'Hajmi 0.002 m³ bo‘lgan jism suvga to‘liq botganda (g = 10 m/s²) Arximed kuchi necha N bo‘ladi?',
      options: ['2 N', '20 N', '200 N', '0.2 N'],
      correctIndex: 1,
    },
  ],
};

export const FRICTION_CONFIG = {
  slug: 'ishqalanish-kuchi',
  title: 'Ishqalanish kuchi',
  section: 'Mexanika',
  grade: 7,
  theory:
    "Bir jism ikkinchi jism sirti bo'ylab harakatlanganda yoki harakatlanishga intilganda hosil bo'ladigan va harakatga qarshi yo'nalgan kuch ishqalanish kuchi deyiladi: F_ishq = μ · N = μ · m · g · cos(α).",
  didYouKnow: [
    'Muz ustida konki uchganda bosim ostida yupqa suv qatlami hosil bo‘lib, ishqalanishni keskin kamaytiradi.',
    'Ishqalanish bo‘lmaganida odam yura olmas, mixlar devorda turmas edi.',
  ],
  examples: [
    'Avtomobil tormoz tizimi va shinalar protektori ishqalanish hisobiga ishlaydi.',
    'Podshipniklar sirpanish ishqalanishini dumalash ishqalanishiga aylantirib, energiyani tejaydi.',
  ],
  quiz: [
    {
      question: 'Ishqalanish kuchi qaysi tomonga yo‘nalgan bo‘ladi?',
      options: ['Harakat yo‘nalishida', 'Harakatga qarama-qarshi', 'Vertikal yuqoriga', 'Ixtiyoriy'],
      correctIndex: 1,
    },
    {
      question: 'Gorizontal sirtda ishqalanish kuchi formulasi qaysi?',
      options: ['F = μ · m · g', 'F = m · a', 'F = ρ · g · V', 'F = k · x'],
      correctIndex: 0,
    },
    {
      question: 'Qaysi sirtda ishqalanish koeffitsiyenti μ eng kichik?',
      options: ['Quruq asfalt', 'Yog‘och', 'Muz', 'Qum'],
      correctIndex: 2,
    },
    {
      question: 'Qiyalik burchagi α oshganda normal bosim kuchi N = m·g·cos(α) qanday o‘zgaradi?',
      options: ['Ortadi', 'Kamayadi', 'O‘zgarmaydi', 'Nolga teng bo‘ladi'],
      correctIndex: 1,
    },
    {
      question: 'Massasi 4 kg bo‘lgan jism μ = 0.25 sirtda (g = 10 m/s²) sirpanganda ishqalanish kuchi necha N?',
      options: ['1 N', '4 N', '10 N', '40 N'],
      correctIndex: 2,
    },
  ],
};

export const PRESSURE_CONFIG = {
  slug: 'bosim',
  title: 'Bosim va Paskal qonuni',
  section: 'Suyuqlik va gazlar',
  grade: 7,
  theory:
    "Sirtga tik yo'nalgan kuchning shu sirt yuzasiga nisbati bosim deyiladi: p = F / S. Birligi Paskal (1 Pa = 1 N/m²). Suyuqlik ustuni bosimi esa p = ρ · g · h.",
  didYouKnow: [
    'Pichoqning tig‘i qanchalik o‘tkir (yuzasi kichik) bo‘lsa, kichik kuch bilan ham ulkan bosim hosil qiladi.',
    'Mariana botig‘i tubida (11 km chuqurlikda) suv bosimi atmosfera bosimidan 1100 marta katta.',
  ],
  examples: [
    'Traktor va tanklarning zanjirli g‘ildiraklari yuzani kattalashtirib, yerga tushadigan bosimni kamaytiradi.',
    'Gidravlik press Paskal qonuni asosida kichik kuch bilan og‘ir yuklarni ko‘taradi.',
  ],
  quiz: [
    {
      question: 'Qattiq jism bosimi qaysi formuladan topiladi?',
      options: ['p = F · S', 'p = F / S', 'p = m · g', 'p = ρ · V'],
      correctIndex: 1,
    },
    {
      question: 'Bosimning SI tizimidagi birligi nima?',
      options: ['Nyuton (N)', 'Joul (J)', 'Paskal (Pa)', 'Vatt (W)'],
      correctIndex: 2,
    },
    {
      question: 'Tayanch yuzasi 2 marta kamaytirilsa, o‘zgarmas kuchda bosim qanday o‘zgaradi?',
      options: ['2 marta kamayadi', '2 marta ortadi', 'O‘zgarmaydi', '4 marta ortadi'],
      correctIndex: 1,
    },
    {
      question: 'Suyuqlik ichidagi gidrostatik bosim nimaga bog‘liq?',
      options: ['Idish shakliga', 'Suyuqlik zichligi va chuqurlikka', 'Suyuqlik rangiga', 'Faqat idish tubi yuzasiga'],
      correctIndex: 1,
    },
    {
      question: '100 N kuch 0.5 m² yuzaga tik ta’sir etsa, bosim necha Pa bo‘ladi?',
      options: ['50 Pa', '100 Pa', '200 Pa', '500 Pa'],
      correctIndex: 2,
    },
  ],
};
