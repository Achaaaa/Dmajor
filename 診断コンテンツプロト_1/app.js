const questions = [
  {
    no: 1,
    axis: "V/R",
    aSide: "V",
    bSide: "R",
    question: "友人へのプレゼントを選ぶとき大切にするのは？",
    a: "「これ、あの人が好きそう！」と思うこと",
    b: "相手にとって役立つかどうか",
  },
  {
    no: 2,
    axis: "V/R",
    aSide: "V",
    bSide: "R",
    question: "レストランを選ぶなら？",
    a: "「行ってみたい！」とピンと来たお店",
    b: "クチコミ・評価が良いお店",
  },
  {
    no: 3,
    axis: "V/R",
    aSide: "V",
    bSide: "R",
    question: "言葉で説明できないような価値は大切だと思う",
    a: "とてもそう思う",
    b: "あまりそう思わない",
  },
  {
    no: 4,
    axis: "V/R",
    aSide: "V",
    bSide: "R",
    question: "「理想の家」と聞いて思い浮かぶのは？",
    a: "帰りたくなる家",
    b: "便利で快適に過ごせる家",
  },
  {
    no: 5,
    axis: "V/R",
    aSide: "V",
    bSide: "R",
    question: "インテリア・家具を見るとき",
    a: "好きかどうかが先に来る",
    b: "必要かどうかが先に来る",
  },
  {
    no: 6,
    axis: "E/D",
    aSide: "E",
    bSide: "D",
    question: "旅行に行くときは？",
    a: "計画は立て過ぎずに行く",
    b: "事前にしっかり計画してから行く",
  },
  {
    no: 7,
    axis: "E/D",
    aSide: "E",
    bSide: "D",
    question: "新しいことを学ぶときは",
    a: "取り組みながら理解する",
    b: "理解してから取り組む",
  },
  {
    no: 8,
    axis: "E/D",
    aSide: "E",
    bSide: "D",
    question: "失敗は",
    a: "経験になるので無駄ではない",
    b: "いかにしないかが大切",
  },
  {
    no: 9,
    axis: "E/D",
    aSide: "E",
    bSide: "D",
    question: "モデルハウスが気になったとき",
    a: "まず見に行ってみたい",
    b: "まず情報を調べたい",
  },
  {
    no: 10,
    axis: "E/D",
    aSide: "E",
    bSide: "D",
    question: "間取りを考えるとき",
    a: "いろいろ案を見ながら考えたい",
    b: "要望を整理してから考えたい",
  },
  {
    no: 11,
    axis: "L/H",
    aSide: "L",
    bSide: "H",
    question: "友人の家に行ったとき、惹かれるのは？",
    a: "「住み心地が良さそう」「毎日が楽しそう」",
    b: "「収納がたくさんあって便利そう」「最新設備で快適そう」",
  },
  {
    no: 12,
    axis: "L/H",
    aSide: "L",
    bSide: "H",
    question: "施工事例を見るとき、気になるのは？",
    a: "そこでどんな暮らしをしているか",
    b: "設計・素材・工法・予算",
  },
  {
    no: 13,
    axis: "L/H",
    aSide: "L",
    bSide: "H",
    question: "理想のリビングは？",
    a: "家族が自然と集まりたくなる空間",
    b: "広く、断熱効率など性能も高いこと",
  },
  {
    no: 14,
    axis: "L/H",
    aSide: "L",
    bSide: "H",
    question: "家づくりで優先したいのは？",
    a: "家族が心地よく過ごせること",
    b: "長く安心して住めること",
  },
  {
    no: 15,
    axis: "L/H",
    aSide: "L",
    bSide: "H",
    question: "完成した後に嬉しいことは？",
    a: "暮らしが快適になること",
    b: "高いクオリティの家ができること",
  },
  {
    no: 16,
    axis: "C/S",
    aSide: "C",
    bSide: "S",
    question: "みんなで行く旅行の行き先は",
    a: "みんなで相談しながら決めたい",
    b: "自分としての候補を決めてから調整をしたい",
  },
  {
    no: 17,
    axis: "C/S",
    aSide: "C",
    bSide: "S",
    question: "良い結論につながるのは",
    a: "多様な意見を取り込むことが重要だ",
    b: "各々の判断基準を持つことが重要だ",
  },
  {
    no: 18,
    axis: "C/S",
    aSide: "C",
    bSide: "S",
    question: "良い判断は",
    a: "対話から生まれる",
    b: "考え抜くことで生まれる",
  },
  {
    no: 19,
    axis: "C/S",
    aSide: "C",
    bSide: "S",
    question: "担当営業とは（には）",
    a: "一緒にアイデアを考えたい",
    b: "自分の希望を形にしてほしい",
  },
  {
    no: 20,
    axis: "C/S",
    aSide: "C",
    bSide: "S",
    question: "打ち合わせで嬉しいのは？",
    a: "視点を広げてくれる提案",
    b: "視点をまとめてくれる提案",
  },
];

