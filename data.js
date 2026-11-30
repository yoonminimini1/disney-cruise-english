/* Cruise English — 8 travel situations, 40 real turns.
   Level: rusty-but-solid (TOEIC 900 once), goal = speaking reflex + natural spoken English. */

const SCENARIOS = [
  {
    id: "airport",
    no: 1,
    emoji: "🛫",
    title: "공항 체크인 & 입국",
    sub: "체크인 · 유모차 · 입국심사",
    tint: "#eaf1f9",
    accent: "#3f6f9e",
    items: [
      {
        crew: "Good afternoon. Where are you flying to today?",
        crewKo: "안녕하세요, 오늘 어디로 가시나요?",
        mission: "싱가포르행 3인 가족이라고 말하고, 부칠 짐이 있다고 해보세요.",
        models: [
          { label: "네이티브 표현", en: "We're flying to Singapore — two adults and a five-year-old.", ko: "싱가포르로 가요. 어른 둘에 다섯 살 아이 하나요." },
          { label: "한 마디 더", en: "Singapore, please. Three of us, and we've got two bags to check.", ko: "싱가포르요. 셋이고, 부칠 가방이 두 개 있어요." }
        ],
        tip: "\"Three people\"보다 \"two adults and a five-year-old\"가 훨씬 구체적이고 자연스러워요. 카운터에서 아이 나이를 먼저 말해두면 좌석·유모차 얘기가 빨라져요."
      },
      {
        crew: "Any bags to check, or just carry-on?",
        crewKo: "부치실 짐이 있나요, 아니면 기내 수하물만요?",
        mission: "유모차를 게이트까지 가져가고 싶다고 물어보세요. 싱가포르에서 어디서 찾는지도요.",
        models: [
          { label: "네이티브 표현", en: "Just the stroller, if we can gate-check it. Do we pick it up at the gate in Singapore?", ko: "유모차만요, 게이트까지 가져갈 수 있다면요. 싱가포르에서 게이트에서 찾나요?" },
          { label: "한 마디 더", en: "We'd rather keep the stroller with us — can you gate-check it?", ko: "유모차는 저희가 가지고 가고 싶어요. 게이트로 부칠 수 있나요?" }
        ],
        tip: "유모차를 게이트까지 들고 가는 건 \"gate-check\"라고 해요. \"bring it to the plane\"이라고 하면 알아듣긴 하지만 원어민은 이 한 단어로 끝내요."
      },
      {
        crew: "Would you like seats together?",
        crewKo: "좌석을 붙여 드릴까요?",
        mission: "셋이 붙어 앉고 싶고, 가능하면 창가 쪽이면 좋겠다고 해보세요.",
        models: [
          { label: "네이티브 표현", en: "Yes, please — we'd like to sit together, ideally by the window.", ko: "네, 셋이 붙어 앉으면 좋겠어요. 가능하면 창가 자리로요." },
          { label: "한 마디 더", en: "If there's any way to keep the three of us together, that'd be great — window seats if you have them.", ko: "셋을 붙여 앉힐 방법이 있다면 좋겠어요. 창가석이 있으면 더 좋고요." }
        ],
        tip: "\"If there's any way to ~\"는 부탁을 아주 부드럽게 만드는 구어 패턴이에요. 카운터·호텔 어디서나 써먹을 수 있어요."
      },
      {
        crew: "What's the purpose of your visit?",
        crewKo: "방문 목적이 무엇인가요?",
        mission: "크루즈 타러 온 관광이라고, 5일 머문다고 말해보세요.",
        models: [
          { label: "네이티브 표현", en: "We're here on holiday — we're taking a cruise, and we're staying five days.", ko: "관광으로 왔어요. 크루즈를 타고, 5일 머물러요." },
          { label: "한 마디 더", en: "Tourism. We're boarding a Disney cruise and flying back on the 12th.", ko: "관광이요. 디즈니 크루즈를 타고 12일에 돌아가요." }
        ],
        tip: "입국심사에서 \"sightseeing\"보다 \"on holiday\"나 \"tourism\"이 훨씬 자연스러워요. 돌아가는 날짜를 붙이면 더 믿음직하게 들려요."
      },
      {
        crew: "Do you have any connecting flights?",
        crewKo: "환승 편이 있으신가요?",
        mission: "환승 없이 바로 크루즈 터미널로 간다고, 택시를 어디서 타는지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "No, we're going straight to the cruise terminal — where do we grab a taxi?", ko: "아니요, 바로 크루즈 터미널로 가요. 택시는 어디서 잡나요?" },
          { label: "한 마디 더", en: "It's a direct flight. Could you point us to the taxi stand, or is Grab easier from here?", ko: "직항이에요. 택시 승강장이 어디인지 알려주실 수 있나요? 아니면 여기선 그랩이 더 편할까요?" }
        ],
        tip: "\"grab a taxi\"는 '택시를 잡다'라는 자연스러운 구어예요. 싱가포르에선 앱 이름 Grab과 헷갈리니 \"Grab the app\"과 구분해서 쓰면 좋아요."
      }
    ]
  },
  {
    id: "grab",
    no: 2,
    emoji: "🚕",
    title: "그랩 · 택시 & 이동",
    sub: "픽업 · 짐 · 목적지 · 결제",
    tint: "#e8f4f1",
    accent: "#2f8477",
    items: [
      {
        crew: "Hi, I'm outside Terminal 3. Where exactly are you?",
        crewKo: "안녕하세요, 3터미널 밖에 있는데 정확히 어디세요?",
        mission: "3터미널 5번 출구에 유모차와 함께 있다고 말해보세요.",
        models: [
          { label: "네이티브 표현", en: "We're at Terminal 3, exit 5 — I've got a stroller with me, so we'll be a minute.", ko: "3터미널 5번 출구예요. 유모차가 있어서 조금 걸릴 거예요." },
          { label: "한 마디 더", en: "Just outside door 5 by the taxi stand. Look for a woman with a stroller.", ko: "택시 승강장 옆 5번 문 밖이에요. 유모차 끄는 여자분을 찾으세요." }
        ],
        tip: "\"We'll be a minute\"은 '금방 갈게요'라는 뜻으로, 사과 대신 자연스럽게 시간을 버는 표현이에요."
      },
      {
        crew: "Do you have a lot of luggage?",
        crewKo: "짐이 많으신가요?",
        mission: "큰 캐리어 두 개와 유모차가 있는데 트렁크에 들어가겠냐고 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "Two big suitcases and a stroller — will that fit in the trunk?", ko: "큰 캐리어 두 개에 유모차요. 트렁크에 들어갈까요?" },
          { label: "한 마디 더", en: "We've got two large cases plus the stroller. Is there room, or should we order a bigger car?", ko: "큰 가방 두 개에 유모차까지 있어요. 자리가 될까요, 아니면 더 큰 차를 불러야 할까요?" }
        ],
        tip: "\"Will that fit?\"은 짐이나 좌석이 들어가는지 물을 때 가장 짧고 확실한 표현이에요."
      },
      {
        crew: "Where to?",
        crewKo: "어디로 모실까요?",
        mission: "마리나베이 샌즈로 가달라고 하고, 교통 상황 포함해 30분쯤 걸리는지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "Marina Bay Sands, please. About thirty minutes, right?", ko: "마리나베이 샌즈로 가주세요. 30분쯤 걸리죠?" },
          { label: "한 마디 더", en: "Could you take us to Marina Bay Sands? And roughly how long will it take with traffic?", ko: "마리나베이 샌즈로 가주시겠어요? 교통 상황 포함해서 대략 얼마나 걸릴까요?" }
        ],
        tip: "\"Is it far?\"보다 \"How long will it take with traffic?\"이 훨씬 실용적이에요. 기사님이 시간을 바로 알려줘요."
      },
      {
        crew: "Cash or card?",
        crewKo: "현금이세요, 카드세요?",
        mission: "카드로 결제하고 싶고, 앱에 카드가 등록돼 있다고 말해보세요.",
        models: [
          { label: "네이티브 표현", en: "Card, please — it's already set up in the app.", ko: "카드로요. 앱에 이미 등록돼 있어요." },
          { label: "한 마디 더", en: "I've got a card on the app. Do I just leave it, or do you need me to confirm?", ko: "앱에 카드가 있어요. 그냥 두면 되나요, 아니면 제가 확인해야 하나요?" }
        ],
        tip: "\"It's set up in the app\"은 앱에 결제 수단이 등록돼 있다는 뜻으로, 그랩·우버에서 그대로 쓰는 말이에요."
      },
      {
        crew: "Does she need a child seat?",
        crewKo: "아이 카시트가 필요한가요?",
        mission: "다섯 살이라 카시트 없이도 된다고, 짧은 거리라고 말해보세요. 규정이 궁금하다고도요.",
        models: [
          { label: "네이티브 표현", en: "She's five, so we're fine without one — it's a short ride.", ko: "다섯 살이라 없어도 괜찮아요. 짧게 가니까요." },
          { label: "한 마디 더", en: "We don't have a car seat with us. Is it okay for a short trip, or is one required by law?", ko: "카시트를 안 가져왔어요. 짧은 거리면 괜찮을까요, 아니면 법적으로 필요한가요?" }
        ],
        tip: "\"by law\"를 붙이면 '규정상 어때요?'라는 뉘앙스가 살아요. 아이와 탈 때 한 번은 물어볼 만한 질문이에요."
      }
    ]
  },
  {
    id: "hotel",
    no: 3,
    emoji: "🏨",
    title: "호텔 체크인 & 짐 보관",
    sub: "체크인 · 얼리체크인 · 레이트체크아웃",
    tint: "#f6efe4",
    accent: "#a2763a",
    items: [
      {
        crew: "Welcome. Do you have a reservation?",
        crewKo: "어서 오세요. 예약하셨나요?",
        mission: "예약했고, 김윤민 이름으로 3인 가족이라고 말해보세요.",
        models: [
          { label: "네이티브 표현", en: "Yes, under Kim — for three, two adults and a child.", ko: "네, 김으로 예약했어요. 셋이고 어른 둘에 아이 하나요." },
          { label: "한 마디 더", en: "We do — it should be under Yunmin Kim. Two adults and our daughter.", ko: "네, 윤민 김으로 되어 있을 거예요. 어른 둘과 딸이요." }
        ],
        tip: "호텔에서는 성만 말하는 게 관례예요. \"Under Kim\" 두 단어면 충분해요."
      },
      {
        crew: "Check-in is at 3 p.m., I'm afraid.",
        crewKo: "죄송하지만 체크인은 오후 3시입니다.",
        mission: "일찍 체크인이 가능한지 물어보고, 안 되면 짐만 맡길 수 있는지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "Is there any chance of an early check-in? If not, could you hold our bags?", ko: "혹시 얼리 체크인이 가능할까요? 안 되면 짐을 맡아주실 수 있나요?" },
          { label: "한 마디 더", en: "No worries — could we leave our luggage here and come back at three?", ko: "괜찮아요. 짐을 여기 두고 3시에 다시 오면 될까요?" }
        ],
        tip: "\"Is there any chance of ~?\"는 \"Can I ~?\"보다 훨씬 부드러운 부탁이에요. 거절당해도 어색하지 않아요."
      },
      {
        crew: "Certainly. How many bags?",
        crewKo: "네. 짐이 몇 개인가요?",
        mission: "캐리어 두 개와 유모차, 저녁 6시쯤 찾겠다고 말해보세요. 요금이 있는지도요.",
        models: [
          { label: "네이티브 표현", en: "Two suitcases and a stroller — we'll pick them up around six.", ko: "캐리어 두 개와 유모차요. 6시쯤 찾을게요." },
          { label: "한 마디 더", en: "Three pieces, including the stroller. We'll be back by six — is there a charge?", ko: "유모차 포함 세 개요. 6시까지 돌아올게요. 요금이 있나요?" }
        ],
        tip: "짐 개수를 셀 때 호텔식 표현은 \"pieces\"예요. \"three pieces\"가 \"three bags\"보다 자연스러워요."
      },
      {
        crew: "Is there anything else you need?",
        crewKo: "더 필요한 게 있으신가요?",
        mission: "아이가 있어서 조용한 방이 좋겠고, 가능하면 침대 하나 더 달라고 해보세요.",
        models: [
          { label: "네이티브 표현", en: "We're travelling with a five-year-old — a quiet room would be great, and an extra bed if possible.", ko: "다섯 살 아이와 함께 여행 중이라 조용한 방이면 좋겠어요. 가능하면 침대 하나 더요." },
          { label: "한 마디 더", en: "If you have anything away from the elevator, that'd be perfect. And could we get an extra blanket?", ko: "엘리베이터에서 떨어진 방이 있으면 완벽할 것 같아요. 여분 담요도 하나 주실 수 있나요?" }
        ],
        tip: "\"away from the elevator\"처럼 디테일을 붙이면 원어민이 실제로 말하는 느낌이 나요."
      },
      {
        crew: "How can I help you this morning?",
        crewKo: "오늘 아침엔 무엇을 도와드릴까요?",
        mission: "크루즈에서 돌아온 뒤 늦게 체크아웃하고 싶다고, 안 되면 짐을 맡기겠다고 말해보세요.",
        models: [
          { label: "네이티브 표현", en: "We're back from the cruise — could we get a late checkout today?", ko: "크루즈에서 돌아왔어요. 오늘 늦게 체크아웃할 수 있을까요?" },
          { label: "한 마디 더", en: "Our cruise gets back this afternoon. Is a 2 p.m. checkout possible, or should we just store our bags?", ko: "크루즈가 오늘 오후에 돌아와요. 2시 체크아웃이 가능할까요, 아니면 짐만 맡기는 게 나을까요?" }
        ],
        tip: "시간을 구체적으로 넣어 물으면 답이 빨라요. \"Is a 2 p.m. checkout possible?\""
      }
    ]
  },
  {
    id: "cruise",
    no: 4,
    emoji: "🛳️",
    title: "크루즈 승선 & 키즈클럽",
    sub: "터미널 · 오셔니어 클럽 · 객실",
    tint: "#e9edf6",
    accent: "#33507e",
    items: [
      {
        crew: "Good morning! Welcome aboard. May I see your travel documents?",
        crewKo: "안녕하세요! 승선을 환영합니다. 여행 서류를 볼 수 있을까요?",
        mission: "여권 세 개와 승선권을 건네고, 3시 승선 슬롯이라고 말해보세요.",
        models: [
          { label: "네이티브 표현", en: "Here you go — three passports and our boarding passes. We're on the 3 p.m. slot.", ko: "여기요, 여권 세 개와 승선권이에요. 3시 승선 시간대예요." },
          { label: "한 마디 더", en: "Of course. Three passports, and our boarding passes are on the app. We're checking in for the 3 p.m. boarding.", ko: "물론이죠. 여권 세 개이고 승선권은 앱에 있어요. 3시 승선으로 체크인하러 왔어요." }
        ],
        tip: "예약 시간대를 말할 때 \"slot\"이 딱 맞는 단어예요. \"time\"보다 터미널에서 쓰는 말이에요."
      },
      {
        crew: "Are you signing your daughter up for Disney's Oceaneer Club?",
        crewKo: "따님을 디즈니 오셔니어 클럽에 등록하실 건가요?",
        mission: "네, 등록하고 싶고 다섯 살인데 괜찮은지, 어디서 등록하는지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "Yes, we'd love to — she's five. Is that old enough?", ko: "네, 하고 싶어요. 다섯 살인데 괜찮을까요?" },
          { label: "한 마디 더", en: "We are. Is five okay for the club, and do we register here or on the app?", ko: "등록할게요. 다섯 살도 되나요? 등록은 여기서 하나요, 앱에서 하나요?" }
        ],
        tip: "\"Is that old enough?\"는 나이 제한을 확인할 때 짧고 자연스러운 질문이에요."
      },
      {
        crew: "She'll get a band so we can reach you if she needs you.",
        crewKo: "필요할 때 연락드릴 수 있게 밴드를 드릴 거예요.",
        mission: "밴드가 배 전체에서 되는지, 아이 위치도 알 수 있는지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "Does the band work all over the ship? And can you see where she is with it?", ko: "밴드가 배 전체에서 되나요? 그리고 밴드로 아이 위치도 알 수 있나요?" },
          { label: "한 마디 더", en: "Good to know — so if she needs us, you'd call the band? Can we track her location too?", ko: "알려주셔서 고마워요. 아이가 저희를 찾으면 밴드로 연락하시는 거죠? 위치 추적도 되나요?" }
        ],
        tip: "\"Good to know\"는 '알려줘서 고마워요' 느낌의 짧은 리액션이에요. 대화를 자연스럽게 이어줘요."
      },
      {
        crew: "Here's your key card. Stateroom 8520.",
        crewKo: "키 카드입니다. 8520호입니다.",
        mission: "생수와 베개 하나를 객실로 보내달라고 부탁해보세요.",
        models: [
          { label: "네이티브 표현", en: "Thanks. Could we get some bottled water sent up, and one extra pillow?", ko: "고마워요. 생수를 객실로 보내주시고, 베개 하나 더 주실 수 있나요?" },
          { label: "한 마디 더", en: "Perfect, thank you. Would you mind sending up four bottles of water and an extra pillow to 8520?", ko: "완벽해요, 고마워요. 8520호로 생수 네 병이랑 베개 하나 더 올려주실 수 있나요?" }
        ],
        tip: "\"send up\"은 호텔·배에서 '객실로 올려 보내다'라는 자연스러운 동사구예요."
      },
      {
        crew: "The safety drill is at 4:15. Any questions?",
        crewKo: "안전 훈련은 4시 15분입니다. 질문 있으세요?",
        mission: "안전 훈련장이 어디인지, 와이파이 패키지가 필요한지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "Where do we go for the drill? And is there a Wi-Fi package on board?", ko: "훈련은 어디로 가면 되나요? 배 안에 와이파이 패키지가 있나요?" },
          { label: "한 마디 더", en: "Got it — which station are we assigned to? Also, do we need a Wi-Fi package, or is there free Wi-Fi?", ko: "알겠습니다. 저희가 배정된 집합 장소가 어디죠? 그리고 와이파이 패키지가 필요한가요, 무료 와이파이가 있나요?" }
        ],
        tip: "\"Which station are we assigned to?\"는 크루즈에서 실제로 쓰는 말이에요. station은 비상 집합 장소를 뜻해요."
      }
    ]
  },
  {
    id: "dining",
    no: 5,
    emoji: "🍽️",
    title: "식당 · 다이닝 & 아이 식사",
    sub: "주문 · 알레르기 · 잘라주기 · 계산",
    tint: "#fbece7",
    accent: "#b3563c",
    items: [
      {
        crew: "Good evening — how many in your party?",
        crewKo: "안녕하세요, 몇 분이세요?",
        mission: "셋이라고 하고, 하이체어와 아이용 뚜껑 컵을 부탁해보세요.",
        models: [
          { label: "네이티브 표현", en: "Three, please — and could we get a high chair and a kids' cup?", ko: "셋이요. 하이체어랑 아이용 컵도 주실 수 있나요?" },
          { label: "한 마디 더", en: "Table for three. A high chair would be great, and do you have cups with lids for kids?", ko: "셋 자리요. 하이체어가 있으면 좋겠고, 아이용 뚜껑 컵도 있나요?" }
        ],
        tip: "\"a kids' cup\"처럼 명사 앞에 kids'를 붙이면 메뉴판에 없는 것도 바로 통해요. lids(뚜껑)까지 말하면 더 정확해요."
      },
      {
        crew: "Is she having the kids' menu?",
        crewKo: "따님은 키즈 메뉴로 하시나요?",
        mission: "키즈 메뉴로 주는데, 아이가 먹을 거라 맵지 않게 해달라고 자연스럽게 말해보세요.",
        models: [
          { label: "네이티브 표현", en: "Yes — could you make it mild for her? She's not big on spicy food.", ko: "네. 아이 먹을 거라 순하게 해주실 수 있나요? 매운 걸 별로 안 좋아해요." },
          { label: "한 마디 더", en: "She'll have the kids' menu, but could you go easy on the spice? She's five.", ko: "키즈 메뉴로 할 건데, 맵기를 좀 줄여주실 수 있나요? 다섯 살이에요." }
        ],
        tip: "\"Not spicy, please\"보다 \"Could you make it mild for her?\"가 훨씬 자연스러워요. \"go easy on the spice\"도 원어민이 자주 쓰는 말이에요."
      },
      {
        crew: "Any allergies I should know about?",
        crewKo: "알레르기가 있으신가요?",
        mission: "견과류 알레르기가 있는데 이 음식에 들어갔는지 확인해 달라고, 다섯 살이라고 말해보세요.",
        models: [
          { label: "네이티브 표현", en: "Does this have any nuts in it? She's five and has a nut allergy.", ko: "이거에 견과류가 들어있나요? 다섯 살이고 견과류 알레르기가 있어요." },
          { label: "한 마디 더", en: "Could you double-check with the kitchen? She's allergic to nuts — even a little is a problem.", ko: "주방에 한 번 더 확인해 주실 수 있나요? 견과류 알레르기가 있어서 조금만 있어도 안 돼요." }
        ],
        tip: "\"even a little is a problem\"을 붙이면 심각도를 정확히 전달할 수 있어요. 알레르기 얘기엔 이 한 문장이 꼭 필요해요."
      },
      {
        crew: "Is everything okay?",
        crewKo: "음식은 괜찮으신가요?",
        mission: "음식은 좋다고 하고, 아이 음식을 잘라달라고, 물 한 잔도 부탁해보세요.",
        models: [
          { label: "네이티브 표현", en: "Everything's great — could you cut this up for her? And a glass of water, please.", ko: "다 좋아요. 이거 아이 먹게 잘라주실 수 있나요? 물 한 잔도요." },
          { label: "한 마디 더", en: "It's lovely, thank you. Would you mind cutting her food into small pieces? She's still getting the hang of a knife.", ko: "아주 맛있어요, 고마워요. 아이 음식을 잘게 잘라주실 수 있나요? 아직 칼 쓰는 게 서툴러서요." }
        ],
        tip: "\"cut this up\"이 '잘라주다'의 구어예요. \"getting the hang of ~\"은 '~에 익숙해지는 중'이라는 자연스러운 표현이에요."
      },
      {
        crew: "Can I get you anything else?",
        crewKo: "더 필요한 거 있으세요?",
        mission: "다 됐다고 하고 계산서를 달라고, 봉사료가 포함됐는지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "We're all set — could we get the bill? Is service included?", ko: "다 됐어요. 계산서 주실 수 있나요? 봉사료가 포함인가요?" },
          { label: "한 마디 더", en: "That's everything, thanks. Could we have the check? And is the service charge already on there?", ko: "그게 다예요, 고마워요. 계산서 주시겠어요? 봉사료가 이미 포함돼 있나요?" }
        ],
        tip: "미국식은 \"check\", 영국·싱가포르식은 \"bill\"이에요. 싱가포르에선 둘 다 통해요."
      }
    ]
  },
  {
    id: "characters",
    no: 6,
    emoji: "🎀",
    title: "캐릭터 그리팅 & 쇼",
    sub: "사진 · 대기시간 · 공주 부티크",
    tint: "#f8ebf2",
    accent: "#a8527f",
    items: [
      {
        crew: "Would you like a photo with the princess?",
        crewKo: "공주님과 사진 찍으시겠어요?",
        mission: "셋이서 같이 찍고 싶다고, 우리 폰으로 찍어달라고 부탁해보세요.",
        models: [
          { label: "네이티브 표현", en: "We'd love one — would you mind taking it on our phone?", ko: "좋아요. 저희 폰으로 찍어주실 수 있나요?" },
          { label: "한 마디 더", en: "Yes, please! Could you get all three of us, with the castle behind us?", ko: "네, 좋아요! 성을 배경으로 셋 다 나오게 찍어주실 수 있나요?" }
        ],
        tip: "\"Would you mind taking it on our phone?\"은 사진 부탁의 정석이에요. \"Take a picture\"보다 훨씬 부드러워요."
      },
      {
        crew: "Just so you know, the line is about 40 minutes.",
        crewKo: "미리 말씀드리면 대기 줄이 40분 정도예요.",
        mission: "아이한테는 너무 길다며, 오늘 나중에 덜 붐비는 시간이 있는지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "That's a bit long for her — is there a quieter time later today?", ko: "아이한테는 좀 길어요. 오늘 나중에 덜 붐비는 시간이 있나요?" },
          { label: "한 마디 더", en: "Forty minutes might be too much for a five-year-old. Would first thing tomorrow be shorter?", ko: "다섯 살에겐 40분이 너무 길 것 같아요. 내일 아침 일찍이 더 짧을까요?" }
        ],
        tip: "\"a quieter time\"은 '덜 붐비는 시간'이라는 세련된 표현이에요. \"not busy time\"보다 훨씬 자연스러워요."
      },
      {
        crew: "Are you here for the 6 p.m. show?",
        crewKo: "6시 공연 보러 오셨나요?",
        mission: "예약했다고 말하고, 자리가 지정인지 선착순인지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "Yes, we're booked for tonight. Are the seats assigned, or is it first come, first served?", ko: "네, 오늘 밤으로 예약했어요. 자리가 지정인가요, 선착순인가요?" },
          { label: "한 마디 더", en: "We did — do we need to show anything at the door, or just find seats?", ko: "네. 입구에서 뭘 보여줘야 하나요, 아니면 그냥 앉으면 되나요?" }
        ],
        tip: "\"first come, first served\"는 선착순이라는 뜻으로, 공연·레스토랑 어디서나 쓰여요."
      },
      {
        crew: "Welcome to Bibbidi Bobbidi Boutique!",
        crewKo: "비비디 바비디 부티크에 오신 걸 환영해요!",
        mission: "오늘 오후에 다섯 살 아이 예약이 가능한지, 가장 빠른 시간이 언제인지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "Do you have anything this afternoon for a five-year-old?", ko: "오늘 오후에 다섯 살 아이로 가능한 시간이 있나요?" },
          { label: "한 마디 더", en: "We'd love to book her in — what's the earliest you have today?", ko: "아이 예약을 잡고 싶어요. 오늘 가장 빠른 시간이 언제인가요?" }
        ],
        tip: "\"book her in\"은 '아이 예약을 잡다'라는 구어예요. \"make a reservation\"보다 훨씬 가벼워요."
      },
      {
        crew: "Mickey will be coming around to the tables soon.",
        crewKo: "곧 미키가 테이블로 인사하러 올 거예요.",
        mission: "자리에 앉아 있으면 되는지, 언제쯤 오는지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "Should we just stay at the table, then? Roughly when does he come by?", ko: "그럼 자리에 앉아 있으면 되나요? 대략 언제쯤 오나요?" },
          { label: "한 마디 더", en: "Perfect — we'll stay put. Is there a way to know when he's close so she's ready?", ko: "좋아요, 자리에 있을게요. 가까이 오면 알 수 있는 방법이 있을까요? 아이가 준비할 수 있게요." }
        ],
        tip: "\"stay put\"은 '그 자리에 있기', \"come by\"는 '들르다'라는 자연스러운 구어예요."
      }
    ]
  },
  {
    id: "shopping",
    no: 7,
    emoji: "🛍️",
    title: "쇼핑 · 면세 & 교환",
    sub: "사이즈 · 교환 · 택스리펀 · 결제",
    tint: "#eeeaf7",
    accent: "#655ba0",
    items: [
      {
        crew: "Can I help you find something?",
        crewKo: "뭘 찾으시는지 도와드릴까요?",
        mission: "이 옷을 더 작은 사이즈로 찾고 있다고 말해보세요.",
        models: [
          { label: "네이티브 표현", en: "Do you have this in a smaller size?", ko: "이거 더 작은 사이즈 있나요?" },
          { label: "한 마디 더", en: "I'm after this in a smaller size — do you have it one down?", ko: "이걸 작은 사이즈로 찾고 있어요. 한 사이즈 아래로 있나요?" }
        ],
        tip: "\"I'm after ~\"는 '~를 찾고 있어요'라는 뜻으로, 영국·호주·싱가포르에서 아주 흔해요."
      },
      {
        crew: "Do you have a receipt?",
        crewKo: "영수증 있으신가요?",
        mission: "어제 샀고 영수증이 있다고, 작은 사이즈로 교환할 수 있는지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "I bought it yesterday — here's the receipt. Can I swap it for a smaller size?", ko: "어제 샀어요. 영수증 여기 있어요. 작은 사이즈로 교환할 수 있나요?" },
          { label: "한 마디 더", en: "I've got the receipt. Could I exchange it, and does that affect the tax refund?", ko: "영수증 있어요. 교환할 수 있을까요? 택스리펀에는 영향이 있나요?" }
        ],
        tip: "교환할 때 \"swap\"이 가장 구어적이에요. \"exchange\"는 좀 더 격식 있는 느낌이에요."
      },
      {
        crew: "Are you a Singapore resident?",
        crewKo: "싱가포르 거주자이신가요?",
        mission: "아니고 내일 출국한다고, 택스리펀을 공항에서 받을 수 있는지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "No, we're flying home tomorrow — can we claim the tax refund at the airport?", ko: "아니요, 내일 돌아가요. 공항에서 택스리펀 받을 수 있나요?" },
          { label: "한 마디 더", en: "We're tourists, heading back tomorrow. Is this receipt enough for the GST refund?", ko: "관광객이고 내일 돌아가요. 이 영수증으로 GST 환급이 되나요?" }
        ],
        tip: "택스리펀은 동사로 \"claim the tax refund\"라고 해요. 싱가포르는 GST refund라고 부르면 정확해요."
      },
      {
        crew: "How would you like to pay?",
        crewKo: "어떻게 결제하시겠어요?",
        mission: "카드로 결제하고, 탭이 되는지, 원화로도 결제할 수 있는지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "Card, please — can I just tap?", ko: "카드로요. 그냥 대면 되나요?" },
          { label: "한 마디 더", en: "Card's fine. Do you take contactless, and can I pay in Korean won?", ko: "카드로 할게요. 비접촉 결제 되나요? 원화로 결제할 수 있나요?" }
        ],
        tip: "카드 단말기에 대는 건 \"tap\" 한 단어로 충분해요. \"contactless\"는 단말기 표시에 쓰인 말이에요."
      },
      {
        crew: "Anything else?",
        crewKo: "더 필요하신 건 없으세요?",
        mission: "이게 면세인지, 액체류를 기내에 들고 탈 수 있는지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "Is this duty-free? We've still got a flight home.", ko: "이거 면세인가요? 아직 집으로 가는 비행기가 남아 있어서요." },
          { label: "한 마디 더", en: "One more thing — can we carry liquids like this through security, or should it go in the checked bag?", ko: "하나만 더요. 이런 액체류를 보안 검색에 들고 갈 수 있나요, 아니면 부치는 가방에 넣어야 하나요?" }
        ],
        tip: "\"One more thing —\"으로 시작하면 질문 하나를 자연스럽게 더 붙일 수 있어요."
      }
    ]
  },
  {
    id: "pharmacy",
    no: 8,
    emoji: "💊",
    title: "약국 · 병원 & 배멀미",
    sub: "아이 해열 · 멀미 · 메디컬 센터",
    tint: "#e7f3ee",
    accent: "#2f7f6a",
    items: [
      {
        crew: "Hi, how can I help you?",
        crewKo: "안녕하세요, 무엇을 도와드릴까요?",
        mission: "다섯 살 아이가 열이 난다고, 아이용 해열제를 추천해 달라고 해보세요.",
        models: [
          { label: "네이티브 표현", en: "My daughter's got a fever — could you recommend something for a five-year-old?", ko: "딸이 열이 나요. 다섯 살 아이한테 쓸 걸 추천해 주시겠어요?" },
          { label: "한 마디 더", en: "She's had a fever since last night. What would you suggest for a child her age?", ko: "어젯밤부터 열이 있어요. 이 나이 아이한테는 뭘 권하시겠어요?" }
        ],
        tip: "\"What would you suggest?\"가 \"What do you recommend?\"보다 부드러워요. 약국·매장에서 그대로 쓰기 좋아요."
      },
      {
        crew: "This one's for children. One teaspoon twice a day.",
        crewKo: "이건 아이용이에요. 하루 두 번 한 티스푼이요.",
        mission: "18킬로그램인데 얼마나, 하루 몇 번인지, 빈속에 먹어도 되는지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "She's about 18 kilos — how much and how often?", ko: "18킬로 정도예요. 얼마나, 하루 몇 번 먹이나요?" },
          { label: "한 마디 더", en: "How many milliliters for an 18-kilo child, and can she take it on an empty stomach?", ko: "18킬로 아이면 몇 밀리리터인가요? 빈속에 먹어도 되나요?" }
        ],
        tip: "\"on an empty stomach\"은 '빈속에'라는 뜻이에요. 아이 약 물을 때 꼭 필요한 표현이에요."
      },
      {
        crew: "Are you feeling all right?",
        crewKo: "괜찮으세요?",
        mission: "배멀미가 난다고, 약이 필요한데 아이한테도 괜찮은지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "I'm feeling seasick — do you have anything for it?", ko: "배멀미가 나요. 먹을 약이 있나요?" },
          { label: "한 마디 더", en: "The motion's getting to me. Is there something I can take that's also okay around kids?", ko: "배 움직임 때문에 힘들어요. 아이 옆에서도 괜찮은 약이 있을까요?" }
        ],
        tip: "\"The motion's getting to me\"는 배멀미를 원어민답게 말하는 방식이에요."
      },
      {
        crew: "The medical center is on Deck 2.",
        crewKo: "메디컬 센터는 2층 갑판에 있어요.",
        mission: "지금 열려 있는지, 예약이 필요한지 물어보세요.",
        models: [
          { label: "네이티브 표현", en: "Is it open now? Do we need an appointment?", ko: "지금 열었나요? 예약이 필요한가요?" },
          { label: "한 마디 더", en: "Thanks — can we just walk in, or should we call ahead?", ko: "고마워요. 그냥 가도 되나요, 아니면 미리 전화해야 하나요?" }
        ],
        tip: "\"walk in\"은 예약 없이 방문한다는 뜻이에요. \"call ahead\"는 미리 연락한다는 뜻이고요."
      },
      {
        crew: "What seems to be the problem?",
        crewKo: "어디가 불편하신가요?",
        mission: "아이가 아침부터 토했고 배가 아프다고, 탈수될까 걱정된다고 말해보세요.",
        models: [
          { label: "네이티브 표현", en: "She's been throwing up since this morning, and I'm worried she's getting dehydrated.", ko: "아침부터 계속 토했어요. 탈수될까 봐 걱정돼요." },
          { label: "한 마디 더", en: "She's vomited twice and has a stomachache. Could someone take a look — I'd rather not wait.", ko: "두 번 토했고 배가 아프대요. 누가 좀 봐줄 수 있나요? 기다리긴 싫어요." }
        ],
        tip: "\"I'd rather not wait\"는 정중하지만 단호한 요청이에요. 아이가 아플 때는 이 정도는 말해야 해요."
      }
    ]
  }
];

const ALL_ITEMS = [];
SCENARIOS.forEach((s, si) => {
  s.items.forEach((it, ii) => {
    ALL_ITEMS.push(Object.assign({}, it, { key: s.id + ":" + ii, sIdx: si, iIdx: ii, scenario: s }));
  });
});
