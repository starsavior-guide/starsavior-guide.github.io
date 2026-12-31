(() => {
  const core = document.createElement("script");
  const cacheKey = window.__SITE_CACHE_KEY__ || Date.now().toString(36);
  core.src = `./app-core.js?v=${encodeURIComponent(cacheKey)}`;
  core.async = false;

  core.addEventListener("load", () => {
    I18N_DATA.saviorNames.en["세라"] = "Sera";
    I18N_DATA.subtitles.en["카페 스트레가"] = "Cafe Strega";
    I18N_DATA.arcana.en["아아… 실수해 버렸네?"] = "Aah... My Mistake?";
    I18N_DATA.saviorNames.ja["세라"] = "セラ";
    I18N_DATA.subtitles.ja["카페 스트레가"] = "カフェ・ストレガ";
    I18N_DATA.arcana.ja["아아… 실수해 버렸네?"] = "ああ…間違えちゃった";
    I18N_DATA.subtitles.en["나이트폴 이브"] = "Nightfall's Eve";
    I18N_DATA.subtitles.ja["나이트폴 이브"] = "ナイトフォール・イブ";
    I18N_DATA.arcana.en["여명의 무도"] = "Dance of Dawn";
    I18N_DATA.arcana.ja["여명의 무도"] = "暁の舞踏";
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
    Object.assign(I18N_DATA.ui.en, {"버터플라이 드림 레이시 추가 및 추천 세팅 반영(12.04)":"Butterfly Dream Lacy added with recommended builds (12.04)","방랑자 레이시 추천 아르카나 변경(12.04)":"Wanderer Lacy recommended Arcana updated (12.04)","여정 선택지 탭 변경(12.04)":"Journey choice tab updated (12.04)","AX1 - 치명타 확률이 95% 이상인 경우":"AX1 - When CRIT Rate is 95% or higher","AX5 - 치명타 확률이 부족한 경우":"AX5 - When CRIT Rate is insufficient","적중(2)는 투지(2)로 대체가능.":"Hit Set (2) can be replaced with Valor Set (2).","투지(2)는 적중(2)로 대체가능.":"Valor Set (2) can be replaced with Hit Set (2).","PVE 추천 장비 및 아르카나 세팅 반영":"Recommended PVE equipment and Arcana builds applied"});
    Object.assign(I18N_DATA.ui.ja, {"버터플라이 드림 레이시 추가 및 추천 세팅 반영(12.04)":"バタフライ・ドリーム レイシー追加・おすすめセッティング反映 (12.04)","방랑자 레이시 추천 아르카나 변경(12.04)":"放浪者 レイシー おすすめアルカナ変更 (12.04)","여정 선택지 탭 변경(12.04)":"旅程選択肢タブを更新 (12.04)","AX1 - 치명타 확률이 95% 이상인 경우":"AX1 - 会心率が95%以上の場合","AX5 - 치명타 확률이 부족한 경우":"AX5 - 会心率が不足している場合","적중(2)는 투지(2)로 대체가능.":"命中(2)は闘志(2)に代替可能。","투지(2)는 적중(2)로 대체가능.":"闘志(2)は命中(2)に代替可能。","PVE 추천 장비 및 아르카나 세팅 반영":"PVEおすすめ装備・アルカナセッティング反映"});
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
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"하늘의 심판","note":""},{"name":"이게 옷이라고요?","note":"필수"},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 죽음이 둘을 갈라놓을 때까지 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 불굴의 역작","note":"부족한 자리 대체"},null,null]
      },
      "luna": {
        pve: [{"name":"단점 보완 맞춤 훈련 or 끝나지 않는 춤","note":""},{"name":"빛을 쫓아라!","note":"필수"},{"name":"하늘의 심판 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":""},{"name":"죽음이 둘을 갈라놓을 때까지","note":""},{"name":"꽃들에게 죽음을","note":""}],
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

    // 스트라이커 개별 지정 세팅: 기존 공용 교체 규칙에서 제외합니다.
    // Nightfall's Eve Carnelia: keep the individually specified equipment and Arcana setup.
    const nightfallCarnelia = SAVIORS.find(savior => savior.id === "carnelia-moon-striker");
    if (nightfallCarnelia) {
      nightfallCarnelia.summary = "PVE 추천 장비 및 아르카나 세팅 반영";
      const detail = nightfallCarnelia.detail || (nightfallCarnelia.detail = {});
      detail.equipment = {
        ...(detail.equipment || {}),
        pve: {
          necklace: "속도",
          ring: "공격력%",
          sets: ["통찰(4) + 투지(2)", "파괴(4) + 투지(2)"],
          recommendedSetCount: 1,
          potential: "AX5 - 치명타 확률이 부족한 경우",
          note: ""
        }
      };
    }
    ARCANA_DETAIL_IDS["여명의 무도"] = 7106501;
    ARCANA_LIBRARY["여명의 무도"] = [{ name: "여명의 무도", image: "./data/arcana-assets/cards/7106501.webp", detailId: 7106501 }];

    const carneliaTipParts = [
      { ko: "나이트폴 이브 카넬리아의 전용 아르카나인", en: "Nightfall's Eve Carnelia cannot equip her exclusive Arcana", ja: "ナイトフォール・イブ カネリアの専用アルカナ" },
      { ko: "와", en: " together with", ja: "と" },
      { ko: "은 동시에 장착할 수 없어. 카넬리아는 딜러이므로", en: " at the same time. As a damage dealer, Carnelia should prioritize", ja: "は同時に装着できないよ。カネリアはアタッカーなので、" },
      { ko: "를 필수로 채용하는 것을 권장해. 치명타 확률이 크게 부족하지 않다면 통찰 세트로 치명타 확률을 확보하고, 속도나 피해량을 높여 주는 카드를 채용하는 것을 권장해.", en: " as a required Arcana. Unless her CRIT Rate is severely lacking, use the Insight set to secure CRIT Rate and equip Arcana that improve Speed or damage.", ja: "を必須で編成することをおすすめするよ。会心率が大幅に不足していなければ、洞察セットで会心率を確保し、速度やダメージを高めるアルカナを編成することをおすすめするよ。" }
    ];

    const individualStrikerArcanaBuilds = {
      "carnelia-moon-striker": {
        pve: [
          { name: "단점 보완 맞춤 훈련", note: "" },
          { name: "끝나지 않는 춤 or 불굴의 역작", note: "" },
          { name: "음독의 각오", note: "" },
          { name: "여명의 무도", note: "필수" },
          { name: "하얀 달의 온기는 햇빛처럼", note: "" }
        ],
        alternatives: [
          { name: "노 페인, 노 게인", note: "단점 보완 맞춤 훈련 대체" },
          { name: "메이드 바이 페트라♡ or 별을 보며 꿈을 or 어느 한 기사의 맹세", note: "하얀 달의 온기는 햇빛처럼 대체" },
          { name: "완벽한 바니걸 or 자칭 베테랑 탐정의 수사법", note: "부족한 자리 대체" },
          null,
          null
        ]
      },
      "asherah-voyager": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"음독의 각오","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 자칭 베테랑 탐정의 수사법","note":"부족한 자리 대체"},null,null]
      },
      "charlotte": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"음독의 각오","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 자칭 베테랑 탐정의 수사법","note":"부족한 자리 대체"},null,null]
      },
      "lyn": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"음독의 각오","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 자칭 베테랑 탐정의 수사법","note":"부족한 자리 대체"},null,null]
      },
      "tyria": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"음독의 각오","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 자칭 베테랑 탐정의 수사법","note":"부족한 자리 대체"},null,null]
      },
      "ceres": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"음독의 각오","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 자칭 베테랑 탐정의 수사법","note":"부족한 자리 대체"},null,null]
      },
      "claire": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"음독의 각오","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 자칭 베테랑 탐정의 수사법","note":"부족한 자리 대체"},null,null]
      },
      "tanya": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"음독의 각오","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 자칭 베테랑 탐정의 수사법","note":"부족한 자리 대체"},null,null]
      },
      "bunny-scarlet": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"음독의 각오","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 자칭 베테랑 탐정의 수사법","note":"부족한 자리 대체"},null,null]
      },
      "seira": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"음독의 각오","note":""},{"name":"수마의 나들이","note":"필수"},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 불굴의 역작 or 자칭 베테랑 탐정의 수사법","note":"부족한 자리 대체"},null,null]
      },
      "roberta": {
        pve: [{"name":"단점 보완 맞춤 훈련 or 끝나지 않는 춤","note":""},{"name":"허수의 개척자 or 불굴의 역작 or 자칭 베테랑 탐정의 수사법 or 본 투 비 와일드 or 언더커버 캅","note":""},{"name":"음독의 각오","note":""},{"name":"서류 더미 위의 책임감","note":"필수"},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "gwen": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"불굴의 역작 or 허수의 개척자","note":""},{"name":"자칭 베테랑 탐정의 수사법","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 음독의 각오","note":"부족한 자리 대체"},null,null]
      },
      "asherah-order-striker": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"빛바랜 꿈","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"영원 속박의 굴레 or 누각 위, 유리달 맞이","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 불굴의 역작 or 자칭 베테랑 탐정의 수사법","note":"부족한 자리 대체"},null,null]
      }
    };
    const hasIndividualStrikerArcanaBuild = (id) => Object.prototype.hasOwnProperty.call(individualStrikerArcanaBuilds, id);
    for (const [id, build] of Object.entries(individualStrikerArcanaBuilds)) {
      const savior = SAVIORS.find((item) => item.id === id && item.className === "스트라이커");
      if (!savior) continue;
      const detail = savior.detail || (savior.detail = {});
      const arcana = detail.arcana || (detail.arcana = {});
      arcana.pve = build.pve.map((slot) => slot ? { ...slot } : null);
      arcana.alternatives = build.alternatives.map((slot) => slot ? { ...slot } : null);
      STRIKER_ARCANA_SWAP_IDS.delete(id);
    }
    const beforeIndividualStrikerAlternativeBuild = buildAlternativeArcana;
    buildAlternativeArcana = function (savior, pveArcana, existingAlternatives) {
      if (hasIndividualStrikerArcanaBuild(savior?.id)) {
        return Array.from({ length: 5 }, (_, index) => existingAlternatives?.[index] ? { ...existingAlternatives[index] } : null);
      }
      return beforeIndividualStrikerAlternativeBuild(savior, pveArcana, existingAlternatives);
    };
    const beforeIndividualStrikerAlternativeResolve = addEternalBondAlternativeForWhiteMoon;
    addEternalBondAlternativeForWhiteMoon = function (savior, pveArcana, existingAlternatives) {
      if (hasIndividualStrikerArcanaBuild(savior?.id)) {
        return Array.from({ length: 5 }, (_, index) => existingAlternatives?.[index] ? { ...existingAlternatives[index] } : null);
      }
      return beforeIndividualStrikerAlternativeResolve(savior, pveArcana, existingAlternatives);
    };

    // 어쌔신 개별 지정 세팅: 각 구원자의 추천/대체 슬롯을 독립적으로 유지합니다.
    I18N_DATA.ui.en["필수"] = "Required";
    I18N_DATA.ui.ja["필수"] = "必須";
    const individualAssassinArcanaBuilds = {
      "trish": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"키라만큼 귀여워!","note":""},{"name":"귀로 없는 여정","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 불굴의 역작","note":"부족한 자리 대체"},null,null]
      },
      "epindel": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"키라만큼 귀여워!","note":""},{"name":"귀로 없는 여정","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 불굴의 역작","note":"부족한 자리 대체"},null,null]
      },
      "bunny-charlotte": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"키라만큼 귀여워!","note":""},{"name":"귀로 없는 여정","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 불굴의 역작","note":"부족한 자리 대체"},null,null]
      },
      "kyra": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"키라만큼 귀여워!","note":""},{"name":"귀로 없는 여정","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 불굴의 역작","note":"부족한 자리 대체"},null,null]
      },
      "marcille": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"키라만큼 귀여워!","note":""},{"name":"귀로 없는 여정","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 불굴의 역작","note":"부족한 자리 대체"},null,null]
      },
      "bunny-claire": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"키라만큼 귀여워!","note":""},{"name":"귀로 없는 여정","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 불굴의 역작","note":"부족한 자리 대체"},null,null]
      },
      "amora": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"키라만큼 귀여워!","note":""},{"name":"귀로 없는 여정","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 불굴의 역작","note":"부족한 자리 대체"},null,null]
      },
      "fei": {
        pve: [{"name":"끝나지 않는 춤 or 단점 보완 맞춤 훈련","note":""},{"name":"허수의 개척자 or 불굴의 역작","note":""},{"name":"귀로 없는 여정","note":""},{"name":"오늘의 한 걸음","note":"필수"},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "sunshine-cat-smile": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"키라만큼 귀여워!","note":""},{"name":"휴가 준비는 쇼핑에서부터!","note":"필수"},{"name":"귀로 없는 여정","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 불굴의 역작","note":"부족한 자리 대체"},null,null]
      },
      "lacy-sun-assassin": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"그대에게 헌사를","note":"필수"},{"name":"끝나지 않는 춤","note":""},{"name":"키라만큼 귀여워!","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 불굴의 역작 or 귀로 없는 여정","note":"부족한 자리 대체"},null,null]
      }
    };
    const hasIndividualAssassinArcanaBuild = (id) => Object.prototype.hasOwnProperty.call(individualAssassinArcanaBuilds, id);
    for (const [id, build] of Object.entries(individualAssassinArcanaBuilds)) {
      const savior = SAVIORS.find((item) => item.id === id && item.className === "어쌔신");
      if (!savior) continue;
      const detail = savior.detail || (savior.detail = {});
      const arcana = detail.arcana || (detail.arcana = {});
      arcana.pve = build.pve.map((slot) => slot ? { ...slot } : null);
      arcana.alternatives = build.alternatives.map((slot) => slot ? { ...slot } : null);
    }
    const beforeIndividualAssassinAlternativeBuild = buildAlternativeArcana;
    buildAlternativeArcana = function (savior, pveArcana, existingAlternatives) {
      if (hasIndividualAssassinArcanaBuild(savior?.id)) {
        return Array.from({ length: 5 }, (_, index) => existingAlternatives?.[index] ? { ...existingAlternatives[index] } : null);
      }
      return beforeIndividualAssassinAlternativeBuild(savior, pveArcana, existingAlternatives);
    };
    const beforeIndividualAssassinAlternativeResolve = addEternalBondAlternativeForWhiteMoon;
    addEternalBondAlternativeForWhiteMoon = function (savior, pveArcana, existingAlternatives) {
      if (hasIndividualAssassinArcanaBuild(savior?.id)) {
        return Array.from({ length: 5 }, (_, index) => existingAlternatives?.[index] ? { ...existingAlternatives[index] } : null);
      }
      return beforeIndividualAssassinAlternativeResolve(savior, pveArcana, existingAlternatives);
    };

    // 레인저 개별 지정 세팅: 기존 추천 카드의 구성과 개별 예외를 유지합니다.
    const individualRangerArcanaBuilds = {
      "smile": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"불굴의 역작","note":""},{"name":"종말은 소녀의 얼굴을 하고 있다.","note":""},{"name":"휴가 준비는 쇼핑에서부터!","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 끝나지 않는 춤","note":"부족한 자리 대체"},null,null]
      },
      "bell": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"종말은 소녀의 얼굴을 하고 있다.","note":""},{"name":"불굴의 역작","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "cristelle": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"영원 속박의 굴레","note":""},{"name":"하얀 달의 온기는 햇빛처럼","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도","note":"꽃들에게 죽음을 대체"},{"name":"어느 한 기사의 맹세 or 완벽한 바니걸 or 누각 위, 유리달 맞이 or 불굴의 역작","note":"부족한 자리 대체"},null,null]
      },
      "lugh": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"불굴의 역작","note":""},{"name":"탐닉자의 유흥거리","note":""},{"name":"영원 속박의 굴레","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 누각 위, 유리달 맞이 or 끝나지 않는 춤","note":"부족한 자리 대체"},null,null]
      },
      "lydia": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"불굴의 역작","note":""},{"name":"종말은 소녀의 얼굴을 하고 있다.","note":""},{"name":"이게 옷이라고요?","note":"필수"},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 끝나지 않는 춤","note":"부족한 자리 대체"},null,null]
      },
      "petra": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"불굴의 역작","note":""},{"name":"하얀 달의 온기는 햇빛처럼","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도","note":"꽃들에게 죽음을 대체"},{"name":"어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "scarlet": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"불굴의 역작","note":""},{"name":"하얀 달의 온기는 햇빛처럼","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도","note":"꽃들에게 죽음을 대체"},{"name":"어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "lacy": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"하얀 달의 온기는 햇빛처럼 or 누각 위, 유리달 맞이 or 영원 속박의 굴레","note":""},{"name":"그대에게 헌사를","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도","note":"꽃들에게 죽음을 대체"},{"name":"어느 한 기사의 맹세 or 완벽한 바니걸 or 불굴의 역작","note":"부족한 자리 대체"},null,null]
      },
      "naru": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"불굴의 역작","note":""},{"name":"하얀 달의 온기는 햇빛처럼","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도","note":"꽃들에게 죽음을 대체"},{"name":"어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "clarissa": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"끝나지 않는 춤","note":""},{"name":"불굴의 역작","note":""},{"name":"탐닉자의 유흥거리","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이","note":"부족한 자리 대체"},null,null]
      },
      "yoo-mina": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"불굴의 역작","note":""},{"name":"종말은 소녀의 얼굴을 하고 있다.","note":""},{"name":"하얀 달의 온기는 햇빛처럼","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도","note":"꽃들에게 죽음을 대체"},{"name":"어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 끝나지 않는 춤","note":"부족한 자리 대체"},null,null]
      },
      "rosaria": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"불굴의 역작","note":""},{"name":"종말은 소녀의 얼굴을 하고 있다.","note":""},{"name":"하얀 달의 온기는 햇빛처럼","note":""},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도","note":"꽃들에게 죽음을 대체"},{"name":"어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 끝나지 않는 춤","note":"부족한 자리 대체"},null,null]
      },
      "professor-m": {
        pve: [{"name":"단점 보완 맞춤 훈련","note":""},{"name":"불굴의 역작","note":""},{"name":"허수의 개척자","note":""},{"name":"탐닉자의 유흥거리","note":"필수"},{"name":"꽃들에게 죽음을","note":""}],
        alternatives: [{"name":"노 페인, 노 게인","note":"단점 보완 맞춤 훈련 대체"},{"name":"메이드 바이 페트라♡ or 별을 보며 꿈을 or 깊은 애도","note":"꽃들에게 죽음을 대체"},{"name":"하얀 달의 온기는 햇빛처럼 or 어느 한 기사의 맹세 or 완벽한 바니걸 or 영원 속박의 굴레 or 누각 위, 유리달 맞이 or 끝나지 않는 춤","note":"부족한 자리 대체"},null,null]
      }
    };
    const hasIndividualRangerArcanaBuild = (id) => Object.prototype.hasOwnProperty.call(individualRangerArcanaBuilds, id);
    for (const [id, build] of Object.entries(individualRangerArcanaBuilds)) {
      const savior = SAVIORS.find((item) => item.id === id && item.className === "레인저");
      if (!savior) continue;
      const detail = savior.detail || (savior.detail = {});
      const arcana = detail.arcana || (detail.arcana = {});
      arcana.pve = build.pve.map((slot) => slot ? { ...slot } : null);
      arcana.alternatives = build.alternatives.map((slot) => slot ? { ...slot } : null);
      arcana.individualRangerBuild = true;
    }
    const beforeIndividualRangerAlternativeBuild = buildAlternativeArcana;
    buildAlternativeArcana = function (savior, pveArcana, existingAlternatives) {
      if (hasIndividualRangerArcanaBuild(savior?.id)) return Array.from({ length: 5 }, (_, index) => existingAlternatives?.[index] ? { ...existingAlternatives[index] } : null);
      return beforeIndividualRangerAlternativeBuild(savior, pveArcana, existingAlternatives);
    };
    const beforeIndividualRangerAlternativeResolve = addEternalBondAlternativeForWhiteMoon;
    addEternalBondAlternativeForWhiteMoon = function (savior, pveArcana, existingAlternatives) {
      if (hasIndividualRangerArcanaBuild(savior?.id)) return Array.from({ length: 5 }, (_, index) => existingAlternatives?.[index] ? { ...existingAlternatives[index] } : null);
      return beforeIndividualRangerAlternativeResolve(savior, pveArcana, existingAlternatives);
    };

    // 베로롱 TIP: 캐스터·스트라이커·어쌔신·레인저 개별 세팅과 독립된 안내 박스입니다.
    Object.assign(I18N_DATA.ui.en, {"베로롱 TIP.":"Berorong TIP.","부족한 자리 대체 아르카나에 대해 설명해 줄게BERO!":"Let me explain which Arcana can fill open slots, BERO!","는 속도":" increase Speed","를 높여 주기 때문에 대부분의 구원자에게 무난하게 사용할 수 있어.":", making them reliable choices for most Saviors.","은 치명타 확률과 생명력":" increases Crit Rate and HP","을 높여 줘서 공격 능력과 생존력을 함께 챙기기에 좋아.":", helping improve both damage and survivability.","는 공격력":" increase ATK","을 높여 주기 때문에 딜러의 부족한 자리를 채우기에 좋아.":", making them useful for filling open slots in a damage dealer's build.","그 외의 아르카나는 클래스와 구원자의 특성에 따라 효율이 달라질 수 있어. 어떤 아르카나를 사용해야 할지 모르겠다면, 평소 이용하는 커뮤니티에 도움을 구하길 바라BERO!":"Other Arcana may vary in effectiveness depending on the class and Savior. If you're unsure which to use, ask your usual community for advice, BERO!"});
    Object.assign(I18N_DATA.ui.ja, {"베로롱 TIP.":"ベロロン TIP.","부족한 자리 대체 아르카나에 대해 설명해 줄게BERO!":"不足枠を埋める代替アルカナについて説明するねBERO！","는 속도":"は速度","를 높여 주기 때문에 대부분의 구원자에게 무난하게 사용할 수 있어.":"を高めてくれるので、ほとんどの救援者に使いやすいよ。","은 치명타 확률과 생명력":"はクリティカル率と生命力","을 높여 줘서 공격 능력과 생존력을 함께 챙기기에 좋아.":"を高めてくれるので、攻撃性能と生存力を両立しやすいよ。","는 공격력":"は攻撃力","을 높여 주기 때문에 딜러의 부족한 자리를 채우기에 좋아.":"を高めてくれるので、アタッカーの不足枠を埋めるのにおすすめだよ。","그 외의 아르카나는 클래스와 구원자의 특성에 따라 효율이 달라질 수 있어. 어떤 아르카나를 사용해야 할지 모르겠다면, 평소 이용하는 커뮤니티에 도움을 구하길 바라BERO!":"その他のアルカナはクラスや救援者の特性によって効果が変わるよ。どれを使えばいいか分からないときは、普段利用しているコミュニティで相談してみてねBERO！"});
    Object.assign(I18N_DATA.ui.en, {"은 속도":" increases Speed", "는 속도":" — Speed", "를 높여 주기 때문에 대부분의 구원자에게 무난하게 사용할 수 있어.":" boost; generally useful for most Saviors.", "는 공격력":" — ATK", "을 높여 주기 때문에 딜러의 부족한 자리를 채우기에 좋아.":" boost; useful for filling open slots in a damage dealer’s build."});
    I18N_DATA.ui.en["은 속도"] = " — Speed";
    I18N_DATA.ui.ja["은 속도"] = "は速度";
    Object.assign(I18N_DATA.ui.en, {"은 치명타 피해를 높여 주고, 많은 잠재력 포인트를 획득할 수 있게 해 줘. 덕분에 여정을 보다 쉽고 편하게 진행할 수 있어!":" increases Crit Damage and lets you earn a lot of Potential Points, making Journeys easier and more comfortable!","은 특정 조건을 충족하면 피해량을 높여 주는 아르카나야. 다만, 해당 조건을 충족하기 어려운 구원자에게는 사용을 권장하지 않아.":" increases damage when certain conditions are met. I don't recommend it for Saviors who have difficulty meeting those conditions.","은 어쌔신에게 매우 좋은 아르카나야. 추천 아르카나 중 보유하지 않은 것이 있다면 가장 먼저 대체 후보로 고려하면 돼!":" is a great Arcana for Assassins. If you are missing a recommended Arcana, consider this your first replacement choice!","는 캐스터에게 매우 좋은 아르카나야. 하지만 발동 조건이 있기 때문에, 구원자에 따라 효율이 크게 달라질 수 있으니 사용에 주의해야 해.":" is a great Arcana for Casters. However, it has activation requirements, so its effectiveness can vary considerably depending on the Savior. Be mindful when using it."});
    Object.assign(I18N_DATA.ui.ja, {"은 치명타 피해를 높여 주고, 많은 잠재력 포인트를 획득할 수 있게 해 줘. 덕분에 여정을 보다 쉽고 편하게 진행할 수 있어!":"は会心ダメージを高め、多くの潜在力ポイントを獲得できるようにしてくれるよ。おかげで旅程をより楽に進められるよ！","은 특정 조건을 충족하면 피해량을 높여 주는 아르카나야. 다만, 해당 조건을 충족하기 어려운 구원자에게는 사용을 권장하지 않아.":"は特定の条件を満たすとダメージを高めてくれるアルカナだよ。ただし、その条件を満たしにくい救援者にはおすすめしないよ。","은 어쌔신에게 매우 좋은 아르카나야. 추천 아르카나 중 보유하지 않은 것이 있다면 가장 먼저 대체 후보로 고려하면 돼!":"はアサシンにとても優秀なアルカナだよ。おすすめアルカナの中に持っていないものがあれば、まず代替候補として考えるといいよ！","는 캐스터에게 매우 좋은 아르카나야. 하지만 발동 조건이 있기 때문에, 구원자에 따라 효율이 크게 달라질 수 있으니 사용에 주의해야 해.":"はキャスターにとても優秀なアルカナだよ。ただし、発動条件があるため救援者によって効率が大きく変わることがあるので、使用時には注意してね。"});
    Object.assign(I18N_DATA.ui.en, {"은 모든 딜러가 사용할 수 있는 최고의 아르카나 중 하나야. 추천 아르카나 중 보유하지 않은 것이 있어 빈자리를 채워야 한다면, 가장 먼저 사용을 고려하면 돼!":" is one of the best Arcana for any damage dealer. If you are missing a recommended Arcana and need to fill an open slot, consider this one first!"});
    Object.assign(I18N_DATA.ui.ja, {"은 모든 딜러가 사용할 수 있는 최고의 아르카나 중 하나야. 추천 아르카나 중 보유하지 않은 것이 있어 빈자리를 채워야 한다면, 가장 먼저 사용을 고려하면 돼!":"はすべてのアタッカーに使える最高クラスのアルカナの一つだよ。おすすめアルカナの中に持っていないものがあり、空いた枠を埋めたいときは、真っ先に使用を検討してね！"});
    const berorongTipExtraNotes = [{"name":"불굴의 역작","description":"은 치명타 피해를 높여 주고, 많은 잠재력 포인트를 획득할 수 있게 해 줘. 덕분에 여정을 보다 쉽고 편하게 진행할 수 있어!"},{"name":"자칭 베테랑 탐정의 수사법","description":"은 특정 조건을 충족하면 피해량을 높여 주는 아르카나야. 다만, 해당 조건을 충족하기 어려운 구원자에게는 사용을 권장하지 않아."},{"name":"귀로 없는 여정","description":"은 어쌔신에게 매우 좋은 아르카나야. 추천 아르카나 중 보유하지 않은 것이 있다면 가장 먼저 대체 후보로 고려하면 돼!"},{"name":"죽음이 둘을 갈라놓을 때까지","description":"는 캐스터에게 매우 좋은 아르카나야. 하지만 발동 조건이 있기 때문에, 구원자에 따라 효율이 크게 달라질 수 있으니 사용에 주의해야 해."},{"name":"끝나지 않는 춤","description":"은 모든 딜러가 사용할 수 있는 최고의 아르카나 중 하나야. 추천 아르카나 중 보유하지 않은 것이 있어 빈자리를 채워야 한다면, 가장 먼저 사용을 고려하면 돼!"}];
    const berorongTipCards = ["하얀 달의 온기는 햇빛처럼", "어느 한 기사의 맹세", "완벽한 바니걸", "영원 속박의 굴레", "누각 위, 유리달 맞이", ...berorongTipExtraNotes.map((item) => item.name)];
    const berorongTipLink = (name, index) => `‘<button type="button" class="berorong-tip-link" data-berorong-card="${index}" aria-pressed="false" data-i18n-kind="arcana" data-i18n-source="${escapeHtml(name)}">${escapeHtml(name)}</button>’`;
    const carneliaTipCards = ["여명의 무도", "꽃들에게 죽음을"].map((name, offset) => ({ name, index: berorongTipCards.length + offset }));
    const carneliaTipMarkup = () => {
      const [dawn, flowers] = carneliaTipCards;
      const part = index => `<span data-carnelia-tip-part="${index}">${escapeHtml(carneliaTipParts[index][currentLanguage] || carneliaTipParts[index].ko)}</span>`;
      return `<p>${part(0)} ${berorongTipLink(dawn.name, dawn.index)}${part(1)} ${berorongTipLink(flowers.name, flowers.index)}${part(2)} ${berorongTipLink(dawn.name, dawn.index)}${part(3)}</p>`;
    };
    // Keep the four prose fragments localized without adding short global translation keys.
    const beforeCarneliaTipLanguage = applyLanguageToDOM;
    applyLanguageToDOM = function(root = document.body) {
      beforeCarneliaTipLanguage(root);
      root?.querySelectorAll?.("[data-carnelia-tip-part]").forEach(node => {
        const part = carneliaTipParts[Number(node.dataset.carneliaTipPart)];
        if (part) node.textContent = part[currentLanguage] || part.ko;
      });
    };
    Object.assign(I18N_DATA.ui.en, {
      "은 고난이도 공허체를 상대할 때 넣는 걸 추천해!": " is recommended when facing high-difficulty Void Entities!",
      "는 강인도를 높여 주기 때문에 코스모 게이트나 특정 상황에서는 매우 유용해!": " increase Toughness, making them very useful in Cosmo Gate or certain situations!",
      "는 보호 아르카나라서 가능하면 사용하지 않는 걸 추천해. 여정이 어려워질 수 있어!": " is a Protection Arcana, so I recommend avoiding it if possible. It can make your Journey more difficult!"
    });
    Object.assign(I18N_DATA.ui.ja, {
      "은 고난이도 공허체를 상대할 때 넣는 걸 추천해!": "は高難易度の虚空体に挑むときに編成するのがおすすめだよ！",
      "는 강인도를 높여 주기 때문에 코스모 게이트나 특정 상황에서는 매우 유용해!": "は強靭度を高めてくれるので、コスモゲートや特定の状況でとても役立つよ！",
      "는 보호 아르카나라서 가능하면 사용하지 않는 걸 추천해. 여정이 어려워질 수 있어!": "は保護のアルカナだから、できるだけ使用しないことをおすすめするよ。旅程が難しくなることがあるよ！"
    });
    const defenderTipCards = ["한여름밤의 하늘", "언더커버 캅", "본 투 비 와일드", "만족스러운 식사"]
      .map((name, index) => ({ name, index: berorongTipCards.length + carneliaTipCards.length + index }));
    const defenderTipMarkup = () => {
      const [sky, cop, wild, meal] = defenderTipCards;
      return `
        <p>${berorongTipLink(sky.name, sky.index)}<span>은 고난이도 공허체를 상대할 때 넣는 걸 추천해!</span></p>
        <p>부족한 자리 대체 아르카나에 대해 설명해 줄게BERO!</p>
        <p>${berorongTipLink(cop.name, cop.index)}, ${berorongTipLink(wild.name, wild.index)}<span>는 강인도를 높여 주기 때문에 코스모 게이트나 특정 상황에서는 매우 유용해!</span></p>
        <p>${berorongTipLink(meal.name, meal.index)}<span>는 보호 아르카나라서 가능하면 사용하지 않는 걸 추천해. 여정이 어려워질 수 있어!</span></p>`;
    };
    const beforeBerorongArcanaTip = createSaviorArcanaSettingMarkup;
    createSaviorArcanaSettingMarkup = function (savior, pveArcana, alternativeArcana) {
      const markup = beforeBerorongArcanaTip(savior, pveArcana, alternativeArcana);
      const isCommonDefender = savior?.className === "디펜더" && savior.id !== "white-pearl-luna";
      if (!isCommonDefender && !hasIndividualCasterArcanaBuild(savior?.id) && !hasIndividualStrikerArcanaBuild(savior?.id) && !hasIndividualAssassinArcanaBuild(savior?.id) && !hasIndividualRangerArcanaBuild(savior?.id)) return markup;
      const namesFromSlots = (slots) => new Set((slots || []).flatMap((slot) => slot?.name ? String(slot.name).split(/\s+or\s+/i).map((name) => name.trim()) : []));
      const recommended = namesFromSlots(pveArcana);
      const alternatives = namesFromSlots(alternativeArcana);
      const visibleCards = berorongTipCards.map((name, index) => ({ name, index })).filter(({ name }) => !recommended.has(name) && alternatives.has(name));
      const isNightfallCarnelia = savior?.id === "carnelia-moon-striker";
      const previewCards = isCommonDefender ? defenderTipCards : isNightfallCarnelia ? [...visibleCards, ...carneliaTipCards] : visibleCards;
      const renderTipGroup = (indices, stat, description) => {
        const cards = visibleCards.filter(({ index }) => indices.includes(index));
        if (!cards.length) return "";
        const label = indices[0] === 0 && cards.length === 1 && cards[0].index === 0 ? "은 속도" : stat;
        return `<p>${cards.map(({ name, index }) => berorongTipLink(name, index)).join(", ")}<strong style="font-weight:950">${label}</strong><span>${description}</span></p>`;
      };
      if (!previewCards.length) return markup;
      const foldTip = document.documentElement.classList.contains("ui-review");
      const tipHeader = `<img class="berorong-tip-mascot" src="./assets/berorong-tip.webp" width="220" height="161" alt="" loading="lazy" decoding="async">
          <h3>베로롱 TIP.</h3>`;
      return markup + `
        <${foldTip ? "details" : "aside"} class="berorong-arcana-tip" aria-label="베로롱 TIP.">
          ${foldTip ? `<summary>${tipHeader}<span class="click-cue" aria-hidden="true">CLICK</span></summary>` : ""}
          <div class="berorong-tip-preview" aria-live="polite" hidden>
            ${previewCards.map(({ name, index }) => {
              const choice = resolveArcanaChoices(name)[0];
              if (!choice?.image) return "";
              return `<figure data-berorong-card-image="${index}" hidden><img src="${escapeHtml(choice.image)}" alt="" loading="lazy" decoding="async"><figcaption data-i18n-kind="arcana" data-i18n-source="${escapeHtml(name)}">${escapeHtml(name)}</figcaption></figure>`;
            }).join("")}
          </div>
          ${foldTip ? "" : tipHeader}
          <div class="berorong-tip-copy">
            ${isCommonDefender ? defenderTipMarkup() : `
            <p>부족한 자리 대체 아르카나에 대해 설명해 줄게BERO!</p>
            ${renderTipGroup([0, 1], "는 속도", "를 높여 주기 때문에 대부분의 구원자에게 무난하게 사용할 수 있어.")}
            ${renderTipGroup([2], "은 치명타 확률과 생명력", "을 높여 줘서 공격 능력과 생존력을 함께 챙기기에 좋아.")}
            ${renderTipGroup([3, 4], "는 공격력", "을 높여 주기 때문에 딜러의 부족한 자리를 채우기에 좋아.")}
            ${berorongTipExtraNotes.map(({ name, description }) => {
              const card = visibleCards.find((item) => item.name === name);
              return card ? `<p>${berorongTipLink(name, card.index)}<span>${escapeHtml(description)}</span></p>` : "";
            }).join("")}
            ${isNightfallCarnelia ? carneliaTipMarkup() : ""}`}
            <p>그 외의 아르카나는 클래스와 구원자의 특성에 따라 효율이 달라질 수 있어. 어떤 아르카나를 사용해야 할지 모르겠다면, 평소 이용하는 커뮤니티에 도움을 구하길 바라BERO!</p>
          </div>
        </${foldTip ? "details" : "aside"}>
      `;
    };
    // TIP 전용 카드 미리보기: 기존 추천/대체 잠재력 미리보기와 상태를 공유하지 않습니다.
    detailContent.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-berorong-card]");
      const tip = button?.closest(".berorong-arcana-tip");
      if (!tip) return;
      const preview = tip.querySelector(".berorong-tip-preview");
      const id = button.dataset.berorongCard;
      const active = button.getAttribute("aria-pressed") !== "true" &&
        !!preview.querySelector(`[data-berorong-card-image="${id}"]`);
      tip.querySelectorAll("button[data-berorong-card]").forEach((item) =>
        item.setAttribute("aria-pressed", String(active && item.dataset.berorongCard === id)));
      preview.querySelectorAll("[data-berorong-card-image]").forEach((figure) =>
        figure.hidden = !(active && figure.dataset.berorongCardImage === id));
      preview.hidden = !active;
    });

    Object.assign(I18N_DATA.ui.en, {
      "디펜더 추천 아르카나 갱신(12.31)": "Defender Arcana recommendations updated (12.31)",
      "디펜더 루나를 제외한 모든 디펜더의 추천 장비·잠재력·아르카나 세팅을 갱신했습니다. 활용도가 낮아진 공격형 디펜더 세팅은 제외했습니다.": "Updated recommended equipment, Potential and Arcana builds for all Defenders except Luna. Removed offensive Defender builds due to their reduced usefulness.",
      "카페 스트레가 세라 추가 및 추천 세팅 반영(12.31)": "Cafe Strega Sera added with recommended builds (12.31)",
      "신규 구원자와 전용 아르카나 ‘아아… 실수해 버렸네?’를 추가했습니다. 추천 장비·아르카나 세팅과 여정 선택지도 반영했습니다.": "Added the new Savior and her exclusive Arcana, Aah... My Mistake? Recommended equipment and Arcana builds and Journey choices have also been updated.",
      "나이트폴 이브 카넬리아 추가 및 추천 세팅 반영(12.17)": "Nightfall's Eve Carnelia added with recommended builds (12.17)",
      "신규 구원자와 전용 아르카나 ‘여명의 무도’를 추가했습니다. 추천 장비·아르카나 세팅과 여정 선택지도 반영했습니다.": "Added the new Savior and her exclusive Arcana, Dance of Dawn. Recommended equipment and Arcana builds and Journey choices have also been updated.",
      "버터플라이 드림 레이시 밸런스 패치 반영(12.17)": "Butterfly Dream Lacy balance patch applied (12.17)",
      "밸런스 패치에 맞춰 스킬 설명과 레벨별 강화 정보를 갱신했습니다.": "Updated skill descriptions and level-by-level upgrade information to reflect the balance patch.",
      "사이트 UI 개선(12.13)": "Site UI improvements (12.13)",
      "첫 화면의 안내와 베로롱 TIP에 접기·펼치기 기능을 추가하고, 장비 및 아르카나 세팅을 한눈에 비교할 수 있도록 개선했습니다.": "Added collapsible guides and Berorong TIP sections, and improved the layout for easy comparison of equipment and Arcana builds.",
      "구원자별 추천·대체 아르카나 최신화(12.13)": "Recommended and alternative Arcana updated (12.13)",
      "서포터와 디펜더를 제외한 모든 구원자의 추천·대체 아르카나를 정리하고, 슬롯별로 확인할 수 있도록 개선했습니다.": "Updated the recommended and alternative Arcana for every Savior except Supporters and Defenders, with options organized by slot."
    });
    Object.assign(I18N_DATA.ui.ja, {
      "디펜더 추천 아르카나 갱신(12.31)": "ディフェンダーのおすすめアルカナを更新 (12.31)",
      "디펜더 루나를 제외한 모든 디펜더의 추천 장비·잠재력·아르카나 세팅을 갱신했습니다. 활용도가 낮아진 공격형 디펜더 세팅은 제외했습니다.": "ルナを除く全ディフェンダーのおすすめ装備・潜在力・アルカナ編成を更新しました。活用機会が減った攻撃型ディフェンダーの編成は削除しました。",
      "카페 스트레가 세라 추가 및 추천 세팅 반영(12.31)": "カフェ・ストレガ セラ追加・おすすめセッティング反映 (12.31)",
      "신규 구원자와 전용 아르카나 ‘아아… 실수해 버렸네?’를 추가했습니다. 추천 장비·아르카나 세팅과 여정 선택지도 반영했습니다.": "新セイヴァーと専用アルカナ「ああ…間違えちゃった」を追加しました。おすすめ装備・アルカナ編成と旅程選択肢にも反映しました。",
      "나이트폴 이브 카넬리아 추가 및 추천 세팅 반영(12.17)": "ナイトフォール・イブ カネリア追加・おすすめセッティング反映 (12.17)",
      "신규 구원자와 전용 아르카나 ‘여명의 무도’를 추가했습니다. 추천 장비·아르카나 세팅과 여정 선택지도 반영했습니다.": "新セイヴァーと専用アルカナ「暁の舞踏」を追加しました。おすすめ装備・アルカナ編成と旅程選択肢にも反映しました。",
      "버터플라이 드림 레이시 밸런스 패치 반영(12.17)": "バタフライ・ドリーム レイシーのバランス調整反映 (12.17)",
      "밸런스 패치에 맞춰 스킬 설명과 레벨별 강화 정보를 갱신했습니다.": "バランス調整に合わせて、スキル説明とレベル別強化情報を更新しました。",
      "사이트 UI 개선(12.13)": "サイトUIを改善 (12.13)",
      "첫 화면의 안내와 베로롱 TIP에 접기·펼치기 기능을 추가하고, 장비 및 아르카나 세팅을 한눈에 비교할 수 있도록 개선했습니다.": "トップページの案内とベロロンTIPに開閉機能を追加し、装備・アルカナ編成をひと目で比較できるように改善しました。",
      "구원자별 추천·대체 아르카나 최신화(12.13)": "セイヴァー別のおすすめ・代替アルカナを更新 (12.13)",
      "서포터와 디펜더를 제외한 모든 구원자의 추천·대체 아르카나를 정리하고, 슬롯별로 확인할 수 있도록 개선했습니다.": "サポーターとディフェンダーを除く全セイヴァーのおすすめ・代替アルカナを整理し、スロットごとに確認できるように改善しました。"
    });
    const updateNotice = document.querySelector("#savior-update-notice");
    const updateList = updateNotice?.querySelector(".site-update-list");
    if (updateList) {
      updateList.innerHTML = `
        <li><strong>디펜더 추천 아르카나 갱신(12.31)</strong><br><span>디펜더 루나를 제외한 모든 디펜더의 추천 장비·잠재력·아르카나 세팅을 갱신했습니다. 활용도가 낮아진 공격형 디펜더 세팅은 제외했습니다.</span></li>
        <li><strong>카페 스트레가 세라 추가 및 추천 세팅 반영(12.31)</strong><br><span>신규 구원자와 전용 아르카나 ‘아아… 실수해 버렸네?’를 추가했습니다. 추천 장비·아르카나 세팅과 여정 선택지도 반영했습니다.</span></li>
        <li><strong>나이트폴 이브 카넬리아 추가 및 추천 세팅 반영(12.17)</strong><br><span>신규 구원자와 전용 아르카나 ‘여명의 무도’를 추가했습니다. 추천 장비·아르카나 세팅과 여정 선택지도 반영했습니다.</span></li>
        <li><strong>버터플라이 드림 레이시 밸런스 패치 반영(12.17)</strong><br><span>밸런스 패치에 맞춰 스킬 설명과 레벨별 강화 정보를 갱신했습니다.</span></li>
        <li><strong>사이트 UI 개선(12.13)</strong><br><span>첫 화면의 안내와 베로롱 TIP에 접기·펼치기 기능을 추가하고, 장비 및 아르카나 세팅을 한눈에 비교할 수 있도록 개선했습니다.</span></li>
        <li><strong>구원자별 추천·대체 아르카나 최신화(12.13)</strong><br><span>서포터와 디펜더를 제외한 모든 구원자의 추천·대체 아르카나를 정리하고, 슬롯별로 확인할 수 있도록 개선했습니다.</span></li>
        <li>버터플라이 드림 레이시 추가 및 추천 세팅 반영(12.04)</li>
        <li>방랑자 레이시 추천 아르카나 변경(12.04)</li>
        <li>여정 선택지 탭 변경(12.04)</li>
        <li>파티조합 가이드 추가(11.16)</li>
        <li>편애의 마녀, 길레 추가 및 추천 세팅 반영(11.12)</li>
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
