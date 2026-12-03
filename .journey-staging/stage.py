import hashlib,json,pathlib,re,tarfile,subprocess
root=pathlib.Path(".")
target=root/"data/journey-20261203"
target.mkdir(parents=True,exist_ok=True)
def sha(b):
    return hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()
with tarfile.open("/tmp/journey-source.tar.gz","r:gz") as archive:
    members=[m for m in archive.getmembers() if m.isfile()]
    files={m.name.split("/",1)[1]:m for m in members}
    def read(p):
        return archive.extractfile(files[p]).read()
    raw=read("resolved/journey_choice.json")
    assert sha(raw)=="d85aea432e589943060f5101ea597cf07357fe4c","Source snapshot mismatch"
    data=json.loads(raw)
    def prune(x):
        if isinstance(x,dict):
            return {k:prune(v) for k,v in x.items() if k not in ("zh-CN","zh-TW")}
        if isinstance(x,list): return [prune(v) for v in x]
        return x
    data=prune(data)
    old=json.loads((root/"data/journey/ko/journey.json").read_text())
    data["_categories"]={"리세트의 일과":"reset","리세트의 유혹":"reset","리세트의 행운":"reset","리세트의 휴가":"reset","리세트의 우울":"reset","리세트의 친구":"reset","레이더스 인카운터 승리":"raid","레이더스 인카운터 패배":"raid","슬라포칼립스 승리":"raid","슬라포칼립스 패배":"raid","스틸 컴 인 승리":"raid","스틸 컴 인 패배":"raid","런 어 웨이 솔저스 승리":"raid","런 어 웨이 솔저스 패배":"raid","노 포션, 노 패션! 승리":"raid","노 포션, 노 패션! 패배":"raid","미궁 탐사":"aganon","습격":"aganon","구명의 선물":"aganon","갑작스러운 조우 - 슬라임":"aganon","단원과의 식사":"aganon","단원과의 관람":"aganon","단원과의 대화":"aganon","단원과의 산책":"aganon","비치발리볼 대회 예선전":"flora","비치발리볼 대회 준결승전":"flora","행복의 선물":"flora","비치발리볼 대회 결승전 승리":"flora","갑작스러운 조우 - 약탈자":"flora","온천 축제 준비":"kalaid","축제의 불청객":"kalaid","인연의 선물":"kalaid","물길 개척단 호위 승리":"kalaid","갑작스러운 조우 - 강도 기사":"kalaid","오늘의 날씨 - 돌풍":"weather","오늘의 날씨 - 호우":"weather","오늘의 날씨 - 쾌청":"weather","오늘의 날씨 - 안개":"weather","오늘의 날씨 - 낙뢰":"weather","오늘의 날씨 - 순풍":"weather","오늘의 날씨 - 열대야":"weather","오늘의 날씨 - 폭설":"weather"}
    b=json.dumps(data,ensure_ascii=False,separators=(",",":")).encode()
    assert sha(b)=="08af11a4b7c49f3d073a0d437ff65bba36294fd5","Transformed data mismatch"
    (target/"journey-choice.json").write_bytes(b)
    assets=set()
    def scan(x):
        if isinstance(x,dict):
            for v in x.values(): scan(v)
        elif isinstance(x,list):
            for v in x: scan(v)
        elif isinstance(x,str) and re.fullmatch(r"images/[a-zA-Z0-9_./-]+\.webp",x) and ".." not in x:
            assets.add(x)
    scan(data)
    assert len(assets)==243,len(assets)
    for p in sorted(assets):
        dest=target/p
        dest.parent.mkdir(parents=True,exist_ok=True)
        dest.write_bytes(read(p))
        assert dest.read_bytes()[:4]==b"RIFF",p
    (target/"SOURCE-NOTICE.txt").write_bytes(read("LICENSE"))
    assert len(data["arcanas"])==86 and len(data["journeys"])==82
    arcana_events=sum(len(a["events"]) for a in data["arcanas"])
    variants=sum(len(c["variants"]) for e in list(data["journeys"].values())+[e for a in data["arcanas"] for e in a["events"]] for c in e["choices"])
    assert arcana_events==218 and variants==610,(arcana_events,variants)
    meta={"built_at":"2026-12-03T14:10:15Z","arcanas":86,"journeys":82,"arcana_events":218,"variants":610,"referenced_assets":243,"included_assets":243,"missing_assets":[],"languages":["ko","en","ja"],"source_match_except_image_extensions":True}
    (target/"meta.json").write_text(json.dumps(meta,indent=2,ensure_ascii=False)+"\n")
core=root/"app-core.js"
old=core.read_text()
route='''  // 여정 데이터/백업 로직은 유지하되, 사이트 내부 여정 화면은 공개하지 않는다.
  // 여정 탭 또는 #journey 접근 시 외부 여정 선택 사이트로 이동한다.
  if (section === "journey") {
    window.location.href = JOURNEY_EXTERNAL_URL;
    return;
  }
  if (section === "arcana") {'''
replacement='''  if (section === "journey") {
    simpleContent.innerHTML = createJourneyDatabaseMarkup();
  } else if (section === "arcana") {'''
init='  if (section === "arcana") initializeArcanaDatabase();'
for marker in (route,init,"function renderJourneyDatabaseResults() {","async function loadJourneyDatabase() {","function bindJourneyDatabaseControls() {","function updateJourneyControlState() {"):
    assert old.count(marker)==1,marker
new=old.replace(route,replacement,1).replace(init,init+'\n  if (section === "journey") initializeJourneyDatabase();',1)
new=new.replace("function renderJourneyDatabaseResults() {","function renderJourneyDatabaseResultsLegacy() {",1).replace("async function loadJourneyDatabase() {","async function loadJourneyDatabaseLegacy() {",1)
new+="\n\n"+(root/".journey-staging/renderer.js").read_text()+"\nfunction renderJourneyDatabaseResults() { return renderLatestJourneyResults(); }\nasync function loadJourneyDatabase() { return loadLatestJourneyDatabase(); }\n"
core.write_text(new)
subprocess.run(["node","--check","app-core.js"],check=True)
print("Validated 86 Arcana, 82 Journey events, 218 Arcana events, 610 variants, 243 local images, and JS syntax.")
