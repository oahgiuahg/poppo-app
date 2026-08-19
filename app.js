// てつづき鳥のポッポ スクリプト
// ステップ5: JavaScriptロジック（タブ切り替え・チェック管理・LocalStorage保存）

/**
 * 手続きマスターデータ（requirements.md 準拠）
 */
const PROCEDURES_DATA = {
  // 💍 結婚の手続きデータ
  marriage: [
    {
      id: "m_1",
      title: "婚姻届（こんいん とどけ）の提出",
      deadline: "入籍したい日（24時間365日いつでもOK）",
      place: "市区町村の役所窓口",
      description: "ふたりが夫婦になるための正式な書類です。証人2名の署名や戸籍謄本（必要な場合）を用意して出します。"
    },
    {
      id: "m_2",
      title: "マイナンバーカード・運転免許証の名義変更",
      deadline: "婚姻届を出したあと、すみやかに（14日以内が目安）",
      place: "役所窓口（マイナンバー）、警察署または運転免許センター（免許証）",
      description: "名字や住所が変わったときに必要な手続きです。銀行やクレジットカードの変更時にも使います。"
    },
    {
      id: "m_3",
      title: "会社や学校への結婚報告・届出",
      deadline: "結婚が決まったら、または入籍後すぐ",
      place: "お勤め先の人事・総務窓口、または学校の事務窓口",
      description: "お祝い金の手続きや、健康保険・税金の手続きを会社や学校にやってもらうために提出します。"
    }
  ],

  // 👶 出産の手続きデータ
  birth: [
    {
      id: "b_1",
      title: "出生届（しゅっしょう とどけ）の提出",
      deadline: "赤ちゃんが生まれた日から14日以内",
      place: "生まれた場所、または住んでいる市区町村の役所窓口",
      description: "赤ちゃんが生まれたことを国に登録する書類です。病院でもらう「出生証明書」と一緒に提出します。"
    },
    {
      id: "b_2",
      title: "児童手当（じどう てあて）の申請",
      deadline: "生まれた日の翌日から15日以内",
      place: "住んでいる市区町村の役所窓口（公務員は勤務先）",
      description: "子どもを育てる家庭をサポートするために国から支給されるお金です。申請が遅れるともらえない月が出るので早めに出します。"
    },
    {
      id: "b_3",
      title: "赤ちゃんの健康保険証の加入申請",
      deadline: "生後1か月健診（1か月後）まで",
      place: "勤務先の健康保険組合、または住んでいる役所（国民健康保険）",
      description: "赤ちゃんが病院で治療やお薬を受けるときに、医療費を安くするために必要な保険証を作ります。"
    },
    {
      id: "b_4",
      title: "子ども医療費助成の申請",
      deadline: "健康保険証が手元に届き次第すぐ",
      place: "住んでいる市区町村の役所窓口",
      description: "赤ちゃんの病院代や薬代が無料（または格安）になる医療証をもらうための申請です。"
    }
  ],

  // 📦 引っ越しの手続きデータ
  moving: [
    {
      id: "mov_1",
      title: "転出届・転入届（てんしゅつ・てんにゅう とどけ）の提出",
      deadline: "引っ越し前14日〜引っ越し後14日以内",
      place: "元の市区町村役所（転出）と新しい市区町村役所（転入）",
      description: "住む場所が変わったことを国や役所に知らせる手続きです。マイナンバーカードがあればネットで手続きできる街も増えています。"
    },
    {
      id: "mov_2",
      title: "電気・ガス・水道の停止と開始手続き",
      deadline: "引っ越しの1〜2週間前まで",
      place: "各電力会社・ガス会社・水道局のWEBサイトまたは電話",
      description: "前の家の契約を止め、新しい家ですぐに電気や水が使えるように手続きします。ガスの開通は立ち会いが必要な場合があります。"
    },
    {
      id: "mov_3",
      title: "郵便物の転送届（ぽすぽす転送サービス）",
      deadline: "引っ越しの1週間前まで",
      place: "郵便局の窓口、またはインターネット（e転居）",
      description: "前の住所宛てに届いた手紙や荷物を、1年間新しい住所へ無料で自動転送してくれるサービスです。"
    },
    {
      id: "mov_4",
      title: "マイナンバーカード・運転免許証の住所変更",
      deadline: "引っ越し後すみやかに（14日以内が目安）",
      place: "新住所の役所窓口（マイナンバー）、警察署（免許証）",
      description: "身分証明書の住所を新しいものに更新します。銀行や携帯電話の住所変更にも必要になります。"
    }
  ],

  // 🎉 成人（18歳・20歳）の手続きデータ
  adult: [
    {
      id: "ad_1",
      title: "国民年金（こくみんねんきん）の加入・学生納付特例の手続き",
      deadline: "20歳の誕生日の月（日本年金機構から書類が届く）",
      place: "市区町村の役所窓口、または年金事務所",
      description: "20歳になると全員年金に加入します。学生の場合は支払いを社会人になるまで待ってもらえる「学生納付特例（がくせいのうふとくれい）」の申請ができます。"
    },
    {
      id: "ad_2",
      title: "マイナンバーカードの更新・成人用電子証明書の発行",
      deadline: "18歳以降の有効期限通知書が届いたとき",
      place: "住んでいる市区町村の役所窓口",
      description: "未成年で作ったマイナンバーカードは有効期限が短めです。18歳以降は10年間使えるカードへの切り替えや更新を行います。"
    },
    {
      id: "ad_3",
      title: "選挙（せんきょ）の投票所入場券の確認と投票",
      deadline: "18歳の誕生日以降の選挙時",
      place: "自治体から届く投票所入場券に書かれた投票所",
      description: "18歳から国や街のリーダーを選ぶ選挙で投票できるようになります。選挙が近づくと自宅に投票カードが郵送されます。"
    },
    {
      id: "ad_4",
      title: "クレジットカード・携帯電話などの単独契約の確認",
      deadline: "18歳を迎えたあと（必要に応じて）",
      place: "各社公式サイト、カード会社窓口",
      description: "18歳（成年）になると親の同意なしで自分の名義で契約ができます。トラブルに遭わないよう利用限度額や契約内容をしっかり確認しましょう。"
    }
  ],

  // 🎒 進学（高校・大学・専門学校）の手続きデータ
  school: [
    {
      id: "sc_1",
      title: "通学定期券の購入・通学証明書の提出",
      deadline: "入学式〜4月上旬の新学期開始時",
      place: "利用する鉄道会社やバス会社の駅窓口・定期券売り場",
      description: "毎日の通学にかかる交通費が大幅に割引される定期券を購入します。学校から発行される通学証明書や学生証が必要です。"
    },
    {
      id: "sc_2",
      title: "奨学金（しょうがくきん）の採用手続き・振込口座登録",
      deadline: "高校・大学が指定する期日（4月〜5月中）",
      place: "学校の学生支援窓口、または日本学生支援機構（JASSO）のWEBサイト",
      description: "学費や生活費を支援してもらう奨学金の手続きです。本人名義の銀行口座を登録し、進学届を提出します。"
    },
    {
      id: "sc_3",
      title: "学生証の受領と学割証（学生割引証）の発行確認",
      deadline: "入学オリエンテーション時",
      place: "学校の事務窓口または証明書自動発行機",
      description: "JRの乗車券が2割引になる学割証（片道101km以上）や、映画館・美術館・スマホの学割プランが使えるようになります。"
    },
    {
      id: "sc_4",
      title: "学生総合共済・学生賠償責任保険への加入",
      deadline: "入学手続き時〜4月中",
      place: "学校の大学生協窓口、または指定の保険会社",
      description: "自転車事故でのケガや他人のものを壊してしまった時の賠償、一人暮らし中のトラブルを格安で保障してくれる保険です。"
    }
  ]
};