const axisDefinitions = [
  {
    axis: "V/R",
    label: "感性 V ↔ 論理 R",
    aSide: "V",
    bSide: "R",
    aName: "感性",
    bName: "論理",
  },
  {
    axis: "E/D",
    label: "探索 E ↔ 熟考 D",
    aSide: "E",
    bSide: "D",
    aName: "探索",
    bName: "熟考",
  },
  {
    axis: "L/H",
    label: "暮らし L ↔ 建物 H",
    aSide: "L",
    bSide: "H",
    aName: "暮らし",
    bName: "建物",
  },
  {
    axis: "C/S",
    label: "共創 C ↔ 主導 S",
    aSide: "C",
    bSide: "S",
    aName: "共創",
    bName: "主導",
  },
];

const typeProfiles = {
  VELC: {
    name: "ライフスタイルドリーマー型",
    summary: "理想の暮らしを描きながらプロと一緒に家づくりを楽しむ人。",
    sales: "暮らしの情景を一緒に描き、提案で夢を広げる。",
    watch: "性能や価格だけを先に語りすぎると熱量が下がる。",
  },
  VELS: {
    name: "暮らし演出家型",
    summary: "自分らしい暮らしの世界観を自ら主導して実現する人。",
    sales: "理想の暮らしを実現する複数の手段を示す。",
    watch: "要望をそのまま受けるだけ、または提案を押し付けるのは避ける。",
  },
  VEHC: {
    name: "デザイン探求型",
    summary: "建築や空間への好奇心を持ちながら体験を重ねて理想を探す人。",
    sales: "施工事例・モデルハウス・素材サンプルなど体験材料を多く出す。",
    watch: "数値説明だけで魅力を伝えようとしない。",
  },
  VEHS: {
    name: "建築クリエイター型",
    summary: "建物そのものへの強いこだわりを持ち、自ら形にする人。",
    sales: "自由度・設計力・表現の幅を具体的に示す。",
    watch: "標準仕様へ早く誘導しすぎない。",
  },
  VDLC: {
    name: "暮らし編集者型",
    summary: "暮らし方をじっくり考えながらプロと共創する人。",
    sales: "対話を通じて価値観や優先順位を整理する。",
    watch: "決断を急かさない。",
  },
  VDLS: {
    name: "ライフデザイナー型",
    summary: "理想の暮らしを緻密に設計し、自ら方向性を決める人。",
    sales: "生活設計を長期視点で整理し、本人の構想を補強する。",
    watch: "目先のキャンペーンや一般論で流さない。",
  },
  VDHC: {
    name: "空間キュレーター型",
    summary: "建築やインテリアへの深い関心を持ちながら専門家と作り込む人。",
    sales: "素材・光・設計思想など背景まで丁寧に語る。",
    watch: "機能説明だけで終わらせない。",
  },
  VDHS: {
    name: "世界観建築家型",
    summary: "独自の美意識と建築観を徹底的に追求する人。",
    sales: "唯一無二の提案と、その実現プロセスを示す。",
    watch: "他社事例の焼き直しに見える提案は避ける。",
  },
  RELC: {
    name: "体験検証型",
    summary: "実際に見て確かめながら暮らしやすさの最適解を探す人。",
    sales: "宿泊体験・OB訪問・動線体験など検証機会を用意する。",
    watch: "カタログだけで納得させようとしない。",
  },
  RELS: {
    name: "暮らし最適化型",
    summary: "暮らしの効率や快適性を重視して合理的に判断する人。",
    sales: "家事動線・収納・ランニングコストを具体的に説明する。",
    watch: "抽象的な理想論だけでは響きにくい。",
  },
  REHC: {
    name: "技術探検家型",
    summary: "性能や設備を見比べながら専門家と最適解を探す人。",
    sales: "性能比較・設備比較・実験データを分かりやすく提示する。",
    watch: "『大丈夫です』だけで済ませない。",
  },
  REHS: {
    name: "住宅プロデューサー型",
    summary: "性能・仕様・設備を主導的に選び抜く人。",
    sales: "選択肢と判断材料を揃え、主導権を尊重する。",
    watch: "営業側が勝手に決めて進めない。",
  },
  RDLC: {
    name: "戦略的生活設計型",
    summary: "情報収集を徹底しながら理想の暮らしをプロと設計する人。",
    sales: "情報整理と意思決定支援を行い、納得感を作る。",
    watch: "情報不足のまま提案しない。",
  },
  RDLS: {
    name: "ライフプランナー型",
    summary: "将来の人生設計から逆算して家づくりを進める人。",
    sales: "資金計画・教育費・老後まで含めて提案する。",
    watch: "建物単体の話だけにしない。",
  },
  RDHC: {
    name: "建築ストラテジスト型",
    summary: "建築知識を深めながら専門家と高度な家づくりを行う人。",
    sales: "技術的な議論に付き合える担当・設計士を付ける。",
    watch: "知識不足や曖昧な説明を見せない。",
  },
  RDHS: {
    name: "マスタービルダー型",
    summary: "家づくりを一大プロジェクトとして緻密にコントロールする人。",
    sales: "対等なパートナーとして接し、論点・工程・判断材料を明確にする。",
    watch: "『お任せください』で押し切らない。",
  },
};

