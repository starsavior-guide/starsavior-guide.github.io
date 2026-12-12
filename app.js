(() => {
  const core = document.createElement("script");
  const cacheKey = window.__SITE_CACHE_KEY__ || Date.now().toString(36);
  core.src = `./app-core.js?v=${encodeURIComponent(cacheKey)}`;
  core.async = false;

  core.addEventListener("load", () => {
    I18N_DATA.subtitles.en["버터플라이 드림"] = "Butterfly Dream";
    I18N_DATA.subtitles.ja["버터플라이 드림"] = "バタフライ・ドリーム";
    Object.assign(I18N_DATA.ui.en, {
      "※ 프로페서M을 딜러로 편성할 때는 아세라와 함께 사용하지 않는 것을 권장합니다. 협공이 중복되어 아세라의 협공이 발동되지 않아 매우 비효율적입니다.": "※ When using Professor M as a damage dealer, we recommend avoiding Asherah in the same party. Their cooperative attacks overlap, preventing Asherah’s cooperative attack from activating and making the pairing very inefficient.",
      "페이가 회피를 하지 않으면 의미가 없는 조합이기에 사용 시 주의바랍니다.": "Use this composition with caution: it is ineffective if Fei fails to evade.",
      "디펜더를 전열에 배치하면 피격 확률이 높아지기에 매우 안정적인 운영이 가능한 가장 정석적인 조합입니다.": "Placing a Defender in the front row makes them more likely to be targeted, making this the standard composition for very stable play.",
      "생존력이 매우 강력한 조합이지만 여정 난이도가 높고 한정 구원자가 필수적이기에 초보 단장님들께는 권하지 않는 조합입니다.": "This composition offers excellent survivability, but its Journey requirements are demanding and a limited Savior is essential, so we do not recommend it for new Commanders.",
      "※ 이 조합에서는 프로페서M을 활용하기 어렵습니다. 해당 구원자의 협공은 공격력이 가장 높은 아군을 기준으로 하기에 효율이 낮아집니다.": "※ Professor M is difficult to use in this composition. Her cooperative attacks depend on the ally with the highest ATK, which reduces their effectiveness here.",
      "생존률이 매우 높고 안정적인 조합이지만 초보 단장님들께는 권하지 않는 조합입니다.": "This is a very stable composition with excellent survivability, but we do not recommend it for new Commanders.",
      "지속적으로 적의 행동 게이지를 뒤로 미루면서 최대한 많이 공격을 하는 조합이기에 추천드리는 조합 중 하나입니다.": "This is one of our recommended compositions: it repeatedly pushes back the enemies’ action gauges to let your team attack as often as possible.",
      "유용한 사이트 안내": "Useful Sites",
      "ESPR.GG 바로가기(종합 DB사이트)": "Open ESPR.GG (Comprehensive Database)",
      "스타세이비어 데이터북 바로가기(종합 DB사이트)": "Open Star Savior Databook (Comprehensive Database)",
      "여정 도우미 바로가기(안드로이드 전용)": "Open Journey Helper (Android Only)",
      "여정 내비게이터 바로가기(PC 전용)": "Open Journey Navigator (PC Only)",
      "파티편성 내비게이터 바로가기(PC 필요)": "Open Party Formation Navigator (PC Required)",
      "상시 편입예정": "Planned for the permanent pool",
      "한정": "Limited",
      "파티편성 네비게이터(베타) 바로가기": "Open Party Formation Navigator (Beta)",
      "파티조합 가이드 추가(11.16)": "Party composition guide added (11.16)",
      "리세마라 티어표 추가(11.15)": "Reroll tier lists added (11.15)",
      "리세마라 티어표 바로가기 →": "Open Reroll Tier Lists →",
      "편애의 마녀, 길레 추가 및 추천 세팅 반영(11.12)": "Witch of Favoritism and Gille added with recommended builds (11.12)",
      "딜러 및 디버퍼 추천/대체 아르카나 대폭 변경(11.12)": "Major recommended/alternative Arcana changes for damage dealers and debuffers (11.12)",
      "자칭 베테랑 탐정의 수사법 대체": "Alternative to [A Self-Proclaimed Veteran Detective] Memory",
      "음독의 각오 대체": "Substitute for Even If It's Poison",
      "궤도 수색대 루그 리워크 반영 및 세팅변경 (10.29)": "Orbit Recon Lugh rework applied and setup updated (10.29)",
      "샤프 앤 스위트 세레스 추가 및 추천 세팅 반영 (10.29)": "Sharp & Sweet Ceres added and recommended setup applied (10.29)",
      "일부 서포터 구원자 추천 세팅 변경 (10.29)": "Recommended setups updated for selected Supporters (10.29)",
      "음독의 각오/자칭 베테랑 탐정의 수사법 대체": "Alternative to Even If It's Poison / [A Self-Proclaimed Veteran Detective] Memory",
      "수마의 나들이 추가 및 세이라 추천 세팅 변경 (10.24)": "When Slumber Comes Calling added and Seira recommended setup updated (10.24)",
      "레디 메이드 퍼피 리디아 추가 및 추천 세팅 반영 (10.16)": "Ready-Made Puppy Lydia added and recommended setup updated (10.16)",
      "서부 탈환대 리디아 추천 아르카나 변경 (10.16)": "Western Liberators Lydia recommended Arcana updated (10.16)",
      "※ 왈츠 오브 스타라이트 아세라는 힘 1,000 / 체력 1,000을 목표로 세팅 권장": "※ Waltz of Starlight Asherah: Recommended target — Strength 1,000 / HP 1,000"
    });
    Object.assign(I18N_DATA.ui.ja, {
      "※ 프로페서M을 딜러로 편성할 때는 아세라와 함께 사용하지 않는 것을 권장합니다. 협공이 중복되어 아세라의 협공이 발동되지 않아 매우 비효율적입니다.": "※ プロフェッサーMをアタッカーとして編成する場合、アセラとの同時編成はおすすめしません。協攻が重複してアセラの協攻が発動しなくなるため、非常に効率が悪くなります。",
      "페이가 회피를 하지 않으면 의미가 없는 조합이기에 사용 시 주의바랍니다.": "フェイが回避できなければ意味をなさない編成のため、使用時はご注意ください。",
      "디펜더를 전열에 배치하면 피격 확률이 높아지기에 매우 안정적인 운영이 가능한 가장 정석적인 조합입니다.": "ディフェンダーを前衛に配置すると攻撃を受ける確率が高くなるため、非常に安定した運用が可能な基本編成です。",
      "생존력이 매우 강력한 조합이지만 여정 난이도가 높고 한정 구원자가 필수적이기에 초보 단장님들께는 권하지 않는 조합입니다.": "生存力が非常に高い編成ですが、旅程の難易度が高く、限定救援者が必須となるため、初心者団長にはおすすめしません。",
      "※ 이 조합에서는 프로페서M을 활용하기 어렵습니다. 해당 구원자의 협공은 공격력이 가장 높은 아군을 기준으로 하기에 효율이 낮아집니다.": "※ この編成ではプロフェッサーMの運用は難しくなります。協攻は攻撃力が最も高い味方を基準とするため、効率が低下します。",
      "생존률이 매우 높고 안정적인 조합이지만 초보 단장님들께는 권하지 않는 조합입니다.": "生存率が非常に高く安定した編成ですが、初心者団長にはおすすめしません。",
      "지속적으로 적의 행동 게이지를 뒤로 미루면서 최대한 많이 공격을 하는 조합이기에 추천드리는 조합 중 하나입니다.": "敵の行動ゲージを継続的に後退させ、できるだけ多く攻撃する編成のため、おすすめの編成の一つです。",
      "유용한 사이트 안내": "便利なサイトのご案内",
      "ESPR.GG 바로가기(종합 DB사이트)": "ESPR.GGへ（総合データベース）",
      "스타세이비어 데이터북 바로가기(종합 DB사이트)": "スターセイヴァー・データブックへ（総合データベース）",
      "여정 도우미 바로가기(안드로이드 전용)": "旅程ヘルパーへ（Android専用）",
      "여정 내비게이터 바로가기(PC 전용)": "旅程ナビゲーターへ（PC専用）",
      "파티편성 내비게이터 바로가기(PC 필요)": "パーティ編成ナビゲーターへ（PCが必要）",
      "상시 편입예정": "恒常ラインナップに追加予定",
      "한정": "限定",
      "파티편성 네비게이터(베타) 바로가기": "パーティ編成ナビゲーター（ベータ）へ",
      "파티조합 가이드 추가(11.16)": "パーティ編成ガイドを追加 (11.16)",
      "리세마라 티어표 추가(11.15)": "リセマラのティア表を追加 (11.15)",
      "리세마라 티어표 바로가기 →": "リセマラのティア表へ →",
      "편애의 마녀, 길레 추가 및 추천 세팅 반영(11.12)": "偏愛の魔女・ギレ追加・おすすめセッティング反映 (11.12)",
      "딜러 및 디버퍼 추천/대체 아르카나 대폭 변경(11.12)": "アタッカー・デバッファーのおすすめ／代替アルカナを大幅変更 (11.12)",
      "자칭 베테랑 탐정의 수사법 대체": "「自称ベテラン探偵の捜査法」の代替",
      "음독의 각오 대체": "「毒でも覚悟のうえ」の代替",
      "궤도 수색대 루그 리워크 반영 및 세팅변경 (10.29)": "軌道偵察隊ルーグ リワーク反映・セッティング変更 (10.29)",
      "샤프 앤 스위트 세레스 추가 및 추천 세팅 반영 (10.29)": "シャープ＆スイーツ セレス追加・おすすめセッティング反映 (10.29)",
      "일부 서포터 구원자 추천 세팅 변경 (10.29)": "一部サポーター救援者 おすすめセッティング変更 (10.29)",
      "음독의 각오/자칭 베테랑 탐정의 수사법 대체": "「毒でも覚悟のうえ／自称ベテラン探偵の捜査法」の代替",
      "수마의 나들이 추가 및 세이라 추천 세팅 변경 (10.24)": "「睡魔のお出かけ」追加・セイラおすすめセッティング変更 (10.24)",
      "레디 메이드 퍼피 리디아 추가 및 추천 세팅 반영 (10.16)": "レディーメイド・パピー リディア追加・おすすめセッティング反映 (10.16)",
      "서부 탈환대 리디아 추천 아르카나 변경 (10.16)": "西部奪還隊 リディア おすすめアルカナ変更 (10.16)",
      "※ 왈츠 오브 스타라이트 아세라는 힘 1,000 / 체력 1,000을 목표로 세팅 권장": "※ ワルツ・オブ・スターライト アセラは力1,000 / 体力1,000を目標にセッティング推奨"
    });
    Object.assign(I18N_DATA.arcana.en, {
      "이게 옷이라고요?": "You Call This an Outfit?!",
      "수마의 나들이": "When Slumber Comes Calling"
    });
    Object.assign(I18N_DATA.arcana.ja, {
      "이게 옷이라고요?": "これが…服？",
      "수마의 나들이": "睡魔のお出かけ"
    });

    GROWTH_PRIORITY.gwen = { tier: "1티어", level: "tier-1" };

    const robertaBuild = SAVIORS.find((savior) => savior.id === "roberta");
    if (robertaBuild?.detail?.arcana) {
      robertaBuild.detail.arcana.pve = [
        { name: "단점 보완 맞춤 훈련", note: "" },
        { name: "허수의 개척자 or 불굴의 역작", note: "" },
        { name: "꽃들에게 죽음을", note: "" },
        { name: "서류 더미 위의 책임감", note: "" },
        { name: "음독의 각오 or 자칭 베테랑 탐정의 수사법", note: "" }
      ];
      robertaBuild.detail.arcana.alternatives = [
        { name: "본 투 비 와일드", note: "음독의 각오/자칭 베테랑 탐정의 수사법 대체" },
        { name: "노 페인, 노 게인", note: "단점 보완 맞춤 훈련 대체" },
        { name: "메이드 바이 페트라♡ or 별을 보며 꿈을", note: "꽃들에게 죽음을 대체" },
        {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        },
        null
      ];
    }

    const readyMadeLydia = SAVIORS.find((savior) => savior.id === "lydia-moon-caster");
    if (readyMadeLydia) {
      readyMadeLydia.summary = "PVE 장비·아르카나 세팅을 반영했습니다.";
      readyMadeLydia.detail = {
        ...(readyMadeLydia.detail || {}),
        equipment: {
          ...(readyMadeLydia.detail?.equipment || {}),
          pve: {
            necklace: "속도",
            ring: "공격력%",
            sets: ["파괴(4) + 투지(2)"],
            potential: "AX",
            note: ""
          }
        },
        arcana: {
          ...(readyMadeLydia.detail?.arcana || {}),
          pve: [
            { name: "단점 보완 맞춤 훈련", note: "" },
            { name: "죽음이 둘을 갈라놓을 때까지", note: "" },
            { name: "이게 옷이라고요?", note: "" },
            { name: "불굴의 역작", note: "" },
            { name: "꽃들에게 죽음을", note: "" }
          ],
          alternatives: [
            { name: "하늘의 심판", note: "불굴의 역작 대체" },
            { name: "노 페인, 노 게인", note: "단점 보완 맞춤 훈련 대체" },
            { name: "메이드 바이 페트라♡ or 별을 보며 꿈을", note: "꽃들에게 죽음을 대체" },
            { name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세", note: "부족한 자리 대체" },
            null
          ]
        }
      };
    }

    const westernLydia = SAVIORS.find((savior) => savior.id === "lydia");
    if (westernLydia?.detail?.arcana) {
      westernLydia.detail.arcana.pve = Array.from(
        { length: 5 },
        (_, index) => westernLydia.detail.arcana.pve?.[index] || null
      );
      westernLydia.detail.arcana.pve[4] = { name: "이게 옷이라고요?", note: "" };

      westernLydia.detail.arcana.alternatives = Array.from(
        { length: 5 },
        (_, index) => westernLydia.detail.arcana.alternatives?.[index] || null
      );
      westernLydia.detail.arcana.alternatives[0] = {
        name: "노 페인, 노 게인",
        note: "단점 보완 맞춤 훈련 대체"
      };
      westernLydia.detail.arcana.alternatives[1] = {
        name: "메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도",
        note: "꽃들에게 죽음을 대체"
      };
      westernLydia.detail.arcana.alternatives[2] = {
        name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 영원 속박의 굴레",
        note: "부족한 자리 대체"
      };
      westernLydia.detail.arcana.alternatives[3] = null;
    }

    const baseBuildAlternativeArcana = buildAlternativeArcana;
    buildAlternativeArcana = function (savior, pveArcana, existingAlternatives) {
      if (savior?.id === "lydia" || savior?.id === "lydia-moon-caster") {
        return Array.from(
          { length: 5 },
          (_, index) => existingAlternatives?.[index] || null
        );
      }
      return baseBuildAlternativeArcana(savior, pveArcana, existingAlternatives);
    };

    // 2026-11-12: 구원자별로 확인한 대체 슬롯에만 끝나지 않는 춤을 추가합니다.
    // append=true는 기존 '부족한 자리 대체' 선택지, false는 확인된 빈 슬롯입니다.
    const neverEndingDanceAlternativeSlots = new Map([
      ...[
        "gwen", "ceres", "tyria", "lyn", "claire", "asherah-voyager",
        "charlotte", "seira", "tanya", "bunny-scarlet", "lugh", "lydia"
      ].map((id) => [id, { index: 2, append: true }]),
      ...["roberta", "lydia-moon-caster"]
        .map((id) => [id, { index: 3, append: true }]),
      ...["bell", "omega"]
        .map((id) => [id, { index: 2, append: false }]),
      ...[
        "sunshine-cat-smile", "bunny-charlotte", "epindel", "kyra",
        "professor-m", "cristelle", "lacy", "luna"
      ].map((id) => [id, { index: 3, append: false }]),
      ...[
        "amora", "fei", "trish", "marcille", "bunny-claire",
        "rosaria", "yoo-mina", "petra", "scarlet", "smile", "naru",
        "clarissa", "carnelia", "wedding-epindel", "bunny-frey",
        "dana", "muriel", "lily"
      ].map((id) => [id, { index: 4, append: false }])
    ]);
    const missingStrikerAlternativeNoteIds = new Set([
      "gwen", "ceres", "tyria", "lyn", "claire", "asherah-voyager",
      "charlotte", "seira", "tanya", "bunny-scarlet"
    ]);
    const strikerAlternativeNoteRepairs = [
      { index: 0, name: "노 페인, 노 게인", note: "단점 보완 맞춤 훈련 대체" },
      {
        index: 1,
        name: "메이드 바이 페트라♡ or 별을 보며 꿈을",
        note: "꽃들에게 죽음을 대체"
      },
      { index: 3, name: "완벽한 바니걸", note: "음독의 각오 대체" }
    ];

    const clarissaArcana = SAVIORS.find((savior) => savior.id === "clarissa")?.detail?.arcana;
    if (clarissaArcana?.pve?.[3]) {
      clarissaArcana.pve[3] = { ...clarissaArcana.pve[3], name: "끝나지 않는 춤" };
    }

    const recommendedSlotOverrides = {
      lily: { 4: "불굴의 역작" },
      lacy: { 2: "그대에게 헌사를", 3: "끝나지 않는 춤" },
      muriel: { 4: "불굴의 역작" },
      dana: { 4: "불굴의 역작" },
      smile: { 1: "불굴의 역작" },
      "wedding-epindel": { 2: "불굴의 역작", 4: "하얀 달의 온기는 햇빛처럼" },
      carnelia: { 2: "불굴의 역작", 4: "하얀 달의 온기는 햇빛처럼" },
      "white-pearl-luna": { 2: "조용한 휴식 시간", 3: "영원 속박의 굴레" },
      cristelle: { 4: "하얀 달의 온기는 햇빛처럼" },
      "yoo-mina": { 4: "하얀 달의 온기는 햇빛처럼" },
      rosaria: { 4: "하얀 달의 온기는 햇빛처럼" },
      gwen: { 4: "자칭 베테랑 탐정의 수사법" }
    };
    Object.entries(recommendedSlotOverrides).forEach(([id, slots]) => {
      const recommended = SAVIORS.find((savior) => savior.id === id)?.detail?.arcana?.pve;
      Object.entries(slots).forEach(([index, name]) => {
        if (recommended?.[index]) recommended[index] = { ...recommended[index], name };
      });
    });

    // 사용자가 지정한 개별 구성은 최종 슬롯에서 적용하여 자동 추가로 빈칸이 채워지지 않게 합니다.
    const alternativeSlotOverrides = {
      clarissa: {
        3: { name: "영원 속박의 굴레 or 완벽한 바니걸", note: "부족한 자리 대체" },
        4: null
      },
      "bunny-scarlet": {
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        },
        3: null
      },
      "bunny-claire": {
        1: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 끝나지 않는 춤",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      naru: {
        2: {
          name: "어느 한 기사의 맹세 or 영원 속박의 굴레 or 끝나지 않는 춤",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      marcille: {
        1: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 끝나지 않는 춤",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      kyra: {
        1: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 끝나지 않는 춤",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      lily: {
        2: {
          name: "어느 한 기사의 맹세 or 하얀 달의 온기는 햇빛처럼 or 끝나지 않는 춤",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      tanya: {
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      lacy: { 3: { name: "종말은 소녀의 얼굴을 하고 있다.", note: "부족한 자리 대체" }, 4: null },
      epindel: {
        1: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      muriel: {
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸 or 영원 속박의 굴레",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      dana: {
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      trish: {
        1: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      charlotte: {
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        }
      },
      luna: {
        1: {
          name: "하늘의 심판 or 불굴의 역작 or 끝나지 않는 춤 or 어느 한 기사의 맹세",
          note: "하얀 달의 온기는 햇빛처럼 대체"
        },
        3: null,
        4: null
      },
      smile: {
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸 or 허수의 개척자",
          note: "부족한 자리 대체"
        }
      },
      "asherah-voyager": {
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        }
      },
      claire: {
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        }
      },
      scarlet: {
        3: { name: "끝나지 않는 춤", note: "부족한 자리 대체" },
        4: null
      },
      omega: {
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        }
      },
      "waltz-asherah": {
        1: {
          name: "스트라니스의 영애 or 본 투 비 와일드 or 언더커버 캅 or 끝나지 않는 춤",
          note: "완벽한 바니걸 대체"
        }
      },
      petra: {
        2: {
          name: "어느 한 기사의 맹세 or 끝나지 않는 춤 or 영원 속박의 굴레",
          note: "하얀 달의 온기는 햇빛처럼 대체"
        },
        3: null,
        4: null
      },
      "bunny-charlotte": {
        1: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      "bunny-frey": {
        3: { name: "끝나지 않는 춤", note: "하얀 달의 온기는 햇빛처럼 대체" },
        4: null
      },
      lyn: {
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      fei: {
        0: { name: "노 페인, 노 게인", note: "단점 보완 맞춤 훈련 대체" },
        1: {
          name: "끝나지 않는 춤 or 불굴의 역작 or 허수의 개척자 or 메이드 바이 페트라♡ or 별을 보며 꿈을",
          note: "꽃들에게 죽음을 대체"
        },
        3: null,
        4: null
      },
      tyria: {
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        }
      },
      "wedding-epindel": {
        3: { name: "하늘의 심판", note: "불굴의 역작 대체" },
        4: { name: "영원 속박의 굴레 or 끝나지 않는 춤", note: "부족한 자리 대체" }
      },
      carnelia: {
        3: { name: "하늘의 심판", note: "불굴의 역작 대체" },
        4: { name: "영원 속박의 굴레 or 끝나지 않는 춤", note: "부족한 자리 대체" }
      },
      ceres: {
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        }
      },
      "white-pearl-luna": {
        1: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 누각 위, 유리달 맞이 or 불굴의 역작 or 끝나지 않는 춤",
          note: "부족한 자리 대체"
        }
      },
      "sunshine-cat-smile": {
        0: { name: "노 페인, 노 게인", note: "단점 보완 맞춤 훈련 대체" },
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      cristelle: {
        0: {
          name: "어느 한 기사의 맹세 or 하얀 달의 온기는 햇빛처럼 or 누각 위, 유리달 맞이",
          note: "부족한 자리 대체"
        },
        2: null,
        3: null,
        4: null
      },
      amora: {
        1: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      "professor-m": {
        1: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        },
        3: null,
        4: null
      },
      gwen: {
        2: {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 끝나지 않는 춤 or 완벽한 바니걸",
          note: "부족한 자리 대체"
        },
        3: { name: "허수의 개척자", note: "자칭 베테랑 탐정의 수사법 대체" },
        4: null
      },
      "yoo-mina": {
        3: {
          name: "끝나지 않는 춤 or 완벽한 바니걸 or 영원 속박의 굴레",
          note: "부족한 자리 대체"
        },
        4: null
      },
      rosaria: {
        3: {
          name: "끝나지 않는 춤 or 완벽한 바니걸 or 영원 속박의 굴레",
          note: "부족한 자리 대체"
        },
        4: null
      }
    };

    // 기존 자동 추가와 app.js의 개별 예외 처리가 끝난 최종 슬롯에 적용합니다.
    const baseResolvedAlternativeArcana = addEternalBondAlternativeForWhiteMoon;
    addEternalBondAlternativeForWhiteMoon = function (savior, pveArcana, alternatives) {
      const resolved = baseResolvedAlternativeArcana(savior, pveArcana, alternatives);
      const target = neverEndingDanceAlternativeSlots.get(savior?.id);
      const overrides = alternativeSlotOverrides[savior?.id];
      if (!target && !overrides) return resolved;

      const result = resolved.map((slot) => slot ? { ...slot } : null);
      if (missingStrikerAlternativeNoteIds.has(savior.id)) {
        strikerAlternativeNoteRepairs.forEach(({ index, name, note }) => {
          if (result[index]?.name === name && !String(result[index].note || "").trim()) {
            result[index].note = note;
          }
        });
      }

      if (target) {
        const name = "끝나지 않는 춤";
        const slot = result[target.index];
        if (target.append) {
          if (slot?.note === "부족한 자리 대체" &&
              !String(slot.name).split(/\s*or\s*/i).includes(name)) {
            result[target.index] = { ...slot, name: `${slot.name} or ${name}` };
          }
        } else if (!slot?.name) {
          result[target.index] = { name, note: "부족한 자리 대체" };
        }
      }

      if (overrides) {
        Object.entries(overrides).forEach(([index, slot]) => {
          result[Number(index)] = slot ? { ...slot } : null;
        });
      }
      return result;
    };

    // 2026-11-12: 사용자 지정 스트라이커/레인저 아르카나 일괄 변경
    // 기존 추천·대체 슬롯 중 지정되지 않은 항목은 그대로 둡니다.
    const strikerDanceIds = new Set([
      "bunny-scarlet", "tanya", "charlotte", "asherah-voyager", "lyn", "ceres"
    ]);
    const rangerDanceSlot4Ids = new Set(["scarlet", "naru", "petra", "bell"]);
    for (const savior of SAVIORS) {
      const recommended = savior?.detail?.arcana?.pve;
      if (!Array.isArray(recommended)) continue;
      if (strikerDanceIds.has(savior.id)) {
        recommended[4] = { ...(recommended[4] || {}), name: "끝나지 않는 춤" };
      }
      if (rangerDanceSlot4Ids.has(savior.id)) {
        recommended[3] = { ...(recommended[3] || {}), name: "끝나지 않는 춤" };
      }
      if (savior.id === "cristelle") {
        recommended[1] = { ...(recommended[1] || {}), name: "끝나지 않는 춤" };
      }
    }

    const previousArcanaResolver = addEternalBondAlternativeForWhiteMoon;
    addEternalBondAlternativeForWhiteMoon = function (savior, pveArcana, alternatives) {
      const original = previousArcanaResolver(savior, pveArcana, alternatives);
      if (!Array.isArray(original)) return original;
      const id = savior?.id;
      const isRanger = savior?.className === "레인저";
      const result = original.map((slot) => slot ? { ...slot } : null);
      if (isRanger) {
        result.forEach((slot, index) => {
          if (slot?.note === "꽃들에게 죽음을 대체" &&
              slot.name === "메이드 바이 페트라♡ or 별을 보며 꿈을") {
            result[index] = { ...slot, name: "메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도" };
          }
        });
      }
      if (strikerDanceIds.has(id)) {
        result[2] = {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 자칭 베테랑 탐정의 수사법",
          note: "부족한 자리 대체"
        };
        result[3] = null;
        result[4] = null;
      }
      if (id === "claire" || id === "tyria") {
        result[3] = null;
        result[4] = null;
      }
      if (id === "scarlet" || id === "naru" || id === "petra") {
        result[2] = { name: "어느 한 기사의 맹세", note: "하얀 달의 온기는 햇빛처럼 대체" };
        result[3] = { name: "영원 속박의 굴레 or 완벽한 바니걸", note: "부족한 자리 대체" };
      }
      if (id === "smile") {
        result[3] = null;
        result[4] = null;
      }
      if (id === "bell") {
        result[2] = {
          name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레",
          note: "부족한 자리 대체"
        };
      }
      if (id === "cristelle") {
        result[0] = { name: "노 페인, 노 게인", note: "단점 보완 맞춤 훈련 대체" };
        result[1] = { name: "누각 위, 유리달 맞이", note: "영원 속박의 굴레 대체" };
        result[2] = { name: "어느 한 기사의 맹세", note: "하얀 달의 온기는 햇빛처럼 대체" };
        result[3] = { name: "불굴의 역작 or 완벽한 바니걸", note: "부족한 자리 대체" };
      }
      return result;
    };

    // 편애의 마녀 아세라: 사용자 지정 PVE 평가 및 세팅 (다른 아세라 변형 제외)
    const witchAsherah = SAVIORS.find((savior) => savior.id === "asherah-order-striker");
    if (witchAsherah) {
      GROWTH_PRIORITY[witchAsherah.id] = { tier: "0티어", level: "tier-0" };
      MAIN_CONTENTS[witchAsherah.id] = ["작전", "코스모 게이트", "회랑", "플래시 포인트"];
      witchAsherah.summary = "PVE 추천 장비 및 아르카나 세팅 반영";
      witchAsherah.detail = {
        ...(witchAsherah.detail || {}),
        equipment: {
          ...(witchAsherah.detail?.equipment || {}),
          pve: {
            ...(witchAsherah.detail?.equipment?.pve || {}),
            necklace: "속도 or 공격력%",
            necklaceNote: "※ 속도 권장",
            ring: "공격력%",
            sets: ["공격(4) + 투지(2)", "통찰(4) + 투지(2)", "파괴(4) + 투지(2)"],
            potential: "AX1 - 공격력% 효율이 높은 구원자",
            note: ""
          }
        },
        arcana: {
          ...(witchAsherah.detail?.arcana || {}),
          pve: [
            { name: "단점 보완 맞춤 훈련", note: "" },
            { name: "빛바랜 꿈", note: "" },
            { name: "끝나지 않는 춤", note: "" },
            { name: "영원 속박의 굴레 or 누각 위, 유리달 맞이", note: "" },
            { name: "꽃들에게 죽음을", note: "" }
          ],
          alternatives: [
            { name: "노 페인, 노 게인", note: "단점 보완 맞춤 훈련 대체" },
            { name: "메이드 바이 페트라♡ or 별을 보며 꿈을", note: "꽃들에게 죽음을 대체" },
            { name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸", note: "부족한 자리 대체" },
            { name: "불굴의 역작 or 음독의 각오 or 자칭 베테랑 탐정의 수사법", note: "부족한 자리 대체" },
            null
          ]
        }
      };
    }

    // 기존 자동 대체 아르카나 생성은 편애의 마녀의 명시적 5슬롯 구성을 변경하지 않습니다.
    const beforeWitchAsherahAlternativeBuild = buildAlternativeArcana;
    buildAlternativeArcana = function (savior, pveArcana, existingAlternatives) {
      if (savior?.id === "asherah-order-striker") {
        return Array.from({ length: 5 }, (_, index) => existingAlternatives?.[index] || null);
      }
      return beforeWitchAsherahAlternativeBuild(savior, pveArcana, existingAlternatives);
    };

    // 2026-11-12: 레디 메이드 퍼피 리디아, 샤프 앤 스위트 세레스, 길레 세팅
    const readyMadePuppy = SAVIORS.find((savior) => savior.id === "lydia-moon-caster");
    if (readyMadePuppy) {
      GROWTH_PRIORITY[readyMadePuppy.id] = { tier: "1.5티어", level: "tier-15" };
      MAIN_CONTENTS[readyMadePuppy.id] = ["작전", "코스모 게이트", "회랑", "플래시 포인트", "건틀렛"];
      readyMadePuppy.detail = {
        ...(readyMadePuppy.detail || {}),
        equipment: {
          ...(readyMadePuppy.detail?.equipment || {}),
          pve: {
            ...(readyMadePuppy.detail?.equipment?.pve || {}),
            potential: "AX1 - 치명타 확률을 올리기 쉬워서 공격력%\nAX6 - 치명타 확률이 95% 이상인 경우"
          }
        }
      };
    }

    const sweetCeres = SAVIORS.find((savior) => savior.id === "ceres-sun-supporter");
    if (sweetCeres) {
      GROWTH_PRIORITY[sweetCeres.id] = { tier: "1티어", level: "tier-1" };
      MAIN_CONTENTS[sweetCeres.id] = ["작전", "코스모 게이트", "회랑", "플래시 포인트"];
      sweetCeres.detail = {
        ...(sweetCeres.detail || {}),
        equipment: {
          ...(sweetCeres.detail?.equipment || {}),
          pve: {
            ...(sweetCeres.detail?.equipment?.pve || {}),
            potential: "BX2 - 생명력% 효율이 높음"
          }
        }
      };
    }

    const gilleBuild = SAVIORS.find((savior) => savior.id === "gille");
    if (gilleBuild) {
      gilleBuild.summary = "PVE 장비 및 아르카나 추천 세팅을 반영했습니다.";
      gilleBuild.detail = {
        ...(gilleBuild.detail || {}),
        equipment: {
          ...(gilleBuild.detail?.equipment || {}),
          pve: {
            ...(gilleBuild.detail?.equipment?.pve || {}),
            necklace: "속도",
            ring: "공격력%",
            sets: ["통찰(4) + 투지(2)", "파괴(4) + 투지(2)"],
            potential: "AX5 - 치명타 확률이 부족한 경우\nAX6 - 치명타 확률이 95% 이상인 경우",
            note: ""
          }
        },
        arcana: {
          ...(gilleBuild.detail?.arcana || {}),
          pve: [
            { name: "단점 보완 맞춤 훈련", note: "" },
            { name: "끝나지 않는 춤", note: "" },
            { name: "빛바랜 꿈", note: "" },
            { name: "하늘의 심판 or 불굴의 역작 or 죽음이 둘을 갈라놓을 때까지", note: "" },
            { name: "꽃들에게 죽음을", note: "" }
          ],
          alternatives: [
            { name: "노 페인, 노 게인", note: "단점 보완 맞춤 훈련 대체" },
            { name: "메이드 바이 페트라♡ or 별을 보며 꿈을", note: "꽃들에게 죽음을 대체" },
            { name: "하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸", note: "부족한 자리 대체" },
            null,
            null
          ]
        }
      };
    }

    const previousGilleAlternatives = buildAlternativeArcana;
    buildAlternativeArcana = function (savior, pveArcana, existingAlternatives) {
      if (savior?.id === "gille") {
        return Array.from({ length: 5 }, (_, index) => existingAlternatives?.[index] || null);
      }
      return previousGilleAlternatives(savior, pveArcana, existingAlternatives);
    };

    // 세 레인저의 지정 슬롯을 최종 데이터와 표시 단계에서 동일하게 보장합니다.
    const correctedRangerIds = new Set(["scarlet", "naru", "petra"]);
    for (const savior of SAVIORS) {
      if (!correctedRangerIds.has(savior.id)) continue;
      const detail = savior.detail || (savior.detail = {});
      const arcana = detail.arcana || (detail.arcana = {});
      arcana.pve = Array.from({ length: 5 }, (_, index) => arcana.pve?.[index] || null);
      arcana.pve[3] = { name: "끝나지 않는 춤", note: "" };
    }
    const previousCorrectedRangerBuild = buildAlternativeArcana;
    buildAlternativeArcana = function (savior, pveArcana, existingAlternatives) {
      if (!correctedRangerIds.has(savior?.id)) {
        return previousCorrectedRangerBuild(savior, pveArcana, existingAlternatives);
      }
      const result = previousCorrectedRangerBuild(savior, pveArcana, existingAlternatives);
      const slots = Array.from({ length: 5 }, (_, index) => result?.[index] || null);
      slots[2] = { name: "어느 한 기사의 맹세", note: "하얀 달의 온기는 햇빛처럼 대체" };
      slots[3] = { name: "영원 속박의 굴레 or 완벽한 바니걸", note: "부족한 자리 대체" };
      return slots;
    };

    const baseCreateJourneyStatPriorityMarkup = createJourneyStatPriorityMarkup;
    createJourneyStatPriorityMarkup = function (savior) {
      const markup = baseCreateJourneyStatPriorityMarkup(savior);
      if (savior?.id !== "waltz-asherah") return markup;

      const note = escapeHtml(translateString(
        "※ 왈츠 오브 스타라이트 아세라는 힘 1,000 / 체력 1,000을 목표로 세팅 권장"
      ));

      return markup.replace(
        /\s*<\/div>\s*$/,
        `\n      <div class="journey-stat-priority-note" style="margin-top:10px;">${note}</div>\n    </div>`
      );
    };

    document.querySelector("[data-open-reroll]")?.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openSimple("reroll");
    });


    // 2026-12-04: Butterfly Dream Lacy — exact user-selected build.
    Object.assign(I18N_DATA.ui.en, {"버터플라이 드림 레이시 추가 및 추천 세팅 반영(12.04)":"Butterfly Dream Lacy added with recommended builds (12.04)","방랑자 레이시 추천 아르카나 변경(12.04)":"Wanderer Lacy recommended Arcana updated (12.04)","여정 선택지 탭 변경(12.04)":"Journey choice tab updated (12.04)","AX1 - 치명타 확률이 95% 이상인 경우":"AX1 - When CRIT Rate is 95% or higher","AX5 - 치명타 확률이 부족한 경우":"AX5 - When CRIT Rate is insufficient","적중(2)는 투지(2)로 대체가능.":"Hit Set (2) can be replaced with Valor Set (2).","PVE 추천 장비 및 아르카나 세팅 반영":"Recommended PVE equipment and Arcana builds applied"});
    Object.assign(I18N_DATA.ui.ja, {"버터플라이 드림 레이시 추가 및 추천 세팅 반영(12.04)":"バタフライ・ドリーム レイシー追加・おすすめセッティング反映 (12.04)","방랑자 레이시 추천 아르카나 변경(12.04)":"放浪者 レイシー おすすめアルカナ変更 (12.04)","여정 선택지 탭 변경(12.04)":"旅程選択肢タブを更新 (12.04)","AX1 - 치명타 확률이 95% 이상인 경우":"AX1 - 会心率が95%以上の場合","AX5 - 치명타 확률이 부족한 경우":"AX5 - 会心率が不足している場合","적중(2)는 투지(2)로 대체가능.":"命中(2)は闘志(2)に代替可能。","PVE 추천 장비 및 아르카나 세팅 반영":"PVEおすすめ装備・アルカナセッティング反映"});
    const lacyBuildCards = [{"name":"단점 보완 맞춤 훈련","id":7102501,"image":"./data/arcana-assets/cards/7102501.webp","en":"Customized Training to Cover Weaknesses","ja":"弱点補完カスタム特訓"},{"name":"그대에게 헌사를","id":7106401,"image":"./data/arcana-assets/cards/7106401.webp","en":"A Tribute to You","ja":"其方に献辞を"},{"name":"끝나지 않는 춤","id":7102001,"image":"./data/arcana-assets/cards/7102001.webp","en":"Never Ending Dance","ja":"果てしない舞"},{"name":"불굴의 역작","id":7105701,"image":"./data/arcana-assets/cards/7105701.webp","en":"The Indomitable Masterpiece","ja":"不屈の傑作"},{"name":"귀로 없는 여정","id":7105801,"image":"./data/arcana-assets/cards/7105801.webp","en":"Journey of No Return","ja":"帰路なき旅程"},{"name":"키라만큼 귀여워!","id":7105301,"image":"./data/arcana-assets/cards/7105301.webp","en":"As Cute as Kyra!","ja":"キラくらい可愛い！"},{"name":"꽃들에게 죽음을","id":7100501,"image":"./data/arcana-assets/cards/7100501.webp","en":"Death for the Flowers","ja":"花々に死を"},{"name":"노 페인, 노 게인","id":7104901,"image":"./data/arcana-assets/cards/7104901.webp","en":"No Pain, No Gain","ja":"ノーペイン、ノーゲイン"},{"name":"하얀 달의 온기는 햇빛처럼","id":7101602,"image":"./data/arcana-assets/cards/7101602.webp","en":"A White Moon Shines With the Sun's Warmth","ja":"白い月のぬくもりは陽光のように"},{"name":"어느 한 기사의 맹세","id":7101001,"image":"./data/arcana-assets/cards/7101001.webp","en":"A Knight's Oath","ja":"ある騎士の誓い"},{"name":"빛바랜 꿈","id":7106101,"image":"./data/arcana-assets/cards/7106101.webp","en":"Faded Dream","ja":"色褪せた夢"},{"name":"완벽한 바니걸","id":7104401,"image":"./data/arcana-assets/cards/7104401.webp","en":"The Perfect Bunny Girl","ja":"完璧なバニーガール"},{"name":"메이드 바이 페트라♡","id":7104201,"image":"./data/arcana-assets/cards/7104201.webp","en":"Made by Petra♡","ja":"メイド・バイ・ペトラ♡"},{"name":"별을 보며 꿈을","id":7150801,"image":"./data/arcana-assets/cards/7150801.webp","en":"Dreams Under the Stars","ja":"星を見ながら夢を"},{"name":"종말은 소녀의 얼굴을 하고 있다.","id":7300301,"image":"./data/arcana-assets/cards/7300301.webp","en":"The End Wears the Face of a Girl","ja":"終末は少女の顔をしている"}];
    for (const card of lacyBuildCards) {
      ARCANA_DETAIL_IDS[card.name] = card.id;
      ARCANA_LIBRARY[card.name] = [{ name:card.name, image:card.image, detailId:card.id }];
      I18N_DATA.arcana.en[card.name] = card.en;
      I18N_DATA.arcana.ja[card.name] = card.ja;
    }
    const butterflyLacy = SAVIORS.find(savior => savior.id === "lacy-sun-assassin");
    if (butterflyLacy) {
      butterflyLacy.summary = "PVE 추천 장비 및 아르카나 세팅 반영";
      butterflyLacy.detail = {
        ...(butterflyLacy.detail || {}),
        equipment: {
          ...(butterflyLacy.detail?.equipment || {}),
          pve: {"necklace":"속도","ring":"공격력%","sets":["통찰(4) + 적중(2)","파괴(4) + 적중(2)","공격(4) + 적중(2)","정밀(4) + 적중(2)"],"setNotes":["적중(2)는 투지(2)로 대체가능."],"potential":"AX1 - 치명타 확률이 95% 이상인 경우\nAX5 - 치명타 확률이 부족한 경우","note":""}
        },
        arcana: {
          ...(butterflyLacy.detail?.arcana || {}),
          pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"그대에게 헌사를","note":""},{"name":"끝나지 않는 춤 or 불굴의 역작 or 귀로 없는 여정","note":""},{"name":"키라만큼 귀여워!","note":""},{"name":"꽃들에게 죽음을","note":""}],
          alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 빛바랜 꿈 or 완벽한 바니걸","note":"부족한 자리 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},null,null]
        }
      };
    }
    const beforeButterflyAlternatives = buildAlternativeArcana;
    buildAlternativeArcana = function (savior, pveArcana, existingAlternatives) {
      if (savior?.id === "lacy-sun-assassin") {
        return Array.from({length:5}, (_,i) => existingAlternatives?.[i] || null);
      }
      return beforeButterflyAlternatives(savior,pveArcana,existingAlternatives);
    };

    // 2026-12-12: 사용자 지정 캐스터별 개별 세팅. 공용 템플릿과 다른 직업은 변경하지 않습니다.
    const individualCasterArcanaBuilds = {
      "lydia-moon-caster": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"하늘의 심판","note":""},{"name":"이게 옷이라고요?","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 죽음이 둘을 갈라놓을 때까지 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 불굴의 역작","note":"부족한 자리 대체"},null,null]
      },
      "luna": {
        pve: [{"name":"단점 보완 맞춤 훈련 or 끝나지 않는 춤","note":""},{"name":"빛을 쫓아라!","note":""},{"name":"하늘의 심판 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":""},{"name":"죽음이 둘을 갈라놓을 때까지","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸","note":"부족한 자리 대체"},null,null]
      },
      "carnelia": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"하늘의 심판","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 죽음이 둘을 갈라놓을 때까지 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "dana": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"하늘의 심판","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 죽음이 둘을 갈라놓을 때까지 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "muriel": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"하늘의 심판","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 죽음이 둘을 갈라놓을 때까지 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "omega": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"하늘의 심판","note":""},{"name":"죽음이 둘을 갈라놓을 때까지 or 허수의 개척자 or 불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "lily": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"하늘의 심판","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 죽음이 둘을 갈라놓을 때까지 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "wedding-epindel": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"하늘의 심판","note":""},{"name":"불굴의 역작 or 죽음이 둘을 갈라놓을 때까지","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "bunny-frey": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"하늘의 심판","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 죽음이 둘을 갈라놓을 때까지 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "gille": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"빛바랜 꿈","note":""},{"name":"하늘의 심판 or 불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 죽음이 둘을 갈라놓을 때까지 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      }
    };
    const hasIndividualCasterArcanaBuild = (id) => Object.prototype.hasOwnProperty.call(individualCasterArcanaBuilds, id);
    for (const [id, build] of Object.entries(individualCasterArcanaBuilds)) {
      const savior = SAVIORS.find((item) => item.id === id);
      if (!savior) continue;
      const detail = savior.detail || (savior.detail = {});
      const arcana = detail.arcana || (detail.arcana = {});
      arcana.pve = build.pve.map((slot) => slot ? { ...slot } : null);
      arcana.alternatives = build.alternatives.map((slot) => slot ? { ...slot } : null);
    }
    // 개별 지정 슬롯을 최종 출력까지 보존하고 기존 자동 추가/교체를 적용하지 않습니다.
    const beforeIndividualCasterAlternativeBuild = buildAlternativeArcana;
    buildAlternativeArcana = function (savior, pveArcana, existingAlternatives) {
      if (hasIndividualCasterArcanaBuild(savior?.id)) {
        return Array.from({ length: 5 }, (_, index) => existingAlternatives?.[index] ? { ...existingAlternatives[index] } : null);
      }
      return beforeIndividualCasterAlternativeBuild(savior, pveArcana, existingAlternatives);
    };
    const beforeIndividualCasterAlternativeResolve = addEternalBondAlternativeForWhiteMoon;
    addEternalBondAlternativeForWhiteMoon = function (savior, pveArcana, existingAlternatives) {
      if (hasIndividualCasterArcanaBuild(savior?.id)) {
        return Array.from({ length: 5 }, (_, index) => existingAlternatives?.[index] ? { ...existingAlternatives[index] } : null);
      }
      return beforeIndividualCasterAlternativeResolve(savior, pveArcana, existingAlternatives);
    };

    // 베로롱 TIP: 기존 아르카나 세팅 렌더링 뒤에 독립적인 안내만 추가합니다.
    Object.assign(I18N_DATA.ui.en, {"베로롱 TIP.":"Berorong TIP.","부족한 자리 대체 아르카나에 대해 설명해 줄게!":"Here’s a quick tip for filling open Arcana slots!","‘하얀 달의 온기는 햇빛처럼’, ‘어느 한 기사의 맹세’는 속도를 챙길 수 있어서 부족한 자리를 메우기에 가장 무난해.":"‘A White Moon Shines With the Sun's Warmth’ and ‘A Knight's Oath’ provide Speed, making them versatile choices for open slots.","‘완벽한 바니걸’은 치명타 확률과 생명력을 함께 챙길 수 있어, 마찬가지로 부담 없이 활용하기 좋은 아르카나야!":"‘The Perfect Bunny Girl’ provides both Critical Rate and HP, making it another versatile choice!"});
    Object.assign(I18N_DATA.ui.ja, {"베로롱 TIP.":"ベロロン TIP.","부족한 자리 대체 아르카나에 대해 설명해 줄게!":"不足枠を埋める代替アルカナについて説明するね！","‘하얀 달의 온기는 햇빛처럼’, ‘어느 한 기사의 맹세’는 속도를 챙길 수 있어서 부족한 자리를 메우기에 가장 무난해.":"「白い月のぬくもりは陽光のように」と「ある騎士の誓い」は速度を確保できるので、不足枠を埋めるのに使いやすいよ。","‘완벽한 바니걸’은 치명타 확률과 생명력을 함께 챙길 수 있어, 마찬가지로 부담 없이 활용하기 좋은 아르카나야!":"「完璧なバニーガール」はクリティカル率と生命力を両方確保できるので、同じく使いやすいアルカナだよ！"});
    if (!document.querySelector("#berorong-arcana-tip-style")) {
      const tipStyle = document.createElement("style");
      tipStyle.id = "berorong-arcana-tip-style";
      tipStyle.textContent = "#detail-view .berorong-arcana-tip{display:flex;align-items:center;gap:22px;margin-top:16px;padding:22px 24px;border:1px solid color-mix(in srgb,var(--warning) 34%,var(--line));border-radius:18px;background:var(--panel);color:var(--text);min-width:0}html[data-theme=\"light\"] #detail-view .berorong-arcana-tip{background:#fff}#detail-view .berorong-tip-mascot{display:block;width:112px;height:auto;flex:0 0 112px;object-fit:contain;border-radius:8px}#detail-view .berorong-tip-copy{min-width:0;display:grid;gap:8px;flex:1}#detail-view .berorong-tip-copy>strong{font-size:18px;font-weight:900;line-height:1.35;color:var(--warning)}#detail-view .berorong-tip-copy>p{margin:0;font-size:14px;font-weight:700;line-height:1.7;word-break:keep-all;overflow-wrap:anywhere;color:var(--text)}@media(max-width:640px){#detail-view .berorong-arcana-tip{gap:12px;padding:16px 14px;align-items:flex-start}#detail-view .berorong-tip-mascot{width:76px;flex-basis:76px}#detail-view .berorong-tip-copy>strong{font-size:17px}#detail-view .berorong-tip-copy>p{font-size:13.5px;line-height:1.65}}@media(max-width:430px){#detail-view .berorong-arcana-tip{gap:10px;padding:14px 12px}#detail-view .berorong-tip-mascot{width:56px;flex-basis:56px}}";
      document.head.appendChild(tipStyle);
    }
    const beforeBerorongArcanaTip = createSaviorArcanaSettingMarkup;
    createSaviorArcanaSettingMarkup = function (savior, pveArcana, alternativeArcana) {
      return beforeBerorongArcanaTip(savior, pveArcana, alternativeArcana) + "<aside class=\"berorong-arcana-tip\"><img class=\"berorong-tip-mascot\" src=\"data:image/webp;base64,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\" alt=\"\" aria-hidden=\"true\" width=\"160\" height=\"117\" decoding=\"async\"><div class=\"berorong-tip-copy\"><strong>베로롱 TIP.</strong><p>부족한 자리 대체 아르카나에 대해 설명해 줄게!</p><p>‘하얀 달의 온기는 햇빛처럼’, ‘어느 한 기사의 맹세’는 속도를 챙길 수 있어서 부족한 자리를 메우기에 가장 무난해.</p><p>‘완벽한 바니걸’은 치명타 확률과 생명력을 함께 챙길 수 있어, 마찬가지로 부담 없이 활용하기 좋은 아르카나야!</p></div></aside>";
    };

    const updateNotice = document.querySelector("#savior-update-notice");
    const updateList = updateNotice?.querySelector(".site-update-list");
    if (updateList) {
      updateList.innerHTML = `
        <li>버터플라이 드림 레이시 추가 및 추천 세팅 반영(12.04)</li>
        <li>방랑자 레이시 추천 아르카나 변경(12.04)</li>
        <li>여정 선택지 탭 변경(12.04)</li>
        <li>파티조합 가이드 추가(11.16)</li>
        <li>리세마라 티어표 추가(11.15)</li>
        <li>편애의 마녀, 길레 추가 및 추천 세팅 반영(11.12)</li>
        <li>딜러 및 디버퍼 추천/대체 아르카나 대폭 변경(11.12)</li>
      `;
      if (typeof applyLanguageToDOM === "function") applyLanguageToDOM(updateNotice);
    }

    if (typeof renderList === "function") renderList();

    const hash = decodeURIComponent(location.hash.replace(/^#/, ""));
    const activeSaviorId = hash.startsWith("savior/") ? hash.slice("savior/".length) : "";
    if ((["lydia-moon-caster", "ceres-sun-supporter", "gille", "scarlet", "naru", "petra", "lacy", "lacy-sun-assassin"].includes(activeSaviorId) || SAVIORS.some((savior) => savior.id === activeSaviorId) || hasIndividualCasterArcanaBuild(activeSaviorId) || neverEndingDanceAlternativeSlots.has(activeSaviorId) || Object.prototype.hasOwnProperty.call(alternativeSlotOverrides, activeSaviorId)) && typeof openSavior === "function") {
      openSavior(activeSaviorId, { skipHash: true, keepScroll: true });
    }
  }, { once: true });

  core.addEventListener("error", () => {
    console.error("Failed to load app-core.js");
  }, { once: true });

  document.body.appendChild(core);
})();