// 地域別のお得な支援・お祝い金データ（requirements.md 準拠）
const LOCAL_BENEFITS = {
  // 💍 結婚のお得情報
  marriage: {
    title: "🎁 結婚新生活支援補助金（家賃・引越し費用補助）",
    defaultText: "多くの自治体で、新婚夫婦を対象に引っ越し代や敷金・礼金を最大30万〜60万円補助する制度があります！役所窓口で要チェック！",
    special: {
      "新宿区": "【新宿区限定】新婚世帯向け家賃助成制度（月額最高3万円・最長3年間助成）の対象になる場合があります！",
      "世田谷区": "【世田谷区限定】世田谷区結婚新生活支援事業（引越し費用・家賃等を最大60万円補助）が実施されています！",
      "横浜市": "【横浜市限定】横浜市結婚新生活支援補助金（最大60万円）が受け取れる可能性があります！",
      "大阪市": "【大阪市限定】大阪市新婚・子育て世帯向け分譲住宅購入・家賃補助制度をチェックしてみましょう！"
    }
  },

  // 👶 出産のお得情報
  birth: {
    title: "🎁 出産・子育て応援給付金＆お祝いギフト",
    defaultText: "国と自治体から合計10万円相当（妊娠・出産ギフト）が支給されるほか、独自の誕生お祝い品をプレゼントする街が増えています！",
    special: {
      "新宿区": "【新宿区限定】誕生祝い品（バースデーサポート）として育児用品ギフトカタログ等がプレゼントされます！",
      "港区": "【港区限定】港区独自の出産育児一時金上乗せ給付（最大81万円まで補助）など手厚いサポートがあります！",
      "渋谷区": "【渋谷区限定】「ハッピーマザー出産助成金（最大10万円）」が区独自に支給されます！",
      "横浜市": "【横浜市限定】横浜市出産・子育て応援事業（10万円相当のポイント給付）が利用できます！"
    }
  },

  // 📦 引っ越しのお得情報
  moving: {
    title: "🎁 若者・子育て世帯向け住み替え家賃補助",
    defaultText: "転入してくる若者世帯や学生に対して、引っ越し費用や家賃の一部をキャッシュバックする自治体が多数あります！",
    special: {
      "新宿区": "【新宿区限定】若年単身者・新婚世帯向けの家賃助成制度が毎年募集されています！",
      "練馬区": "【練馬区限定】多子世帯・ファミリー向けの住み替え家賃助成制度があります！"
    }
  },

  // 🎉 成人のお得情報
  adult: {
    title: "🎁 新成人応援クーポン＆お祝いギフト",
    defaultText: "20歳の集い（成人式）でのお祝い品進呈や、街の公共施設・美術館・映画館の特別優待パスが配布される街があります！"
  },

  // 🎒 進学のお得情報
  school: {
    title: "🎁 入学祝い金・高校生等通学費助成",
    defaultText: "遠距離通学する学生へのバス・電車代助成や、入学準備金（給付型）を用意している街があります！教育委員会窓口で確認しよう！"
  }
};

