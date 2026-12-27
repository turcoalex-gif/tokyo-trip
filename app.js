(() => {
  "use strict";

  const PII_BLOB = {
    v: 1,
    alg: "PBKDF2-SHA256/AES-256-GCM",
    iterations: 120000,
    salt: "SqgNPTbzejF/WqBeAB0tXQ==",
    iv: "AuxM9iJ9mzuIVvQp",
    data: "lhMK6KAXAnWymTyGQsQotJXF1BRJPv+/moBtbrSbSgdXhBWlBzJImoUNB8Acb52LshpydBjzo6eRfYq62buPV8bhHOxgAIDk91m6rrCL4AURvT+aTET5hzfzwR31dmi82RBGbBx/ng/K6XTHw/5JdxlXUmXFysPl9EL8fKjQHBMrNCrtfqXYVUQ94ArPDDtoh3YNReTBGKvrt2+xkd9x/GBL4hZzAEiMJPxRBYy6KVxc/HD2SED40ixOnNsCAbbOEhi5ZDI0I7giOOyB779NWNyaxIUTWVyH4LBCy7xgTtW/LtNHwqUSvGdMiWkwJQ9XimUGuwsihTX5SLR5wy3/0PL+LgYnBdAZ5m4pNG1bGzLot7ZoeWVUTSYbdo2A1vtClqPF/xNJOsoL7CO0RenOrdmzNL6m81tbW9X6zb00YxU1MwlKDzeuepFhTvc045LL7jeh9e+WREfTXTnmY2aG0tyGoA9vKnLW1kqHLMeakReySDTvg6NPir6G6+sDFZpiLbrxNT71DqMf4aOSoL3ayfoBAv4xFMJPw75bqq+vmBNmppCOSmiHXvDWcM1roXNHx2C0ayOBwOg6rNJa4oJ6CVztPytybfRyqjZD811qVkK3e4pr6j9fLdl23FoDL3T37HYc/bOD4BoircHfCDnD3Luf1EpebfTy7Evoqx2tiCf9czKNa+zw1kvn+fZsiVR3U+4oO4CUqZ96NyzennFthjKFzvZ/In+0Hu7LoYEjZuauceKebn/+vXMdTNdW1sN5cn4Vg0toO+FiMv6up7wZPbqj8fXWStuf/LyC5OhtXym5SVcGnahEZx9DS/t33zeI2kF265NpLX3UbcUpnljS94V1bITK86Vdm4jEUT1XtWRzGr10jLxLynan2A+SH/kjuL8THqS4mOTShxkAzgDcIltdvjMKH46PbJZty7gA0CLuZXP2tGjj0fT/3DFrbejapoWAUNADgB3miTd2NJBAbrfqlttje468TPlDH+/X3OJvhMDLk0sWYpeGXz2Uhj39ODdoBM8GNcuzNZ9m+hRcbR1WkatpDzxb30mX6Yv8avl2pGt0CiqMmGmlnuUh6mEQwtzV3oB18oyOOq9bbpG+yTzTD9HKD2dz9rwzbVnTbxJLVcnY2UvkluJQzsHKmj2PMH9xQVmzHRtexFtQ1nqKXsDx8167bamqqY5znMs2sq7wuubSBKKCmp/iut8G/fIadC+dFIM0qDxp0k2DM2LS8YfT03uukPPNTUfRio7fJpIr6EiC4/7bSEyjQkXgyCCouZhToI2Y0IyyMaeDJ6xgX2FvlpB9Xi7m2xj+azOvOUN8NYiPWpE4Qwj2Lqtc1RLxyHQ/wLIrfbaYOA4OqEsWYBIcjCFg6QFEwcgzM7RcRBMYCfcEIbI5OQLuagaQqt5l0C63QfUFVGOs6egMuga/8X9rnhtwoM232cp8S+wsO3oTTZtmlA5hbaXaXaSwnpef4AtniFUDuS3jTC4VjAm0eN6X1+FVEK5z66zj1BpWVzEQHgGogL6S2ptjq9vUm2/GFqaP22ve3+tOxbz/CcJWA5Di7h0r8Tv0uW4ov9Cy7CeyAkFJ8fs6LDDC+/EQGRxo0PIhPVUQjqwdn1Hq8tmF9CZexvB9ahhVGE/nbduB/nJ9ynXLjMP4VVZuQsyU1hfI0wzrDzAJOgSwZr/57WKnp0rC+yLff5V3uWXx5xChixQibLQsMrhrKHaaX6W+Z9LnBvP2LFjp/PwYLzFs7IkKmE4EfkGwLa6PSon1Q49AnXNDl4nJXnuQbMZzGQS9OvcNb53OdNHxnRpemObPGVSw8w1b/4QDts3LlHO5mZP1uW8WSf7VSUW8K0LDFjvuI89ghA4C0I0MF4B6lnvKL4l5Y8xjIstiX3YtFG9ChYvFOSAFlon8yHEqv/eOU+LwNDLBiUyUg4GrbkvFtaMKPcVKzS0WaDsM+rcXQ1l1Jj83NFs7YdOxjo69qoGjVLJDMk7n55c7EaIXmT2AagD1Gm+Oh11yskJWE6ckPriwgK52P4RG7MGqPrzDPkSkD1ynMylB8DcFqA6hJsuFTHm2i1klvnM+D2G2k38CTF+hBDHXHzRKTsUVrdLHz5u8sRxKnyWPIONoG+kTKyWCv2qvcPlzT62XxBgA+myIXKg4f0BgnsBmMDvQ3Oaxa0e8m2GwPjuzytsyN7T3rOv/EUgX/3jSKAow/zQ05y9ZiX7AysWwprL7JL9hS5ZwaTuQcjlBeJ6r4LUAEEoO6VB8a6YHSW4KLS/Q0LMKN0kUN2494c1THgWAbZvA++0Obt+/CidEjTytRjFzOG92MKQPRjyZLWe8snRgv4u3+u/cNoZ1luP/I21eKKxXV+N7ug82z099Zgm9pc4Hc2eSeu7zAttDXoztCdEbIWCP15/rtNwpncTS0qAQBKfsRsGgOhJijnUxnGF7"
  };

  const STORE = {
    theme: "jtc.theme",
    unlock: "jtc.unlock.v1",
    rate: "jtc.fxrate",
    checks: "jtc.checks"
  };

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
      title: "Narita → Tokyo, Harajuku & Shibuya",
      subtitle: "Checkout Nikko Narita, then Harajuku and Shibuya",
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
          pills: ["Walk-in lunch", "NO PORK"],
          notes: "Casual lunch near Harajuku or Takeshita Street before mipig. Show the No Pork card.",
          transit: "Walk around Harajuku and Takeshita Street."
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
          transit: "Walk from mipig / Harajuku to Meiji Jingu, then back toward Takeshita Street."
        },
        {
          time: "3:30–4:00 PM JST",
          sort: 15 * 60 + 30,
          title: "Harajuku to Shibuya",
          venue: "Shibuya Station",
          area: "Shibuya",
          address: "Shibuya Station, Shibuya-ku, Tokyo",
          maps: "Shibuya Station Tokyo",
          pills: ["Walk ~25–30 min", "Or JR Yamanote 1 stop"],
          notes: "Move from Harajuku to Shibuya for Pokémon Center and the crossing.",
          transit: "Walk ~25–30 min, or JR Yamanote Line from Harajuku to Shibuya (1 stop)."
        },
        {
          time: "4:00–5:00 PM JST",
          sort: 16 * 60,
          title: "Pokémon Center Shibuya + Shibuya Crossing",
          venue: "Pokémon Center Shibuya",
          area: "Shibuya PARCO 6F",
          address: "Shibuya PARCO 6F, 15-1 Udagawa-cho, Shibuya-ku, Tokyo 150-8377",
          maps: "Pokemon Center Shibuya PARCO 15-1 Udagawa-cho",
          web: "https://shop.pokemon.co.jp/en/shop/pokemoncenter-shibuya",
          tel: "03-5422-3522",
          pills: ["Walk-in", "Open 10:00–21:00", "Shibuya Crossing"],
          notes: "Browse Pokémon Center Shibuya on Shibuya PARCO 6F, then see Shibuya Crossing.",
          transit: "About a 5 min walk from Shibuya Station to Shibuya PARCO."
        },
        {
          time: "5:15–6:45 PM JST",
          sort: 17 * 60 + 15,
          title: "Casual walk-in dinner in Shibuya",
          venue: "Shibuya",
          area: "Shibuya",
          address: "Shibuya Station area, Shibuya-ku, Tokyo",
          maps: "Shibuya Station Tokyo",
          pills: ["Walk-in", "NO PORK"],
          notes: "Casual walk-in dinner in Shibuya, for example Kura Sushi Shibuya or Syabu-Yo Shibuya Ekimae. Show the No Pork card — especially at shabu-shabu.",
          transit: "Walk around Shibuya Station.",
          pay: "Pay at venue."
        },
        {
          time: "6:45–7:30 PM JST",
          sort: 18 * 60 + 45,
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
          transit: "From Shibuya: JR Yamanote Line to Ebisu → Hibiya Line to Hiroo, then walk ~7 min. Or taxi.",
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
      subtitle: "Tokyo → Yokosuka",
      stay: "Navy Lodge Yokosuka",
      events: [
        {
          time: "Morning / midday",
          sort: 10 * 60,
          title: "Check out New Sanno · Keikyu to Yokosuka",
          venue: "Yokosuka-Chuo Station",
          area: "Yokosuka",
          address: "Yokosuka-Chuo Station, Yokosuka, Kanagawa",
          maps: "Yokosuka-Chuo Station",
          pills: ["Overnight bag", "Military ID"],
          notes: "Pack an overnight bag. The New Sanno stay resumes Jan 1.",
          transit: "Hiroo → Shinagawa by taxi, or Hibiya Line → Ebisu → JR Yamanote → Shinagawa. Then Keikyu Main Line Limited Express to Yokosuka-Chuo (~45–50 min). Walk ~15 min or short taxi to Yokosuka Naval Base main gate."
        },
        {
          time: "4:00 PM JST",
          sort: 16 * 60,
          title: "Check in · Navy Lodge Yokosuka",
          venue: "Navy Lodge Yokosuka",
          area: "Yokosuka Naval Base",
          address: HOTELS.navy.address,
          addressJp: HOTELS.navy.addressJp,
          maps: HOTELS.navy.maps,
          web: HOTELS.navy.web,
          tel: HOTELS.navy.tel,
          pills: ["Standard Room w/ Kitchen", "2 adults & 2 kids", "$125.00 USD leisure", "No cash accepted"],
          notes: "Bring military ID. Check-in 4:00 PM JST, check-out 11:00 AM JST.",
          cancel: "Free cancel before 4:00 PM JST Dec 31.",
          pay: "No cash accepted · $125.00 USD leisure rate.",
          taxi: "navy",
          pii: "navy"
        },
        {
          time: "Evening",
          sort: 19 * 60,
          title: "New Year's Eve in Yokosuka",
          venue: "Dobuita Street & Verny Park",
          area: "Yokosuka",
          address: "Dobuita Street, Yokosuka, Kanagawa",
          maps: "Dobuita Street Yokosuka",
          pills: ["Hatsumode", "Midnight temple bell"],
          notes: "Walk Dobuita Street and Verny Park. Join midnight temple bells / Hatsumode if you want a local New Year start.",
          transit: "Short taxi or walk from the base gate area; keep military ID handy to re-enter."
        }
      ]
    },
    {
      id: "2027-01-01",
      dow: "Fri",
      short: "1",
      month: "Jan",
      title: "New Year's Day",
      subtitle: "Yokosuka → Toyosu & Roppongi",
      stay: "The New Sanno",
      events: [
        {
          time: "By 11:00 AM JST",
          sort: 10 * 60,
          title: "Check out Navy Lodge · back to Hiroo",
          venue: "The New Sanno",
          area: "Hiroo",
          address: HOTELS.sanno.address,
          addressJp: HOTELS.sanno.addressJp,
          maps: HOTELS.sanno.maps,
          web: HOTELS.sanno.web,
          pills: ["ANA power-bank rule starts today", "Front desk cashless"],
          notes: "Check out of Navy Lodge Yokosuka by 11:00 AM JST. Reconfirmed New Sanno arrival today. From Jan 1, 2027 JST, ANA carry-on power banks max out at 100Wh.",
          transit: "Keikyu Line Yokosuka-Chuo → Shinagawa, then taxi or JR Yamanote → Ebisu → Hibiya Line → Hiroo. Drop bags at The New Sanno.",
          taxi: "sanno"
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
          notes: "Wear shorts or rollable pants — some exhibits are knee-deep water. Barefoot areas; lockers on site.",
          transit: "Hibiya Line → Tsukiji / Shintomicho → Yurakucho Line → Toyosu. Or Yurikamome to Shin-Toyosu, 1 min walk. Taxi ~20 min.",
          pay: "Already paid.",
          tip: "Roll pants above the knee. Bring a small towel if you have one.",
          pii: "teamlab"
        },
        {
          time: "7:00 PM JST",
          sort: 19 * 60,
          title: "Karaoke Pasela Roppongi",
          venue: "Karaoke Pasela Roppongi",
          area: "Roppongi",
          address: "5-16-3 Roppongi, Minato-ku, Tokyo",
          maps: "Karaoke Pasela Roppongi 5-16-3 Roppongi",
          web: "https://www.pasela.co.jp/shop/roppongi/",
          pills: ["4 guests", "1-hr Standard room", "Pay at venue"],
          notes: "Private karaoke room. Food and drinks available; remind staff NO PORK.",
          transit: "1 stop on Hibiya Line (Hiroo → Roppongi) or 5 min taxi.",
          pay: "Pay at venue.",
          pii: "karaoke"
        }
      ]
    },
    {
      id: "2027-01-02",
      dow: "Sat",
      short: "2",
      month: "Jan",
      title: "Old Tokyo & Nishi-Azabu",
      subtitle: "Fukagawa Edo Museum & Gonpachi",
      stay: "The New Sanno",
      events: [
        {
          time: "9:30 AM – 5:00 PM JST",
          sort: 9 * 60 + 30,
          title: "Fukagawa Edo Museum",
          venue: "Fukagawa Edo Museum",
          area: "Shirakawa / Kiyosumi",
          address: "1-3-28 Shirakawa, Koto-ku, Tokyo",
          maps: "Fukagawa Edo Museum 1-3-28 Shirakawa Koto-ku",
          web: "https://www.kcf.or.jp/fukagawa/",
          pills: ["Walk-in", "New Year Special Opening", "Kids love this"],
          notes: "Life-size indoor Edo-period neighborhood. Easy win for ages 8 and 9.",
          transit: "Hibiya Line (Hiroo → Ningyocho) → Hanzomon Line → Kiyosumi-shirakawa (Exit A3, 3 min walk).",
          pay: "Pay at venue."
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
          pills: ["4 guests", "Seat-only", "Cashless", "NO PORK"],
          notes: "Show the No Pork card. Ask staff to confirm broth, tare, and toppings.",
          transit: "~10–12 min walk or 5 min taxi from The New Sanno.",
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
      title: "Asakusa Day",
      subtitle: "Samurai, ninja, Senso-ji, sumo",
      stay: "The New Sanno",
      events: [
        {
          time: "Morning",
          sort: 10 * 60,
          title: "Hiroo to Asakusa",
          venue: "Asakusa",
          area: "Taito",
          address: "Asakusa, Taito-ku, Tokyo",
          maps: "Asakusa Station Tokyo",
          pills: ["~35 min"],
          notes: "Head to Asakusa with time to spare before the noon museum slot.",
          transit: "Hibiya Line (Hiroo → Ueno) → Ginza Line (Ueno → Asakusa / Tawaramachi), ~35 min."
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
          pii: "samurai"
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
          notes: "Explore Senso-ji and Nakamise-dori between or after the reserved activities. Watch for pork in snacks.",
          transit: "~5 min walk from the Samurai Ninja Museum and Sumo Club."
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
          notes: "Main venue is about a 5 min walk from the Samurai Ninja Museum and Senso-ji.",
          pay: "Already paid.",
          pii: "sumo"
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
          tip: "Charge phones. Park food: confirm no pork broth or bacon toppings.",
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
          area: "Higashi-Komagata / Asakusa",
          address: "1-31-3 Higashi-Komagata, Sumida-ku, Tokyo",
          maps: "cafe capyba 1-31-3 Higashi-Komagata Sumida",
          web: "https://capyba.jp/",
          pills: ["4 guests", "¥9,200 paid at café"],
          notes: "Capybara café. Arrive on time.",
          transit: "From Hiroo: Hibiya Line → Ueno → Ginza Line → Asakusa, then walk across Azuma Bridge ~8 min. Or Toei Asakusa Line → Honjo-Azumabashi.",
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
          transit: "Toei Asakusa Line from Honjo-Azumabashi or Asakusa → Nihombashi Station (~15 min)."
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
          pills: ["4 guests", "Meal auto-charged", "NO PORK"],
          notes: "Meal auto-charged via TableCheck Pay. Show the No Pork card.",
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

  const CHECKS = [
    "Passports for all four travelers",
    "Military ID for The New Sanno and Navy Lodge Yokosuka",
    "ANA: 2 free checked bags per person, 50 lb / 23 kg each",
    "ANA from Jan 1, 2027 JST: carry-on power bank max 100Wh",
    "Suica or PASMO in Apple Wallet, plus a little cash",
    "teamLab: shorts or rollable pants for knee-deep water exhibits",
    "Cashless cards that work in Japan; New Sanno front desk is cashless",
    "Navy Lodge Yokosuka: no cash accepted",
    "No Pork card saved offline / screenshot",
    "Hotel taxi cards screenshotted",
    "Visit Japan Web completed before landing",
    "Tokyo Disney Resort App installed for Jan 4 tickets",
    "Phone chargers and a Japan plug adapter if needed",
    "Kids layers for late December / early January evenings"
  ];

  const state = {
    view: "today",
    dayId: null,
    unlocked: false,
    pii: null,
    pin: "",
    rate: Number(localStorage.getItem(STORE.rate) || 155)
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const main = $("#main");
  const overlay = $("#overlay");
  const toastEl = $("#toast");

  function mapsUrl(q) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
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

  function toast(msg) {
    toastEl.hidden = false;
    toastEl.textContent = msg;
    clearTimeout(toastEl._t);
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
      add("Confirmation", p.bookings.karaoke.confirmation);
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
    const actions = [];
    if (ev.maps) actions.push(`<a class="btn maps" href="${mapsUrl(ev.maps)}" target="_blank" rel="noopener noreferrer">Google Maps</a>`);
    if (ev.web) actions.push(`<a class="btn secondary" href="${escapeHtml(ev.web)}" target="_blank" rel="noopener noreferrer">Website</a>`);
    if (ev.tel) actions.push(`<a class="btn secondary" href="${telHref(ev.tel)}">Call ${escapeHtml(ev.tel)}</a>`);
    if (ev.taxi) actions.push(`<button type="button" class="btn secondary" data-taxi="${ev.taxi}">Taxi card</button>`);
    return `<article class="event${isNext ? " is-next" : ""}">
      <span class="event-time">${escapeHtml(ev.time)}</span>
      ${isNext ? `<span class="pill warn">Next up</span>` : ""}
      <h3>${escapeHtml(ev.title)}</h3>
      <p class="meta"><strong>${escapeHtml(ev.venue)}</strong> · ${escapeHtml(ev.area || "")}</p>
      ${ev.address ? `<p class="addr">${escapeHtml(ev.address)}</p>` : ""}
      ${ev.addressJp ? `<p class="addr jp">${formatJp(ev.addressJp)}</p>` : ""}
      ${ev.pills ? `<div class="pills">${ev.pills.map((p) => `<span class="pill">${escapeHtml(p)}</span>`).join("")}</div>` : ""}
      ${ev.notes ? `<p>${escapeHtml(ev.notes)}</p>` : ""}
      ${ev.transit ? `<div class="transit"><strong>Transit</strong>${escapeHtml(ev.transit)}</div>` : ""}
      ${ev.pay ? `<div class="tip"><strong>Payment</strong>${escapeHtml(ev.pay)}</div>` : ""}
      ${ev.cancel ? `<div class="cancel"><strong>Cancellation</strong>${escapeHtml(ev.cancel)}</div>` : ""}
      ${ev.tip ? `<div class="tip"><strong>Tip</strong>${escapeHtml(ev.tip)}</div>` : ""}
      <div class="actions">${actions.join("")}</div>
      ${piiBlock(ev.pii)}
    </article>`;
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
      <label>Rate (JPY per 1 USD)
        <input id="fxRate" type="number" min="1" step="0.1" value="${state.rate}">
      </label>
      <label>Yen
        <input id="fxJpy" type="number" inputmode="decimal" placeholder="e.g. 19800">
      </label>
      <label>US dollars
        <input id="fxUsd" type="number" inputmode="decimal" placeholder="e.g. 128">
      </label>
      <p class="muted">Default ~155 JPY/USD. Edit the rate if the airport or card rate differs.</p>
    </section>`;
  }

  function bindConverter() {
    const rateEl = $("#fxRate");
    const jpyEl = $("#fxJpy");
    const usdEl = $("#fxUsd");
    if (!rateEl) return;
    const rate = () => Math.max(0.01, Number(rateEl.value) || 155);
    rateEl.addEventListener("input", () => {
      state.rate = rate();
      localStorage.setItem(STORE.rate, String(state.rate));
      if (jpyEl.value) usdEl.value = (Number(jpyEl.value) / state.rate).toFixed(2);
      else if (usdEl.value) jpyEl.value = (Number(usdEl.value) * state.rate).toFixed(0);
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
      body = start.events.map((ev) => eventCard(ev, false)).join("");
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
      body = day.events.map((ev) => eventCard(ev, next && ev === next)).join("");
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
    </section>` + day.events.map((ev) => eventCard(ev, next && ev === next)).join("");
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
          <a class="btn maps" href="${mapsUrl(h.maps)}" target="_blank" rel="noopener noreferrer">Maps</a>
        </div>
      </article>`).join("");
    return `<section class="hero">
        <p class="kicker">Show to server / taxi</p>
        <h2>Big cards for Japan</h2>
        <p class="lede">Hold the phone out. Japanese first, English second, high contrast.</p>
      </section>
      <div class="show-grid">
        <article class="show-card pork">
          <p class="kicker">Dietary</p>
          <h2>No Pork</h2>
          <p class="big-jp jp">豚肉は<br>食べられません</p>
          <p class="big-en">No Pork — including pork broth / tonkotsu, bacon, ham, lard / <span class="nowrap">ラード</span></p>
          <p class="jp">豚骨スープ、ベーコン、<br>ハム、ラードも不可です。</p>
          <div class="actions">
            <button type="button" class="btn" data-pork>Show full screen</button>
          </div>
        </article>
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
      ${converterCard()}
      <section class="hub-block">
        <h2 class="section-title" style="margin-top:0">Transit cheatsheet</h2>
        <p><strong>Home base:</strong> Hiroo Station, Tokyo Metro Hibiya Line. The New Sanno is about a 7 min walk.</p>
        <p><strong>Narita Express N'EX:</strong> Narita ↔ Tokyo / Shinagawa, about 60 min. Useful Dec 30 morning and Jan 5 evening.</p>
        <p><strong>Keisei Skyliner:</strong> Narita ↔ Ueno, then Hibiya Line to Hiroo.</p>
        <p><strong>Keikyu Line:</strong> Shinagawa ↔ Yokosuka-Chuo, Limited Express about 45–50 min.</p>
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
    if (!state.unlocked || !state.pii) {
      main.innerHTML = `<section class="hero">
        <p class="kicker">Family vault</p>
        <h2>Names, phones, and confirmations</h2>
        <p class="lede">This public page keeps personal details encrypted. Unlock with the family passcode to copy tickets and booking links.</p>
        <button type="button" class="btn" data-unlock>Unlock PII</button>
      </section>`;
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
        <p class="lede">Tap Copy for confirmations, eTickets, and reservation links. Lock again from the header when you are done.</p>
      </section>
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
      ${block("Karaoke Pasela", [
        row("Confirmation", p.bookings.karaoke.confirmation),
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
  }

  function render() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === state.view);
    });
    $("#dayTabsWrap").hidden = !(state.view === "today" || state.view === "days");
    if (state.view === "today") renderToday();
    else if (state.view === "days") renderDays();
    else if (state.view === "cards") renderCards();
    else if (state.view === "hub") renderHub();
    else renderFamily();
    renderDayTabs();
  }

  function openPinPad() {
    state.pin = "";
    overlay.hidden = false;
    overlay.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="pinTitle">
      <p class="kicker">Family passcode</p>
      <h2 id="pinTitle">Unlock private details</h2>
      <p class="muted">Enter the 4-digit family passcode. It stays unlocked on this phone until you tap Lock.</p>
      <div class="pin-dots" id="pinDots"><i></i><i></i><i></i><i></i></div>
      <div class="pin-grid">
        ${[1,2,3,4,5,6,7,8,9].map((n) => `<button type="button" class="pin-key" data-pin="${n}">${n}</button>`).join("")}
        <button type="button" class="pin-key" data-pin="cancel">Close</button>
        <button type="button" class="pin-key" data-pin="0">0</button>
        <button type="button" class="pin-key" data-pin="del">⌫</button>
      </div>
    </div>`;
    paintPin();
  }

  function paintPin() {
    const dots = overlay.querySelectorAll("#pinDots i");
    dots.forEach((d, i) => d.classList.toggle("on", i < state.pin.length));
  }

  async function submitPin() {
    try {
      await unlockWithPasscode(state.pin);
      overlay.hidden = true;
      overlay.innerHTML = "";
      render();
      toast("Unlocked");
    } catch {
      const sheet = overlay.querySelector(".sheet");
      sheet.classList.remove("shake");
      void sheet.offsetWidth;
      sheet.classList.add("shake");
      state.pin = "";
      paintPin();
      toast("Try again");
    }
  }

  function openPorkCard() {
    overlay.hidden = false;
    overlay.innerHTML = `<div class="sheet fullscreen" role="dialog" aria-modal="true">
      <p class="kicker">Please read</p>
      <p class="big-jp jp">豚肉は<br>食べられません</p>
      <p class="big-en">No Pork</p>
      <p>Including pork broth / tonkotsu, bacon, ham, lard / <span class="nowrap">ラード</span></p>
      <p class="jp">豚骨スープ、ベーコン、<br>ハム、ラードも不可です。</p>
      <p>We cannot eat pork.</p>
      <div class="actions" style="justify-content:center;margin-top:24px">
        <button type="button" class="btn" data-close-overlay>Close</button>
      </div>
    </div>`;
  }

  function openTaxiCard(id) {
    const h = HOTELS[id];
    if (!h) return;
    overlay.hidden = false;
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
      const pork = e.target.closest("[data-pork]");
      if (pork) openPorkCard();
    });
    overlay.addEventListener("click", async (e) => {
      if (e.target === overlay || e.target.closest("[data-close-overlay]")) {
        overlay.hidden = true;
        overlay.innerHTML = "";
        return;
      }
      const key = e.target.closest("[data-pin]");
      if (!key) return;
      const val = key.dataset.pin;
      if (val === "cancel") {
        overlay.hidden = true;
        overlay.innerHTML = "";
        return;
      }
      if (val === "del") {
        state.pin = state.pin.slice(0, -1);
        paintPin();
        return;
      }
      if (state.pin.length < 4) state.pin += val;
      paintPin();
      if (state.pin.length === 4) await submitPin();
    });
  }

  async function init() {
    const savedTheme = localStorage.getItem(STORE.theme) || "light";
    applyTheme(savedTheme);
    bindGlobal();
    tickClocks();
    setInterval(tickClocks, 1000);
    await restoreUnlock();
    const phase = tripPhase();
    state.dayId = phase.kind === "during" ? phase.jst.iso : DAYS[0].id;
    render();
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  init();
})();