const scaleOptions = [
  { label: "", value: -2, aria: "Aに近い", size: "large" },
  { label: "", value: -1, aria: "ややAに近い", size: "medium" },
  { label: "", value: 0, aria: "中間", size: "small" },
  { label: "", value: 1, aria: "ややBに近い", size: "medium" },
  { label: "", value: 2, aria: "Bに近い", size: "large" },
];

const form = document.querySelector("#diagnosisForm");
const progressText = document.querySelector("#progressText");
const progressBar = document.querySelector("#progressBar");
const pageStatus = document.querySelector("#pageStatus");
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");
const resultButton = document.querySelector("#resultButton");
const resetButton = document.querySelector("#resetButton");
const resultPanel = document.querySelector("#resultPanel");

const questionsPerPage = 5;
const totalPages = Math.ceil(questions.length / questionsPerPage);
const state = new Map();
let currentPage = 0;

function renderQuestions() {
  const start = currentPage * questionsPerPage;
  const currentQuestions = questions.slice(start, start + questionsPerPage);

  form.innerHTML = currentQuestions
    .map((item) => {
      const buttons = scaleOptions
        .map(
          (option) => `
            <input
              id="q${item.no}_${option.value}"
              type="radio"
              name="q${item.no}"
              value="${option.value}"
              aria-label="${option.aria}"
              ${state.get(item.no) === option.value ? "checked" : ""}
            />
            <label
              class="scale__dot scale__dot--${option.size}"
              for="q${item.no}_${option.value}"
            ></label>
          `,
        )
        .join("");

      return `
        <article class="question">
          <div class="question__number">${String(item.no).padStart(2, "0")}</div>
          <div class="question__body">
            <p class="question__title">${item.question}</p>
            <div class="choice-row">
              <div class="choice-label">${item.a}</div>
              <div class="scale" role="radiogroup" aria-label="${item.question}">
                ${buttons}
              </div>
              <div class="choice-label choice-label--b">${item.b}</div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateProgress() {
  const answered = state.size;
  const total = questions.length;
  const pageQuestions = questions.slice(
    currentPage * questionsPerPage,
    currentPage * questionsPerPage + questionsPerPage,
  );
  const answeredOnPage = pageQuestions.filter((item) => state.has(item.no)).length;
  const isLastPage = currentPage === totalPages - 1;

  progressText.textContent = `${answered} / ${total}`;
  progressBar.style.width = `${(answered / total) * 100}%`;
  pageStatus.textContent = `${currentPage + 1} / ${totalPages}`;
  prevButton.hidden = currentPage === 0;
  nextButton.hidden = isLastPage;
  nextButton.disabled = answeredOnPage !== pageQuestions.length;
  resultButton.hidden = !isLastPage;
  resultButton.disabled = answered !== total;
}

function calculateResult() {
  const axisScores = new Map(axisDefinitions.map((axis) => [axis.axis, 0]));

  questions.forEach((item) => {
    axisScores.set(item.axis, axisScores.get(item.axis) + state.get(item.no));
  });

  const axisResults = axisDefinitions.map((axis) => {
    const score = axisScores.get(axis.axis);
    const side = score <= 0 ? axis.aSide : axis.bSide;
    const sideName = side === axis.aSide ? axis.aName : axis.bName;
    return {
      ...axis,
      score,
      side,
      sideName,
      strength: Math.min(Math.abs(score) / 10, 1),
    };
  });

  const code = axisResults.map((axis) => axis.side).join("");
  return {
    code,
    profile: typeProfiles[code],
    axes: axisResults,
  };
}

function renderResult() {
  const result = calculateResult();
  document.querySelector("#typeCode").textContent = result.code;
  document.querySelector("#typeName").textContent = result.profile.name;
  document.querySelector("#typeSummary").textContent = result.profile.summary;
  document.querySelector("#salesPoint").textContent = result.profile.sales;
  document.querySelector("#watchPoint").textContent = result.profile.watch;

  document.querySelector("#axisGrid").innerHTML = result.axes
    .map((axis) => {
      const position = axis.score <= 0 ? 50 - axis.strength * 50 : 50 + axis.strength * 50;
      return `
        <article class="axis-card">
          <p class="axis-card__name">${axis.label}</p>
          <p class="axis-card__result">${axis.side}<span> ${axis.sideName}</span></p>
          <div class="axis-card__meter" aria-hidden="true">
            <span style="left: ${position}%"></span>
          </div>
        </article>
      `;
    })
    .join("");

  resultPanel.hidden = false;
  resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showPage(pageIndex) {
  currentPage = Math.min(Math.max(pageIndex, 0), totalPages - 1);
  resultPanel.hidden = true;
  renderQuestions();
  updateProgress();
  document.querySelector(".diagnosis-panel").scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function resetDiagnosis() {
  state.clear();
  currentPage = 0;
  resultPanel.hidden = true;
  renderQuestions();
  updateProgress();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

renderQuestions();
updateProgress();

form.addEventListener("change", (event) => {
  if (!(event.target instanceof HTMLInputElement)) return;
  const questionNo = Number(event.target.name.replace("q", ""));
  state.set(questionNo, Number(event.target.value));
  updateProgress();
});

prevButton.addEventListener("click", () => {
  showPage(currentPage - 1);
});

nextButton.addEventListener("click", () => {
  showPage(currentPage + 1);
});

resultButton.addEventListener("click", renderResult);
resetButton.addEventListener("click", resetDiagnosis);