// LocalStorageのキー定義
const STORAGE_KEYS = {
  USER_INFO: "poppo_user_info",
  CHECK_STATUS: "poppo_check_status"
};

// 現在選択されているイベント（初期値: marriage）
let currentEvent = "marriage";

// 画面の各要素（DOM）の取得
const greetingMessage = document.getElementById("greetingMessage");
const nicknameInput = document.getElementById("nicknameInput");
const cityInput = document.getElementById("cityInput");
const saveSettingsBtn = document.getElementById("saveSettingsBtn");
const tabMarriage = document.getElementById("tabMarriage");
const tabBirth = document.getElementById("tabBirth");
const tabMoving = document.getElementById("tabMoving");
const tabAdult = document.getElementById("tabAdult");
const tabSchool = document.getElementById("tabSchool");
const listHeaderTitle = document.getElementById("listHeaderTitle");
const proceduresList = document.getElementById("proceduresList");

/**
 * ユーザー設定を読み込んで画面に反映する
 */
function loadUserSettings() {
  const savedInfo = localStorage.getItem(STORAGE_KEYS.USER_INFO);
  if (savedInfo) {
    try {
      const user = JSON.parse(savedInfo);
      if (user.nickname) {
        nicknameInput.value = user.nickname;
        greetingMessage.textContent = `${user.nickname}さん、こんにちは！手続きを案内するよ！`;
      }
      if (user.city) {
        cityInput.value = user.city;
      }
    } catch (e) {
      console.error("ユーザー設定の読み込みエラー:", e);
    }
  }
}

/**
 * ユーザー設定を保存する
 */
function saveUserSettings() {
  const nickname = nicknameInput.value.trim();
  const city = cityInput.value.trim();

  const user = {
    nickname: nickname || "ポッポさん",
    city: city || ""
  };

  localStorage.setItem(STORAGE_KEYS.USER_INFO, JSON.stringify(user));

  greetingMessage.textContent = `${user.nickname}さん、こんにちは！設定を保存したよ！`;
  renderList();
  alert("設定を保存しました！");
}

/**
 * 保存されたチェック状態を取得する
 */
function getCheckStatus() {
  const saved = localStorage.getItem(STORAGE_KEYS.CHECK_STATUS);
  if (!saved) return {};
  try {
    return JSON.parse(saved);
  } catch (e) {
    return {};
  }
}

/**
 * チェック状態を切り替えて保存する
 */
function toggleCheck(id) {
  const status = getCheckStatus();
  status[id] = !status[id];
  localStorage.setItem(STORAGE_KEYS.CHECK_STATUS, JSON.stringify(status));
  renderList();
}

/**
 * 手続きリストを描画する
 */
