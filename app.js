(() => {
  "use strict";

  const PII_BLOB = {
    v: 1,
    alg: "PBKDF2-SHA256/AES-256-GCM",
    iterations: 120000,
    salt: "rSC2SJH/M7Rx5i97cVQrRA==",
    iv: "VjLuZB0bHlcJilNj",
    data: "UUFoQh9nGCDlgeaYl6/63T4aPUHkrA7y2BfRdT7NLn+Eh/WISZOCekXSPI0azTVTp+ll+t5tVaKrqeBNRpA3OoLiq8u56o3+++Znz5jKK/qbNDpit5dhHTgA3GM7nP9AfVJunKBAQwAp0BcY6K2DtVGj/DqSR+2eoOUytl7cp/n5o+ASlYdju1fj+T0nQEEWsfdgvtP/AIfrkWPFAzreSLfKMFTiJkPGM6Kf+Wslb6XZFFrIrBqCO5qqHb7XJK8iQDoDmCtM1OH/X2QfPkLbikz+CnhU8o/J4Ux6oG/fNLnA8xnJwlOECqZ/frZY7tNlvv6yGzC+9MCKVTNgHIyA9xE029Cj5HReLHJySWE7cCipEf63u7XCQgBLK4VN0iy9fcyBq9JnCJEy0MTRmGRsHu326+K3jWcuj6DwErOJomInFsmCtxeDmn/G7cGxB8KBnwudSoEMNhlFDPxdProLdJXy+v347/w32bqx9ZxJFdULJ9Yd+6I7fGv4TOoYaivlQ5fIjmsdysdA6QpL1PlI1zGqZktNtmmnnxDcL0hxRgBrkCnDbFrVJH56rzqRujPdJmrzVTA+ybQqA869h/wy43hPKSy5go8CobSEsiCkddUjezyg8kGWOz4vXbkNaaaHly8nSM11muVzmFJErQwwvpoWNha1Tpvwv8a+2nSuGzYXu3x2ispCctU+6MSC3EI694wJ/TScKFMmbe7R7l3n07ZaHaBnaOVdFt3QPM3ObSLk2l3+mvPiEuoakOxKkRnA5WXEr1B3yKWOuX5gtEadxkysC3D4sKYpFIPqypse3JrP8KHnQJjlqJMzb6U7+B244QjkZZfi1tFQeMYmoBkzuiamAxGyIuhnSnb5z/GmNo/I714GctHpRkP+xO6BOKg1LSOOlPCuHJt3EuSA6IbWy09L2ezzf3mYScO+JzkBvr9VpuEg15rhxbAMmLSDM9b7MZZpgP203v0a93lV/cE/w5Z+uYO5mAPqmCK8rWluKcVwawAQO5bBlLKR5f7IT7wq/K5XAJLHb6VXVSidf9+svuZgDwWauBUy8/KDnZjbc1kIDeKsd+gw1AdlA4C5LVX1s6PvPorzB9HEvYO2Gcn9zLorRsZOJSZVc8S9t/4Bv+HvGcjFT9Q9foX7DHQgo5DpaV1BWRh/1+S18NZJdn8NTjrIF/5sgIG0kp9k3fupTD+ANvMWUk9230m2BjBlU2cIsohwKCDZ4uAo/YhjOiJywOO/KnAr1qzjDzzu1x1FSjPf/GTsWSjVsMuXgm2JaU/CPMHY0vpt2LYNtRCdPTh/hHexhxNknkqeO7AP7BiTnXXVI2/47JNRohePM2MhVB/857awKxCfoFBZuuRTatyvpNHPSmnAV+0IKDaOzPo9JtDTbX3qxKDYbnwWZpRPE14yDBcZVaeNgwxDqk8COLfah98+mG4vqCRSX35mkdmYCQE2Efr+bI7XEZ6vFo7wCW4LsYLW7NjZtw/PVQMdSLVRNihEz2SyjW6ySywxK4MeiMen3/zSSWl/vIeyeCnN2/l0BkrrMvpmwVs7ooHyY5PDklNPmuU/coPHeW3sN219eunPwx7HJPeQL5Kz552aMgmJnpYlHu6ZHQ7XQj39muFX+sWhA57JoVa1RDB7mYI3F3cQhGjt6Bs74AFkNhgGhxrAaNribXYbEPUceeCKQphO4qZezkJXa0InPh2DBrmZZjeXgSQlbfA1jxjyLw/6Y/Q61W05Q6wmOWEptb1zJNuvKkjCPckgLUZ0hFdW3vujrzcmehQ5O4Lo5/A3Undybn2nI6k3IMYPPgA/TmYIWjOruKexpZSwHXMdbfDTE5LVeRpjHUF/Sl8nqhARBUNi7GjNix5S3N5q2uccJVJZkdM1ZxwZPp0EBdB4z3KrRVOxZCV1V161S2J7TpKi1wjCaEnQD5F2YojD1HJPTyyg6EmvRgaoCO5WW5BfDymgiULKqPv2Nli1RxbLinIc8l4et7ouY+xtGdojs6ap7Q5rNL+pTtUlEiOI1wMfzHOXNhE4Tfrzf0FVUuHtWzcPP5Aj+A9mox58Cxsbcp+N3Il901aF4w5KGocpnHgG80CMbrksYOaVmj99ncpmoLWPsy7yKa5IPfi5BnsbKMOuZ6HWwTtdlR/8UQSozjGcpl+zPiOE6v4Vcf1XLIdNpAal7YYY5mn4xjhMFKc1akHIW90kBsmMQ96ZLscwGuVLSBMMqBdftOYAjbCvfGPYdueaLVwIMaCdeqSO46XO2Jj2egqJEIsHUMi82u0JegvH/pEOqBZuW7d2Sq9Pa6fZT5SAW65UpzTdd31YTYOiqlGGSxzQUqybe7tzpMrrsb+CIQZAceBPBoFBFnZvjrA5FjhpqCz38UVw7VaKVsaZmhoe+CbpoGHlLpe/XxXEJKGzQ3pS4qazYkwHSuDQJDlbsaDGXL249fk="
  };

  const STORE = {
    theme: "jtc.theme",
    unlock: "jtc.unlock.v1",
    rate: "jtc.fxrate",
    checks: "jtc.checks",
    hunt: "jtc.hunt.v2",
    huntKid: "jtc.hunt.kid",
    spendColette: "jtc.spend.colette.v1",
    spendBeckett: "jtc.spend.beckett.v1",
    spendKid: "jtc.spend.kid",
    spendRate: "jtc.spend.rate",
    fxCache: "jtc.fx.cache.v1",
    fxOverride: "jtc.fx.override.v1",
    shop: "jtc.shop.v1",
    shopCustom: "jtc.shop.custom.v1",
    weather: "jtc.weather.live.v1"
  };

  const SPEND_BUDGET_USD = 100;
  const FX_FALLBACK_RATE = 162.79;
  const FX_MIN_INTERVAL_MS = 15 * 60 * 1000;
  const FX_RETRY_INTERVAL_MS = 60 * 1000;
  const FX_PRIMARY_URL = "https://open.er-api.com/v6/latest/USD";
  const FX_FALLBACK_URLS = [
    "https://api.frankfurter.dev/v2/rate/usd/jpy",
    "https://api.frankfurter.dev/v1/latest?from=USD&to=JPY"
  ];

  const HOTELS = {
    nikko: {
      name: "Hotel Nikko Narita",
      nameJp: "ホテル日航成田",
      area: "Narita, Chiba",
      address: "500 Tokko, Narita, Chiba 286-0106, Japan",
      addressJp: "〒286-0106\n千葉県成田市取香500\nホテル日航成田",
      tel: "+81-476-32-0032",
      email: "info@nikko-narita.com",
      web: "https://www.nikko-narita.com/english/",
      maps: "Hotel Nikko Narita 500 Tokko Narita Chiba"
    },
    sanno: {
      name: "The New Sanno",
      nameJp: "ニューサンノーホテル",
      area: "Hiroo / Minami-Azabu, Tokyo",
      address: "4-12-20 Minami-Azabu, Minato-ku, Tokyo 106-0047",
      addressJp: "〒106-0047\n東京都港区南麻布\n4-12-20\nニューサンノーホテル",
      tel: "03-6868-2322",
      web: "https://www.thenewsanno.com/",
      maps: "The New Sanno 4-12-20 Minami-Azabu Minato-ku Tokyo"
    },
    navy: {
      name: "Navy Lodge Yokosuka",
      nameJp: "ネイビーロッジ横須賀",
      area: "Yokosuka Naval Base",
      address: "Building 4807 Beikaigun-Kichi, 1 Tomari-Cho, Yokosuka-Shi, Kanagawa-Ken 238-0001",
      addressJp: "〒238-0001\n神奈川県横須賀市泊町1\n米海軍横須賀基地\nネイビーロッジ",
      tel: "0468-16-6708",
      email: "navylodge.yokosuka@nexweb.org",
      web: "https://www.navy-lodge.com/yokosuka",
      maps: "Navy Lodge Yokosuka Building 4807 Tomari-Cho Yokosuka"
    }
  };

  const DAYS = [
    {
      id: "2026-12-28",
      dow: "Mon",
      short: "28",
      month: "Dec",
      title: "Travel Day",
      subtitle: "Honolulu → Tokyo",
      stay: "Overnight flight",
      events: [
        {
          time: "11:30 AM HST",
          sort: 6 * 60 + 30,
          title: "Depart Honolulu (HNL)",
          venue: "Daniel K. Inouye International Airport, Terminal 2",
          area: "Honolulu",
          address: "300 Rodgers Blvd, Honolulu, HI 96819",
          maps: "Daniel K Inouye International Airport Terminal 2 Honolulu",
          pills: ["UA 8011 / NH 183", "Operated by ANA", "Check in at ANA counter"],
          notes: "Arrive at Terminal 2 with passports ready. Flight lands Narita the next calendar day.",
          transit: "Allow extra time for HNL security and the ANA ticket counter.",
          pay: "Baggage: 2 free checked bags per person, 50 lb / 23 kg each.",
          pii: "flights"
        }
      ]
    },
    {
      id: "2026-12-29",
      dow: "Tue",
      short: "29",
      month: "Dec",
      title: "Arrival at Narita",
      subtitle: "Land, shuttle, rest",
      stay: "Hotel Nikko Narita",
      events: [
        {
          time: "3:45 PM JST",
          sort: 15 * 60 + 45,
          title: "Land at Tokyo Narita (NRT)",
          venue: "Narita International Airport",
          area: "Narita, Chiba",
          address: "Narita International Airport, Narita, Chiba",
          maps: "Narita International Airport",
          pills: ["Customs", "Visit Japan Web", "Suica / PASMO"],
          notes: "Clear immigration and customs, finish Visit Japan Web if needed, then pick up or confirm Suica/PASMO in Apple Wallet.",
          transit: "Follow signs for the free Hotel Nikko Narita shuttle from Terminals 1 and 2."
        },
        {
          time: "Evening",
          sort: 18 * 60,
          title: "Check in · Hotel Nikko Narita",
          venue: "Hotel Nikko Narita",
          area: "Narita",
          address: HOTELS.nikko.address,
          addressJp: HOTELS.nikko.addressJp,
          maps: HOTELS.nikko.maps,
          web: HOTELS.nikko.web,
          tel: HOTELS.nikko.tel,
          pills: ["Japanese Style Family", "J-Style · Main Bldg 9F", "4 futons", "Non-smoking", "4 guests"],
          notes: "¥40,200 including tax, pay at checkout. Free airport shuttle from NRT Terminals 1 and 2. Dinner and rest tonight.",
          cancel: "20% 1 day prior, 80% day of, 100% no-show.",
          pay: "Pay at checkout.",
          taxi: "nikko",
          pii: "nikko"
        }
      ]
    },
    {
      id: "2026-12-30",
      dow: "Wed",
      short: "30",
      month: "Dec",
      title: "Narita → Tokyo & Harajuku",
      subtitle: "Checkout Nikko Narita, then Harajuku. Shibuya skipped",
      stay: "Night: The New Sanno",
      events: [
        {
          time: "8:30–9:00 AM JST",
          sort: 8 * 60 + 30,
          title: "Check out Hotel Nikko Narita",
          venue: "Hotel Nikko Narita",
          area: "Narita",
          address: HOTELS.nikko.address,
          addressJp: HOTELS.nikko.addressJp,
          maps: HOTELS.nikko.maps,
          web: HOTELS.nikko.web,
          tel: HOTELS.nikko.tel,
          pills: ["Wake here", "Pay ¥40,200 at checkout", "Free shuttle ~10 min"],
          notes: "Check out of Hotel Nikko Narita and pay ¥40,200 at checkout. Then take the free shuttle to Narita Airport Terminal 1 or 2.",
          transit: "Hotel Nikko Narita → free airport shuttle to NRT Terminal 1/2, about 10 min.",
          pay: "Pay ¥40,200 at checkout.",
          taxi: "nikko",
          pii: "nikko"
        },
        {
          time: "9:15–10:45 AM JST",
          sort: 9 * 60 + 15,
          title: "Transfer into Tokyo · drop bags at The New Sanno",
          venue: "The New Sanno",
          area: "Hiroo",
          address: HOTELS.sanno.address,
          addressJp: HOTELS.sanno.addressJp,
          maps: HOTELS.sanno.maps,
          web: HOTELS.sanno.web,
          tel: HOTELS.sanno.tel,
          pills: ["Bag drop only", "Room check-in this evening", "Front desk cashless"],
          notes: "Reconfirmed for Dec 30 arrival. Drop bags at the front desk now. Room check-in is later this evening.",
          transit: "Narita Express N'EX to Shinagawa or Tokyo Station (~60–70 min), or Keisei Skyliner to Ueno + Hibiya Line to Hiroo. Then taxi or metro/walk to The New Sanno.",
          taxi: "sanno"
        },
        {
          time: "11:00–11:40 AM JST",
          sort: 11 * 60,
          title: "The New Sanno to Harajuku",
          venue: "Harajuku Station",
          area: "Harajuku",
          address: "Harajuku Station, Shibuya-ku, Tokyo",
          maps: "Harajuku Station Tokyo",
          pills: ["~40 min window"],
          notes: "Head into Harajuku after dropping bags.",
          transit: "Hiroo → Hibiya Line to Ebisu → JR Yamanote Line to Harajuku. Or taxi ~15–20 min."
        },
        {
          time: "11:45 AM–12:45 PM JST",
          sort: 11 * 60 + 45,
          title: "Casual lunch near Harajuku / Takeshita Street",
          venue: "Harajuku / Takeshita Street",
          area: "Harajuku",
          address: "Takeshita Street, Jingumae, Shibuya-ku, Tokyo",
          maps: "Takeshita Street Harajuku Tokyo",
          pills: ["Walk-in lunch"],
          notes: "Casual lunch near Harajuku or Takeshita Street before mipig.",
          transit: "Walk around Harajuku and Takeshita Street.",
          branch: { flavor: "backup", group: "dec30-harajuku-lunch" }
        },
        {
          time: "1:00–1:55 PM JST",
          sort: 13 * 60,
          title: "mipig cafe harajuku",
          venue: "mipig cafe harajuku",
          area: "Harajuku / Jingumae",
          address: "Barubizon 1F, 1-15-4 Jingumae, Shibuya-ku, Tokyo",
          maps: "mipig cafe harajuku 1-15-4 Jingumae Shibuya",
          web: "https://mipig.cafe/en/",
          pills: ["BOOKED", "4 guests", "55 min", "¥19,800 paid at café"],
          notes: "Booked micro pig café. Arrive a few minutes early.",
          transit: "Already in Harajuku after lunch. Walk to Barubizon 1F, 1-15-4 Jingumae.",
          pay: "Pay at café · ¥19,800.",
          pii: "mipig"
        },
        {
          time: "2:00–3:30 PM JST",
          sort: 14 * 60,
          title: "Meiji Jingu forest walk + Takeshita Street",
          venue: "Meiji Jingu Shrine",
          area: "Harajuku",
          address: "Meiji Jingu, 1-1 Yoyogikamizonocho, Shibuya-ku, Tokyo",
          maps: "Meiji Jingu Shrine Tokyo",
          web: "https://www.meijijingu.or.jp/en/",
          pills: ["Right after mipig", "Open until ~4:00 PM in late December"],
          notes: "Visit Meiji Jingu right after mipig for the forest walk, then browse Harajuku and Takeshita Street. Late-December closing is around 4:00 PM.",
          transit: "Walk from mipig / Harajuku to Meiji Jingu, then back toward Takeshita Street.",
          branch: { flavor: "explore", area: "Harajuku" }
        },
        {
          time: "Skipped",
          sort: 15 * 60 + 30,
          title: "Shibuya skipped",
          venue: "Shibuya",
          area: "Shibuya",
          pills: ["Skipped on Dec 30", "Moved to Sun Jan 3"],
          notes: "Shibuya Crossing, Pokémon Center Shibuya, and the optional Shibuya whiskey stops are skipped on Dec 30. Crossing and Pokémon Center move to Sun Jan 3 morning, about 10:00–11:00 AM, before the noon Asakusa museum. The optional whiskey shops do not open by 10:00 AM on Jan 3.",
        },
        {
          time: "3:30–4:30 PM JST",
          sort: 15 * 60 + 45,
          title: "Return to The New Sanno · check into room",
          venue: "The New Sanno",
          area: "Hiroo",
          address: HOTELS.sanno.address,
          addressJp: HOTELS.sanno.addressJp,
          maps: HOTELS.sanno.maps,
          web: HOTELS.sanno.web,
          tel: HOTELS.sanno.tel,
          pills: ["Evening check-in", "Front desk cashless"],
          notes: "Return to The New Sanno in Hiroo and check into the room. Bags should already be at the front desk.",
          transit: "From Harajuku: JR Yamanote Line to Ebisu → Hibiya Line to Hiroo, then walk ~7 min. Or taxi ~15–20 min.",
          taxi: "sanno"
        }
      ]
    },
    {
      id: "2026-12-31",
      dow: "Thu",
      short: "31",
      month: "Dec",
      title: "New Year's Eve",
      subtitle: "Kamakura → Higashi-Zushi → Yokosuka",
      stay: "Navy Lodge Yokosuka",
      events: [
        {
          time: "8:30–9:00 AM JST",
          sort: 8 * 60 + 30,
          title: "Check out The New Sanno · leave big bags",
          venue: "The New Sanno",
          area: "Hiroo",
          address: HOTELS.sanno.address,
          addressJp: HOTELS.sanno.addressJp,
          maps: HOTELS.sanno.maps,
          web: HOTELS.sanno.web,
          tel: HOTELS.sanno.tel,
          pills: ["Leave big bags", "Overnight bags only", "Stay resumes Jan 1"],
          notes: "Check out of The New Sanno. Leave the big bags at the hotel and carry overnight bags only. The New Sanno stay resumes Jan 1.",
          transit: "Hiroo → Shinagawa by taxi, or Hibiya Line → Ebisu → JR Yamanote → Shinagawa. Then JR Yokosuka Line from Shinagawa to Kamakura Station (~50 min, arrive ~10:00 AM).",
          taxi: "sanno"
        },
        {
          time: "~10:00 AM JST",
          sort: 10 * 60,
          title: "Arrive Kamakura Station",
          venue: "Kamakura Station",
          area: "Kamakura",
          address: "Kamakura Station, Kamakura, Kanagawa",
          maps: "Kamakura Station Kanagawa",
          pills: ["JR Yokosuka Line", "~50 min from Shinagawa"],
          notes: "Arrive around 10:00 AM. Use the Enoden for Hase. Avoid buses and taxis: Dec 31–Jan 3 NYE road closures around Kotoku-in.",
          transit: "From Kamakura Station, take the Enoden to Hase Station for the Great Buddha."
        },
        {
          time: "10:00 AM–12:00 PM JST",
          sort: 10 * 60 + 15,
          title: "Great Buddha · Kotoku-in & optional Hase-dera",
          venue: "Kotoku-in · Great Buddha of Kamakura",
          area: "Hase",
          address: "4-2-28 Hase, Kamakura, Kanagawa 248-0016",
          maps: "Kotoku-in Great Buddha Kamakura 4-2-28 Hase",
          web: "https://www.kotoku-in.jp/en/",
          pills: ["Kotoku-in 8:00 AM–5:00 PM", "Hase-dera 8:00 AM–4:30 PM", "Enoden to Hase"],
          notes: "Visit the Great Buddha at Kotoku-in (open 8:00 AM–5:00 PM). Hase-dera is optional and open 8:00 AM–4:30 PM. After Hase, continue toward Komachi-dori and Tsurugaoka Hachimangu.",
          transit: "Enoden Kamakura → Hase. Walk between Hase Station, Kotoku-in, and Hase-dera. Avoid buses and taxis during the NYE road closures around Kotoku-in."
        },
        {
          time: "11:15 AM–1:00 PM JST",
          sort: 11 * 60 + 15,
          title: "Kamakura lunch · BRISK STAND KAMAKURA",
          venue: "BRISK STAND KAMAKURA",
          area: "Yukinoshita · off Komachi-dori",
          address: "1-5-37 Yukinoshita, Kamakura, Kanagawa 248-0005",
          maps: "BRISK STAND KAMAKURA 1-5-37 Yukinoshita",
          web: "https://www.brisk-stand.com/shoplist/brisk-stand-kamakura",
          pills: ["Primary lunch", "Open Dec 31 10:30 AM–6:00 PM", "L.O. 5:30 PM", "Bring cash"],
          notes: "Primary: BRISK STAND KAMAKURA, 5 min from Kamakura Station off Komachi-dori. Famous Kitta Yatsu halved griddle-seared burgers. Confirmed open Dec 31. Aim to arrive before 1:00 PM. Option 2: Good Mellows, 27-39 Sakanoshita near Hase Station / Great Buddha — California charcoal-grilled burgers and hot dogs; regular Thu 10:30 AM–6:30 PM, cash only, check NYE hours day-of. Option 3: The Factory Kamakura, 1-5-38 Yukinoshita, next door to BRISK STAND — American/Southwestern burgers, tacos, and hearty plates; Thu 11:00 AM–7:00 PM. Confirmed-open NYE backup: KUA'AINA Kamakura, 4-3-9 Yuigahama 2F — officially open Dec 31 10:00 AM–6:00 PM, L.O. 5:30 PM, cards accepted. Garden House Kamakura and Latteria BeBe are closed Dec 31–Jan 1.",
          transit: "From Hase, Enoden back toward Kamakura, then walk to Komachi-dori / Yukinoshita. Good Mellows is the Hase-side option if you eat before leaving the Great Buddha area.",
          pay: "BRISK STAND and Good Mellows: bring cash. KUA'AINA: cards accepted.",
          branch: { flavor: "backup", group: "dec31-kamakura-lunch" }
        },
        {
          time: "1:00–1:30 PM JST",
          sort: 13 * 60,
          title: "Komachi-dori & Tsurugaoka Hachimangu",
          venue: "Tsurugaoka Hachimangu",
          area: "Yukinoshita",
          address: "2-1-31 Yukinoshita, Kamakura, Kanagawa 248-8588",
          maps: "Tsurugaoka Hachimangu Kamakura",
          web: "https://www.hachimangu.or.jp/en/",
          pills: ["Komachi-dori stroll", "Tsurugaoka Hachimangu"],
          notes: "Walk Komachi-dori and visit Tsurugaoka Hachimangu before heading to Higashi-Zushi.",
          transit: "Walk Komachi-dori from the Yukinoshita lunch area up to Tsurugaoka Hachimangu, then walk back to Kamakura Station."
        },
        {
          time: "1:45–2:45 PM JST",
          sort: 13 * 60 + 45,
          title: "Higashi-Zushi · family's old house",
          venue: "Higashi-Zushi Station",
          area: "Zushi",
          address: "Higashi-Zushi Station, Zushi, Kanagawa",
          maps: "Higashi-Zushi Station",
          pills: ["JR Yokosuka Line", "~8 min · 2 stops", "Walk up the hill"],
          notes: "Ride to Higashi-Zushi Station, then walk up the hill to visit the family's old house. No street address is listed here.",
          transit: "JR Yokosuka Line Kamakura → Higashi-Zushi (~8 min, 2 stops). If the train terminates at Zushi, make a quick cross-platform hop to the connecting train."
        },
        {
          time: "~3:00 PM JST",
          sort: 15 * 60,
          title: "Yokosuka Station · Verny Park & Dobuita Street",
          venue: "Yokosuka Station",
          area: "Yokosuka",
          address: "Yokosuka Station, Yokosuka, Kanagawa",
          maps: "Yokosuka Station Kanagawa",
          pills: ["JR Yokosuka Line ~10 min", "Verny Park", "Dobuita Street"],
          notes: "From Higashi-Zushi, ride to Yokosuka Station and stroll Verny Park and Dobuita Street. Optional: Yokosuka Port Market gelato, open until 6:00 PM Dec 31. Yokosuka Naval Port Cruise runs on the hour 11:00 AM–3:00 PM from Coaska Bayside Stores 2F if you arrive early. Memorial Ship Mikasa boarding is closed Dec 28–31; Mikasa Park is open.",
          transit: "JR Yokosuka Line Higashi-Zushi → Yokosuka Station (~10 min). Walk from Yokosuka Station to Verny Park, Coaska Bayside, Dobuita Street, Mikasa Park, and Port Market."
        },
        {
          time: "4:00 PM JST",
          sort: 16 * 60,
          title: "Check in · Navy Lodge Yokosuka · USNH Yokosuka",
          venue: "Navy Lodge Yokosuka",
          area: "Yokosuka Naval Base",
          address: HOTELS.navy.address,
          addressJp: HOTELS.navy.addressJp,
          maps: HOTELS.navy.maps,
          web: HOTELS.navy.web,
          tel: HOTELS.navy.tel,
          pills: ["Bldg 4807", "$125.00 USD", "No cash accepted", "USNH Yokosuka"],
          notes: "Check in at Navy Lodge Yokosuka, Building 4807, at 4:00 PM. Rate is $125.00 USD; no cash. Then walk to USNH Yokosuka (Naval Hospital) on base. Bring military ID. Check-out is 11:00 AM JST.",
          cancel: "Free cancel before 4:00 PM JST Dec 31.",
          pay: "No cash accepted · $125.00 USD.",
          transit: "Enter the base with military ID, check in at Navy Lodge Bldg 4807, then walk to USNH Yokosuka.",
          taxi: "navy",
          pii: "navy"
        },
        {
          time: "Dinner",
          sort: 18 * 60,
          title: "Dinner · Gorkha Palace Yokosuka",
          venue: "Gorkha Palace Yokosuka",
          area: "Otakicho · by Womble Gate",
          address: "1-21 Otakicho, Yokosuka, Kanagawa 238-0008",
          addressJp: "〒238-0008\n神奈川県横須賀市大滝町1-21\nジュネス横須賀 1F",
          maps: "Gorkha Palace Yokosuka 1-21 Otakicho",
          web: "https://gorkhapalaceyokosuka.owst.jp/en/",
          tel: "046-874-8528",
          pills: ["1 min outside Womble Gate", "Open 11:00 AM–10:00 PM Dec 31", "Closed Jan 1"],
          notes: "Dinner at Gorkha Palace Yokosuka, 1-21 Otakicho, about 1 minute outside Womble Gate. Open 11:00 AM–10:00 PM on Dec 31; closed Jan 1.",
          transit: "Walk out Womble Gate about 1 minute. Keep military ID handy to re-enter the base.",
          pay: "Cards + Suica/PASMO accepted.",
          tip: "Open 11:00 AM–10:00 PM Dec 31. Closed Jan 1.",
          branch: { flavor: "backup", group: "dec31-yokosuka-dinner" }
        }
      ]
    },
    {
      id: "2027-01-01",
      dow: "Fri",
      short: "1",
      month: "Jan",
      title: "New Year's Day",
      subtitle: "Yokosuka → Toyosu lunch → teamLab Planets → free evening at The New Sanno",
      stay: "The New Sanno",
      events: [
        {
          time: "~10:30 AM JST",
          sort: 10 * 60 + 30,
          title: "Check out Navy Lodge · walk to JR Yokosuka Station",
          venue: "Navy Lodge Yokosuka",
          area: "Yokosuka Naval Base",
          address: HOTELS.navy.address,
          addressJp: HOTELS.navy.addressJp,
          maps: HOTELS.navy.maps,
          web: HOTELS.navy.web,
          tel: HOTELS.navy.tel,
          pills: ["Checkout deadline 11:00 AM", "Overnight bags", "Military ID"],
          notes: "Check out of Navy Lodge Yokosuka by the 11:00 AM deadline. Around 10:30 AM, walk out the main gate to JR Yokosuka Station (~10 min). Carry the overnight bags; bag drop at The New Sanno is after teamLab. From Jan 1, 2027 JST, ANA carry-on power banks max out at 100Wh.",
          transit: "Walk out the main gate to JR Yokosuka Station, about 10 min. Keep military ID handy.",
          taxi: "navy",
          pii: "navy",
          place: "navy"
        },
        {
          time: "~10:40 AM JST",
          sort: 10 * 60 + 40,
          title: "JR Yokosuka Line to Shimbashi",
          venue: "JR Yokosuka Station",
          area: "Yokosuka",
          address: "JR Yokosuka Station, Yokosuka, Kanagawa",
          maps: "Yokosuka Station Kanagawa",
          pills: ["Direct ~70 min", "Board at Yokosuka for seats", "Holiday timetable"],
          notes: "Take the JR Yokosuka Line direct to Shimbashi (~70 min). Board at JR Yokosuka Station so the family can get seats. Jan 1 runs a holiday timetable, so check the next Tokyo-bound departure on the platform board.",
          transit: "JR Yokosuka Line from Yokosuka to Shimbashi, about 70 min, no transfer.",
          place: "yokosukaStation"
        },
        {
          time: "~11:50 AM JST",
          sort: 11 * 60 + 50,
          title: "Yurikamome Shimbashi to Toyosu",
          venue: "Shimbashi Station",
          area: "Shimbashi",
          address: "Shimbashi Station, Minato-ku, Tokyo",
          maps: "Shimbashi Station Tokyo",
          pills: ["Yurikamome ~30 min", "Taxi alternative ~15 min"],
          notes: "Transfer from JR Shimbashi to Yurikamome Shimbashi via the Shiodome side (~3 min) and ride to Toyosu (~30 min). Alternative: taxi from Shimbashi to Toyosu, about 15 min.",
          transit: "Yurikamome Shimbashi → Toyosu, about 30 min. Taxi is the faster backup at about 15 min.",
          place: "shimbashi"
        },
        {
          time: "~12:15 PM JST",
          sort: 12 * 60 + 15,
          title: "Lunch in Toyosu · locker overnight bags",
          venue: "Urban Dock LaLaport Toyosu",
          area: "Toyosu",
          address: "2-4-9 Toyosu, Koto-ku, Tokyo 135-8614",
          addressJp: "〒135-8614\n東京都江東区豊洲2-4-9\nアーバンドック ららぽーと豊洲",
          maps: "Urban Dock LaLaport Toyosu 2-4-9 Toyosu Koto-ku Tokyo",
          web: "https://mitsui-shopping-park.com/lalaport/toyosu/",
          tel: "0570-077-732",
          pills: ["Lunch ~12:15 PM", "LaLaport or Senkyaku Banrai", "Locker bags first"],
          notes: "Arrive Toyosu around 12:15 PM and put overnight bags in a Toyosu Station or LaLaport coin locker before lunch. teamLab free lockers are only 23 × 34 × 37 cm. Lunch option 1: Urban Dock LaLaport Toyosu, next to Toyosu Station. Official Jan 1 hours: food court 11:00 AM–7:00 PM, restaurants 11:00 AM–8:00 PM, shops 10:00 AM–7:00 PM (https://mitsui-shopping-park.com/lalaport/toyosu/info/3680958.html). Lunch option 2: Toyosu Senkyaku Banrai, the market-style food hall at Shijo-mae (Yurikamome), 6-5-1 Toyosu. Open normally on Jan 1 with New Year events; sushi and seafood (https://www.toyosu-senkyakubanrai.jp/nenmatsunenshi). Leave lunch in time for the 2:00 PM teamLab entry.",
          transit: "LaLaport is directly connected to Toyosu Station. Senkyaku Banrai is two Yurikamome stops toward Shimbashi at Shijo-mae, then the 2F pedestrian deck (~4 min).",
          pay: "Keep cash handy for lunch counters and coin lockers. Cards and IC are accepted at many Toyosu shops.",
          branch: { flavor: "backup", group: "jan1-toyosu-lunch" },
          place: "lalaport"
        },
        {
          time: "2:00 PM JST",
          sort: 14 * 60,
          title: "teamLab Planets TOKYO",
          venue: "teamLab Planets TOKYO",
          area: "Toyosu",
          address: "6-1-16 Toyosu, Koto-ku, Tokyo",
          maps: "teamLab Planets TOKYO 6-1-16 Toyosu",
          web: "https://teamlabplanets.dmm.com/en",
          pills: ["4 guests", "2 adults · 2 kids", "¥14,200 paid"],
          notes: "Wear shorts or rollable pants — some exhibits are knee-deep water. Barefoot areas. Free lockers fit only 23 × 34 × 37 cm, so overnight bags should already be in a Toyosu Station or LaLaport coin locker. Larger items that do not fit a coin locker can be wire-locked in teamLab's outdoor stroller area. After teamLab, pick up the lockers and take the bags to The New Sanno.",
          transit: "Shin-Toyosu is one Yurikamome stop from Toyosu, or a short walk. From Shijo-mae, Shin-Toyosu is the next stop toward Toyosu.",
          pay: "Already paid.",
          tip: "Roll pants above the knee. Bring a small towel if you have one.",
          pii: "teamlab",
          place: "teamlab"
        },
        {
          time: "~5:00 PM JST",
          sort: 17 * 60,
          title: "Check in · The New Sanno · bag drop",
          venue: "The New Sanno",
          area: "Hiroo",
          address: HOTELS.sanno.address,
          addressJp: HOTELS.sanno.addressJp,
          maps: HOTELS.sanno.maps,
          web: HOTELS.sanno.web,
          tel: HOTELS.sanno.tel,
          pills: ["Check-in ~5:00 PM", "Bag drop after teamLab", "Front desk cashless"],
          notes: "After teamLab, retrieve the overnight bags from the Toyosu lockers and head to The New Sanno for check-in and bag drop around 5:00 PM. That timing leaves a buffer after the 2:00 PM entry, locker pickup, and the trip to Hiroo. The evening is free at the hotel.",
          transit: "From Toyosu: Yurakucho Line toward the Hibiya Line, or taxi to Hiroo (~25–35 min).",
          taxi: "sanno",
          place: "sanno"
        },
        {
          time: "Evening",
          sort: 19 * 60,
          title: "Free evening at The New Sanno",
          venue: "The New Sanno",
          area: "Hiroo",
          address: HOTELS.sanno.address,
          addressJp: HOTELS.sanno.addressJp,
          maps: HOTELS.sanno.maps,
          web: HOTELS.sanno.web,
          tel: HOTELS.sanno.tel,
          pills: ["Free evening", "Stay in Hiroo", "Front desk cashless"],
          notes: "The evening is free at The New Sanno. Rest at the hotel after check-in and bag drop.",
          transit: "Stay at The New Sanno in Hiroo.",
          taxi: "sanno",
          place: "sanno"
        }
      ]
    },
    {
      id: "2027-01-02",
      dow: "Sat",
      short: "2",
      month: "Jan",
      title: "Old Tokyo, Shinjuku, Roppongi & Nishi-Azabu",
      subtitle: "Fukagawa Edo Museum, Masala Dining, Karaoke Pasela & Gonpachi",
      stay: "The New Sanno",
      events: [
        {
          time: "9:30–11:45 AM JST",
          sort: 9 * 60 + 30,
          title: "Fukagawa Edo Museum",
          venue: "Fukagawa Edo Museum",
          area: "Shirakawa / Kiyosumi",
          address: "1-3-28 Shirakawa, Koto-ku, Tokyo",
          maps: "Fukagawa Edo Museum 1-3-28 Shirakawa Koto-ku",
          web: "https://www.kcf.or.jp/fukagawa/",
          pills: ["Walk-in", "New Year Special Opening", "Kids love this"],
          notes: "Life-size indoor Edo-period neighborhood. Easy win for ages 8 and 9. Leave by ~11:45 AM so lunch in Shinjuku stays on time. Museum hours today are 9:30 AM–5:00 PM.",
          transit: "Hibiya Line (Hiroo → Ningyocho) → Hanzomon Line → Kiyosumi-shirakawa (Exit A3, 3 min walk).",
          pay: "Pay at venue.",
          branch: { flavor: "backup", group: "jan2-fukagawa" }
        },
        {
          time: "12:30 PM JST",
          sort: 12 * 60 + 30,
          title: "Lunch at Masala Dining",
          venue: "Masala Dining (まさらダイニング)",
          area: "Shinjuku-sanchome",
          address: "Pegasus Bldg 2F, 3-31-5 Shinjuku, Shinjuku-ku, Tokyo",
          addressJp: "〒160-0022 東京都新宿区新宿3-31-5 新宿ペガサス館2F",
          maps: "Masala Dining 3-31-5 Shinjuku Pegasus",
          web: "https://tabelog.com/en/tokyo/A1304/A130401/13020613/",
          tel: "03-5312-1351",
          pills: ["Not reserved", "Walk-in lunch", "Cheese naan", "Open 11:00 AM–11:00 PM"],
          notes: "Indian lunch known for cheese naan. Listed 11:00 AM–11:00 PM daily, including holidays. About a 3 min walk from Shinjuku-sanchome Station. Not reserved.",
          transit: "From Kiyosumi-shirakawa: Hanzomon Line to Otemachi → Marunouchi Line to Shinjuku-sanchome, ~35–40 min. Exit A5, then ~1–3 min walk to Pegasus Bldg 2F.",
          pay: "Pay at venue · cards accepted.",
          exit: "Shinjuku-sanchome Exit A5"
        },
        {
          time: "Afternoon",
          sort: 14 * 60,
          title: "Free afternoon, then Roppongi",
          venue: "Shinjuku",
          area: "Shinjuku",
          address: "Shinjuku, Shinjuku-ku, Tokyo",
          maps: "Shinjuku Station Tokyo",
          pills: ["Open time", "Leave for karaoke at 4:00 PM"],
          notes: "Free afternoon after lunch. Stay around Shinjuku, rest, or wander, then head to Roppongi for karaoke at 4:00 PM.",
          transit: "From Shinjuku-sanchome, take the Toei Oedo Line direct to Roppongi (~15 min)."
        },
        {
          time: "4:00–5:00 PM JST",
          sort: 16 * 60,
          title: "Karaoke Pasela Roppongi",
          venue: "Karaoke Pasela Roppongi",
          area: "Roppongi",
          address: "5-16-3 Roppongi, Minato-ku, Tokyo",
          maps: "Karaoke Pasela Roppongi 5-16-3 Roppongi",
          web: "https://www.pasela.co.jp/shop/roppongi/",
          pills: ["2 adults + 2 children", "Standard room · 1 hour", "Room only", "Pay at venue"],
          notes: "Daytime rate ¥580 per person per 30 min including 1 drink. 60 min minimum. After karaoke, about a 15 min walk or 5 min taxi to Gonpachi Nishi-Azabu at 5:30 PM.",
          transit: "From Shinjuku-sanchome, take the Toei Oedo Line direct to Roppongi (~15 min), then walk from Roppongi Station to Pasela. After karaoke, about a 15 min walk or 5 min taxi to Gonpachi.",
          pay: "Pay at venue · cards and Suica OK.",
          exit: "Roppongi Exit 3/5",
          pii: "karaoke",
          place: "karaoke"
        },
        {
          time: "5:30 PM JST",
          sort: 17 * 60 + 30,
          title: "Gonpachi Nishi-Azabu",
          venue: "Gonpachi Nishi-Azabu",
          area: "Nishi-Azabu",
          address: "1-13-11 Nishiazabu, Minato-ku, Tokyo",
          maps: "Gonpachi Nishi-Azabu 1-13-11 Nishiazabu",
          web: "https://gonpachi.jp/nishi-azabu/",
          tel: "+81 050-5443-1691",
          pills: ["4 guests", "Seat-only", "Cashless"],
          notes: "Classic izakaya-style dinner near the hotel. Seat-only reservation.",
          transit: "From Shinjuku: taxi ~20–25 min, or JR Yamanote Line to Shibuya then taxi ~10 min. After dinner, ~10–12 min walk or 5 min taxi to The New Sanno.",
          pay: "Cashless · pay at venue.",
          pii: "gonpachi"
        }
      ]
    },
    {
      id: "2027-01-03",
      dow: "Sun",
      short: "3",
      month: "Jan",
      title: "Shibuya, Asakusa & Shinjuku",
      subtitle: "Morning crossing and PARCO, then samurai, ninja, Senso-ji, sumo, and Omoide Yokocho",
      stay: "The New Sanno",
      events: [
        {
          time: "~9:30 AM JST",
          sort: 9 * 60 + 30,
          title: "Hiroo to Shibuya",
          venue: "Shibuya Station",
          area: "Shibuya",
          address: "Shibuya Station, Shibuya-ku, Tokyo",
          maps: "Shibuya Station Tokyo",
          pills: ["~20–25 min", "Hachiko Exit"],
          notes: "Leave Hiroo in time to reach Shibuya Crossing and PARCO for the 10:00 AM opening.",
          transit: "Walk ~7 min to Hiroo Station. Hibiya Line 1 stop to Ebisu, then JR Yamanote Line 1 stop to Shibuya. About 20–25 min with station walks. Or taxi ~10–15 min.",
          exit: "Shibuya Hachiko Exit"
        },
        {
          time: "10:00–11:00 AM JST",
          sort: 10 * 60,
          title: "Shibuya Crossing + Pokémon Center Shibuya",
          venue: "Pokémon Center Shibuya",
          area: "Shibuya PARCO 6F",
          address: "Shibuya PARCO 6F, 15-1 Udagawa-cho, Shibuya-ku, Tokyo 150-8377",
          maps: "Pokemon Center Shibuya PARCO 15-1 Udagawa-cho",
          web: "https://shop.pokemon.co.jp/en/shop/pokemoncenter-shibuya",
          tel: "03-5422-3522",
          pills: ["Walk-in", "PARCO 10:00 AM–9:00 PM", "Nintendo TOKYO", "Expect crowds", "Leave by ~11:00 AM"],
          notes: "See Shibuya Crossing, then browse Pokémon Center Shibuya and Nintendo TOKYO on Shibuya PARCO 6F. PARCO is closed Jan 1–2 and reopens Jan 3 10:00 AM–9:00 PM. Expect holiday crowds. Pokémon Design Lab custom tees are lottery-only on Jan 3, and entries closed Dec 24. Leave by about 11:00 AM so the family makes the booked noon museum. Optional Shibuya whiskey shops do not open by 10:00 AM: Shinanoya Dogenzaka opens at 1:00 PM on Sunday, and Liquor Mountain SHIBUYA313 lists Sunday hours from 11:00 AM.",
          transit: "About a 5 min walk from Shibuya Station Hachiko Exit to Shibuya PARCO.",
          branch: { flavor: "explore", area: "Shibuya" }
        },
        {
          time: "11:00–11:50 AM JST",
          sort: 11 * 60,
          title: "Shibuya to Asakusa",
          venue: "Asakusa",
          area: "Taito",
          address: "Asakusa, Taito-ku, Tokyo",
          maps: "Asakusa Station Tokyo",
          pills: ["Ginza Line direct", "~35 min", "Leave Shibuya ~11:00 AM"],
          notes: "Leave Shibuya by about 11:00 AM. Ride the Ginza Line direct to Asakusa, then walk to the museum for the noon booking.",
          transit: "Ginza Line direct from Shibuya to Asakusa, ~35 min. Then ~8–10 min walk to the Samurai Ninja Museum.",
          exit: "Asakusa Exit 1 or A4"
        },
        {
          time: "12:00 PM JST",
          sort: 12 * 60,
          title: "Asakusa Samurai Ninja Museum",
          venue: "Asakusa Samurai Ninja Museum",
          area: "Nishi-Asakusa",
          address: "1-8-13 Nishi-Asakusa, Taito-ku, Tokyo",
          maps: "Asakusa Samurai Ninja Museum 1-8-13 Nishi-Asakusa",
          web: "https://mai-ko.com/samurai/",
          pills: ["4 guests", "Basic Ticket · English", "¥12,540 paid"],
          notes: "Hands-on samurai and ninja experience. Good for kids.",
          pay: "Already paid.",
          pii: "samurai",
          branch: { flavor: "backup", group: "jan3-asakusa-lunch" }
        },
        {
          time: "Afternoon",
          sort: 14 * 60,
          title: "Senso-ji Temple & Nakamise-dori",
          venue: "Senso-ji",
          area: "Asakusa",
          address: "2-3-1 Asakusa, Taito-ku, Tokyo",
          maps: "Senso-ji Temple Asakusa",
          web: "https://www.senso-ji.jp/",
          pills: ["Walk", "Next door to both bookings"],
          notes: "Explore Senso-ji and Nakamise-dori between or after the reserved activities. Street snacks are part of the fun.",
          transit: "~5 min walk from the Samurai Ninja Museum and Sumo Club.",
          branch: { flavor: "explore", area: "Asakusa" }
        },
        {
          time: "3:00 PM JST",
          sort: 15 * 60,
          title: "Asakusa Sumo Club",
          venue: "Asakusa Sumo Club",
          area: "Asakusa",
          address: "2-10-12 Asakusa, Taito-ku, Tokyo",
          maps: "Asakusa Sumo Club 2-10-12 Asakusa",
          web: "https://asakusasumoclub.com/",
          pills: ["4 guests", "Standard Plan", "¥56,000 ($360.84) paid"],
          notes: "Main venue is about a 5 min walk from the Samurai Ninja Museum and Senso-ji. The session ends around 5:00 PM.",
          pay: "Already paid.",
          pii: "sumo"
        },
        {
          time: "5:05–5:50 PM JST",
          sort: 17 * 60 + 5,
          title: "Asakusa to Shinjuku West Exit",
          venue: "Shinjuku Station West Exit",
          area: "Shinjuku",
          address: "Shinjuku Station, Shinjuku-ku, Tokyo",
          maps: "Shinjuku Station West Exit Tokyo",
          pills: ["~35–40 min", "After 5:00 PM"],
          notes: "Leave Asakusa after Sumo Club ends around 5:00 PM and ride to Shinjuku West Exit for dinner.",
          transit: "Walk ~5–8 min to Asakusa Station. Ginza Line to Kanda (~11 min), then JR Chuo Line Rapid to Shinjuku (~12 min), then ~3 min walk to the West Exit. About 35–40 min station to West Exit. Alternate: Toei Asakusa Line 1 stop to Kuramae, then Oedo Line to Shinjuku-nishiguchi (~20 min ride). Taxi ~20–25 min.",
          exit: "JR Shinjuku West Exit"
        },
        {
          time: "6:00 PM JST",
          sort: 18 * 60,
          title: "Dinner at Omoide Yokocho",
          venue: "Omoide Yokocho (Piss Alley)",
          area: "Nishi-Shinjuku",
          address: "1-2 Nishishinjuku, Shinjuku-ku, Tokyo",
          addressJp: "〒160-0023 東京都新宿区西新宿1-2 思い出横丁",
          maps: "Omoide Yokocho 1-2 Nishishinjuku",
          web: "https://shinjuku-omoide.com/",
          pills: ["Bring cash", "Many counters adults-only", "Some close Sundays", "Not reserved"],
          notes: "Dinner in Omoide Yokocho, about 2 min from Shinjuku West Exit. Bring cash; many small counters are adults-only and some close Sundays. Suggested spot: Torien (鳥園), 1-2-4 Nishishinjuku, tel 03-3342-2011, https://torien-shinjuku.owst.jp/. Large yakitori izakaya, kids welcome at non-smoking tables, reservable, not reserved. Listed closed only New Year's Day; this year's holiday hours unconfirmed.",
          transit: "~2 min walk from JR Shinjuku West Exit into the alley.",
          pay: "Bring cash. Some counters are cash-first.",
          exit: "JR Shinjuku West Exit",
          branch: { flavor: "backup", group: "jan3-shinjuku-dinner" }
        },
        {
          time: "6:00 PM JST",
          sort: 18 * 60 + 5,
          title: "Suggested spot · Torien",
          venue: "Torien (鳥園)",
          area: "Omoide Yokocho",
          address: "1-2-4 Nishishinjuku, Shinjuku-ku, Tokyo",
          addressJp: "〒160-0023 東京都新宿区西新宿1-2-4",
          maps: "Torien 1-2-4 Nishishinjuku",
          web: "https://torien-shinjuku.owst.jp/",
          tel: "03-3342-2011",
          pills: ["Yakitori izakaya", "Kids welcome at non-smoking tables", "Reservable", "Not reserved"],
          notes: "Large yakitori izakaya in Omoide Yokocho. Kids welcome at non-smoking tables. Reservable, not reserved. Listed closed only New Year's Day; this year's holiday hours unconfirmed.",
          transit: "Inside Omoide Yokocho, ~2 min from JR Shinjuku West Exit.",
          pay: "Bring cash. Cards also listed.",
          exit: "JR Shinjuku West Exit"
        },
        {
          time: "~7:30 PM JST",
          sort: 19 * 60 + 30,
          title: "Return to The New Sanno",
          venue: "The New Sanno",
          area: "Hiroo",
          address: HOTELS.sanno.address,
          addressJp: HOTELS.sanno.addressJp,
          maps: HOTELS.sanno.maps,
          web: HOTELS.sanno.web,
          tel: HOTELS.sanno.tel,
          pills: ["Back to Hiroo"],
          notes: "Return to The New Sanno after the earlier Shinjuku dinner.",
          transit: "From Shinjuku: JR Yamanote Line to Ebisu → Hibiya Line to Hiroo, then walk ~7 min. Or taxi ~20 min.",
          taxi: "sanno"
        }
      ]
    },
    {
      id: "2027-01-04",
      dow: "Mon",
      short: "4",
      month: "Jan",
      title: "Tokyo Disneyland",
      subtitle: "All day in Maihama",
      stay: "The New Sanno",
      events: [
        {
          time: "All day",
          sort: 8 * 60 + 30,
          title: "Tokyo Disneyland",
          venue: "Tokyo Disneyland",
          area: "Maihama, Urayasu",
          address: "1-1 Maihama, Urayasu, Chiba",
          maps: "Tokyo Disneyland 1-1 Maihama Urayasu",
          web: "https://www.tokyodisneyresort.jp/en/tdl/",
          pills: ["Disneyland, not DisneySea", "1-Day Passport", "¥31,000 paid"],
          notes: "2 Adults ¥9,900 each + 2 Children ¥5,600 each = ¥31,000. Show tickets in the Tokyo Disney Resort App (or the electronic ticket code in email). Dinner Priority Seating is managed in the app.",
          transit: "Hibiya Line (Hiroo → Hatchobori) → JR Keiyo Line (Hatchobori → Maihama Station), ~35–40 min total.",
          pay: "Already paid.",
          tip: "Charge phones. Park food lines move faster if you pick a nearby counter.",
          pii: "disney"
        }
      ]
    },
    {
      id: "2027-01-05",
      dow: "Tue",
      short: "5",
      month: "Jan",
      title: "Final Day",
      subtitle: "Capybaras, Pokémon, Harry Potter → fly home",
      stay: "Check out · fly HNL",
      events: [
        {
          time: "Morning",
          sort: 9 * 60,
          title: "Check out The New Sanno · leave bags",
          venue: "The New Sanno bell desk",
          area: "Hiroo",
          address: HOTELS.sanno.address,
          addressJp: HOTELS.sanno.addressJp,
          maps: HOTELS.sanno.maps,
          pills: ["Checkout day", "Bags with bell desk"],
          notes: "Leave luggage with The New Sanno bell desk. Akasaka is only ~10 min by taxi from The New Sanno, so bag pickup after Harry Potter Cafe is straightforward.",
          taxi: "sanno"
        },
        {
          time: "11:00 AM JST",
          sort: 11 * 60,
          title: "cafe capyba ASAKUSA",
          venue: "cafe capyba ASAKUSA",
          area: "Senzoku / Asakusa",
          address: "1-1-4 Senzoku, Amenity Funahashi 1F, Taito-ku, Tokyo 111-0031",
          addressJp: "〒111-0031 東京都台東区千束1-1-4 アメニティ船橋1F",
          maps: "cafe capyba ASAKUSA 1-1-4 Senzoku Taito Tokyo",
          web: "https://capyba.jp/",
          tel: "03-5808-7377",
          pills: ["4 guests", "¥9,200 paid at café"],
          notes: "Capybara café on the Asakusa / Iriya side, west of Senso-ji. This is cafe capyba ASAKUSA, not the Hikifune store. Arrive on time.",
          transit: "From Hiroo: Hibiya Line → Ueno → Ginza Line → Asakusa, then ~12 min walk. Tsukuba Express Asakusa Station is ~8 min walk; Asakusa and Iriya stations are ~12 min walk.",
          cancel: "50% within 48h, 100% within 24h.",
          pay: "Pay at café · ¥9,200.",
          pii: "capyba"
        },
        {
          time: "Midday",
          sort: 12 * 60 + 30,
          title: "Pokémon Center Tokyo DX",
          venue: "Pokémon Center Tokyo DX",
          area: "Nihombashi",
          address: "Takashimaya S.C. East Building 5F, 2-11-2 Nihombashi, Chuo-ku, Tokyo",
          maps: "Pokemon Center Tokyo DX Nihombashi Takashimaya",
          web: "https://www.pokemon.co.jp/shop/en/pokecen/tokyodx/",
          pills: ["Walk-in"],
          notes: "Souvenir stop. Set a leave-by time so Harry Potter Cafe stays on schedule.",
          transit: "Toei Asakusa Line from Asakusa → Nihombashi Station (~15 min).",
          branch: { flavor: "backup", group: "jan5-nihonbashi" }
        },
        {
          time: "2:00 PM JST",
          sort: 14 * 60,
          title: "Harry Potter Cafe Tokyo",
          venue: "Harry Potter Cafe Tokyo",
          area: "Akasaka",
          address: "Akasaka Biz Tower 1F, 5-3-1 Akasaka, Minato-ku, Tokyo",
          maps: "Harry Potter Cafe Tokyo Akasaka Biz Tower",
          web: "https://hpcafe.jp/",
          pills: ["4 guests", "Meal auto-charged"],
          notes: "Meal auto-charged via TableCheck Pay.",
          transit: "Ginza Line (Nihombashi → Tameike-Sanno) or Chiyoda Line → Akasaka Station (~15 min).",
          cancel: "Free until day before; ¥500 per person same-day.",
          pay: "Auto-charged.",
          pii: "hpcafe"
        },
        {
          time: "Late afternoon",
          sort: 16 * 60 + 30,
          title: "Bags, Narita, fly home",
          venue: "Narita Airport · ANA check-in",
          area: "NRT → HNL",
          address: "Narita International Airport, Narita, Chiba",
          maps: "Narita International Airport",
          pills: ["UA 8010 operated by ANA", "8:20 PM JST departure", "Arrive HNL 8:10 AM HST"],
          notes: "Pick up luggage from The New Sanno (~10 min taxi from Akasaka). Depart for NRT by ~4:45–5:00 PM JST. Check in at the ANA counter. Lands Honolulu Tue Jan 5, 8:10 AM HST.",
          transit: "Narita Express N'EX from Tokyo or Shinagawa ~60 min, Airport Limousine Bus, or taxi. ANA power-bank carry-on max 100Wh.",
          pay: "Baggage: 2 free checked bags per person, 50 lb / 23 kg each.",
          pii: "flights"
        }
      ]
    }
  ];

  const KIND_COLOR = {
    hotel: "#1b365d",
    booked: "#b22a1e",
    dining: "#b08948",
    explore: "#1f6b45",
    transit: "#5b5348"
  };

  const PLACES = {
    nrt: { name: "Narita Airport (NRT)", lat: 35.763557, lng: 140.385684, kind: "transit", maps: "Narita International Airport" },
    nikko: { name: "Hotel Nikko Narita", lat: 35.784219, lng: 140.379526, kind: "hotel", maps: HOTELS.nikko.maps },
    sanno: { name: "The New Sanno", lat: 35.647188, lng: 139.724867, kind: "hotel", maps: HOTELS.sanno.maps },
    takeshita: { name: "Takeshita Street / Harajuku", lat: 35.671605, lng: 139.703017, kind: "explore", maps: "Takeshita Street Harajuku Tokyo" },
    mipig: { name: "mipig cafe harajuku", lat: 35.671000, lng: 139.704314, kind: "booked", maps: "mipig cafe harajuku 1-15-4 Jingumae Shibuya" },
    meiji: { name: "Meiji Jingu", lat: 35.675797, lng: 139.699653, kind: "explore", maps: "Meiji Jingu Shrine Tokyo" },
    pokemonShibuya: { name: "Pokémon Center Shibuya", lat: 35.661965, lng: 139.698418, kind: "explore", maps: "Pokemon Center Shibuya PARCO 15-1 Udagawa-cho" },
    crossing: { name: "Shibuya Crossing", lat: 35.659522, lng: 139.700497, kind: "explore", maps: "Shibuya Crossing Tokyo" },
    shibuyaStation: { name: "Shibuya Station", lat: 35.658080, lng: 139.701765, kind: "transit", maps: "Shibuya Station Tokyo" },
    yokosukaChuo: { name: "Yokosuka-Chuo Station", lat: 35.278524, lng: 139.670386, kind: "transit", maps: "Yokosuka-Chuo Station" },
    kamakura: { name: "Kamakura Station", lat: 35.319003, lng: 139.5506805, kind: "transit", maps: "Kamakura Station Kanagawa" },
    kotokuin: { name: "Great Buddha / Kotoku-in", lat: 35.3168482, lng: 139.5357212, kind: "explore", maps: "Kotoku-in Great Buddha Kamakura 4-2-28 Hase" },
    hasedera: { name: "Hase-dera", lat: 35.3122687, lng: 139.5333092, kind: "explore", maps: "Hase-dera Kamakura" },
    brisk: { name: "BRISK STAND KAMAKURA", lat: 35.322647, lng: 139.552887, kind: "dining", maps: "BRISK STAND KAMAKURA 1-5-37 Yukinoshita" },
    goodMellows: { name: "Good Mellows", lat: 35.3078736, lng: 139.5335013, kind: "dining", maps: "Good Mellows 27-39 Sakanoshita Kamakura" },
    factory: { name: "The Factory Kamakura", lat: 35.3226939, lng: 139.5525477, kind: "dining", maps: "The Factory Kamakura 1-5-38 Yukinoshita" },
    kuaaina: { name: "KUA'AINA Kamakura", lat: 35.3108799, lng: 139.5468059, kind: "dining", maps: "KUA AINA Kamakura 4-3-9 Yuigahama" },
    komachi: { name: "Komachi-dori", lat: 35.3207763, lng: 139.5519605, kind: "explore", maps: "Komachi-dori Kamakura" },
    tsurugaoka: { name: "Tsurugaoka Hachimangu", lat: 35.3251836, lng: 139.5561787, kind: "explore", maps: "Tsurugaoka Hachimangu Kamakura" },
    higashiZushi: { name: "Higashi-Zushi Station", lat: 35.2988167, lng: 139.6016477, kind: "transit", maps: "Higashi-Zushi Station" },
    yokosukaStation: { name: "Yokosuka Station", lat: 35.2841570, lng: 139.6552299, kind: "transit", maps: "Yokosuka Station Kanagawa" },
    verny: { name: "Verny Park", lat: 35.2834283, lng: 139.6589781, kind: "explore", maps: "Verny Park Yokosuka" },
    dobuita: { name: "Dobuita Street", lat: 35.2818854, lng: 139.6657539, kind: "explore", maps: "Dobuita Street Yokosuka" },
    portMarket: { name: "Yokosuka Port Market", lat: 35.2830115, lng: 139.6756985, kind: "explore", maps: "Yokosuka Port Market" },
    coaska: { name: "Coaska Bayside / Naval Port Cruise", lat: 35.2829837, lng: 139.6622133, kind: "explore", maps: "Coaska Bayside Stores Yokosuka" },
    mikasa: { name: "Mikasa Park", lat: 35.2853818, lng: 139.6740469, kind: "explore", maps: "Mikasa Park Yokosuka" },
    navy: { name: "Navy Lodge Yokosuka", lat: 35.3001603, lng: 139.6712624, kind: "hotel", maps: HOTELS.navy.maps },
    usnh: { name: "USNH Yokosuka", lat: 35.2866922, lng: 139.6712784, kind: "explore", maps: "US Naval Hospital Yokosuka" },
    gorkha: { name: "Gorkha Palace Yokosuka", lat: 35.2831271, lng: 139.6687852, kind: "dining", maps: "Gorkha Palace Yokosuka 1-21 Otakicho" },
    shimbashi: { name: "Shimbashi Station", lat: 35.6661713, lng: 139.7582202, kind: "transit", maps: "Shimbashi Station Tokyo" },
    toyosuStation: { name: "Toyosu Station", lat: 35.6537476, lng: 139.7954311, kind: "transit", maps: "Toyosu Station Tokyo" },
    shijoMae: { name: "Shijo-mae Station", lat: 35.6457626, lng: 139.7857780, kind: "transit", maps: "Shijo-mae Station Tokyo" },
    lalaport: { name: "Urban Dock LaLaport Toyosu", lat: 35.6555766, lng: 139.7923065, kind: "dining", maps: "Urban Dock LaLaport Toyosu 2-4-9 Toyosu Koto-ku Tokyo" },
    senkyaku: { name: "Toyosu Senkyaku Banrai", lat: 35.6454603, lng: 139.7836574, kind: "dining", maps: "Toyosu Senkyaku Banrai 6-5-1 Toyosu Koto-ku Tokyo" },
    teamlab: { name: "teamLab Planets TOKYO", lat: 35.649380, lng: 139.789728, kind: "booked", maps: "teamLab Planets TOKYO 6-1-16 Toyosu" },
    karaoke: { name: "Karaoke Pasela Roppongi", lat: 35.661827, lng: 139.735347, kind: "booked", maps: "Karaoke Pasela Roppongi 5-16-3 Roppongi" },
    fukagawa: { name: "Fukagawa Edo Museum", lat: 35.681052, lng: 139.800548, kind: "explore", maps: "Fukagawa Edo Museum 1-3-28 Shirakawa Koto-ku" },
    gonpachi: { name: "Gonpachi Nishi-Azabu", lat: 35.660198, lng: 139.723574, kind: "dining", maps: "Gonpachi Nishi-Azabu 1-13-11 Nishiazabu" },
    samurai: { name: "Asakusa Samurai Ninja Museum", lat: 35.711573, lng: 139.791783, kind: "booked", maps: "Asakusa Samurai Ninja Museum 1-8-13 Nishi-Asakusa" },
    sensoji: { name: "Senso-ji / Nakamise", lat: 35.714711, lng: 139.796653, kind: "explore", maps: "Senso-ji Temple Asakusa" },
    sumo: { name: "Asakusa Sumo Club", lat: 35.714241, lng: 139.793239, kind: "booked", maps: "Asakusa Sumo Club 2-10-12 Asakusa" },
    disney: { name: "Tokyo Disneyland", lat: 35.635292, lng: 139.879639, kind: "booked", maps: "Tokyo Disneyland 1-1 Maihama Urayasu" },
    capyba: { name: "cafe capyba ASAKUSA", lat: 35.717633, lng: 139.791975, kind: "booked", maps: "cafe capyba ASAKUSA 1-1-4 Senzoku Taito Tokyo" },
    pokemonDx: { name: "Pokémon Center Tokyo DX", lat: 35.680535, lng: 139.774413, kind: "explore", maps: "Pokemon Center Tokyo DX Nihombashi Takashimaya" },
    hpcafe: { name: "Harry Potter Cafe Tokyo", lat: 35.672775, lng: 139.736026, kind: "booked", maps: "Harry Potter Cafe Tokyo Akasaka Biz Tower" },
    hasegawa: { name: "Liquors Hasegawa", lat: 35.679859, lng: 139.769608, kind: "explore", maps: "Liquors Hasegawa Yaesu Underground 2-1 Yaesu Chuo-ku Tokyo" },
    shinanoya: { name: "Shinanoya Dogenzaka", lat: 35.656896, lng: 139.695824, kind: "explore", maps: "Shinanoya Dogenzaka 1-19-11 Dogenzaka Shibuya" },
    liquorShibuya: { name: "Liquor Mountain SHIBUYA313", lat: 35.661318, lng: 139.697819, kind: "explore", maps: "Liquor Mountain SHIBUYA313 31-3 Udagawacho Shibuya" },
    liquorGinza: { name: "Liquor Mountain Ginza 777", lat: 35.669144, lng: 139.762023, kind: "explore", maps: "Liquor Mountain Ginza 777 7-7-7 Ginza Chuo-ku Tokyo" },
    masala: { name: "Masala Dining", lat: 35.690756, lng: 139.703726, kind: "dining", maps: "Masala Dining 3-31-5 Shinjuku Pegasus" },
    shinjuku: { name: "Shinjuku Station", lat: 35.690262, lng: 139.700514, kind: "transit", maps: "Shinjuku Station Tokyo" },
    shinjukuWest: { name: "Shinjuku Station West Exit", lat: 35.691200, lng: 139.700093, kind: "transit", maps: "Shinjuku Station West Exit Tokyo" },
    omoide: { name: "Omoide Yokocho", lat: 35.693069, lng: 139.699502, kind: "dining", maps: "Omoide Yokocho 1-2 Nishishinjuku" },
    torien: { name: "Torien", lat: 35.692873, lng: 139.699645, kind: "dining", maps: "Torien 1-2-4 Nishishinjuku" }
  };

  const ROUTES = {
    "2026-12-29": {
      label: "Dec 29",
      stops: [
        { place: "nrt", time: "3:45 PM JST", note: "Land, customs, Suica / PASMO" },
        { place: "nikko", time: "Evening", note: "Hotel shuttle, check in, rest" }
      ],
      legs: [{ hop: "1 → 2", text: "Free Nikko shuttle ~10m" }]
    },
    "2026-12-30": {
      label: "Dec 30",
      stops: [
        { place: "nikko", time: "8:30 AM JST", note: "Check out and pay at hotel" },
        { place: "nrt", time: "9:00 AM JST", note: "Free shuttle to Terminal 1/2" },
        { place: "sanno", time: "10:45 AM JST", note: "Drop bags at The New Sanno" },
        { place: "takeshita", time: "11:45 AM JST", note: "Walk-in lunch" },
        { place: "mipig", time: "1:00 PM JST", note: "Booked micro pig café" },
        { place: "meiji", time: "2:00 PM JST", note: "Forest walk, then Takeshita" },
        { place: "sanno", time: "3:30 PM JST", note: "Evening room check-in" }
      ],
      legs: [
        { hop: "1 → 2", text: "Hotel shuttle ~10m" },
        { hop: "2 → 3", text: "N'EX + Taxi ~90m" },
        { hop: "3 → 4", text: "Hibiya + JR ~35m" },
        { hop: "4 → 5", text: "Walk ~8m" },
        { hop: "5 → 6", text: "Walk ~12m" },
        { hop: "6 → 7", text: "JR + Hibiya ~30m" }
      ]
    },
    "2026-12-31": {
      label: "Dec 31",
      stops: [
        { place: "sanno", time: "8:30 AM JST", note: "Check out · leave big bags" },
        { place: "kamakura", time: "~10:00 AM JST", note: "JR Yokosuka Line from Shinagawa" },
        { place: "kotokuin", time: "10:00 AM JST", note: "Great Buddha · Enoden to Hase" },
        { place: "hasedera", time: "Late morning", note: "Optional Hase-dera" },
        { place: "goodMellows", time: "Lunch option 2", note: "Near Hase · cash only" },
        { place: "kuaaina", time: "NYE backup", note: "Confirmed open Dec 31 · cards" },
        { place: "brisk", time: "Lunch primary", note: "Before 1:00 PM · cash" },
        { place: "factory", time: "Lunch option 3", note: "Next door to BRISK STAND" },
        { place: "komachi", time: "1:00 PM JST", note: "Komachi-dori stroll" },
        { place: "tsurugaoka", time: "1:15 PM JST", note: "Tsurugaoka Hachimangu" },
        { place: "higashiZushi", time: "1:45 PM JST", note: "Walk up the hill to the old house" },
        { place: "yokosukaStation", time: "~3:00 PM JST", note: "JR Yokosuka Line ~10 min" },
        { place: "verny", time: "Afternoon", note: "Verny Park stroll" },
        { place: "coaska", time: "If early", note: "Naval Port Cruise 11:00 AM–3:00 PM" },
        { place: "dobuita", time: "Afternoon", note: "Dobuita Street" },
        { place: "mikasa", time: "Afternoon", note: "Park open · ship boarding closed" },
        { place: "portMarket", time: "Until 6:00 PM", note: "Optional gelato" },
        { place: "navy", time: "4:00 PM JST", note: "Navy Lodge Bldg 4807 check-in" },
        { place: "usnh", time: "After check-in", note: "USNH Yokosuka on base" },
        { place: "gorkha", time: "Dinner", note: "1 min outside Womble Gate" },
        { place: "navy", time: "Night", note: "Back on base" }
      ],
      legs: [
        { hop: "1 → 2", text: "Taxi/JR to Shinagawa + JR Yokosuka ~70m" },
        { hop: "2 → 3", text: "Enoden to Hase ~5m" },
        { hop: "3 → 4", text: "Walk ~8m" },
        { hop: "4 → 5", text: "Walk ~5m" },
        { hop: "5 → 6", text: "Walk or Enoden ~15m" },
        { hop: "6 → 7", text: "Walk or Enoden ~12m" },
        { hop: "7 → 8", text: "Next door" },
        { hop: "8 → 9", text: "Walk ~3m" },
        { hop: "9 → 10", text: "Walk ~8m" },
        { hop: "10 → 11", text: "JR Yokosuka ~8m" },
        { hop: "11 → 12", text: "JR Yokosuka ~10m" },
        { hop: "12 → 13", text: "Walk ~8m" },
        { hop: "13 → 14", text: "Walk ~5m" },
        { hop: "14 → 15", text: "Walk ~6m" },
        { hop: "15 → 16", text: "Walk ~10m" },
        { hop: "16 → 17", text: "Walk ~5m" },
        { hop: "17 → 18", text: "Taxi or bus/walk to base" },
        { hop: "18 → 19", text: "Walk on base" },
        { hop: "19 → 20", text: "Walk out Womble Gate" },
        { hop: "20 → 21", text: "Walk back to base" }
      ]
    },
    "2027-01-01": {
      label: "Jan 1",
      stops: [
        { place: "navy", time: "~10:30 AM JST", note: "Check out Navy Lodge" },
        { place: "yokosukaStation", time: "~10:40 AM JST", note: "Walk from main gate ~10 min" },
        { place: "shimbashi", time: "~11:50 AM JST", note: "JR Yokosuka Line ~70 min" },
        { place: "toyosuStation", time: "~12:15 PM JST", note: "Yurikamome ~30 min · lockers" },
        { place: "lalaport", time: "Lunch option", note: "Next to Toyosu Station · Jan 1 hours" },
        { place: "shijoMae", time: "Lunch option", note: "Yurikamome for Senkyaku Banrai" },
        { place: "senkyaku", time: "Lunch option", note: "Market-style food hall · sushi" },
        { place: "teamlab", time: "2:00 PM JST", note: "Booked · water exhibits" },
        { place: "sanno", time: "~5:00 PM JST", note: "Check in, then free evening" }
      ],
      legs: [
        { hop: "1 → 2", text: "Walk ~10m" },
        { hop: "2 → 3", text: "JR Yokosuka Line ~70m" },
        { hop: "3 → 4", text: "Yurikamome ~30m or taxi ~15m" },
        { hop: "4 → 5", text: "Connected to Toyosu Station" },
        { hop: "5 → 6", text: "Yurikamome 2 stops or walk" },
        { hop: "6 → 7", text: "Walk ~4m · 2F deck" },
        { hop: "7 → 8", text: "Yurikamome 1 stop or short walk" },
        { hop: "8 → 9", text: "Train or taxi ~30–40m" }
      ]
    },
    "2027-01-02": {
      label: "Jan 2",
      stops: [
        { place: "sanno", time: "Morning", note: "Leave from Hiroo" },
        { place: "fukagawa", time: "9:30 AM JST", note: "Walk-in Edo museum" },
        { place: "masala", time: "12:30 PM JST", note: "Cheese naan lunch · not reserved" },
        { place: "karaoke", time: "4:00 PM JST", note: "Standard room · 1 hour · pay at venue" },
        { place: "gonpachi", time: "5:30 PM JST", note: "Seat-only dinner" },
        { place: "sanno", time: "Evening", note: "Walk or taxi home" }
      ],
      legs: [
        { hop: "1 → 2", text: "Hibiya + Hanzomon ~40m" },
        { hop: "2 → 3", text: "Hanzomon + Marunouchi ~40m" },
        { hop: "3 → 4", text: "Toei Oedo Line ~15m" },
        { hop: "4 → 5", text: "Walk ~15m or taxi ~5m" },
        { hop: "5 → 6", text: "Walk ~12m or taxi ~5m" }
      ]
    },
    "2027-01-03": {
      label: "Jan 3",
      stops: [
        { place: "sanno", time: "~9:30 AM JST", note: "Hiroo to Shibuya" },
        { place: "crossing", time: "10:00 AM JST", note: "Shibuya Crossing" },
        { place: "pokemonShibuya", time: "10:00–11:00 AM JST", note: "PARCO 6F · Nintendo TOKYO · leave by ~11:00 AM" },
        { place: "shinanoya", time: "Optional", note: "Whiskey · opens 1:00 PM Sunday · not by 10 AM" },
        { place: "liquorShibuya", time: "Optional", note: "Whiskey · Sunday hours from 11:00 AM · not by 10 AM" },
        { place: "samurai", time: "12:00 PM JST", note: "Booked samurai / ninja" },
        { place: "sensoji", time: "Afternoon", note: "Temple and Nakamise" },
        { place: "sumo", time: "3:00 PM JST", note: "Booked sumo club · ends ~5:00 PM" },
        { place: "omoide", time: "6:00 PM JST", note: "Omoide Yokocho dinner · cash" },
        { place: "torien", time: "6:00 PM JST", note: "Suggested yakitori · not reserved" },
        { place: "sanno", time: "~7:30 PM JST", note: "Back to Hiroo" }
      ],
      legs: [
        { hop: "1 → 2", text: "Hibiya + JR ~20–25m" },
        { hop: "2 → 3", text: "Walk ~5m" },
        { hop: "3 → 4", text: "Walk ~6m · shop opens 1:00 PM" },
        { hop: "4 → 5", text: "Walk ~5m · opens 11:00 AM" },
        { hop: "5 → 6", text: "Ginza Line ~35m + walk" },
        { hop: "6 → 7", text: "Walk ~5m" },
        { hop: "7 → 8", text: "Walk ~5m" },
        { hop: "8 → 9", text: "Ginza + JR ~35–40m" },
        { hop: "9 → 10", text: "Walk ~1m" },
        { hop: "10 → 11", text: "JR + Hibiya ~30m" }
      ]
    },
    "2027-01-04": {
      label: "Jan 4",
      stops: [
        { place: "sanno", time: "Morning", note: "Leave from Hiroo" },
        { place: "disney", time: "All day", note: "Tokyo Disneyland, not DisneySea" },
        { place: "sanno", time: "Evening", note: "Back to Hiroo" }
      ],
      legs: [
        { hop: "1 → 2", text: "Hibiya + JR Keiyo ~40m" },
        { hop: "2 → 3", text: "JR Keiyo + Hibiya ~40m" }
      ]
    },
    "2027-01-05": {
      label: "Jan 5",
      stops: [
        { place: "sanno", time: "Morning", note: "Check out, leave bags" },
        { place: "capyba", time: "11:00 AM JST", note: "Capybara café" },
        { place: "pokemonDx", time: "Midday", note: "Nihombashi souvenir stop" },
        { place: "hasegawa", time: "After Pokémon", note: "Whiskey · Yaesu underground, ~5 min walk" },
        { place: "liquorGinza", time: "Optional", note: "Whiskey · Ginza 777 if time allows" },
        { place: "hpcafe", time: "2:00 PM JST", note: "Booked café" },
        { place: "sanno", time: "Late afternoon", note: "Pick up bags" },
        { place: "nrt", time: "~5:00 PM JST", note: "ANA check-in, fly home" }
      ],
      legs: [
        { hop: "1 → 2", text: "Hibiya + Ginza ~40m" },
        { hop: "2 → 3", text: "Toei Asakusa ~15m" },
        { hop: "3 → 4", text: "Walk ~5m" },
        { hop: "4 → 5", text: "Walk or Metro ~15m" },
        { hop: "5 → 6", text: "Ginza or Chiyoda ~15m" },
        { hop: "6 → 7", text: "Taxi ~10m" },
        { hop: "7 → 8", text: "N'EX or limousine ~70m" }
      ]
    }
  };

  const MAP_DAYS = [
    { id: "2026-12-29", short: "29", month: "Dec" },
    { id: "2026-12-30", short: "30", month: "Dec" },
    { id: "2026-12-31", short: "31", month: "Dec" },
    { id: "2027-01-01", short: "1", month: "Jan" },
    { id: "2027-01-02", short: "2", month: "Jan" },
    { id: "2027-01-03", short: "3", month: "Jan" },
    { id: "2027-01-04", short: "4", month: "Jan" },
    { id: "2027-01-05", short: "5", month: "Jan" }
  ];

  const EXPLORE_SPOTS = [
    { area: "Harajuku", tags: ["Fashion"], name: "Cat Street", why: "Car-free fashion lane from Harajuku toward Shibuya, with boutiques, vintage, and sneakers.", walk: "Starts a few minutes south of Harajuku Station", maps: "Cat Street Harajuku Tokyo" },
    { area: "Harajuku", tags: ["Fashion"], name: "Laforet Harajuku", why: "Multi-floor iconic Tokyo fashion mall right by the station.", walk: "1 min from Harajuku Station", maps: "Laforet Harajuku" },
    { area: "Harajuku", tags: ["Fashion"], name: "Takeshita Street boutiques", why: "6%DOKIDOKI, Paris Kids, and kawaii accessories packed onto one short street.", walk: "2 min from Harajuku Station", maps: "Takeshita Street Harajuku Tokyo" },
    { area: "Harajuku", tags: ["Fashion"], name: "Tokyu Plaza Harajuku Harakado", why: "Design and fashion floors plus a rooftop terrace over Jingumae.", walk: "3 min from Harajuku Station", maps: "Tokyu Plaza Harajuku Harakado" },
    { area: "Harajuku", tags: ["Pokémon"], name: "Kiddy Land Harajuku", why: "Four floors of Pokémon, Sanrio, Kirby, and Chiikawa — a huge hit for both kids.", walk: "2 min from Harajuku Station", maps: "Kiddy Land Harajuku" },
    { area: "Harajuku", tags: ["Tech"], name: "Galaxy Harajuku", why: "Free interactive Samsung tech, gaming, and photo floors.", walk: "2 min from Harajuku Station", maps: "Galaxy Harajuku" },
    { area: "Harajuku", tags: ["Viral / Must-Try"], name: "Marion Crepes / Santa Monica Crepes", why: "Classic Takeshita crepe windows — fruit, cream, chocolate, or savory fillings.", walk: "On Takeshita Street", maps: "Marion Crepes Takeshita Street Harajuku" },
    { area: "Harajuku", tags: ["Viral / Must-Try"], name: "Totti Candy Factory", why: "Giant rainbow cotton candy that photographs as well as it eats.", walk: "On Takeshita Street", maps: "Totti Candy Factory Harajuku" },
    { area: "Harajuku", tags: ["Viral / Must-Try"], name: "I'm donut? Harajuku", why: "Viral brioche donuts near Harajuku Station.", walk: "Near Harajuku Station", maps: "I'm donut Harajuku" },
    { area: "Harajuku", tags: ["Viral / Must-Try"], name: "Long! Longer!! Longest!!!", why: "Tornado potato and extra-long churros — easy kid snack.", walk: "Takeshita / Harajuku", maps: "Long Longer Longest Harajuku" },
    { area: "Harajuku", tags: ["Viral / Must-Try"], name: "AFURI Harajuku", why: "Bright yuzu-shio ramen, a reliable sit-down lunch near the station.", walk: "~6 min from Harajuku Station", maps: "AFURI Harajuku" },
    { area: "Harajuku", tags: ["Viral / Must-Try"], name: "Harajuku Gyukatsu", why: "Crispy beef cutlets — a fun sit-down meal after Takeshita browsing.", walk: "Near Harajuku / Jingumae", maps: "Gyukatsu Motomura Harajuku" },
    { area: "Shibuya", tags: ["Pokémon"], name: "Pokémon Center Shibuya", why: "PARCO 6F with the animatronic Mewtwo. On Jan 3, Pokémon Design Lab custom tees are lottery-only and entries closed Dec 24, so skip the tee unless you already won. PARCO is closed Jan 1–2 and reopens Jan 3 10:00 AM–9:00 PM; expect crowds.", walk: "5 min from Shibuya Station", maps: "Pokemon Center Shibuya PARCO 15-1 Udagawa-cho" },
    { area: "Shibuya", tags: ["Pokémon"], name: "Nintendo TOKYO", why: "Official Nintendo store on the same PARCO 6F as Pokémon Center. Open with PARCO on Jan 3 10:00 AM–9:00 PM after the Jan 1–2 closure.", walk: "Shibuya PARCO 6F", maps: "Nintendo TOKYO Shibuya PARCO" },
    { area: "Shibuya", tags: ["Pokémon"], name: "CAPCOM STORE", why: "Capcom merch on PARCO 6F, easy add-on after Pokémon.", walk: "Shibuya PARCO 6F", maps: "CAPCOM STORE Shibuya PARCO" },
    { area: "Shibuya", tags: ["Pokémon"], name: "JUMP SHOP", why: "Shonen Jump goods on PARCO 6F — same floor as Pokémon Center.", walk: "Shibuya PARCO 6F", maps: "JUMP SHOP Shibuya PARCO" },
    { area: "Shibuya", tags: ["Tech"], name: "Bic Camera Shibuya East", why: "Giant Japanese electronics, camera, and gadget megastore.", walk: "3 min from Shibuya Station east exit", maps: "Bic Camera Shibuya East" },
    { area: "Shibuya", tags: ["Tech"], name: "Shibuya Loft", why: "Six floors of Japanese design gadgets and stationery.", walk: "5 min from Shibuya Station", maps: "Shibuya Loft" },
    { area: "Shibuya", tags: ["Tech"], name: "Casetify Studio", why: "Japan-exclusive phone cases on PARCO 4F/5F.", walk: "Shibuya PARCO", maps: "CASETiFY Studio Shibuya PARCO" },
    { area: "Shibuya", tags: ["Tech"], name: "Apple Shibuya", why: "Flagship Apple store a short walk from the crossing.", walk: "4 min from Shibuya Crossing", maps: "Apple Shibuya" },
    { area: "Shibuya", tags: ["Fashion"], name: "SHIBUYA109", why: "Eight floors of youth fashion, accessories, and cosmetics.", walk: "2 min from Shibuya Crossing", maps: "SHIBUYA109" },
    { area: "Shibuya", tags: ["Fashion"], name: "Miyashita Park", why: "Rooftop park plus boutiques and food stalls on the north side of Shibuya Station.", walk: "4 min from Shibuya Station", maps: "Miyashita Park Shibuya" },
    { area: "Shibuya", tags: ["Fashion"], name: "Shibuya Scramble Square", why: "Tall mall with fashion floors and upper-level dining views.", walk: "Directly at Shibuya Station", maps: "Shibuya Scramble Square" },
    { area: "Shibuya", tags: ["Fashion"], name: "Shibuya Hikarie", why: "Department-store fashion, design, and a busy depachika next to the station.", walk: "2 min from Shibuya Station", maps: "Shibuya Hikarie" },
    { area: "Shibuya", tags: ["Viral / Must-Try"], name: "MEGA Don Quijote Shibuya", why: "24-hour sensory overload of snacks, gadgets, and souvenirs.", walk: "5 min from Shibuya Station", maps: "MEGA Don Quijote Shibuya" },
    { area: "Shibuya", tags: ["Viral / Must-Try"], name: "Shibuya Scramble Crossing view", why: "Watch the scramble from MAGNET by Shibuya109 or Starbucks Tsutaya.", walk: "At the crossing", maps: "MAGNET by Shibuya109" },
    { area: "Shibuya", tags: ["Viral / Must-Try"], name: "Hachiko Statue", why: "The classic meeting-point photo outside Shibuya Station.", walk: "1 min from Shibuya Station Hachiko exit", maps: "Hachiko Statue Shibuya" },
    { area: "Shibuya", tags: ["Viral / Must-Try"], name: "Uobei Shibuya Dogenzaka", why: "Bullet-train sushi that kids love, fast and casual.", walk: "~6 min from Shibuya Station", maps: "Uobei Shibuya Dogenzaka" },
    { area: "Shibuya", tags: ["Viral / Must-Try"], name: "Ichiran Shibuya", why: "Classic solo-booth tonkotsu ramen, easy even with a crowd.", walk: "Near Shibuya Station", maps: "Ichiran Shibuya" },
    { area: "Shibuya", tags: ["Viral / Must-Try"], name: "Maisen Aoyama tonkatsu", why: "Famous Tokyo tonkatsu a short hop from Shibuya / Omotesando.", walk: "Aoyama, ~15 min walk or 1 stop from Shibuya", maps: "Maisen Aoyama tonkatsu" },
    { area: "Asakusa", tags: ["Pokémon"], name: "Pokémon Center Skytree Town", why: "Tokyo Solamachi 4F, one stop across the Sumida River — an easy bonus Pokémon stop.", walk: "Tobu Skytree Line 1 stop from Asakusa, or ~20 min walk", maps: "Pokemon Center Skytree Town Tokyo Solamachi" },
    { area: "Asakusa", tags: ["Fashion"], name: "Nakamise-dori & Shin-Nakamise", why: "Tenugui towels, kanzashi hairpins, cute socks, origami, and street snacks on the temple approach.", walk: "At Senso-ji", maps: "Nakamise-dori Asakusa" },
    { area: "Asakusa", tags: ["Fashion"], name: "Asakusa Nishisando", why: "Cypress-wood covered arcade just west of Senso-ji.", walk: "3 min from Senso-ji", maps: "Asakusa Nishisando" },
    { area: "Asakusa", tags: ["Fashion"], name: "Kappabashi Kitchen Street", why: "Japanese knives, ceramics, and hyper-realistic plastic food replicas.", walk: "Just west of Nishi-Asakusa, ~8 min from the Samurai museum", maps: "Kappabashi Kitchen Street Tokyo" },
    { area: "Asakusa", tags: ["Viral / Must-Try"], name: "Asakusa Kagetsudo", why: "Giant crispy jumbo melonpan — a classic Asakusa photo snack.", walk: "Near Kaminarimon", maps: "Kagetsudo Asakusa Honten" },
    { area: "Asakusa", tags: ["Viral / Must-Try"], name: "Suzukien Asakusa", why: "World-famous Level 1–7 matcha gelato.", walk: "Near Asakusa Station", maps: "Suzukien Asakusa" },
    { area: "Asakusa", tags: ["Viral / Must-Try"], name: "Fresh Ningyo-yaki & Age-manju", why: "Warm temple-street sweets on Nakamise-dori.", walk: "On Nakamise-dori", maps: "Nakamise-dori Asakusa" },
    { area: "Asakusa", tags: ["Viral / Must-Try"], name: "Melonpan Ice Cream", why: "Melonpan stuffed with ice cream near Kaminarimon.", walk: "Near Kaminarimon", maps: "Melon pan ice cream Kaminarimon Asakusa" },
    { area: "Asakusa", tags: ["Viral / Must-Try"], name: "Nakamise menchi-katsu", why: "Classic Asakusa street croquette — a beloved savory bite on the temple approach.", walk: "On Nakamise-dori", maps: "Nakamise menchi katsu Asakusa" },
    { area: "Asakusa", tags: ["Viral / Must-Try"], name: "Daikokuya Tempura", why: "Old-school Asakusa tempura, a classic sit-down lunch near Senso-ji.", walk: "Near Senso-ji / Kaminarimon", maps: "Daikokuya Tempura Asakusa" },
    { area: "Asakusa", tags: ["Tech"], name: "Asakusa Hanayashiki", why: "Japan's oldest retro amusement park, right beside Senso-ji.", walk: "2 min from Senso-ji", maps: "Asakusa Hanayashiki" },
    { area: "Asakusa", tags: ["Tech"], name: "Don Quijote Asakusa", why: "Four floors of gadgets, toys, and snacks.", walk: "Near Asakusa Station", maps: "Don Quijote Asakusa" },
    { area: "Shibuya", tags: ["Whiskey"], name: "Shinanoya Dogenzaka", why: "Independent Scotch and Japanese whisky shop at 1-19-11 Dogenzaka. Tax-Free available. On Sun Jan 3 it opens at 1:00 PM, so it does not fit the 10:00–11:00 AM Shibuya stop.", walk: "About 3 min from Shibuya Mark City Dogenzaka exit", maps: "Shinanoya Dogenzaka 1-19-11 Dogenzaka Shibuya", place: "shinanoya" },
    { area: "Shibuya", tags: ["Whiskey"], name: "Liquor Mountain SHIBUYA313", why: "Center Gai whisky shop. Tax-Free counter. Listed Sunday hours open at 11:00 AM, so it does not open by 10:00 AM and does not fit the Jan 3 morning Shibuya stop. This year's New Year hours for this store were not on the chain holiday list.", walk: "31-3 Udagawacho, Center Gai", maps: "Liquor Mountain SHIBUYA313 31-3 Udagawacho Shibuya", place: "liquorShibuya" },
    { area: "Tokyo Station", tags: ["Whiskey"], name: "Liquors Hasegawa", why: "Yaesu Underground main store at 2-1 Yaesu. Paid tasting pours and a huge Scotch and Japanese whisky wall. About 5 min from Pokémon Center Tokyo DX on Jan 5. Normal hours from Jan 3; closed Jan 1.", walk: "Yaesu Underground, JR Tokyo Station Yaesu side", maps: "Liquors Hasegawa Yaesu Underground 2-1 Yaesu Chuo-ku Tokyo", place: "hasegawa" },
    { area: "Ginza", tags: ["Whiskey"], name: "Liquor Mountain Ginza 777", why: "About 800 whiskies, tastings from ¥100, and a Tax-Free counter at 7-7-7 Ginza. Optional if the Jan 5 schedule has slack.", walk: "Ginza 7-chome, short hop from Nihombashi or Akasaka", maps: "Liquor Mountain Ginza 777 7-7-7 Ginza Chuo-ku Tokyo", place: "liquorGinza" },
    { area: "Toyosu", tags: ["Viral / Must-Try"], name: "Urban Dock LaLaport Toyosu", why: "Jan 1 lunch next to Toyosu Station. Official New Year hours: food court 11:00 AM–7:00 PM, restaurants 11:00 AM–8:00 PM, shops 10:00 AM–7:00 PM. Coin lockers on site for overnight bags before teamLab.", walk: "Directly connected to Toyosu Station", maps: "Urban Dock LaLaport Toyosu 2-4-9 Toyosu Koto-ku Tokyo", place: "lalaport" },
    { area: "Toyosu", tags: ["Viral / Must-Try"], name: "Toyosu Senkyaku Banrai", why: "Market-style food hall at Shijo-mae with sushi and seafood. Official New Year notice: open normally on Jan 1 with New Year events. Address 6-5-1 Toyosu, next to Toyosu Market.", walk: "Yurikamome Shijo-mae · 2F pedestrian deck · ~4 min", maps: "Toyosu Senkyaku Banrai 6-5-1 Toyosu Koto-ku Tokyo", place: "senkyaku" }
  ];

  const BACKUPS = [
    {
      id: "dec30-harajuku-lunch",
      dayId: "2026-12-30",
      title: "Dec 30 · Harajuku lunch backup",
      why: "If the first walk-in lunch near Takeshita is closed or packed.",
      items: [
        { name: "AFURI Harajuku", walk: "~6 min from Harajuku Station", maps: "AFURI Harajuku", note: "Yuzu shio ramen, easy with kids." },
        { name: "Kura Sushi Harajuku", walk: "Flagship near Harajuku Station", maps: "Kura Sushi Harajuku", note: "Conveyor sushi, easy with kids." },
        { name: "Harajuku gyoza / izakaya counters", walk: "Around Harajuku Station and Takeshita", maps: "Harajuku gyoza Tokyo", note: "Casual pan-fried gyoza if you want a hot walk-in plate." },
        { name: "Tokyu Plaza Harakado food hall", walk: "3 min from Harajuku Station", maps: "Tokyu Plaza Harajuku Harakado", note: "Several counters under one roof." }
      ]
    },
    {
      id: "jan3-shinjuku-dinner",
      dayId: "2027-01-03",
      title: "Jan 3 · Shinjuku dinner backup",
      why: "If Omoide Yokocho or Torien is packed, closed, or not a fit, use a kid-friendly dinner near Shinjuku West Exit.",
      items: [
        { name: "Bakery Restaurant Saint Marc Shinjuku Nishiguchi HALC", walk: "HALC 8F, ~3 min from Shinjuku West Exit", maps: "Bakery Restaurant Saint Marc Shinjuku Nishiguchi HALC 1-5-1 Nishishinjuku", note: "Kids menu, kids welcome, all-you-can-eat bread. HALC lists regular hours from Jan 3; official hours 11:00 AM–11:00 PM." },
        { name: "good spoon Lumine Shinjuku", walk: "Lumine 1 7F, ~1 min from Shinjuku Station", maps: "good spoon Lumine Shinjuku LUMINE1 7F 1-1-5 Nishishinjuku", note: "Pizza, pasta, and cheese plates. Official notice: regular hours resume Jan 3, 2027, 11:00 AM–10:30 PM." },
        { name: "Jojoen Shinjuku Odakyu HALC", walk: "HALC 8F, ~1–2 min from Shinjuku West Exit", maps: "Jojoen Shinjuku Odakyu HALC 1-5-1 Nishishinjuku", note: "Yakiniku with table seating. Children welcome. HALC lists regular hours from Jan 2; last order 9:45 PM. Reservations recommended." }
      ]
    },
    {
      id: "dec31-kamakura-lunch",
      dayId: "2026-12-31",
      title: "Dec 31 · Kamakura lunch options",
      why: "Primary is BRISK STAND KAMAKURA. Use these if the line is long or you want a Hase-side or cards-accepted backup. Garden House Kamakura and Latteria BeBe are closed Dec 31–Jan 1.",
      items: [
        { name: "Good Mellows", walk: "27-39 Sakanoshita · near Hase Station / Great Buddha", maps: "Good Mellows 27-39 Sakanoshita Kamakura", note: "California surf-shack charcoal-grilled burgers and hot dogs. Regular Thu 10:30 AM–6:30 PM, cash only. Check NYE hours day-of." },
        { name: "The Factory Kamakura", walk: "1-5-38 Yukinoshita · next door to BRISK STAND", maps: "The Factory Kamakura 1-5-38 Yukinoshita", note: "American/Southwestern burgers, tacos, and hearty plates. Thu 11:00 AM–7:00 PM." },
        { name: "KUA'AINA Kamakura", walk: "4-3-9 Yuigahama 2F", maps: "KUA AINA Kamakura 4-3-9 Yuigahama", note: "Confirmed-open NYE backup. Officially open Dec 31 10:00 AM–6:00 PM, L.O. 5:30 PM. Cards accepted." }
      ]
    },
    {
      id: "dec31-yokosuka-dinner",
      dayId: "2026-12-31",
      title: "Dec 31 · Yokosuka dinner backup",
      why: "If Gorkha Palace is slammed or closed on New Year's Eve.",
      items: [
        { name: "Tsunami", walk: "Dobuita Street, ~8 min from Womble Gate", maps: "Tsunami Dobuita Street Yokosuka", note: "Famous Yokosuka Navy burgers." },
        { name: "Honey Bee", walk: "Classic diner near the base gate", maps: "Honey Bee Yokosuka", note: "Reliable diner plates." },
        { name: "Coaska Bayside Stores", walk: "Mall dining ~5 min from the base gate", maps: "Coaska Bayside Stores Yokosuka", note: "Super reliable on NYE." }
      ]
    },
    {
      id: "jan1-toyosu-lunch",
      dayId: "2027-01-01",
      title: "Jan 1 · Toyosu lunch options",
      why: "Lunch is around 12:15 PM in Toyosu before the 2:00 PM teamLab entry. Use LaLaport next to Toyosu Station, or Senkyaku Banrai at Shijo-mae for sushi and seafood.",
      items: [
        { name: "Urban Dock LaLaport Toyosu", walk: "Directly connected to Toyosu Station · 2-4-9 Toyosu", maps: "Urban Dock LaLaport Toyosu 2-4-9 Toyosu Koto-ku Tokyo", note: "Jan 1 hours: food court 11:00 AM–7:00 PM, restaurants 11:00 AM–8:00 PM, shops 10:00 AM–7:00 PM. Source: https://mitsui-shopping-park.com/lalaport/toyosu/info/3680958.html" },
        { name: "Toyosu Senkyaku Banrai", walk: "Yurikamome Shijo-mae · 6-5-1 Toyosu · 2F deck ~4 min", maps: "Toyosu Senkyaku Banrai 6-5-1 Toyosu Koto-ku Tokyo", note: "Open normally on Jan 1 with New Year events. Market-style food hall with sushi and seafood. Source: https://www.toyosu-senkyakubanrai.jp/nenmatsunenshi" }
      ]
    },
    {
      id: "jan1-teamlab-bags",
      dayId: "2027-01-01",
      title: "Jan 1 · teamLab bag plan",
      why: "teamLab free lockers are only 23 × 34 × 37 cm. Put overnight bags in a Toyosu Station or LaLaport coin locker first. Bag drop at The New Sanno happens after teamLab.",
      items: [
        { name: "Toyosu Station coin lockers", walk: "At Toyosu Station before lunch and teamLab", maps: "Toyosu Station Tokyo", note: "Use for overnight bags. teamLab free lockers fit only 23 × 34 × 37 cm." },
        { name: "LaLaport Toyosu coin lockers", walk: "Inside LaLaport, next to Toyosu Station", maps: "Urban Dock LaLaport Toyosu 2-4-9 Toyosu Koto-ku Tokyo", note: "Backup locker bank if station lockers are full. Official list: https://mitsui-shopping-park.com/lalaport/toyosu/service/locker.html" },
        { name: "teamLab outdoor wire-lock stroller area", walk: "At teamLab Planets", maps: "teamLab Planets TOKYO 6-1-16 Toyosu", note: "Larger items that do not fit a coin locker can be wire-locked here." },
        { name: "The New Sanno bag drop after teamLab", walk: "Hiroo · after locker pickup in Toyosu", maps: "The New Sanno 4-12-20 Minami-Azabu Minato-ku Tokyo", note: "Check in and drop bags around 5:00 PM, after teamLab. Do not detour to Hiroo before the 2:00 PM entry." }
      ]
    },
    {
      id: "jan2-fukagawa",
      dayId: "2027-01-02",
      title: "Jan 2 · Fukagawa / Kiyosumi-Shirakawa backup",
      why: "If the museum is crowded. Midday lunch is Masala Dining in Shinjuku; these stay as nearby morning backups.",
      items: [
        { name: "Kiyosumi Garden", walk: "3 min walk", maps: "Kiyosumi Garden Tokyo", note: "Traditional stroll garden if the museum is packed." },
        { name: "Blue Bottle Coffee Kiyosumi-Shirakawa", walk: "5 min walk", maps: "Blue Bottle Coffee Kiyosumi Shirakawa", note: "Flagship roastery. Coffee and pastries." },
        { name: "Fukagawa-meshi", walk: "Around Kiyosumi / Fukagawa", maps: "Fukagawa meshi Kiyosumi Shirakawa", note: "Traditional clam rice, a local lunch classic." },
        { name: "Kiyosumi ramen / teishoku shops", walk: "Around Kiyosumi-Shirakawa Station", maps: "Kiyosumi Shirakawa ramen", note: "Casual neighborhood lunch if you want noodles or a set meal." }
      ]
    },
    {
      id: "jan3-asakusa-lunch",
      dayId: "2027-01-03",
      title: "Jan 3 · Asakusa lunch backup",
      why: "Between Samurai Ninja Museum and Sumo Club.",
      items: [
        { name: "Kaminarimon Sansada", walk: "Right at Kaminarimon", maps: "Sansada Kaminarimon Asakusa", note: "Historic Edomae tempura." },
        { name: "Magurobito", walk: "On Shin-Nakamise", maps: "Magurobito Asakusa Shin-Nakamise", note: "Casual sushi." },
        { name: "Nakamise menchi-katsu", walk: "On Nakamise-dori", maps: "Nakamise menchi katsu Asakusa", note: "Classic street croquette between the two bookings." },
        { name: "Asakusa ROX", walk: "Near Asakusa Station", maps: "Asakusa ROX", note: "Mall restaurants that stay reliable over New Year's." }
      ]
    },
    {
      id: "jan5-nihonbashi",
      dayId: "2027-01-05",
      title: "Jan 5 · Nihombashi / Pokémon Center DX backup",
      why: "If the Pokémon Center line is long or you need a fast lunch.",
      items: [
        { name: "Nihombashi Takashimaya S.C. B1F depachika", walk: "Right downstairs from Pokémon Center DX", maps: "Nihombashi Takashimaya depachika", note: "Grab bento, tonkatsu, or sushi with almost no wait." },
        { name: "COREDO Muromachi", walk: "2 min walk", maps: "COREDO Muromachi Nihombashi", note: "Restaurants, ramen, and craft shops." }
      ]
    }
  ];

  const CHECKS = [
    "Passports for all four travelers",
    "Military ID for The New Sanno and Navy Lodge Yokosuka",
    "ANA: 2 free checked bags per person, 50 lb / 23 kg each",
    "ANA from Jan 1, 2027 JST: carry-on power bank max 100Wh",
    "Suica or PASMO in Apple Wallet, plus a little cash",
    "Dec 31 Kamakura lunch: cash for BRISK STAND and Good Mellows",
    "Dec 31: leave big bags at The New Sanno; overnight bags only",
    "teamLab: shorts or rollable pants for knee-deep water exhibits",
    "Cashless cards that work in Japan; New Sanno front desk is cashless",
    "Navy Lodge Yokosuka: no cash accepted",
    "Hotel taxi cards screenshotted",
    "Visit Japan Web completed before landing",
    "Tokyo Disney Resort App installed for Jan 4 tickets",
    "Phone chargers and a Japan plug adapter if needed",
    "Kids layers for late December / early January evenings"
  ];

  const DAY_CASH = {
    "2026-12-29": {
      headline: "Hotel Nikko Narita ¥40,200 at checkout · card OK",
      detail: "Pay at checkout. Card is fine. Keep a little cash for Narita snacks and lockers.",
      cash: false
    },
    "2026-12-30": {
      headline: "Cash needed ~¥25,000",
      detail: "mipig cafe harajuku ¥19,800 is cash only, no card. Also bring cash for Harajuku snacks and shrine coins. The New Sanno front desk is strictly cashless.",
      cash: true
    },
    "2026-12-31": {
      headline: "Cash needed ~¥15,000–¥20,000",
      detail: "BRISK STAND KAMAKURA and Good Mellows are cash. Also Komachi-dori snacks and Kotoku-in / Hase-dera admission. Navy Lodge Yokosuka ($125 USD) is strictly no cash. Gorkha Palace dinner takes card or cash.",
      cash: true
    },
    "2027-01-01": {
      headline: "Cash needed ~¥10,000–¥15,000",
      detail: "Toyosu lunch at LaLaport or Senkyaku Banrai, plus coin lockers for overnight bags. teamLab Planets is already paid. The New Sanno is cashless.",
      cash: true
    },
    "2027-01-02": {
      headline: "Small cash handy · karaoke pay at venue",
      detail: "Fukagawa Edo Museum walk-in admission is easier with small cash. Masala Dining takes cards. Karaoke Pasela Roppongi is pay at venue; cards and Suica OK. Gonpachi Nishi-Azabu is strictly cashless.",
      cash: true
    },
    "2027-01-03": {
      headline: "Cash ~¥8,000–¥12,000",
      detail: "Samurai Ninja Museum and Sumo Club are already paid. Bring cash for morning Shibuya snacks, Senso-ji / Nakamise-dori snacks and omikuji, and Omoide Yokocho dinner. Many alley counters are cash-first.",
      cash: true
    },
    "2027-01-04": {
      headline: "Tokyo Disneyland · card / Apple Pay / app",
      detail: "Park tickets are already paid. Use card, Apple Pay, or Disney Mobile Order. Keep small cash for popcorn and coin lockers.",
      cash: false
    },
    "2027-01-05": {
      headline: "cafe capyba ASAKUSA ¥9,200 · have cash ready",
      detail: "Pay at the café; have cash ready just in case. Harry Potter Cafe is auto-charged. Pokémon Center DX and airport tax-free: card + passport.",
      cash: true
    }
  };

  const WEATHER_CACHE = {
    "2026-12-29": { place: "Narita / Tokyo", sky: "Clear", loC: 0, hiC: 10, loF: 32, hiF: 50, rain: 0, tip: "Cool arrival evening; pack a light jacket." },
    "2026-12-30": { place: "Tokyo", sky: "Clear", loC: 2, hiC: 9, loF: 36, hiF: 48, rain: 0, tip: "Clear and cool; layers for Harajuku." },
    "2026-12-31": { place: "Kamakura / Yokosuka", sky: "Rain", loC: 4, hiC: 12, loF: 39, hiF: 54, rain: 78, tip: "Pack umbrellas and rain jackets." },
    "2027-01-01": { place: "Yokosuka / Tokyo", sky: "Rain", loC: 4, hiC: 15, loF: 39, hiF: 59, rain: 91, tip: "Rain gear for the Yokosuka walk and Toyosu transfers; teamLab is indoors. Tokyo 2–16°C, 88% rain." },
    "2027-01-02": { place: "Tokyo", sky: "Clear", loC: -1, hiC: 8, loF: 30, hiF: 46, rain: 0, tip: "Coldest morning; warm layers." },
    "2027-01-03": { place: "Tokyo", sky: "Mostly Clear", loC: 1, hiC: 8, loF: 34, hiF: 46, rain: 0, tip: "Cool morning in Shibuya, then Asakusa temples and an evening in Shinjuku; bring a warm layer." },
    "2027-01-04": { place: "Tokyo Disneyland", sky: "Clear", loC: 1, hiC: 11, loF: 34, hiF: 52, rain: 0, tip: "Sunny park day, cold after sunset." },
    "2027-01-05": { place: "Tokyo", sky: "Mostly Cloudy", loC: 2, hiC: 10, loF: 36, hiF: 50, rain: 0, tip: "Mild last day; keep a compact umbrella handy." }
  };

  const WEATHER_POINTS = {
    "2026-12-29": { lat: 35.772, lng: 140.393 },
    "2026-12-30": { lat: 35.672, lng: 139.703 },
    "2026-12-31": { lat: 35.319, lng: 139.550 },
    "2027-01-01": { lat: 35.650, lng: 139.792 },
    "2027-01-02": { lat: 35.681, lng: 139.767 },
    "2027-01-03": { lat: 35.715, lng: 139.797 },
    "2027-01-04": { lat: 35.632, lng: 139.880 },
    "2027-01-05": { lat: 35.681, lng: 139.767 }
  };

  const STATION_EXITS = {
    sanno: "Hiroo Station Exit 1 or 2",
    mipig: "Meiji-Jingumae Exit 5 / JR Harajuku Takeshita Exit",
    pokemonShibuya: "Shibuya Hachiko Exit",
    crossing: "Shibuya Hachiko Exit",
    masala: "Shinjuku-sanchome Exit A5",
    omoide: "JR Shinjuku West Exit",
    torien: "JR Shinjuku West Exit",
    shibuyaStation: "Shibuya Hachiko Exit",
    shinjukuWest: "JR Shinjuku West Exit",
    yokosukaStation: "JR Yokosuka Station main exit · ~10 min walk from the Navy Lodge main gate",
    shimbashi: "JR Shiodome Exit, then Yurikamome Shimbashi (~3 min)",
    toyosuStation: "Yurikamome Toyosu · LaLaport is directly connected",
    lalaport: "Toyosu Station / Yurikamome · LaLaport is directly connected",
    shijoMae: "Yurikamome Shijo-mae · 2F pedestrian deck to Senkyaku Banrai",
    senkyaku: "Yurikamome Shijo-mae · 2F pedestrian deck · ~4 min walk",
    teamlab: "Yurikamome Shin-Toyosu North Exit",
    karaoke: "Roppongi Exit 3/5",
    fukagawa: "Kiyosumi-Shirakawa Exit A3",
    samurai: "Asakusa Exit 1 or A4",
    sensoji: "Asakusa Exit 1 or A4",
    pokemonDx: "Nihombashi Exit B2 / Tokyo Station Yaesu North",
    hpcafe: "Akasaka Exit 3a"
  };

  const HUNT_KIDS = [
    { id: "colette", name: "Colette" },
    { id: "beckett", name: "Beckett" }
  ];

  const HUNT_ITEMS = [
    "Ride the Enoden train in Kamakura",
    "Spot a Pikachu (Pokémon Center or street)",
    "Try a gachapon capsule machine",
    "Eat a hot soup dumpling somewhere in Japan",
    "Try melonpan or a konbini onigiri",
    "Ring a temple/shrine bell and draw an omikuji fortune",
    "Walk across Shibuya Crossing",
    "Spot Mt. Fuji (train, plane, or clear morning)",
    "Meet a micro pig at mipig cafe",
    "Meet a capybara at cafe capyba",
    "Ride the Disney Resort Line monorail",
    "Sing a song at Karaoke Pasela"
  ];

  const SHOP_GROUPS = [
    {
      id: "pokemon",
      title: "Pokémon / Beckett",
      items: ["Pokémon Center exclusive plush", "Pokémon card pack or starter set", "Pikachu snack or stationery"]
    },
    {
      id: "fashion",
      title: "Harajuku & Fashion / Caroline & Colette",
      items: ["Takeshita Street accessory", "Harajuku fashion find", "Cute socks or hair clip"]
    },
    {
      id: "snacks",
      title: "Snacks & Omiyage",
      items: ["Tokyo Banana or regional kit", "Nakamise ningyo-yaki", "Konbini snack box for the flight"]
    },
    {
      id: "whiskey",
      title: "Whiskey / Alex",
      items: ["Cask-strength Islay", "Sherry-cask Scotch", "Japanese whisky bottle"]
    }
  ];

  const state = {
    view: "today",
    dayId: null,
    unlocked: false,
    pii: null,
    pin: "",
    pinBusy: false,
    rate: FX_FALLBACK_RATE,
    fxMode: "fallback",
    fxAsOf: null,
    fxSource: null,
    fxOverride: false,
    mapDay: "2026-12-30",
    exploreFlavor: "nearby",
    exploreArea: "all",
    exploreTag: "all",
    backupFocus: null,
    weatherLive: JSON.parse(localStorage.getItem(STORE.weather) || "null"),
    huntKid: localStorage.getItem(STORE.huntKid) === "beckett" ? "beckett" : "colette",
    spendKid: localStorage.getItem(STORE.spendKid) === "beckett" ? "beckett" : "colette",
    spendCcy: "JPY"
  };

  let routeMap = null;

  const $ = (sel, root = document) => root.querySelector(sel);
  const main = $("#main");
  const overlay = $("#overlay");
  const toastEl = $("#toast");

  function mapsUrl(q) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  }

  function placeByMaps(q) {
    if (!q) return null;
    return Object.values(PLACES).find((p) => p.maps === q) || null;
  }

  function eventPlaceId(ev) {
    if (!ev) return "";
    if (ev.place && PLACES[ev.place]) return ev.place;
    return Object.keys(PLACES).find((id) => PLACES[id].maps === ev.maps) || "";
  }

  function eventPlace(ev) {
    const id = eventPlaceId(ev);
    return id ? PLACES[id] : null;
  }

  function googleDirUrl(lat, lng, fallback) {
    if (lat != null && lng != null) {
      return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(lat + "," + lng);
    }
    return mapsUrl(fallback || "");
  }

  function appleDirUrl(lat, lng, label, fallback) {
    if (lat != null && lng != null) {
      return "https://maps.apple.com/?daddr=" + encodeURIComponent(lat + "," + lng) + "&q=" + encodeURIComponent(label || fallback || "Destination");
    }
    return "https://maps.apple.com/?q=" + encodeURIComponent(fallback || label || "");
  }

  function dirButtons(place, mapsQuery, label) {
    const lat = place && place.lat;
    const lng = place && place.lng;
    const q = mapsQuery || (place && place.maps) || label || "";
    const name = label || (place && place.name) || q;
    return `<a class="btn maps" href="${googleDirUrl(lat, lng, q)}" target="_blank" rel="noopener noreferrer">Google Maps</a>
      <a class="btn apple" href="${appleDirUrl(lat, lng, name, q)}" target="_blank" rel="noopener noreferrer">Apple Maps</a>`;
  }

  function telHref(tel) {
    return "tel:" + String(tel).replace(/[^\d+]/g, "");
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatJp(s) {
    return escapeHtml(s)
      .split("\n")
      .map((line) => `<span class="jp-line">${line}</span>`)
      .join("<br>");
  }

  function toast(msg, opts) {
    toastEl.hidden = false;
    clearTimeout(toastEl._t);
    if (opts && opts.undo) {
      toastEl.classList.add("has-action");
      toastEl.innerHTML = `<span>${escapeHtml(msg)}</span><button type="button" class="toast-undo" data-spend-undo>Undo</button>`;
      toastEl._t = setTimeout(() => {
        toastEl.hidden = true;
        toastEl.classList.remove("has-action");
        toastEl.innerHTML = "";
      }, 6000);
      return;
    }
    toastEl.classList.remove("has-action");
    toastEl.textContent = msg;
    toastEl._t = setTimeout(() => { toastEl.hidden = true; }, 1800);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast("Copied");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      toast("Copied");
    }
  }

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function bytesToB64(bytes) {
    let s = "";
    bytes.forEach((b) => { s += String.fromCharCode(b); });
    return btoa(s);
  }

  async function deriveKey(passcode) {
    const enc = new TextEncoder();
    const base = await crypto.subtle.importKey("raw", enc.encode(passcode), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: b64ToBytes(PII_BLOB.salt), iterations: PII_BLOB.iterations, hash: "SHA-256" },
      base,
      { name: "AES-GCM", length: 256 },
      true,
      ["decrypt"]
    );
  }

  async function decryptWithKey(key) {
    const packed = b64ToBytes(PII_BLOB.data);
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: b64ToBytes(PII_BLOB.iv) },
      key,
      packed
    );
    return JSON.parse(new TextDecoder().decode(plain));
  }

  async function unlockWithPasscode(passcode) {
    const key = await deriveKey(passcode);
    const pii = await decryptWithKey(key);
    const raw = await crypto.subtle.exportKey("raw", key);
    localStorage.setItem(STORE.unlock, bytesToB64(new Uint8Array(raw)));
    state.unlocked = true;
    state.pii = pii;
    updateLockButton();
    return pii;
  }

  async function restoreUnlock() {
    const stored = localStorage.getItem(STORE.unlock);
    if (!stored) return;
    try {
      const raw = b64ToBytes(stored);
      const key = await crypto.subtle.importKey("raw", raw, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      state.pii = await decryptWithKey(key);
      state.unlocked = true;
    } catch {
      localStorage.removeItem(STORE.unlock);
      state.unlocked = false;
      state.pii = null;
    }
    updateLockButton();
  }

  function lockNow() {
    localStorage.removeItem(STORE.unlock);
    state.unlocked = false;
    state.pii = null;
    updateLockButton();
    render();
    toast("Locked");
  }

  function updateLockButton() {
    const btn = $("#lockToggle");
    btn.setAttribute("aria-pressed", state.unlocked ? "true" : "false");
    btn.textContent = state.unlocked ? "Lock" : "Unlock";
  }

  function zonedParts(timeZone) {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      year: "numeric"
    });
    const parts = Object.fromEntries(fmt.formatToParts(new Date()).map((p) => [p.type, p.value]));
    const isoFmt = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
    const iso = isoFmt.format(new Date());
    const hm = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
    const [hh, mm] = hm.split(":").map(Number);
    return {
      iso,
      minutes: hh * 60 + mm,
      clock: `${parts.hour}:${parts.minute} ${parts.dayPeriod}`,
      date: `${parts.weekday}, ${parts.month} ${parts.day}`
    };
  }

  function tickClocks() {
    const jst = zonedParts("Asia/Tokyo");
    const hst = zonedParts("Pacific/Honolulu");
    $("#clockJst").textContent = jst.clock;
    $("#clockHst").textContent = hst.clock;
    $("#dateJst").textContent = jst.date;
    $("#dateHst").textContent = hst.date;
  }

  function tripPhase() {
    const jst = zonedParts("Asia/Tokyo");
    if (jst.iso < "2026-12-28") return { kind: "before", jst };
    if (jst.iso > "2027-01-05") return { kind: "after", jst };
    return { kind: "during", jst, day: DAYS.find((d) => d.id === jst.iso) };
  }

  function nextEventFor(day, minutes) {
    if (!day) return null;
    return day.events.find((ev) => (ev.sort ?? 0) >= minutes - 20) || day.events[day.events.length - 1];
  }

  function piiBlock(kind) {
    if (!kind) return "";
    if (!state.unlocked || !state.pii) {
      return `<div class="locked-box">
        <strong>Family details locked</strong>
        <p class="muted">Confirmation numbers, seats, tickets, and booking links stay hidden until unlock.</p>
        <button type="button" class="btn ghost" data-unlock>Unlock PII</button>
      </div>`;
    }
    const p = state.pii;
    const rows = [];
    const add = (label, value, href) => {
      if (!value) return;
      rows.push({ label, value, href });
    };
    if (kind === "flights") {
      add("Flight confirmation", p.flights.confirmation);
      add("Seats", p.flights.seats);
      p.flights.etickets.forEach((t) => add(t.label, t.value));
    } else if (kind === "nikko") {
      add("Confirmation", p.hotels.nikko.confirmation);
      add("Guest name", p.hotels.nikko.guest);
    } else if (kind === "navy") {
      add("Confirmation", p.hotels.navy.confirmation);
      add("Guest name", p.hotels.navy.guest);
      add("Guarantee", p.hotels.navy.card);
    } else if (kind === "mipig") {
      add("Booking note", p.bookings.mipig.note);
    } else if (kind === "teamlab") {
      add("Inquiry", p.bookings.teamlab.inquiry);
      add("Paid with", p.bookings.teamlab.card);
      add("My Tickets", p.bookings.teamlab.url, p.bookings.teamlab.url);
    } else if (kind === "karaoke") {
      add("Jan 2 confirmation", p.bookings.karaoke.confirmation);
      add("Reservation", p.bookings.karaoke.url, p.bookings.karaoke.url);
    } else if (kind === "gonpachi") {
      add("Confirmation", p.bookings.gonpachi.confirmation);
      add("Reservation", p.bookings.gonpachi.url, p.bookings.gonpachi.url);
    } else if (kind === "samurai") {
      add("Reservation", p.bookings.samurai.reservation);
      add("Paid with", p.bookings.samurai.card);
    } else if (kind === "sumo") {
      add("Booking", p.bookings.sumo.booking);
      add("Paid with", p.bookings.sumo.card);
      add("Receipt", p.bookings.sumo.url, p.bookings.sumo.url);
    } else if (kind === "disney") {
      add("Reservation", p.bookings.disney.reservation);
      add("Reserved under", p.bookings.disney.under);
    } else if (kind === "capyba") {
      add("Confirmation", p.bookings.capyba.confirmation);
      add("Reservation", p.bookings.capyba.url, p.bookings.capyba.url);
    } else if (kind === "hpcafe") {
      add("Confirmation", p.bookings.hpcafe.confirmation);
      add("Charged to", p.bookings.hpcafe.card);
      add("Reservation", p.bookings.hpcafe.url, p.bookings.hpcafe.url);
    }
    return `<div class="pii-panel">${rows.map((r) => `
      <div class="pii-row">
        <div>
          <span>${escapeHtml(r.label)}</span>
          ${r.href ? `<a href="${escapeHtml(r.href)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(r.value)}</strong></a>` : `<strong>${escapeHtml(r.value)}</strong>`}
        </div>
        <button type="button" class="copy-btn" data-copy="${escapeHtml(r.value)}">Copy</button>
      </div>`).join("")}</div>`;
  }

  function eventCard(ev, isNext) {
    const place = eventPlace(ev);
    const exit = ev.exit || STATION_EXITS[eventPlaceId(ev)] || "";
    const actions = [];
    if (ev.maps || place) actions.push(dirButtons(place, ev.maps, ev.venue || ev.title));
    if (ev.web) actions.push(`<a class="btn secondary" href="${escapeHtml(ev.web)}" target="_blank" rel="noopener noreferrer">Website</a>`);
    if (ev.tel) actions.push(`<a class="btn secondary" href="${telHref(ev.tel)}">Call ${escapeHtml(ev.tel)}</a>`);
    if (ev.taxi) actions.push(`<button type="button" class="btn secondary" data-taxi="${ev.taxi}">Taxi card</button>`);
    if (ev.branch) {
      const label = ev.branch.flavor === "backup" ? "Plan B backups" : "Explore nearby";
      actions.push(`<button type="button" class="btn secondary" data-open-branch="${escapeHtml(ev.branch.flavor)}" data-area="${escapeHtml(ev.branch.area || "")}" data-group="${escapeHtml(ev.branch.group || "")}">${label}</button>`);
    }
    return `<article class="event${isNext ? " is-next" : ""}">
      <span class="event-time">${escapeHtml(ev.time)}</span>
      ${isNext ? `<span class="pill warn">Next up</span>` : ""}
      <h3>${escapeHtml(ev.title)}</h3>
      <p class="meta"><strong>${escapeHtml(ev.venue)}</strong> · ${escapeHtml(ev.area || "")}</p>
      ${ev.address ? `<p class="addr">${escapeHtml(ev.address)}</p>` : ""}
      ${ev.addressJp ? `<p class="addr jp">${formatJp(ev.addressJp)}</p>` : ""}
      ${ev.pills ? `<div class="pills">${ev.pills.map((p) => `<span class="pill">${escapeHtml(p)}</span>`).join("")}</div>` : ""}
      ${ev.notes ? `<p>${escapeHtml(ev.notes)}</p>` : ""}
      ${exit ? `<div class="exit-note"><strong>Station exit</strong>${escapeHtml(exit)}</div>` : ""}
      ${ev.transit ? `<div class="transit"><strong>Transit</strong>${escapeHtml(ev.transit)}</div>` : ""}
      ${ev.pay ? `<div class="tip"><strong>Payment</strong>${escapeHtml(ev.pay)}</div>` : ""}
      ${ev.cancel ? `<div class="cancel"><strong>Cancellation</strong>${escapeHtml(ev.cancel)}</div>` : ""}
      ${ev.tip ? `<div class="tip"><strong>Tip</strong>${escapeHtml(ev.tip)}</div>` : ""}
      <div class="actions">${actions.join("")}</div>
      ${piiBlock(ev.pii)}
    </article>`;
  }

  function weatherFor(dayId) {
    const cached = WEATHER_CACHE[dayId];
    if (!cached) return null;
    const live = state.weatherLive && state.weatherLive[dayId];
    return { ...cached, live: live || null };
  }

  function dayBriefHtml(dayId) {
    const weather = weatherFor(dayId);
    const cash = DAY_CASH[dayId];
    if (!weather && !cash) return "";
    const weatherHtml = weather ? `<div class="weather-strip">
      <strong>Weather · ${escapeHtml(weather.place)}</strong>
      <div class="weather-main">
        <span>${escapeHtml(weather.sky)}</span>
        <span>${weather.loC}–${weather.hiC}°C (${weather.loF}–${weather.hiF}°F)</span>
        <span>${weather.rain}% rain</span>
      </div>
      <p class="weather-tip">${escapeHtml(weather.tip)} · cached Dec 27 forecast</p>
      ${weather.live ? `<p class="weather-tip">Live now: ${escapeHtml(weather.live.sky)} · ${weather.live.loC}–${weather.live.hiC}°C (${weather.live.loF}–${weather.live.hiF}°F) · ${weather.live.rain}% rain</p>` : ""}
      <button type="button" class="btn secondary weather-refresh" data-weather-refresh>Refresh live forecast</button>
    </div>` : "";
    const cashHtml = cash ? `<div class="cash-strip${cash.cash ? " is-cash" : ""}">
      <strong>${escapeHtml(cash.headline)}</strong>
      <p>${escapeHtml(cash.detail)}</p>
    </div>` : "";
    return `<section class="brief-strip">${weatherHtml}${cashHtml}</section>`;
  }

  function disneyPlaybookHtml(dayId) {
    if (dayId !== "2027-01-04") return "";
    return `<section class="disney-playbook">
      <p class="kicker">In-park cheat sheet</p>
      <h3>Tokyo Disneyland Mini Playbook</h3>
      <p><strong>Hours:</strong> 9:00 AM–9:00 PM JST. Gates often open 15–30 min early; aim to arrive ~8:15–8:30 AM.</p>
      <p><strong>New Year at Tokyo Disney Resort (Jan 1–11)</strong></p>
      <ul>
        <li>New Year's Greeting · ~25 min · typically 11:20 AM and 3:25 PM</li>
        <li>Disney Harmony in Color · 1:20 PM · ~45 min · DPA available</li>
        <li>Tokyo Disneyland Electrical Parade Dreamlights · 7:00 PM · DPA available</li>
        <li>New Day, New Dreams fireworks · 8:30 PM</li>
      </ul>
      <p><strong>App strategy</strong> (Tokyo Disney Resort App; Priority Seating dinner is handled separately)</p>
      <ul>
        <li>Right after scanning in: grab Disney Premier Access for Enchanted Tale of Beauty and the Beast or The Happy Ride with Baymax.</li>
        <li>Pull a free 40th Anniversary Priority Pass (Big Thunder / Monsters, Inc. / Pooh's Hunny Hunt).</li>
        <li>Enter Entry Request lotteries for Mickey's Magical Music World and Jamboree Mickey!</li>
        <li>Use Disney Mobile Order for quick-service lunches and snacks.</li>
      </ul>
      <p class="muted">Show park tickets in the app. Unlock Family details for the reservation record.</p>
    </section>`;
  }

  function huntStore() {
    const raw = JSON.parse(localStorage.getItem(STORE.hunt) || "{}");
    return {
      colette: raw.colette && typeof raw.colette === "object" ? raw.colette : {},
      beckett: raw.beckett && typeof raw.beckett === "object" ? raw.beckett : {}
    };
  }

  function huntKidName(id) {
    return (HUNT_KIDS.find((kid) => kid.id === id) || HUNT_KIDS[0]).name;
  }

  function huntDoneCount(saved) {
    return HUNT_ITEMS.filter((_, i) => saved[i]).length;
  }

  function huntHtml() {
    const kid = state.huntKid === "beckett" ? "beckett" : "colette";
    const saved = huntStore()[kid];
    const done = huntDoneCount(saved);
    return `<section class="hub-block family-tools">
      <div class="hunt-head">
        <div>
          <p class="kicker">Colette & Beckett</p>
          <h2 class="section-title" style="margin:0">Kids' Japan Scavenger Hunt</h2>
        </div>
        <span class="hunt-count" id="huntCount">${done} / ${HUNT_ITEMS.length} completed</span>
      </div>
      <div class="hunt-switch" role="tablist" aria-label="Scavenger hunt boards">
        ${HUNT_KIDS.map((item) => `<button type="button" class="hunt-pill${kid === item.id ? " is-active" : ""}" data-hunt-kid="${item.id}" role="tab" aria-selected="${kid === item.id}">${escapeHtml(item.name)}</button>`).join("")}
      </div>
      <p class="muted hunt-board-label">${escapeHtml(huntKidName(kid))}'s board</p>
      <ul class="hunt-list" id="huntList">
        ${HUNT_ITEMS.map((item, i) => `<li class="${saved[i] ? "done" : ""}">
          <input type="checkbox" data-hunt="${i}" ${saved[i] ? "checked" : ""}>
          <span>${escapeHtml(item)}</span>
        </li>`).join("")}
      </ul>
      <div class="actions">
        <button type="button" class="btn secondary" data-hunt-reset>Reset ${escapeHtml(huntKidName(kid))}'s hunt</button>
      </div>
    </section>`;
  }

  function shopState() {
    return {
      checked: JSON.parse(localStorage.getItem(STORE.shop) || "{}"),
      custom: JSON.parse(localStorage.getItem(STORE.shopCustom) || "[]")
    };
  }

  function shopHtml() {
    const { checked, custom } = shopState();
    const groups = SHOP_GROUPS.map((group) => {
      const extras = custom.filter((item) => item.group === group.id);
      const rows = group.items.map((item, i) => {
        const key = group.id + ":" + i;
        return `<li class="${checked[key] ? "done" : ""}">
          <input type="checkbox" data-shop="${escapeHtml(key)}" ${checked[key] ? "checked" : ""}>
          <span>${escapeHtml(item)}</span>
        </li>`;
      }).join("") + extras.map((item) => `<li class="${checked[item.id] ? "done" : ""}">
          <input type="checkbox" data-shop="${escapeHtml(item.id)}" ${checked[item.id] ? "checked" : ""}>
          <span>${escapeHtml(item.text)}</span>
        </li>`).join("");
      return `<div class="shop-group">
        <h3>${escapeHtml(group.title)}</h3>
        <ul class="shop-list">${rows}</ul>
      </div>`;
    }).join("");
    return `<section class="hub-block family-tools">
      <div class="shop-head">
        <div>
          <p class="kicker">Wishlist</p>
          <h2 class="section-title" style="margin:0">Shopping & Souvenirs</h2>
        </div>
      </div>
      ${groups}
      <div class="shop-add">
        <input id="shopCustomText" type="text" maxlength="80" placeholder="Add a custom item">
        <select id="shopCustomGroup" aria-label="Wishlist group">
          ${SHOP_GROUPS.map((g) => `<option value="${g.id}">${escapeHtml(g.title)}</option>`).join("")}
        </select>
        <button type="button" class="btn" data-shop-add>Add item</button>
      </div>
      <div class="taxfree-note">
        <strong>Japan Tax-Free Reminder</strong>
        ¥5,000+ same-day at participating stores. Physical passports required. Consumables are sealed in tamper-evident bags — do not open them in Japan.
      </div>
    </section>`;
  }

  let spendUndo = null;

  function spendKidId(id) {
    return id === "beckett" ? "beckett" : "colette";
  }

  function spendKidName(id) {
    return huntKidName(spendKidId(id));
  }

  function spendStoreKey(kid) {
    return spendKidId(kid) === "beckett" ? STORE.spendBeckett : STORE.spendColette;
  }

  function spendEntries(kid) {
    try {
      const raw = JSON.parse(localStorage.getItem(spendStoreKey(kid)) || "[]");
      if (!Array.isArray(raw)) return [];
      return raw.filter((entry) => entry && Number(entry.amount) > 0 && (entry.currency === "JPY" || entry.currency === "USD"));
    } catch {
      return [];
    }
  }

  function saveSpendEntries(kid, entries) {
    localStorage.setItem(spendStoreKey(kid), JSON.stringify(entries));
  }

  let fxFetchInFlight = null;
  let fxLastAttemptAt = 0;
  let fxLastSuccessAt = 0;

  function readJsonStore(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch {
      return null;
    }
  }

  function validFxRate(value) {
    const rate = Number(value);
    return Number.isFinite(rate) && rate > 0 ? rate : null;
  }

  function roundFxRate(rate) {
    return Math.round(Number(rate) * 100) / 100;
  }

  function readFxCache() {
    const cached = readJsonStore(STORE.fxCache);
    const rate = cached && validFxRate(cached.rate);
    if (!rate) return null;
    return {
      rate: roundFxRate(rate),
      asOf: cached.asOf || null,
      source: cached.source || null,
      fetchedAt: Number(cached.fetchedAt) || 0
    };
  }

  function writeFxCache(entry) {
    localStorage.setItem(STORE.fxCache, JSON.stringify({
      rate: entry.rate,
      asOf: entry.asOf || null,
      source: entry.source || null,
      fetchedAt: entry.fetchedAt || Date.now()
    }));
  }

  function readFxOverride() {
    const stored = readJsonStore(STORE.fxOverride);
    if (!stored || stored.enabled !== true) return null;
    return validFxRate(stored.rate);
  }

  function writeFxOverride(rate) {
    localStorage.setItem(STORE.fxOverride, JSON.stringify({ enabled: true, rate: roundFxRate(rate) }));
  }

  function clearFxOverride() {
    localStorage.removeItem(STORE.fxOverride);
  }

  function migrateLegacyFxRates() {
    if (localStorage.getItem(STORE.fxOverride) || localStorage.getItem(STORE.fxCache)) return;
    const spendSaved = validFxRate(localStorage.getItem(STORE.spendRate));
    const converterSaved = validFxRate(localStorage.getItem(STORE.rate));
    const legacy = spendSaved || converterSaved;
    if (legacy) writeFxOverride(legacy);
  }

  function applyFxStateFromStorage() {
    migrateLegacyFxRates();
    const override = readFxOverride();
    const cached = readFxCache();
    state.fxOverride = Boolean(override);
    if (cached) {
      state.fxAsOf = cached.asOf;
      state.fxSource = cached.source;
    } else {
      state.fxAsOf = null;
      state.fxSource = null;
    }
    if (override) {
      state.rate = roundFxRate(override);
      state.fxMode = cached ? "cached" : "fallback";
    } else if (cached) {
      state.rate = cached.rate;
      state.fxMode = "cached";
    } else {
      state.rate = FX_FALLBACK_RATE;
      state.fxMode = "fallback";
    }
  }

  function effectiveFxRate() {
    const override = readFxOverride();
    if (override) return roundFxRate(override);
    const cached = readFxCache();
    if (state.fxMode === "live" && validFxRate(state.rate)) return roundFxRate(state.rate);
    if (cached) return cached.rate;
    return validFxRate(state.rate) || FX_FALLBACK_RATE;
  }

  function spendRate() {
    return effectiveFxRate();
  }

  function formatFxAsOf(asOf) {
    if (!asOf) return "";
    const dateOnly = String(asOf).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    if (dateOnly) {
      return months[Number(dateOnly[2]) - 1] + " " + Number(dateOnly[3]) + " JST";
    }
    const date = new Date(asOf);
    if (Number.isNaN(date.getTime())) return "";
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Tokyo",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(date);
    const get = (type) => (parts.find((part) => part.type === type) || {}).value || "";
    let hour = get("hour");
    if (hour === "24") hour = "00";
    return get("month") + " " + get("day") + ", " + hour + ":" + get("minute") + " JST";
  }

  function fxStatusLabel() {
    const rate = effectiveFxRate();
    const shown = "¥" + rate.toFixed(2) + " / $1";
    if (state.fxOverride) return shown + " · manual";
    const asOf = formatFxAsOf(state.fxAsOf);
    if (state.fxMode === "live") {
      return shown + " · live" + (asOf ? " · as of " + asOf : "");
    }
    if (state.fxMode === "cached") {
      const tag = navigator.onLine ? "cached" : "offline · cached";
      return shown + " · " + tag + (asOf ? " · as of " + asOf : "");
    }
    return shown + " · fallback · waiting for a live rate";
  }

  function fxRateControlsHtml(inputId) {
    const rate = effectiveFxRate();
    return `<label class="spend-rate">JPY per 1 USD
        <input id="${inputId}" type="number" inputmode="decimal" min="0.01" step="0.01" value="${rate.toFixed(2)}">
      </label>
      <p class="muted fx-rate-note spend-rate-note" data-fx-note>${escapeHtml(fxStatusLabel())}</p>
      <div class="fx-rate-actions"${state.fxOverride ? "" : " hidden"}>
        <button type="button" class="btn secondary" data-fx-live>Use live rate</button>
      </div>`;
  }

  function syncFxUi() {
    const rate = effectiveFxRate();
    state.rate = rate;
    const label = fxStatusLabel();
    document.querySelectorAll("[data-fx-note]").forEach((note) => {
      note.textContent = label;
    });
    document.querySelectorAll(".fx-rate-actions").forEach((row) => {
      row.hidden = !state.fxOverride;
    });
    ["fxRate", "spendRate"].forEach((id) => {
      const input = document.getElementById(id);
      if (input && document.activeElement !== input) input.value = rate.toFixed(2);
    });
    const jpyEl = $("#fxJpy");
    const usdEl = $("#fxUsd");
    if (jpyEl && usdEl) {
      if (jpyEl.value) usdEl.value = (Number(jpyEl.value) / rate).toFixed(2);
      else if (usdEl.value) jpyEl.value = (Number(usdEl.value) * rate).toFixed(0);
    }
    if ($("#spendSummary") || $("#spendListWrap")) refreshSpendView();
  }

  function setManualFxRate(rate) {
    const next = validFxRate(rate);
    if (!next) return;
    writeFxOverride(next);
    state.fxOverride = true;
    state.rate = roundFxRate(next);
    localStorage.setItem(STORE.rate, String(state.rate));
    localStorage.setItem(STORE.spendRate, String(state.rate));
    syncFxUi();
  }

  function useLiveFxRate() {
    clearFxOverride();
    state.fxOverride = false;
    const cached = readFxCache();
    if (cached) {
      state.rate = cached.rate;
      state.fxAsOf = cached.asOf;
      state.fxSource = cached.source;
      state.fxMode = fxLastSuccessAt ? "live" : "cached";
    } else {
      state.rate = FX_FALLBACK_RATE;
      state.fxMode = "fallback";
    }
    localStorage.setItem(STORE.rate, String(state.rate));
    localStorage.setItem(STORE.spendRate, String(state.rate));
    syncFxUi();
    refreshFxRate({ force: true });
  }

  function parsePrimaryFx(data) {
    const rate = data && data.rates && validFxRate(data.rates.JPY);
    if (!rate || data.result === "error") return null;
    let asOf = null;
    if (data.time_last_update_unix) asOf = new Date(Number(data.time_last_update_unix) * 1000).toISOString();
    else if (data.time_last_update_utc) {
      const parsed = new Date(data.time_last_update_utc);
      if (!Number.isNaN(parsed.getTime())) asOf = parsed.toISOString();
    }
    return { rate: roundFxRate(rate), asOf, source: "open.er-api.com" };
  }

  function parseFrankfurterFx(data) {
    if (!data) return null;
    const rate = validFxRate(data.rate) || (data.rates && validFxRate(data.rates.JPY));
    if (!rate) return null;
    return {
      rate: roundFxRate(rate),
      asOf: data.date || null,
      source: "frankfurter"
    };
  }

  async function fetchFxJson(url) {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("fx http " + res.status);
    return res.json();
  }

  async function fetchLiveFxRate() {
    try {
      const primary = parsePrimaryFx(await fetchFxJson(FX_PRIMARY_URL));
      if (primary) return primary;
    } catch {
      // Fall through to Frankfurter when the primary API is blocked or offline.
    }
    for (let i = 0; i < FX_FALLBACK_URLS.length; i += 1) {
      try {
        const fallback = parseFrankfurterFx(await fetchFxJson(FX_FALLBACK_URLS[i]));
        if (fallback) return fallback;
      } catch {
        // Try the next Frankfurter endpoint.
      }
    }
    return null;
  }

  function applyCachedOrFallbackFx() {
    if (state.fxOverride) {
      syncFxUi();
      return;
    }
    const cached = readFxCache();
    if (cached) {
      state.rate = cached.rate;
      state.fxAsOf = cached.asOf;
      state.fxSource = cached.source;
      state.fxMode = "cached";
    } else {
      state.rate = FX_FALLBACK_RATE;
      state.fxAsOf = null;
      state.fxSource = null;
      state.fxMode = "fallback";
    }
    syncFxUi();
  }

  async function refreshFxRate(options) {
    const force = Boolean(options && options.force);
    const now = Date.now();
    if (fxFetchInFlight) return fxFetchInFlight;
    if (!navigator.onLine) {
      applyCachedOrFallbackFx();
      return null;
    }
    const minGap = fxLastSuccessAt ? FX_MIN_INTERVAL_MS : FX_RETRY_INTERVAL_MS;
    if (!force && fxLastAttemptAt && now - fxLastAttemptAt < minGap) return null;
    fxLastAttemptAt = now;
    fxFetchInFlight = (async () => {
      try {
        const live = await fetchLiveFxRate();
        if (!live) {
          applyCachedOrFallbackFx();
          return null;
        }
        const entry = {
          rate: live.rate,
          asOf: live.asOf,
          source: live.source,
          fetchedAt: Date.now()
        };
        writeFxCache(entry);
        fxLastSuccessAt = entry.fetchedAt;
        state.fxAsOf = entry.asOf;
        state.fxSource = entry.source;
        if (!state.fxOverride) {
          state.rate = entry.rate;
          state.fxMode = "live";
          localStorage.setItem(STORE.rate, String(state.rate));
          localStorage.setItem(STORE.spendRate, String(state.rate));
        }
        syncFxUi();
        return entry;
      } catch {
        applyCachedOrFallbackFx();
        return null;
      } finally {
        fxFetchInFlight = null;
      }
    })();
    return fxFetchInFlight;
  }

  function nowJstStamp() {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Tokyo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date());
    const get = (type) => (parts.find((part) => part.type === type) || {}).value || "00";
    let hour = get("hour");
    if (hour === "24") hour = "00";
    return get("year") + "-" + get("month") + "-" + get("day") + "T" + hour + ":" + get("minute") + ":" + get("second") + "+09:00";
  }

  function formatJstStamp(stamp) {
    const match = String(stamp || "").match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    if (!match) return "JST";
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const hour = Number(match[4]);
    const hour12 = ((hour + 11) % 12) + 1;
    const ampm = hour >= 12 ? "PM" : "AM";
    return months[Number(match[2]) - 1] + " " + Number(match[3]) + ", " + match[1] + " · " + hour12 + ":" + match[5] + " " + ampm + " JST";
  }

  function spendToUsd(entry, rate) {
    const amount = Number(entry.amount) || 0;
    return entry.currency === "JPY" ? amount / rate : amount;
  }

  function spendToJpy(entry, rate) {
    const amount = Number(entry.amount) || 0;
    return entry.currency === "USD" ? amount * rate : amount;
  }

  function spendTotals(kid, rate) {
    const entries = spendEntries(kid);
    let usd = 0;
    let jpy = 0;
    entries.forEach((entry) => {
      usd += spendToUsd(entry, rate);
      jpy += spendToJpy(entry, rate);
    });
    const remainUsd = SPEND_BUDGET_USD - usd;
    const remainJpy = (SPEND_BUDGET_USD * rate) - jpy;
    return {
      usd,
      jpy,
      remainUsd,
      remainJpy,
      over: remainUsd < -0.0000001,
      overUsd: Math.max(0, usd - SPEND_BUDGET_USD),
      overJpy: Math.max(0, jpy - (SPEND_BUDGET_USD * rate))
    };
  }

  function formatUsd(n) {
    const sign = n < 0 ? "−" : "";
    return sign + "$" + Math.abs(n).toFixed(2);
  }

  function formatJpy(n) {
    const sign = n < 0 ? "−" : "";
    const abs = Math.abs(n);
    const whole = Math.abs(abs - Math.round(abs)) < 0.005;
    const shown = whole ? Math.round(abs).toLocaleString("en-US") : abs.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return sign + "¥" + shown;
  }

  function spendProgressPct(totals) {
    if (totals.over) return 100;
    return Math.max(0, Math.min(100, (totals.remainUsd / SPEND_BUDGET_USD) * 100));
  }

  function spendListHtml(kid, rate) {
    const entries = spendEntries(kid).slice().sort((a, b) => String(b.jst || "").localeCompare(String(a.jst || "")));
    if (!entries.length) {
      return `<p class="muted spend-empty" id="spendEmpty">No purchases yet for ${escapeHtml(spendKidName(kid))}.</p>`;
    }
    return `<ul class="spend-list" id="spendList">
      ${entries.map((entry) => {
        const original = entry.currency === "JPY" ? formatJpy(entry.amount) : formatUsd(entry.amount);
        const other = entry.currency === "JPY" ? formatUsd(spendToUsd(entry, rate)) : formatJpy(spendToJpy(entry, rate));
        const note = entry.note ? `<span class="spend-note">${escapeHtml(entry.note)}</span>` : `<span class="spend-note muted">Purchase</span>`;
        return `<li data-spend-id="${escapeHtml(entry.id)}">
          <div>
            <strong>${original}</strong>
            <span class="spend-converted" data-spend-converted="${escapeHtml(entry.id)}">${other}</span>
            ${note}
            <time datetime="${escapeHtml(entry.jst || "")}" data-jst="${escapeHtml(entry.jst || "")}">${escapeHtml(formatJstStamp(entry.jst))}</time>
          </div>
          <button type="button" class="btn secondary spend-delete" data-spend-delete="${escapeHtml(entry.id)}">Delete</button>
        </li>`;
      }).join("")}
    </ul>`;
  }

  function spendSummaryHtml(kid, rate) {
    const totals = spendTotals(kid, rate);
    const pct = spendProgressPct(totals);
    const remainLabel = totals.over ? "Over budget" : "Remaining";
    const remainUsd = totals.over ? formatUsd(-totals.overUsd) : formatUsd(totals.remainUsd);
    const remainJpy = totals.over ? formatJpy(-totals.overJpy) : formatJpy(totals.remainJpy);
    return `<div class="spend-summary${totals.over ? " is-over" : ""}" id="spendSummary">
      <div class="spend-stat">
        <span>Spent</span>
        <strong id="spendSpentUsd">${formatUsd(totals.usd)}</strong>
        <em id="spendSpentJpy">${formatJpy(totals.jpy)}</em>
      </div>
      <div class="spend-stat spend-remain">
        <span id="spendRemainLabel">${remainLabel}</span>
        <strong id="spendRemainUsd">${remainUsd}</strong>
        <em id="spendRemainJpy">${remainJpy}</em>
      </div>
      <div class="spend-bar-wrap">
        <div class="spend-bar${totals.over ? " is-over" : ""}" id="spendBar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}" aria-label="${escapeHtml(spendKidName(kid))} remaining budget">
          <span id="spendBarFill" style="width:${pct.toFixed(1)}%"></span>
        </div>
        <p class="spend-overage" id="spendOverage"${totals.over ? "" : " hidden"}>Over by ${formatUsd(totals.overUsd)} · ${formatJpy(totals.overJpy)}</p>
        <p class="muted spend-budget-line" id="spendBudgetLine">Budget ${formatUsd(SPEND_BUDGET_USD)} · ${formatJpy(SPEND_BUDGET_USD * rate)}</p>
      </div>
    </div>`;
  }

  function spendHtml() {
    const kid = spendKidId(state.spendKid);
    const rate = spendRate();
    const ccy = state.spendCcy === "USD" ? "USD" : "JPY";
    return `<section class="hub-block family-tools spend-tracker" id="spendTracker">
      <div class="hunt-head">
        <div>
          <p class="kicker">Colette & Beckett</p>
          <h2 class="section-title" style="margin:0">Kids' Spending Tracker</h2>
        </div>
        <span class="hunt-count">$100 each</span>
      </div>
      <p class="muted">Track souvenir and snack buys. Works while the family vault is locked. Times are saved in Tokyo (JST).</p>
      ${fxRateControlsHtml("spendRate")}
      <p class="muted spend-rate-note">Edit the rate if the airport or card rate differs. Totals recompute for both kids from the shared JPY/USD rate.</p>
      <div class="hunt-switch" role="tablist" aria-label="Spending tracker boards">
        ${HUNT_KIDS.map((item) => `<button type="button" class="hunt-pill${kid === item.id ? " is-active" : ""}" data-spend-kid="${item.id}" role="tab" aria-selected="${kid === item.id}">${escapeHtml(item.name)}</button>`).join("")}
      </div>
      <p class="muted hunt-board-label">${escapeHtml(spendKidName(kid))}'s budget</p>
      ${spendSummaryHtml(kid, rate)}
      <form class="spend-form" id="spendForm" novalidate>
        <label>Amount
          <input id="spendAmount" type="text" inputmode="decimal" autocomplete="off" placeholder="${ccy === "JPY" ? "e.g. 1200" : "e.g. 12.50"}">
        </label>
        <div class="spend-ccy" role="group" aria-label="Currency">
          <button type="button" class="hunt-pill${ccy === "JPY" ? " is-active" : ""}" data-spend-ccy="JPY">¥ JPY</button>
          <button type="button" class="hunt-pill${ccy === "USD" ? " is-active" : ""}" data-spend-ccy="USD">$ USD</button>
        </div>
        <label>Note (optional)
          <input id="spendNote" type="text" maxlength="80" placeholder="Pokémon plush">
        </label>
        <p class="spend-error" id="spendError" hidden></p>
        <button type="submit" class="btn spend-add">Add purchase</button>
      </form>
      <h3 class="spend-list-title">${escapeHtml(spendKidName(kid))}'s purchases</h3>
      <div id="spendListWrap">${spendListHtml(kid, rate)}</div>
    </section>`;
  }

  function refreshSpendView() {
    const kid = spendKidId(state.spendKid);
    const rate = spendRate();
    const summary = $("#spendSummary");
    if (summary) summary.outerHTML = spendSummaryHtml(kid, rate);
    const wrap = $("#spendListWrap");
    if (wrap) wrap.innerHTML = spendListHtml(kid, rate);
  }

  function addSpendEntry() {
    const amountEl = $("#spendAmount");
    const noteEl = $("#spendNote");
    const errorEl = $("#spendError");
    const raw = amountEl ? String(amountEl.value || "").trim().replace(/,/g, "") : "";
    const amount = Number(raw);
    if (!raw || !Number.isFinite(amount) || amount <= 0) {
      if (errorEl) {
        errorEl.hidden = false;
        errorEl.textContent = "Enter a positive amount.";
      }
      return;
    }
    const kid = spendKidId(state.spendKid);
    const entries = spendEntries(kid);
    entries.unshift({
      id: "spend-" + Date.now() + "-" + Math.random().toString(16).slice(2, 8),
      amount,
      currency: state.spendCcy === "USD" ? "USD" : "JPY",
      note: noteEl ? String(noteEl.value || "").trim() : "",
      jst: nowJstStamp()
    });
    saveSpendEntries(kid, entries);
    render();
    toast("Added for " + spendKidName(kid));
  }

  function deleteSpendEntry(id) {
    const kid = spendKidId(state.spendKid);
    const entries = spendEntries(kid);
    const index = entries.findIndex((entry) => entry.id === id);
    if (index < 0) return;
    const removed = entries.splice(index, 1)[0];
    saveSpendEntries(kid, entries);
    spendUndo = { kid, entry: removed, index };
    render();
    toast("Purchase deleted", { undo: true });
  }

  function undoSpendDelete() {
    if (!spendUndo) return;
    const entries = spendEntries(spendUndo.kid);
    const index = Math.max(0, Math.min(spendUndo.index, entries.length));
    entries.splice(index, 0, spendUndo.entry);
    saveSpendEntries(spendUndo.kid, entries);
    state.spendKid = spendUndo.kid;
    localStorage.setItem(STORE.spendKid, state.spendKid);
    spendUndo = null;
    toastEl.hidden = true;
    toastEl.classList.remove("has-action");
    render();
    toast("Purchase restored");
  }

  function renderDayTabs() {
    const phase = tripPhase();
    const todayId = phase.kind === "during" ? phase.jst.iso : null;
    $("#dayTabs").innerHTML = DAYS.map((d) => `
      <button type="button" class="chip${state.dayId === d.id ? " is-active" : ""}${todayId === d.id ? " is-today" : ""}" data-day="${d.id}" role="tab" aria-selected="${state.dayId === d.id}">
        <small>${d.dow} ${d.month}</small>
        <strong>${d.short}</strong>
      </button>`).join("");
  }

  function converterCard() {
    return `<section class="card converter">
      <p class="kicker">Money</p>
      <h2 class="section-title" style="margin-top:0">JPY ↔ USD</h2>
      ${fxRateControlsHtml("fxRate")}
      <label>Yen
        <input id="fxJpy" type="number" inputmode="decimal" placeholder="e.g. 19800">
      </label>
      <label>US dollars
        <input id="fxUsd" type="number" inputmode="decimal" placeholder="e.g. 128">
      </label>
      <p class="muted">This converter and the kids' spending tracker share one rate. Edit it if the airport or card rate differs.</p>
    </section>`;
  }

  function bindConverter() {
    const rateEl = $("#fxRate");
    const jpyEl = $("#fxJpy");
    const usdEl = $("#fxUsd");
    if (!rateEl) return;
    const rate = () => Math.max(0.01, Number(rateEl.value) || effectiveFxRate());
    rateEl.addEventListener("input", () => {
      const next = Number(rateEl.value);
      if (!Number.isFinite(next) || next <= 0) return;
      setManualFxRate(next);
    });
    jpyEl.addEventListener("input", () => {
      usdEl.value = jpyEl.value === "" ? "" : (Number(jpyEl.value) / rate()).toFixed(2);
    });
    usdEl.addEventListener("input", () => {
      jpyEl.value = usdEl.value === "" ? "" : (Number(usdEl.value) * rate()).toFixed(0);
    });
  }

  function renderToday() {
    const phase = tripPhase();
    let hero = "";
    let body = "";
    if (phase.kind === "before") {
      const start = DAYS[0];
      hero = `<section class="hero">
        <p class="kicker">Before departure</p>
        <h2>Trip starts ${start.dow}, ${start.month} ${start.short}</h2>
        <p class="lede">Honolulu to Tokyo / Yokosuka · Dec 28, 2026 – Jan 5, 2027. Smart view uses Japan Standard Time.</p>
      </section>`;
      body = dayBriefHtml(start.id) + start.events.map((ev) => eventCard(ev, false)).join("");
      state.dayId = start.id;
    } else if (phase.kind === "after") {
      hero = `<section class="hero">
        <p class="kicker">Trip complete</p>
        <h2>Welcome home</h2>
        <p class="lede">The Japan itinerary ran Dec 28, 2026 through Jan 5, 2027 JST. Days, cards, and the survival hub stay available offline.</p>
      </section>`;
    } else {
      const day = phase.day;
      state.dayId = day.id;
      const next = nextEventFor(day, phase.jst.minutes);
      hero = `<section class="hero">
        <p class="kicker">Today in Tokyo · ${day.dow} ${day.month} ${day.short}</p>
        <h2>${escapeHtml(day.title)}</h2>
        <p class="lede">${escapeHtml(day.subtitle)} · Stay: ${escapeHtml(day.stay)}</p>
        ${next ? `<p><strong>Next up:</strong> ${escapeHtml(next.time)} · ${escapeHtml(next.title)}</p>` : ""}
      </section>`;
      body = dayBriefHtml(day.id) + disneyPlaybookHtml(day.id) + dayBranchLinks(day.id) + day.events.map((ev) => eventCard(ev, next && ev === next)).join("");
    }
    main.innerHTML = hero + `<h2 class="section-title">Today / Next Up</h2>` + body + converterCard();
    bindConverter();
  }

  function renderDays() {
    const day = DAYS.find((d) => d.id === state.dayId) || DAYS[0];
    state.dayId = day.id;
    const phase = tripPhase();
    const next = phase.kind === "during" && phase.jst.iso === day.id ? nextEventFor(day, phase.jst.minutes) : null;
    main.innerHTML = `<section class="hero">
      <p class="kicker">${day.dow} · ${day.month} ${day.short}</p>
      <h2>${escapeHtml(day.title)}</h2>
      <p class="lede">${escapeHtml(day.subtitle)} · ${escapeHtml(day.stay)}</p>
    </section>` + dayBriefHtml(day.id) + disneyPlaybookHtml(day.id) + dayBranchLinks(day.id) + day.events.map((ev) => eventCard(ev, next && ev === next)).join("");
  }

  function showCardsHtml() {
    const hotelCards = Object.entries(HOTELS).map(([id, h]) => `
      <article class="show-card">
        <p class="kicker">Taxi / driver</p>
        <h2>${escapeHtml(h.name)}</h2>
        <p class="big-jp jp">${formatJp(h.addressJp)}</p>
        <p class="big-en">${escapeHtml(h.address)}</p>
        <div class="actions">
          <button type="button" class="btn" data-taxi="${id}">Show full screen</button>
          ${dirButtons(PLACES[id], h.maps, h.name)}
        </div>
      </article>`).join("");
    return `<section class="hero">
        <p class="kicker">Show to taxi / driver</p>
        <h2>Big cards for Japan</h2>
        <p class="lede">Hold the phone out. Japanese first, English second, high contrast.</p>
      </section>
      <div class="show-grid">
        ${hotelCards}
      </div>`;
  }

  function renderCards() {
    main.innerHTML = showCardsHtml();
  }

  function renderHub() {
    const saved = JSON.parse(localStorage.getItem(STORE.checks) || "{}");
    main.innerHTML = `
      <section class="hero">
        <p class="kicker">Quick reference</p>
        <h2>Survival hub</h2>
        <p class="lede">Transit, packing, rules, and emergency numbers for walking around Tokyo.</p>
      </section>
      <section class="atm-note">
        <strong>7-Bank ATM / Suica</strong>
        <p>Seven Bank ATMs at 7-Eleven, Narita, and major stations take most foreign cards. Withdraw yen, then charge Suica or PASMO with cash at the same ATM or a ticket machine. Keep a backup card for cashless hotels.</p>
      </section>
      ${converterCard()}
      <section class="hub-block">
        <h2 class="section-title" style="margin-top:0">Transit cheatsheet</h2>
        <p><strong>Home base:</strong> Hiroo Station, Tokyo Metro Hibiya Line. The New Sanno is about a 7 min walk.</p>
        <p><strong>Narita Express N'EX:</strong> Narita ↔ Tokyo / Shinagawa, about 60 min. Useful Dec 30 morning and Jan 5 evening.</p>
        <p><strong>Keisei Skyliner:</strong> Narita ↔ Ueno, then Hibiya Line to Hiroo.</p>
        <p><strong>Keikyu Line:</strong> Shinagawa ↔ Yokosuka-Chuo, Limited Express about 45–50 min.</p>
        <p><strong>JR Yokosuka Line:</strong> Shinagawa → Kamakura about 50 min on Dec 31. Then Kamakura → Higashi-Zushi about 8 min, and Higashi-Zushi → Yokosuka about 10 min. If a train terminates at Zushi, hop cross-platform. On Jan 1, JR Yokosuka Station → Shimbashi is direct, about 70 min. Board at Yokosuka to get seats.</p>
        <p><strong>Yurikamome:</strong> Shimbashi → Toyosu about 30 min on Jan 1. Taxi from Shimbashi to Toyosu is about 15 min. Shin-Toyosu is one stop before Toyosu for teamLab Planets; Shijo-mae is the stop for Senkyaku Banrai.</p>
        <p><strong>Enoden:</strong> Kamakura ↔ Hase for the Great Buddha. Use the train on Dec 31–Jan 3; NYE road closures around Kotoku-in make buses and taxis unreliable.</p>
        <p><strong>JR Keiyo Line:</strong> Hatchobori → Maihama for Tokyo Disneyland. From Hiroo, Hibiya Line to Hatchobori first.</p>
        <p><strong>Suica / PASMO:</strong> Add to Apple Wallet before landing if you can. Tap in/out on JR, Metro, and Keikyu. Keep a backup card or cash for lockers and small shops.</p>
      </section>
      <section class="hub-block">
        <h2 class="section-title" style="margin-top:0">Packing & rules</h2>
        <ul class="check-list" id="checkList">
          ${CHECKS.map((item, i) => `<li class="${saved[i] ? "done" : ""}">
            <input type="checkbox" data-check="${i}" ${saved[i] ? "checked" : ""}>
            <span>${escapeHtml(item)}</span>
          </li>`).join("")}
        </ul>
      </section>
      <section class="hub-block emergency">
        <h2 class="section-title" style="margin-top:0">Emergency & hotels</h2>
        <a href="tel:110"><span>Police</span><span>110</span></a>
        <a href="tel:119"><span>Fire / Ambulance</span><span>119</span></a>
        <a href="tel:+81332245000"><span>US Embassy Tokyo</span><span>03-3224-5000</span></a>
        <a href="tel:+81332245000"><span>US Embassy from abroad</span><span>+81-3-3224-5000</span></a>
        <a href="${HOTELS.nikko.web}" target="_blank" rel="noopener noreferrer"><span>Hotel Nikko Narita</span><span>${HOTELS.nikko.tel}</span></a>
        <a href="tel:0368682322"><span>The New Sanno (Japan)</span><span>03-6868-2322</span></a>
        <a href="tel:18339371841"><span>The New Sanno (US toll-free)</span><span>833-937-1841</span></a>
        <a href="tel:17029518002"><span>The New Sanno (overseas)</span><span>702-951-8002</span></a>
        <a href="tel:3152298002"><span>The New Sanno (DSN)</span><span>315-229-8002</span></a>
        <a href="tel:0468166708"><span>Navy Lodge Yokosuka</span><span>0468-16-6708</span></a>
        <a href="tel:+81468166708"><span>Navy Lodge from abroad</span><span>+81-46-816-6708</span></a>
      </section>`;
    bindConverter();
    $("#checkList").addEventListener("change", (e) => {
      const box = e.target.closest("input[data-check]");
      if (!box) return;
      const data = JSON.parse(localStorage.getItem(STORE.checks) || "{}");
      data[box.dataset.check] = box.checked;
      localStorage.setItem(STORE.checks, JSON.stringify(data));
      box.parentElement.classList.toggle("done", box.checked);
    });
  }

  function renderFamily() {
    const tools = spendHtml() + huntHtml() + shopHtml();
    if (!state.unlocked || !state.pii) {
      main.innerHTML = `<section class="hero">
        <p class="kicker">Family vault</p>
        <h2>Hunt, spending, shopping, and locked details</h2>
        <p class="lede">Kids' hunt, spending tracker, and souvenir wishlist stay on this phone. Names, phones, and confirmations stay encrypted until unlock.</p>
        <button type="button" class="btn" data-unlock>Unlock PII</button>
      </section>` + tools;
      bindFamilyTools();
      return;
    }
    const p = state.pii;
    const block = (title, rows) => `<section class="pii-panel"><h2 class="section-title" style="margin-top:0">${title}</h2>${rows}</section>`;
    const row = (label, value, href) => `<div class="pii-row"><div><span>${escapeHtml(label)}</span>${
      href ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(value)}</strong></a>` : `<strong>${escapeHtml(value)}</strong>`
    }</div><button type="button" class="copy-btn" data-copy="${escapeHtml(value)}">Copy</button></div>`;
    main.innerHTML = `<section class="hero">
        <p class="kicker">Unlocked</p>
        <h2>Family details</h2>
        <p class="lede">Kids' hunt, spending tracker, and wishlist stay available. Tap Copy for confirmations, eTickets, and reservation links. Lock again from the header when you are done.</p>
      </section>
      ${tools}
      ${block("Travelers", p.family.map((f) => row(f.role, f.name)).join(""))}
      ${block("Email", p.emails.map((e) => row(e.label, e.value)).join(""))}
      ${block("Phone", p.phones.map((e) => row(e.label, e.value)).join(""))}
      ${block("Flights", [
        row("Confirmation", p.flights.confirmation),
        row("Seats", p.flights.seats),
        ...p.flights.etickets.map((t) => row(t.label, t.value))
      ].join(""))}
      ${block("Hotel Nikko Narita", [
        row("Confirmation", p.hotels.nikko.confirmation),
        row("Guest", p.hotels.nikko.guest)
      ].join(""))}
      ${block("Navy Lodge Yokosuka", [
        row("Confirmation", p.hotels.navy.confirmation),
        row("Guest", p.hotels.navy.guest),
        row("Guarantee", p.hotels.navy.card)
      ].join(""))}
      ${block("mipig cafe", row("Note", p.bookings.mipig.note))}
      ${block("teamLab Planets", [
        row("Inquiry", p.bookings.teamlab.inquiry),
        row("Paid with", p.bookings.teamlab.card),
        row("My Tickets", p.bookings.teamlab.url, p.bookings.teamlab.url)
      ].join(""))}
      ${block("Karaoke Pasela · Jan 2", [
        row("Jan 2 confirmation", p.bookings.karaoke.confirmation),
        row("Reservation", p.bookings.karaoke.url, p.bookings.karaoke.url)
      ].join(""))}
      ${block("Gonpachi Nishi-Azabu", [
        row("Confirmation", p.bookings.gonpachi.confirmation),
        row("Reservation", p.bookings.gonpachi.url, p.bookings.gonpachi.url)
      ].join(""))}
      ${block("Samurai Ninja Museum", [
        row("Reservation", p.bookings.samurai.reservation),
        row("Paid with", p.bookings.samurai.card)
      ].join(""))}
      ${block("Asakusa Sumo Club", [
        row("Booking", p.bookings.sumo.booking),
        row("Paid with", p.bookings.sumo.card),
        row("Receipt", p.bookings.sumo.url, p.bookings.sumo.url)
      ].join(""))}
      ${block("Tokyo Disneyland", [
        row("Reservation", p.bookings.disney.reservation),
        row("Reserved under", p.bookings.disney.under)
      ].join(""))}
      ${block("cafe capyba", [
        row("Confirmation", p.bookings.capyba.confirmation),
        row("Reservation", p.bookings.capyba.url, p.bookings.capyba.url)
      ].join(""))}
      ${block("Harry Potter Cafe", [
        row("Confirmation", p.bookings.hpcafe.confirmation),
        row("Charged to", p.bookings.hpcafe.card),
        row("Reservation", p.bookings.hpcafe.url, p.bookings.hpcafe.url)
      ].join(""))}`;
    bindFamilyTools();
  }

  function bindFamilyTools() {
    const huntList = $("#huntList");
    if (huntList) {
      huntList.addEventListener("change", (e) => {
        const box = e.target.closest("input[data-hunt]");
        if (!box) return;
        const kid = state.huntKid === "beckett" ? "beckett" : "colette";
        const data = huntStore();
        data[kid][box.dataset.hunt] = box.checked;
        localStorage.setItem(STORE.hunt, JSON.stringify(data));
        box.parentElement.classList.toggle("done", box.checked);
        const done = huntDoneCount(data[kid]);
        const count = $("#huntCount");
        if (count) count.textContent = `${done} / ${HUNT_ITEMS.length} completed`;
      });
    }
    document.querySelectorAll("#main input[data-shop]").forEach((box) => {
      box.addEventListener("change", () => {
        const data = JSON.parse(localStorage.getItem(STORE.shop) || "{}");
        data[box.dataset.shop] = box.checked;
        localStorage.setItem(STORE.shop, JSON.stringify(data));
        box.parentElement.classList.toggle("done", box.checked);
      });
    });
    const spendForm = $("#spendForm");
    if (spendForm) {
      spendForm.addEventListener("submit", (e) => {
        e.preventDefault();
        addSpendEntry();
      });
    }
    const spendRateEl = $("#spendRate");
    if (spendRateEl) {
      spendRateEl.addEventListener("input", () => {
        const next = Number(spendRateEl.value);
        if (!Number.isFinite(next) || next <= 0) return;
        setManualFxRate(next);
      });
    }
  }

  function destroyRouteMap() {
    if (routeMap) {
      const el = routeMap.getContainer && routeMap.getContainer();
      if (el && el._tripMap === routeMap) el._tripMap = null;
      routeMap.remove();
      routeMap = null;
    }
  }

  function spreadLatLng(lat, lng, placed) {
    // Display-only offsets for the offline SVG sketch. Never write these
    // values back onto PLACES or Leaflet markers.
    let nextLat = lat;
    let nextLng = lng;
    let tries = 0;
    while (placed.some((p) => Math.hypot(p[0] - nextLat, p[1] - nextLng) < 0.0045) && tries < 16) {
      const angle = (tries * 55) * Math.PI / 180;
      const radius = 0.0038 + tries * 0.0007;
      nextLat = lat + Math.sin(angle) * radius;
      nextLng = lng + Math.cos(angle) * radius;
      tries += 1;
    }
    placed.push([nextLat, nextLng]);
    return [nextLat, nextLng];
  }

  function placeLatLng(placeId) {
    const place = PLACES[placeId];
    return [place.lat, place.lng];
  }

  function numberedStops(dayId) {
    if (dayId === "all") {
      const entries = [];
      let n = 0;
      MAP_DAYS.forEach((d) => {
        const route = ROUTES[d.id];
        if (!route) return;
        route.stops.forEach((stop) => {
          n += 1;
          entries.push({
            stop,
            num: n,
            dayId: d.id,
            dayLabel: `${d.month} ${d.short}`
          });
        });
      });
      return entries;
    }
    return ((ROUTES[dayId] && ROUTES[dayId].stops) || []).map((stop, i) => ({
      stop,
      num: i + 1,
      dayId,
      dayLabel: ""
    }));
  }

  function groupStopsByPlace(entries) {
    const groups = [];
    const index = new Map();
    entries.forEach((entry) => {
      const key = entry.stop.place;
      if (!index.has(key)) {
        const group = { place: key, items: [] };
        index.set(key, group);
        groups.push(group);
      }
      index.get(key).items.push(entry);
    });
    return groups;
  }

  function badgeLabel(items) {
    if (items.length > 3) return String(items.length);
    return items.map((item) => item.num).join("·");
  }

  function mapsPopupHtml(place, items) {
    const rows = items.map((item) => {
      const dayBit = item.dayLabel ? `${escapeHtml(item.dayLabel)} · ` : "";
      return `<p class="kicker">${dayBit}${escapeHtml(item.stop.time || "")} · Stop ${item.num}</p>
      <p>${escapeHtml(item.stop.note || "")}</p>`;
    }).join("");
    return `<div>
      <h3>${escapeHtml(place.name)}</h3>
      ${rows}
      <div class="actions">${dirButtons(place, place.maps, place.name)}</div>
    </div>`;
  }

  function numberedIcon(label, kind) {
    const text = String(label);
    const color = KIND_COLOR[kind] || KIND_COLOR.explore;
    const multi = text.indexOf("·") !== -1;
    const width = Math.max(28, 12 + text.length * 8);
    return L.divIcon({
      className: "map-pin-icon",
      html: `<div class="map-pin${multi ? " is-multi" : ""}" style="background:${color}">${escapeHtml(text)}</div>`,
      iconSize: [width, 28],
      iconAnchor: [width / 2, 14],
      popupAnchor: [0, -14]
    });
  }

  function legendHtml() {
    return `<div class="map-legend">
      <div class="legend-row"><span class="swatch kind-hotel"></span><span>Hotels</span></div>
      <div class="legend-row"><span class="swatch kind-booked"></span><span>Booked activities</span></div>
      <div class="legend-row"><span class="swatch kind-dining"></span><span>Dining</span></div>
      <div class="legend-row"><span class="swatch kind-explore"></span><span>Walk-in / explore</span></div>
      <div class="legend-row"><span class="swatch kind-transit"></span><span>Airport / transit hubs</span></div>
    </div>`;
  }

  function legsHtml(dayId) {
    if (dayId === "all") {
      return `<div class="route-legs"><strong>All Days overview</strong><p class="muted">Each day is drawn in sequence. Pick a day pill for numbered hops and transit times.</p></div>`;
    }
    const route = ROUTES[dayId];
    if (!route) return "";
    return `<div class="route-legs"><strong>Route legs</strong>${route.legs.map((leg) =>
      `<div class="leg-row"><strong>${escapeHtml(leg.hop)}</strong><span>${escapeHtml(leg.text)}</span></div>`
    ).join("")}</div>`;
  }

  function offlineRouteHtml(dayId) {
    const stops = dayId === "all"
      ? MAP_DAYS.flatMap((d) => ROUTES[d.id].stops.map((s, i) => ({ ...s, num: i + 1, day: d })))
      : ROUTES[dayId].stops.map((s, i) => ({ ...s, num: i + 1 }));
    const placed = [];
    const pts = stops.map((s) => {
      const p = PLACES[s.place];
      const ll = spreadLatLng(p.lat, p.lng, placed);
      return { ...p, lat: ll[0], lng: ll[1] };
    });
    const lats = pts.map((p) => p.lat);
    const lngs = pts.map((p) => p.lng);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const pad = 28;
    const w = 360;
    const h = 240;
    const x = (lng) => pad + ((lng - minLng) / Math.max(0.01, maxLng - minLng)) * (w - pad * 2);
    const y = (lat) => pad + ((maxLat - lat) / Math.max(0.01, maxLat - minLat)) * (h - pad * 2);
    const line = pts.map((p) => `${x(p.lng).toFixed(1)},${y(p.lat).toFixed(1)}`).join(" ");
    const dots = pts.map((p, i) => {
      const cx = x(p.lng).toFixed(1);
      const cy = y(p.lat).toFixed(1);
      return `<circle cx="${cx}" cy="${cy}" r="11" fill="${KIND_COLOR[p.kind]}"></circle>
        <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" fill="#fff" font-size="10" font-weight="700">${stops[i].num}</text>`;
    }).join("");
    const list = stops.map((s) => {
      const p = PLACES[s.place];
      return `<div class="leg-row"><strong>${s.num}</strong><span>${escapeHtml(s.time || "")} · ${escapeHtml(p.name)} — ${escapeHtml(s.note || "")}</span></div>`;
    }).join("");
    return `<p class="offline-note">Offline route view — map tiles need a signal. Numbered stops and legs still work on the subway.</p>
      <svg class="offline-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Offline route sketch">${pts.length > 1 ? `<polyline fill="none" stroke="#b22a1e" stroke-width="2.5" points="${line}"></polyline>` : ""}${dots}</svg>
      <div class="offline-route">${list}</div>`;
  }

  function drawLeafletRoute(dayId) {
    const el = $("#routeMap");
    if (!el || typeof L === "undefined") return false;
    destroyRouteMap();
    routeMap = L.map(el, { scrollWheelZoom: false, attributionControl: true });
    const layer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      maxZoom: 19
    });
    let tileFails = 0;
    layer.on("tileerror", () => {
      tileFails += 1;
      if (tileFails > 4 && routeMap) {
        destroyRouteMap();
        const shell = $("#mapShell");
        if (shell) shell.innerHTML = offlineRouteHtml(dayId) + legendHtml() + legsHtml(dayId);
      }
    });
    layer.addTo(routeMap);

    const bounds = [];
    const entries = numberedStops(dayId);
    const groups = groupStopsByPlace(entries);
    const markers = [];
    groups.forEach((group, i) => {
      const place = PLACES[group.place];
      const ll = placeLatLng(group.place);
      bounds.push(ll);
      const marker = L.marker(ll, {
        icon: numberedIcon(badgeLabel(group.items), place.kind),
        zIndexOffset: i * 10
      }).addTo(routeMap);
      marker._tripPlace = group.place;
      marker.bindPopup(mapsPopupHtml(place, group.items), { autoPan: false, closeButton: true });
      markers.push(marker);
    });

    const dayIds = dayId === "all" ? MAP_DAYS.map((d) => d.id) : [dayId];
    dayIds.forEach((id, dayIndex) => {
      const route = ROUTES[id];
      if (!route || route.stops.length < 2) return;
      const latlngs = route.stops.map((stop) => placeLatLng(stop.place));
      L.polyline(latlngs, {
        color: dayId === "all" ? ["#b22a1e", "#1b365d", "#1f6b45", "#b08948", "#8c1f16", "#3d5a80", "#6b4c2a", "#2f6f6a"][dayIndex % 8] : "#b22a1e",
        weight: 3,
        opacity: 0.85
      }).addTo(routeMap);
    });

    if (bounds.length) routeMap.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
    el._tripMap = routeMap;
    routeMap._tripMarkers = markers;
    setTimeout(() => {
      if (routeMap) routeMap.invalidateSize();
    }, 90);
    return true;
  }

  function mapDayPills() {
    const pills = MAP_DAYS.map((d) => `
      <button type="button" class="chip${state.mapDay === d.id ? " is-active" : ""}" data-map-day="${d.id}">
        <small>${d.month}</small>
        <strong>${d.short}</strong>
      </button>`).join("");
    return `<div class="day-tabs" role="tablist" aria-label="Map days">
      ${pills}
      <button type="button" class="chip${state.mapDay === "all" ? " is-active" : ""}" data-map-day="all">
        <small>Trip</small>
        <strong>All</strong>
      </button>
    </div>`;
  }

  function renderMap() {
    destroyRouteMap();
    if (!state.mapDay) state.mapDay = "2026-12-30";
    const day = DAYS.find((d) => d.id === state.mapDay);
    const title = state.mapDay === "all" ? "All Days overview" : `${day.dow} · ${day.month} ${day.short}`;
    const subtitle = state.mapDay === "all"
      ? "Every plotted stop from arrival through the flight home."
      : `${day.title} · ${day.subtitle}`;
    const online = navigator.onLine && typeof L !== "undefined";
    main.innerHTML = `<section class="hero">
        <p class="kicker">Day-by-day routes</p>
        <h2>${escapeHtml(title)}</h2>
        <p class="lede">${escapeHtml(subtitle)}</p>
      </section>
      ${mapDayPills()}
      <div class="map-shell" id="mapShell">
        ${online ? `<div id="routeMap" role="application" aria-label="Route map"></div>` : offlineRouteHtml(state.mapDay)}
        ${legendHtml()}
        ${legsHtml(state.mapDay)}
      </div>`;
    if (online) {
      const ok = drawLeafletRoute(state.mapDay);
      if (!ok) {
        const shell = $("#mapShell");
        if (shell) shell.innerHTML = offlineRouteHtml(state.mapDay) + legendHtml() + legsHtml(state.mapDay);
      }
    }
  }

  function openBranch(flavor, area, group) {
    state.view = "explore";
    state.exploreFlavor = flavor === "backup" ? "backup" : "nearby";
    if (area) state.exploreArea = area;
    state.backupFocus = group || null;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (group) {
      const target = document.getElementById("backup-" + group);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function dayBranchLinks(dayId) {
    const links = [];
    if (dayId === "2026-12-30") {
      links.push(`<button type="button" class="btn secondary" data-open-branch="nearby" data-area="Harajuku">Explore Harajuku</button>`);
      links.push(`<button type="button" class="btn secondary" data-open-branch="backup" data-group="dec30-harajuku-lunch">Harajuku Plan B</button>`);
    } else if (dayId === "2026-12-31") {
      links.push(`<button type="button" class="btn secondary" data-open-branch="backup" data-group="dec31-kamakura-lunch">Kamakura lunch Plan B</button>`);
      links.push(`<button type="button" class="btn secondary" data-open-branch="backup" data-group="dec31-yokosuka-dinner">Yokosuka dinner Plan B</button>`);
    } else if (dayId === "2027-01-01") {
      links.push(`<button type="button" class="btn secondary" data-open-branch="nearby" data-area="Toyosu">Explore Toyosu</button>`);
      links.push(`<button type="button" class="btn secondary" data-open-branch="backup" data-group="jan1-toyosu-lunch">Toyosu lunch Plan B</button>`);
      links.push(`<button type="button" class="btn secondary" data-open-branch="backup" data-group="jan1-teamlab-bags">teamLab bag plan</button>`);
    } else if (dayId === "2027-01-02") {
      links.push(`<button type="button" class="btn secondary" data-open-branch="backup" data-group="jan2-fukagawa">Fukagawa Plan B</button>`);
    } else if (dayId === "2027-01-03") {
      links.push(`<button type="button" class="btn secondary" data-open-branch="nearby" data-area="Asakusa">Explore Asakusa</button>`);
      links.push(`<button type="button" class="btn secondary" data-open-branch="nearby" data-area="Shibuya">Explore Shibuya</button>`);
      links.push(`<button type="button" class="btn secondary" data-open-branch="backup" data-group="jan3-asakusa-lunch">Asakusa Plan B</button>`);
      links.push(`<button type="button" class="btn secondary" data-open-branch="backup" data-group="jan3-shinjuku-dinner">Shinjuku Plan B</button>`);
    } else if (dayId === "2027-01-05") {
      links.push(`<button type="button" class="btn secondary" data-open-branch="backup" data-group="jan5-nihonbashi">Nihombashi Plan B</button>`);
    }
    if (!links.length) return "";
    return `<div class="branch-links">${links.join("")}</div>`;
  }

  function renderExplore() {
    const flavor = state.exploreFlavor === "backup" ? "backup" : "nearby";
    const areas = ["all", "Harajuku", "Shibuya", "Asakusa", "Toyosu", "Tokyo Station", "Ginza"];
    const tags = ["all", "Tech", "Pokémon", "Fashion", "Viral / Must-Try", "Whiskey"];
    let body = "";
    if (flavor === "nearby") {
      const spots = EXPLORE_SPOTS.filter((s) =>
        (state.exploreArea === "all" || s.area === state.exploreArea) &&
        (state.exploreTag === "all" || s.tags.includes(state.exploreTag))
      );
      body = `
        <div class="filter-row" aria-label="Area filters">
          ${areas.map((a) => `<button type="button" class="filter-chip${state.exploreArea === a ? " is-active" : ""}" data-area-filter="${a}">${a === "all" ? "All areas" : a}</button>`).join("")}
        </div>
        <div class="filter-row" aria-label="Interest filters">
          ${tags.map((t) => `<button type="button" class="filter-chip${state.exploreTag === t ? " is-active" : ""}" data-tag-filter="${escapeHtml(t)}">${t === "all" ? "All interests" : escapeHtml(t)}</button>`).join("")}
        </div>
        <div class="spot-grid">${spots.map((s) => `
          <article class="spot-card">
            <p class="kicker">${escapeHtml(s.area)} · ${s.tags.map(escapeHtml).join(" · ")}</p>
            <h3>${escapeHtml(s.name)}</h3>
            <p>${escapeHtml(s.why)}</p>
            <p class="muted">${escapeHtml(s.walk)}</p>
            <div class="actions">
              ${dirButtons(s.place ? PLACES[s.place] : placeByMaps(s.maps), s.maps, s.name)}
            </div>
          </article>`).join("") || `<p class="muted">No spots match those filters.</p>`}</div>`;
    } else {
      body = BACKUPS.map((group) => `
        <section class="backup-group" id="backup-${group.id}">
          <p class="kicker">${escapeHtml(group.title)}</p>
          <h3>${escapeHtml(group.why)}</h3>
          ${group.items.map((item) => `
            <article class="spot-card">
              <h3>${escapeHtml(item.name)}</h3>
              <p class="muted">${escapeHtml(item.walk)}</p>
              <p>${escapeHtml(item.note)}</p>
              <div class="actions">
                ${dirButtons(placeByMaps(item.maps), item.maps, item.name)}
              </div>
            </article>`).join("")}
        </section>`).join("");
    }
    main.innerHTML = `<section class="hero">
        <p class="kicker">Branch plans</p>
        <h2>Explore nearby & Plan B</h2>
        <p class="lede">Area ideas for Harajuku, Shibuya, Asakusa, and Toyosu, plus close-by backups if a walk-in is closed or the wait is long. New Year crowds are real.</p>
      </section>
      <div class="subtabs">
        <button type="button" class="subtab${flavor === "nearby" ? " is-active" : ""}" data-explore-flavor="nearby">Explore Nearby</button>
        <button type="button" class="subtab${flavor === "backup" ? " is-active" : ""}" data-explore-flavor="backup">Plan B Backups</button>
      </div>
      ${body}`;
  }

  function render() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === state.view);
    });
    $("#dayTabsWrap").hidden = !(state.view === "today" || state.view === "days");
    if (state.view !== "map") destroyRouteMap();
    if (state.view === "today") renderToday();
    else if (state.view === "days") renderDays();
    else if (state.view === "map") renderMap();
    else if (state.view === "explore") renderExplore();
    else if (state.view === "cards") renderCards();
    else if (state.view === "hub") renderHub();
    else renderFamily();
    renderDayTabs();
  }

  function closeOverlay() {
    overlay.hidden = true;
    overlay.innerHTML = "";
    overlay.classList.remove("nedry-open");
    delete overlay.dataset.mode;
  }

  const PIN_ENTRY_CAP = 32;

  function openPinPad() {
    state.pin = "";
    state.pinBusy = false;
    overlay.hidden = false;
    overlay.classList.remove("nedry-open");
    overlay.dataset.mode = "pin";
    overlay.innerHTML = `<div class="sheet pin-sheet" role="dialog" aria-modal="true" aria-labelledby="pinTitle">
      <p class="kicker">Family passcode</p>
      <h2 id="pinTitle">Unlock private details</h2>
      <p class="muted">Enter the family passcode, then tap Unlock. It stays unlocked on this phone until you tap Lock.</p>
      <div class="pin-mask" id="pinMask" role="status" aria-live="polite" aria-label="Passcode entry">
        <span class="pin-mask-placeholder" id="pinMaskPlaceholder">Passcode</span>
        <span class="pin-mask-dots" id="pinMaskDots" hidden></span>
      </div>
      <div class="pin-grid">
        ${[1,2,3,4,5,6,7,8,9].map((n) => `<button type="button" class="pin-key" data-pin="${n}">${n}</button>`).join("")}
        <button type="button" class="pin-key pin-key-aux" data-pin="clear">Clear</button>
        <button type="button" class="pin-key" data-pin="0">0</button>
        <button type="button" class="pin-key pin-key-aux" data-pin="del" aria-label="Backspace">⌫</button>
      </div>
      <div class="pin-actions">
        <button type="button" class="btn secondary" data-pin="cancel">Close</button>
        <button type="button" class="btn pin-unlock" data-pin="submit">Unlock</button>
      </div>
    </div>`;
    paintPin();
    const unlockBtn = overlay.querySelector("[data-pin='submit']");
    if (unlockBtn) unlockBtn.focus();
  }

  function showNedryDenied() {
    state.pin = "";
    overlay.hidden = false;
    overlay.classList.add("nedry-open");
    overlay.dataset.mode = "nedry";
    overlay.innerHTML = `<div class="sheet nedry-sheet" role="dialog" aria-modal="true" aria-labelledby="nedryTitle">
      <p class="nedry-kicker">ACCESS DENIED</p>
      <img class="nedry-gif" src="./assets/nedry.gif" alt="Dennis Nedry wagging his finger" width="480" height="310">
      <h2 id="nedryTitle" class="nedry-caption">AH AH AH! YOU DIDN'T SAY THE MAGIC WORD!</h2>
      <button type="button" class="btn nedry-retry" data-nedry-retry>Try again</button>
    </div>`;
    const retry = overlay.querySelector("[data-nedry-retry]");
    if (retry) retry.focus();
  }

  function dismissNedryDenied() {
    openPinPad();
  }

  function paintPin() {
    const dots = overlay.querySelector("#pinMaskDots");
    const placeholder = overlay.querySelector("#pinMaskPlaceholder");
    if (!dots || !placeholder) return;
    const filled = state.pin.length > 0;
    dots.hidden = !filled;
    placeholder.hidden = filled;
    dots.textContent = filled ? "•".repeat(state.pin.length) : "";
  }

  function appendPinDigit(digit) {
    if (state.pinBusy || overlay.dataset.mode !== "pin") return;
    if (state.pin.length >= PIN_ENTRY_CAP) return;
    state.pin += digit;
    paintPin();
  }

  async function submitPin() {
    if (state.pinBusy || overlay.dataset.mode !== "pin") return;
    state.pinBusy = true;
    try {
      await unlockWithPasscode(state.pin);
      closeOverlay();
      render();
      toast("Unlocked");
    } catch {
      showNedryDenied();
    } finally {
      state.pinBusy = false;
    }
  }

  function openTaxiCard(id) {
    const h = HOTELS[id];
    if (!h) return;
    overlay.hidden = false;
    overlay.classList.remove("nedry-open");
    overlay.dataset.mode = "taxi";
    overlay.innerHTML = `<div class="sheet fullscreen" role="dialog" aria-modal="true">
      <p class="kicker">Please take us here</p>
      <p class="big-jp jp">${formatJp(h.addressJp)}</p>
      <p class="big-en">${escapeHtml(h.name)}</p>
      <p>${escapeHtml(h.address)}</p>
      <div class="actions" style="justify-content:center;margin-top:24px">
        <button type="button" class="btn" data-close-overlay>Close</button>
      </div>
    </div>`;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORE.theme, theme);
    $("#themeToggle").textContent = theme === "dark" ? "Light" : "Dark";
    $("#themeToggle").setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#141210" : "#f4efe6");
  }

  function bindGlobal() {
    $("#themeToggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      if (state.view === "map") render();
    });
    $("#lockToggle").addEventListener("click", () => {
      if (state.unlocked) lockNow();
      else openPinPad();
    });
    document.querySelector(".bottom-nav").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-view]");
      if (!btn) return;
      state.view = btn.dataset.view;
      if (state.view === "days" && !state.dayId) {
        const phase = tripPhase();
        state.dayId = phase.kind === "during" ? phase.jst.iso : DAYS[0].id;
      }
      if (state.view === "map") {
        const phase = tripPhase();
        if (phase.kind === "during" && ROUTES[phase.jst.iso]) state.mapDay = phase.jst.iso;
        else if (!state.mapDay) state.mapDay = "2026-12-30";
      }
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    $("#dayTabs").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-day]");
      if (!chip) return;
      state.dayId = chip.dataset.day;
      state.view = "days";
      render();
    });
    main.addEventListener("click", (e) => {
      const unlock = e.target.closest("[data-unlock]");
      if (unlock) openPinPad();
      const copy = e.target.closest("[data-copy]");
      if (copy) copyText(copy.dataset.copy);
      const taxi = e.target.closest("[data-taxi]");
      if (taxi) openTaxiCard(taxi.dataset.taxi);
      const mapDay = e.target.closest("[data-map-day]");
      if (mapDay) {
        state.mapDay = mapDay.dataset.mapDay;
        render();
        return;
      }
      const flavorBtn = e.target.closest("[data-explore-flavor]");
      if (flavorBtn) {
        state.exploreFlavor = flavorBtn.dataset.exploreFlavor;
        render();
        return;
      }
      const areaFilter = e.target.closest("[data-area-filter]");
      if (areaFilter) {
        state.exploreArea = areaFilter.dataset.areaFilter;
        render();
        return;
      }
      const tagFilter = e.target.closest("[data-tag-filter]");
      if (tagFilter) {
        state.exploreTag = tagFilter.dataset.tagFilter;
        render();
        return;
      }
      const branch = e.target.closest("[data-open-branch]");
      if (branch) {
        openBranch(branch.dataset.openBranch, branch.dataset.area, branch.dataset.group);
      }
      const huntKidBtn = e.target.closest("[data-hunt-kid]");
      if (huntKidBtn) {
        state.huntKid = huntKidBtn.dataset.huntKid === "beckett" ? "beckett" : "colette";
        localStorage.setItem(STORE.huntKid, state.huntKid);
        render();
        return;
      }
      const spendKidBtn = e.target.closest("[data-spend-kid]");
      if (spendKidBtn) {
        state.spendKid = spendKidId(spendKidBtn.dataset.spendKid);
        localStorage.setItem(STORE.spendKid, state.spendKid);
        render();
        return;
      }
      const spendCcyBtn = e.target.closest("[data-spend-ccy]");
      if (spendCcyBtn) {
        state.spendCcy = spendCcyBtn.dataset.spendCcy === "USD" ? "USD" : "JPY";
        render();
        return;
      }
      const spendDelete = e.target.closest("[data-spend-delete]");
      if (spendDelete) {
        deleteSpendEntry(spendDelete.dataset.spendDelete);
        return;
      }
      const huntReset = e.target.closest("[data-hunt-reset]");
      if (huntReset) {
        const kid = state.huntKid === "beckett" ? "beckett" : "colette";
        const data = huntStore();
        data[kid] = {};
        localStorage.setItem(STORE.hunt, JSON.stringify(data));
        render();
        toast(huntKidName(kid) + "'s hunt reset");
        return;
      }
      const weatherRefresh = e.target.closest("[data-weather-refresh]");
      if (weatherRefresh) {
        refreshWeather();
        return;
      }
      const fxLiveBtn = e.target.closest("[data-fx-live]");
      if (fxLiveBtn) {
        useLiveFxRate();
        return;
      }
      const shopAdd = e.target.closest("[data-shop-add]");
      if (shopAdd) {
        const textEl = $("#shopCustomText");
        const groupEl = $("#shopCustomGroup");
        const text = (textEl && textEl.value || "").trim();
        if (!text) return;
        const custom = JSON.parse(localStorage.getItem(STORE.shopCustom) || "[]");
        custom.push({ id: "custom-" + Date.now(), group: groupEl ? groupEl.value : "snacks", text });
        localStorage.setItem(STORE.shopCustom, JSON.stringify(custom));
        render();
        toast("Added");
      }
    });
    toastEl.addEventListener("click", (e) => {
      if (e.target.closest("[data-spend-undo]")) undoSpendDelete();
    });
    overlay.addEventListener("click", async (e) => {
      if (overlay.dataset.mode === "nedry") {
        if (e.target === overlay || e.target.closest("[data-nedry-retry]")) {
          dismissNedryDenied();
        }
        return;
      }
      if (e.target === overlay || e.target.closest("[data-close-overlay]")) {
        closeOverlay();
        return;
      }
      const key = e.target.closest("[data-pin]");
      if (!key) return;
      const val = key.dataset.pin;
      if (val === "cancel") {
        closeOverlay();
        return;
      }
      if (val === "del") {
        state.pin = state.pin.slice(0, -1);
        paintPin();
        return;
      }
      if (val === "clear") {
        state.pin = "";
        paintPin();
        return;
      }
      if (val === "submit") {
        await submitPin();
        return;
      }
      if (/^\d$/.test(val)) appendPinDigit(val);
    });
  }

  function skyFromCode(code) {
    if (code === 0) return "Clear";
    if (code === 1) return "Mostly Clear";
    if (code === 2) return "Partly Cloudy";
    if (code === 3) return "Mostly Cloudy";
    if (code >= 51 && code <= 67) return "Rain";
    if (code >= 80 && code <= 82) return "Rain";
    if (code >= 71 && code <= 77) return "Snow";
    return "Cloudy";
  }

  function cToF(c) {
    return Math.round((Number(c) * 9) / 5 + 32);
  }

  async function refreshWeather() {
    if (!navigator.onLine) return;
    const next = { ...(state.weatherLive || {}) };
    const ids = Object.keys(WEATHER_CACHE);
    try {
      await Promise.all(ids.map(async (dayId) => {
        const point = WEATHER_POINTS[dayId];
        const url = "https://api.open-meteo.com/v1/forecast?latitude=" + point.lat +
          "&longitude=" + point.lng +
          "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
          "&timezone=Asia%2FTokyo&start_date=" + dayId + "&end_date=" + dayId;
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        const daily = data && data.daily;
        if (!daily || !daily.time || daily.time[0] !== dayId) return;
        const loC = Math.round(daily.temperature_2m_min[0]);
        const hiC = Math.round(daily.temperature_2m_max[0]);
        next[dayId] = {
          sky: skyFromCode(daily.weather_code[0]),
          loC,
          hiC,
          loF: cToF(loC),
          hiF: cToF(hiC),
          rain: Math.round(daily.precipitation_probability_max[0] || 0)
        };
      }));
      state.weatherLive = next;
      localStorage.setItem(STORE.weather, JSON.stringify(next));
      if (state.view === "today" || state.view === "days") render();
    } catch {
      // Keep the cached Dec 27 forecast when Open-Meteo is blocked or offline.
    }
  }

  async function init() {
    const savedTheme = localStorage.getItem(STORE.theme) || "light";
    applyTheme(savedTheme);
    bindGlobal();
    document.addEventListener("keydown", (e) => {
      if (overlay.hidden) return;
      if (overlay.dataset.mode === "nedry") {
        if (e.key === "Escape") {
          e.preventDefault();
          dismissNedryDenied();
        }
        return;
      }
      if (overlay.dataset.mode !== "pin") {
        if (e.key === "Escape") closeOverlay();
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        closeOverlay();
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        submitPin();
        return;
      }
      if (e.key === "Backspace") {
        e.preventDefault();
        state.pin = state.pin.slice(0, -1);
        paintPin();
        return;
      }
      if (e.key === "Delete") {
        e.preventDefault();
        state.pin = "";
        paintPin();
        return;
      }
      if (/^\d$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        appendPinDigit(e.key);
      }
    });
    tickClocks();
    setInterval(tickClocks, 1000);
    await restoreUnlock();
    const phase = tripPhase();
    state.dayId = phase.kind === "during" ? phase.jst.iso : DAYS[0].id;
    state.mapDay = phase.kind === "during" && ROUTES[phase.jst.iso] ? phase.jst.iso : "2026-12-30";
    applyFxStateFromStorage();
    window.addEventListener("online", () => {
      refreshFxRate({ force: true });
      if (state.view === "map") render();
    });
    window.addEventListener("offline", () => {
      applyCachedOrFallbackFx();
      if (state.view === "map") render();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") refreshFxRate();
    });
    window.addEventListener("pageshow", () => { refreshFxRate(); });
    render();
    refreshFxRate({ force: true });
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  init();
})();