function renderList() {
  const items = PROCEDURES_DATA[currentEvent] || [];
  const checkStatus = getCheckStatus();

  // リスト見出しの更新
  if (currentEvent === "marriage") {
    listHeaderTitle.textContent = "💍 結婚のやることチェック表";
  } else if (currentEvent === "birth") {
    listHeaderTitle.textContent = "👶 出産のやることチェック表";
  } else if (currentEvent === "moving") {
    listHeaderTitle.textContent = "📦 引っ越しのやることチェック表";
  } else if (currentEvent === "adult") {
    listHeaderTitle.textContent = "🎉 成人のやることチェック表";
  } else if (currentEvent === "school") {
    listHeaderTitle.textContent = "🎒 進学のやることチェック表";
  }

  // リストのHTMLを空にする
  proceduresList.innerHTML = "";

  // 🎁 地域限定のお得情報バナーの表示
  const savedUser = localStorage.getItem(STORAGE_KEYS.USER_INFO);
  let userCity = "";
  if (savedUser) {
    try {
      userCity = JSON.parse(savedUser).city || "";
    } catch(e) {}
  }

  const benefitData = LOCAL_BENEFITS[currentEvent];
  if (benefitData) {
    let benefitMessage = benefitData.defaultText;
    let isSpecial = false;

    if (userCity && benefitData.special) {
      for (const [key, msg] of Object.entries(benefitData.special)) {
        if (userCity.includes(key)) {
          benefitMessage = msg;
          isSpecial = true;
          break;
        }
      }
    }

    const banner = document.createElement("div");
    banner.className = "local-benefit-banner";
    const displayCityLabel = userCity ? `${userCity}` : "あなたの街";
    
    // 自治体公式情報へのダイレクト検索リンク
    const searchKeyword = currentEvent === "marriage" ? "結婚新生活支援 補助金"
      : currentEvent === "birth" ? "出産 子育て応援給付金 お祝い"
      : currentEvent === "moving" ? "住み替え 家賃補助"
      : currentEvent === "adult" ? "成人式 20歳の集い"
      : "奨学金 入学祝金 通学費助成";

    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent((userCity || "自治体") + " " + searchKeyword + " 公式")}`;

    banner.innerHTML = `
      <span class="benefit-icon">🎁</span>
      <div class="benefit-content">
        <h4 class="benefit-title">${isSpecial ? `【${displayCityLabel}限定】お得な支援制度！` : `${displayCityLabel}のお得情報`}</h4>
        <p class="benefit-text">${benefitMessage}</p>
        <a href="${searchUrl}" target="_blank" rel="noopener noreferrer" class="benefit-link-btn">
          🔍 ${displayCityLabel}の公式制度・窓口案内を確認する ↗
        </a>
      </div>
    `;
    proceduresList.appendChild(banner);
  }

  if (items.length === 0) {
    proceduresList.innerHTML += '<p class="loading-text">手続きが登録されていません。</p>';
    return;
  }

  // 手続きカードを1件ずつ作成
  items.forEach(item => {
    const isCompleted = !!checkStatus[item.id];

    const card = document.createElement("div");
    card.className = `procedure-card ${isCompleted ? "completed" : ""}`;
    card.id = `card-${item.id}`;

    // カードクリックでチェック切り替え
    card.addEventListener("click", () => {
      toggleCheck(item.id);
    });

    card.innerHTML = `
      <input type="checkbox" class="card-checkbox" ${isCompleted ? "checked" : ""} readonly>
      <div class="card-content">
        <h3 class="card-title">${item.title}</h3>
        <div class="card-badge">⏰ 期限：${item.deadline}</div>
        <p class="card-desc">${item.description}</p>
      </div>
    `;

    proceduresList.appendChild(card);
  });
}

/**
 * タブを切り替える
 */
function switchTab(eventName) {
  currentEvent = eventName;

  tabMarriage.classList.remove("active");
  tabBirth.classList.remove("active");
  tabMoving.classList.remove("active");
  tabAdult.classList.remove("active");
  tabSchool.classList.remove("active");

  if (eventName === "marriage") {
    tabMarriage.classList.add("active");
  } else if (eventName === "birth") {
    tabBirth.classList.add("active");
  } else if (eventName === "moving") {
    tabMoving.classList.add("active");
  } else if (eventName === "adult") {
    tabAdult.classList.add("active");
  } else if (eventName === "school") {
    tabSchool.classList.add("active");
  }

  renderList();
}

// イベントリスナーの設定
saveSettingsBtn.addEventListener("click", saveUserSettings);
tabMarriage.addEventListener("click", () => switchTab("marriage"));
tabBirth.addEventListener("click", () => switchTab("birth"));
tabMoving.addEventListener("click", () => switchTab("moving"));
tabAdult.addEventListener("click", () => switchTab("adult"));
tabSchool.addEventListener("click", () => switchTab("school"));

// 初期化処理（アプリ起動時）
document.addEventListener("DOMContentLoaded", () => {
  loadUserSettings();
  renderList();
});
