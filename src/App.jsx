import React, { useState, useEffect, useMemo, useContext, useId } from "react";

/* ==========================================================================
   CONTENT DATA — THE ONLY PLACE CONTENT COMES FROM. EDIT ONLY THIS BLOCK.
   Nothing below the "END CONTENT DATA" marker contains medical content.
========================================================================== */

// ---- Weekly research cards. Swap this array with your real weekly JSON. ----
const researchCards = [
  {
    id: "card-003",
    date: "2026-11-20",
    featured: true,
    title_en: "PMDA's Sakigake designation: Japan's fast-track for breakthrough therapies",
    title_jp: "PMDAのさきがけ制度：日本の画期的治療薬に対する迅速審査枠組み",
    conclusion_en: "The Sakigake (先駆け) designation allows PMDA to assign dedicated advisors, prioritize consultations, and aim for a 6-month review timeline — roughly half the standard path.",
    conclusion_jp: "さきがけ（先駆け）制度では、PMDAが専任のアドバイザーを配置し、相談を優先し、標準の約半分の6ヶ月を目安に審査を行うことができます。",
    pharmacology_en: "Eligibility requires a novel mechanism of action, significant clinical benefit over existing therapies, and development by a Japan-based company (or with a Japan hub). It is not a lowered standard — the evidentiary bar remains unchanged.",
    pharmacology_jp: "対象となるのは、新規の作用機序、既存治療に対する顕著な臨床的有用性、および日本国内の企業（または日本拠点）による開発です。基準が引き下げられるわけではなく、エビデンスの要件は変わりません。",
    significance_en: "For PMs and regulatory strategists, Sakigake is a masterclass in how a jurisdiction can accelerate access without compromising scientific rigor — a model increasingly referenced by EMA and FDA discussions.",
    significance_jp: "PMや規制戦略担当者にとって、さきがけ制度は、科学的厳密性を損なわずにアクセスを加速させる方法を示す好例であり、EMAやFDAの議論でも参照されるモデルです。",
    background_en: "Introduced in 2015, Sakigake was partly a response to concerns about Japanese patients lagging behind global access to innovative medicines — the so-called 'drug lag'.",
    background_jp: "2015年に導入されたさきがけ制度は、日本の患者が革新的な医薬品へのアクセスで世界から遅れているといういわゆる「ドラッグ・ラグ」への対応の一側面でした。",
    source_name: "PMDA — Sakigake Designation",
    source_url: "https://www.pmda.go.jp/english/rs-sb-std/rs/0002.html",
    tags: ["Regulatory Strategy", "Japan", "Access Policy"]
  },
  {
    id: "card-002",
    date: "2026-11-12",
    featured: false,
    title_en: "Japan's regulatory pathway for Software as a Medical Device (SaMD)",
    title_jp: "日本における医療機器プログラムの規制枠組み（SaMD）",
    conclusion_en: "Japan classifies standalone clinical-decision-support and diagnostic software under the PMD Act, with a dedicated 'Programs for Medical Devices' category and a unique SaaS subscription regulatory model.",
    conclusion_jp: "日本では、単独で動作する臨床判断支援・診断ソフトウェアを薬機法のもとで分類し、「医療機器プログラム」という専用のカテゴリーと、SaaSサブスクリプション向けの独自の規制モデルを設けています。",
    pharmacology_en: "SaMD is regulated by intended use and risk class (I–IV), not by the underlying technology. A radiology AI and a pharmacokinetics calculator may fall under very different requirements based on clinical context.",
    pharmacology_jp: "SaMDは、基盤技術ではなく、予定される用途とリスククラス（I〜IV）によって規制されます。画像AIと薬物動態計算ツールは、臨床文脈によって全く異なる要件の対象となり得ます。",
    significance_en: "For technical PMs in HealthTech, this means Japan requires regulatory thinking at the PRD stage — not after launch. Traceability, version control, and change-control become product requirements.",
    significance_jp: "ヘルステックのテクニカルPMにとっては、日本ではローンチ後ではなく、PRDの段階から規制を意識した設計が必要であることを意味します。トレーサビリティ、バージョン管理、変更管理がプロダクト要件となります。",
    background_en: "The 2014 PMD Act revision and subsequent MHLW notifications created one of the world's most explicit frameworks for software-based medical products, including a specific pathway for SaaS updates.",
    background_jp: "2014年の薬機法改正とその後のMHLW通知により、ソフトウェア型医療製品の世界でも最も明示的な枠組みの一つが整備され、SaaSの更新に対する固有のパスも設けられました。",
    source_name: "PMDA — Programs for Medical Devices",
    source_url: "https://www.pmda.go.jp/english/rs-sb-std/rs/0007.html",
    tags: ["Digital Health", "SaMD", "Product Management"]
  },
  {
    id: "card-001",
    date: "2026-11-05",
    featured: false,
    title_en: "First post-approval iPS cell transplant for Parkinson's completed in Japan",
    title_jp: "パーキンソン病に対するiPS細胞移植、承認後初の手術が日本で完了",
    conclusion_en: "Sumitomo Pharma's Amchepry (raguneprocel) has been successfully transplanted into its first patient since receiving conditional approval.",
    conclusion_jp: "住友ファーマのアムチェプリ（ラグネプロセル）が条件付き承認後、初めて患者への移植に成功しました。",
    pharmacology_en: "Amchepry consists of allogeneic iPS cell-derived dopaminergic progenitor cells. The goal is to replenish the dopaminergic neurons lost in Parkinson's disease, potentially restoring dopamine production directly in the brain.",
    pharmacology_jp: "アムチェプリは、他家iPS細胞由来のドパミン作動性神経前駆細胞で構成されています。パーキンソン病で失われたドパミン作動性ニューロンを補充し、脳内でのドパミン産生を回復させることを目的としています。",
    significance_en: "This is a landmark for regenerative medicine. Japan's conditional approval pathway allows early clinical use while long-term efficacy and safety data are still being gathered.",
    significance_jp: "これは再生医療における画期的な出来事です。日本の条件付き早期承認制度により、長期的な有効性と安全性のデータが集められている間に、早期の臨床使用が可能になりました。",
    background_en: "iPS cells can be grown into almost any cell type. Kyoto University pioneered this field, and Japan has built a regulatory framework specifically to accelerate these therapies to patients.",
    background_jp: "iPS細胞はほぼあらゆる細胞に成長させることができます。京都大学がこの分野を開拓し、日本はこれらの治療法を患者に迅速に届けるための規制の枠組みを構築してきました。",
    source_name: "Ministry of Health, Labour and Welfare (MHLW) Japan",
    source_url: "https://www.mhlw.go.jp/",
    tags: ["Regenerative Medicine", "CNS", "Japan"]
  }
];

// ---- Weekly flashcards ----
const flashcards = [
  {
    id: "flash-002",
    date: "2026-11-12",
    term_en: "Kampo (漢方) medicines in modern Japanese pharmacotherapy",
    term_jp: "現代日本の薬物療法における漢方薬",
    what_en: "Kampo medicines are standardized, multi-herb formulations regulated as pharmaceuticals under the PMD Act. Over 140 Kampo formulations are covered by Japan's national health insurance and prescribed alongside Western drugs.",
    what_jp: "漢方薬は、薬機法のもとで医薬品として規制される標準化された複数の生薬からなる製剤です。140以上の漢方方剤が日本の国民健康保険でカバーされ、西洋薬と併用して処方されています。",
    misunderstanding_en: "Many assume Kampo is 'just traditional' or 'gentle', and therefore has no meaningful pharmacology or drug-interaction risk.",
    misunderstanding_jp: "漢方は「ただの伝統療法」あるいは「穏やか」だから、 meaningful な薬理学や薬物相互作用のリスクはないと思われがちです。",
    notmean_en: "This does not mean Kampo is interchangeable with dietary supplements. Formulations like Kakkonto or Sho-saiko-to have defined active constituents and documented interactions with anticoagulants and CYP-metabolized drugs.",
    notmean_jp: "だからといって、漢方をサプリメントと置き換えられるわけではありません。葛根湯や小柴胡湯などの方剤には定義された有効成分があり、抗凝固薬やCYP代謝薬との相互作用も文書化されています。",
  },
  {
    id: "flash-001",
    date: "2026-11-05",
    term_en: "Otsuka's Pocari Sweat (Oral Rehydration Solution)",
    term_jp: "大塚製薬のポカリスエット（経口補水液）",
    what_en: "Pocari Sweat was originally developed as an oral rehydration solution (ORS) to match the ion composition of human body fluids, not just as a sports drink.",
    what_jp: "ポカリスエットは元々、単なるスポーツドリンクとしてではなく、ヒトの体液のイオン組成に合わせて開発された経口補水液（ORS）です。",
    misunderstanding_en: "Many people think it is a performance-enhancing sports drink. While it does replenish water and electrolytes lost through sweat, it is not a magic recovery potion.",
    misunderstanding_jp: "多くの人はこれをパフォーマンス向上のためのスポーツドリンクだと思っています。汗で失われた水分と電解質を補給する効果はありますが、魔法の回復薬ではありません。",
    notmean_en: "This does not mean it should replace water for everyday hydration or be used to treat severe dehydration without medical advice.",
    notmean_jp: "これは、日常の水分補給として水の代わりにすべきであることや、医学的助言なしに重度の脱水症状の治療に使用すべきであることを意味するものではありません。",
  }
];

// ---- About page profile ----
const profile = {
  name_en: "Idowu Adeleke",
  name_jp: "イドゥウ・アデレケ",
  credential_en: "BSc Pharmacology (First Class Honours) · Associate Degree in Computer Science · JLPT N2 Japanese",
  credential_jp: "薬理学学士（ファーストクラス）· コンピュータサイエンス準学士 · JLPT N2",
  positioning_en: "I build at the intersection of pharmacology, regulatory intelligence, and software delivery — with a Japan-first lens.",
  positioning_jp: "薬理学・規制情報・ソフトウェアデリバリーの交差点で、日本を起点としたプロダクトを構築しています。",
  story_en: "I trained as a pharmacologist, coordinated 10–15 enterprise software projects in banking and infrastructure, and am now building PharmLens JP as a living portfolio: a bilingual publication that turns dense MHLW and PMDA updates into structured, actionable intelligence. I'm looking for roles where scientific rigor, product sense, and technical delivery meet — Technical PM, regulatory data, or applied AI in health-tech.",
  story_jp: "薬理学を学び、銀行・インフラ分野で10〜15のエンタープライズソフトウェアプロジェクトをコーディネートし、現在は PharmLens JP を「動くポートフォリオ」として構築しています。MHLW/PMDA の更新を、構造化された bilingual なインテリジェンスに変換する出版物です。科学的厳密性・プロダクトセンス・技術デリバリーが交わる役割 — ヘルスケア領域のテクニカルPM、規制データ、応用AI — を探しています。",
  email: "idowuenitanadeleke@gmail.com",
  linkedin: "https://www.linkedin.com/in/idowu-adeleke"
};

// ---- Methodology page content ----
const methodology = {
  title_en: "How PharmLens JP is made",
  title_jp: "PharmLens JP の作り方",
  intro_en: "Every card on this site goes through the same pipeline. This is the process — and the quality guardrails — behind each entry.",
  intro_jp: "このサイトの各カードは、同じパイプラインを経て公開されます。以下が、各エントリーの背景にあるプロセスと品質ガードレイルです。",
  steps: [
    {
      step_en: "1. Source selection",
      step_jp: "1. ソースの選定",
      body_en: "Primary sources only: MHLW notifications, PMDA review reports, official press releases. No secondary summaries, no blog reposts.",
      body_jp: "一次情報のみ：MHLW通知、PMDA審査レポート、公式プレスリリース。二次要約やブログの再掲は使いません。"
    },
    {
      step_en: "2. Pharmacology review",
      step_jp: "2. 薬理学的レビュー",
      body_en: "Each card's 'Pharmacology' section is written or reviewed against primary pharmacological evidence — mechanism, indication, and evidentiary standard.",
      body_jp: "各カードの「薬理学」セクションは、作用機序・適応・エビデンス基準に基づき、一次薬理学エビデンスと照合して作成・レビューされます。"
    },
    {
      step_en: "3. Bilingual drafting",
      step_jp: "3. 二言語での起草",
      body_en: "English and Japanese are drafted as parallel content, not as translations of each other. Technical terms are kept consistent across both versions.",
      body_jp: "英語と日本語は、互いの翻訳ではなく、並行するコンテンツとして起草されます。専門用語は両バージョンで一貫して保持されます。"
    },
    {
      step_en: "4. Traceability & QA",
      step_jp: "4. トレーサビリティとQA",
      body_en: "Every card links to its source. Cards without a valid source URL are not rendered. Missing fields display as '—' rather than being silently dropped.",
      body_jp: "各カードは出典にリンクされます。有効なソースURLのないカードは表示されません。欠落したフィールドは黙って省略されず「—」として表示されます。"
    },
    {
      step_en: "5. Product & technical stack",
      step_jp: "5. プロダクト・技術スタック",
      body_en: "React single-file architecture with hash routing for portable deployment. Content is separated from UI in a single editable block. Guardrails (Dash, hasSource, val) enforce data quality at render time.",
      body_jp: "ポータブルなデプロイメントのため、ハッシュルーティングを備えたReactシングルファイル構成。コンテンツはUIから分離され、単一の編集可能ブロックに格納。ガードレイル（Dash、hasSource、val）により、レンダリング時にデータ品質が強制されます。"
    }
  ]
};

// ---- Site settings ----
const SITE_URL = "";
const SHOW_ROUTE_DEBUG = false;
const ROUTING_MODE = "path";

/* ============================ END CONTENT DATA ============================ */

/* ------------------------------ UI strings ------------------------------- */
const UI = {
  en: {
    site: "PharmLens JP",
    navHome: "Home",
    navFlash: "Weekly flashcard",
    navFlashShort: "Flashcard",
    navMethod: "Methodology",
    navMethodShort: "Method",
    navAbout: "About",
    pick: "This week's pick",
    whyMatters: "Why this matters",
    pharmacology: "Pharmacology",
    background: "30-second background",
    source: "Source",
    past: "Past cards",
    filterBy: "Filter by tag",
    all: "All",
    noMatch: "No cards match this tag.",
    noCards: "No cards available.",
    disclaimer: "For informational purposes only — not medical advice.",
    flashHeading: "Weekly flashcard",
    what: "What it is",
    misunderstanding: "Common misunderstanding",
    notmean: "What this does not mean",
    earlier: "Earlier flashcards",
    aboutHeading: "About",
    credential: "Credential",
    contact: "Contact",
    langLabel: "Language",
    footer: "Built by Idowu Adeleke · Pharmacology × Software × Japan",
  },
  ja: {
    site: "PharmLens JP",
    navHome: "ホーム",
    navFlash: "週のフラッシュカード",
    navFlashShort: "フラッシュカード",
    navMethod: "作り方",
    navMethodShort: "作り方",
    navAbout: "概要",
    pick: "今週の注目",
    whyMatters: "なぜ重要か",
    pharmacology: "薬理学",
    background: "30秒で読む背景",
    source: "出典",
    past: "過去のカード",
    filterBy: "タグで絞り込み",
    all: "すべて",
    noMatch: "このタグに一致するカードはありません。",
    noCards: "表示できるカードがありません。",
    disclaimer: "情報提供のみを目的としています。医学的助言ではありません。",
    flashHeading: "週のフラッシュカード",
    what: "これは何か",
    misunderstanding: "よくある誤解",
    notmean: "これが意味しないこと",
    earlier: "過去のフラッシュカード",
    aboutHeading: "概要",
    credential: "資格",
    contact: "連絡先",
    langLabel: "言語",
    footer: "制作：Idowu Adeleke · 薬理学 × ソフトウェア × 日本",
  },
};

/* ------------------------------- Helpers --------------------------------- */
const LANGS = ["en", "ja"];
const PAGES = ["home", "flashcard", "methodology", "about"];

const val = (obj, key) => {
  const v = obj ? obj[key] : undefined;
  return typeof v === "string" && v.trim() ? v.trim() : null;
};
const sfx = (lang) => (lang === "ja" ? "jp" : "en");
const pick = (obj, base, lang) => val(obj, `${base}_${sfx(lang)}`);

const Dash = () => (
  <span className="dash" title="—">—</span>
);
const Txt = ({ v }) => (v ? <>{v}</> : <Dash />);

const hasSource = (c) => /^https?:\/\//i.test(val(c, "source_url") || "");
const byDateDesc = (a, b) => (val(b, "date") || "").localeCompare(val(a, "date") || "");

/* -------------------------------- Routing -------------------------------- */
function parseLocation() {
  const raw =
    ROUTING_MODE === "hash"
      ? window.location.hash.replace(/^#/, "")
      : window.location.pathname;
  const parts = raw.split("/");
  const l = parts[1];
  const p = parts[2] || "";
  const valid = LANGS.includes(l) && PAGES.includes(p);
  return { lang: LANGS.includes(l) ? l : "en", page: PAGES.includes(p) ? p : "home", valid };
}

function pathFor(lang, page) {
  return `/${lang}/${page}`;
}
function hrefFor(lang, page) {
  const p = pathFor(lang, page);
  return ROUTING_MODE === "hash" ? `#${p}` : p;
}
function absUrl(lang, page) {
  const origin = SITE_URL || window.location.origin;
  if (ROUTING_MODE === "hash") {
    return origin + window.location.pathname + window.location.search + hrefFor(lang, page);
  }
  return origin + hrefFor(lang, page);
}

const NavCtx = React.createContext(() => {});

function useRoute() {
  const [route, setRoute] = useState(parseLocation);
  const navigate = (lang, page, { replace = false } = {}) => {
    if (!replace && route.valid && route.lang === lang && route.page === page) return;
    const href = hrefFor(lang, page);
    try {
      if (replace) window.history.replaceState(null, "", href);
      else window.history.pushState(null, "", href);
    } catch (e) {
      if (ROUTING_MODE === "hash") {
        try { window.location.hash = pathFor(lang, page); } catch (e2) {}
      }
    }
    setRoute({ lang, page, valid: true });
  };

  useEffect(() => {
    const sync = () => setRoute(parseLocation());
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  useEffect(() => {
    if (!route.valid) navigate(route.lang, "home", { replace: true });
  }, [route.valid]);

  return [route, navigate];
}

function Link({ lang, page, children, className, ariaCurrent, hrefLang }) {
  const navigate = useContext(NavCtx);
  const href = hrefFor(lang, page);
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(lang, page);
  };
  return (
    <a
      href={href}
      onClick={onClick}
      className={className}
      aria-current={ariaCurrent ? "page" : undefined}
      hrefLang={hrefLang}
      lang={hrefLang}
    >
      {children}
    </a>
  );
}

/* ------------------------------ Components ------------------------------- */
function Collapsible({ id, label, open, onToggle, children }) {
  return (
    <div className="coll">
      <button
        type="button"
        className="coll-btn"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
      >
        <span>{label}</span>
        <span className={"chev" + (open ? " open" : "")} aria-hidden="true" />
      </button>
      <div id={id} className={"coll-panel" + (open ? " open" : "")}>
        <div className="coll-inner">
          <div className="coll-body">{children}</div>
        </div>
      </div>
    </div>
  );
}

function ResearchCard({ card, lang, featured }) {
  const t = UI[lang];
  const uid = useId();
  const [isWhyOpen, setIsWhyOpen] = useState(false);
  const [isBackgroundOpen, setIsBackgroundOpen] = useState(false);
  const tags = Array.isArray(card.tags) ? card.tags.filter((x) => typeof x === "string" && x.trim()) : [];
  const url = val(card, "source_url");

  return (
    <article className={"card" + (featured ? " card-featured" : "")}>
      <div className="meta">
        <span className="date"><Txt v={val(card, "date")} /></span>
        {tags.map((tg) => (
          <span className="chip chip-static" key={tg}>{tg}</span>
        ))}
      </div>
      {featured ? (
        <h2 className="card-title card-title-lg"><Txt v={pick(card, "title", lang)} /></h2>
      ) : (
        <h3 className="card-title"><Txt v={pick(card, "title", lang)} /></h3>
      )}
      <p className="conclusion"><Txt v={pick(card, "conclusion", lang)} /></p>
      <Collapsible
        id={`why-${uid}`}
        label={t.whyMatters}
        open={isWhyOpen}
        onToggle={() => setIsWhyOpen((o) => !o)}
      >
        <p><Txt v={pick(card, "significance", lang)} /></p>
        <p className="sub">{t.pharmacology}</p>
        <p><Txt v={pick(card, "pharmacology", lang)} /></p>
      </Collapsible>
      <Collapsible
        id={`bg-${uid}`}
        label={t.background}
        open={isBackgroundOpen}
        onToggle={() => setIsBackgroundOpen((o) => !o)}
      >
        <p><Txt v={pick(card, "background", lang)} /></p>
      </Collapsible>
      <p className="source">
        <span className="source-label">{t.source}: </span>
        <a href={url} target="_blank" rel="noopener noreferrer">
          <Txt v={val(card, "source_name")} />
        </a>
      </p>
      <p className="disclaimer">{t.disclaimer}</p>
    </article>
  );
}

function Home({ lang, tag, setTag }) {
  const t = UI[lang];
  const renderable = useMemo(() => researchCards.filter(hasSource).sort(byDateDesc), []);
  const featuredCard = renderable.find((c) => c.featured === true) || null;
  const past = renderable.filter((c) => c !== featuredCard);
  const allTags = useMemo(() => {
    const s = new Set();
    renderable
      .filter((c) => c !== featuredCard)
      .forEach((c) =>
        (Array.isArray(c.tags) ? c.tags : []).forEach((x) => typeof x === "string" && x.trim() && s.add(x))
      );
    return Array.from(s).sort();
  }, [renderable, featuredCard]);
  const shown = tag ? past.filter((c) => (c.tags || []).includes(tag)) : past;

  return (
    <>
      <section aria-labelledby="pick-h">
        <h1 id="pick-h" className="section-h">{t.pick}</h1>
        {featuredCard ? (
          <ResearchCard card={featuredCard} lang={lang} featured />
        ) : (
          <div className="card card-featured"><Dash /></div>
        )}
      </section>
      <section aria-labelledby="past-h" className="past">
        <div className="past-head">
          <h2 id="past-h" className="section-h">{t.past}</h2>
          {allTags.length > 0 && (
            <div className="chips" role="group" aria-label={t.filterBy}>
              <button
                type="button"
                className={"chip" + (!tag ? " chip-on" : "")}
                aria-pressed={!tag}
                onClick={() => setTag(null)}
              >
                {t.all}
              </button>
              {allTags.map((tg) => (
                <button
                  type="button"
                  key={tg}
                  className={"chip" + (tag === tg ? " chip-on" : "")}
                  aria-pressed={tag === tg}
                  onClick={() => setTag(tag === tg ? null : tg)}
                >
                  {tg}
                </button>
              ))}
            </div>
          )}
        </div>
        {past.length === 0 ? (
          <p className="empty">{t.noCards}</p>
        ) : shown.length === 0 ? (
          <p className="empty">{t.noMatch}</p>
        ) : (
          shown.map((c) => <ResearchCard key={c.id} card={c} lang={lang} />)
        )}
      </section>
    </>
  );
}

function FlashCardView({ card, lang, primary }) {
  const t = UI[lang];
  const Heading = primary ? "h1" : "h2";
  return (
    <article className={"flash" + (primary ? "" : " flash-small")}>
      <div className="meta">
        <span className="date"><Txt v={val(card, "date")} /></span>
      </div>
      <Heading className="flash-term"><Txt v={pick(card, "term", lang)} /></Heading>
      <h3 className="flash-label">{t.what}</h3>
      <p><Txt v={pick(card, "what", lang)} /></p>
      <h3 className="flash-label">{t.misunderstanding}</h3>
      <p><Txt v={pick(card, "misunderstanding", lang)} /></p>
      <h3 className="flash-label">{t.notmean}</h3>
      <p><Txt v={pick(card, "notmean", lang)} /></p>
      <p className="disclaimer">{t.disclaimer}</p>
    </article>
  );
}

function FlashcardPage({ lang }) {
  const t = UI[lang];
  const sorted = useMemo(() => [...flashcards].sort(byDateDesc), []);
  const [current, ...earlier] = sorted;
  return (
    <>
      <p className="module-note">{t.flashHeading}</p>
      {current ? (
        <FlashCardView card={current} lang={lang} primary />
      ) : (
        <div className="flash"><Dash /></div>
      )}
      {earlier.length > 0 && (
        <section className="past">
          <h2 className="section-h">{t.earlier}</h2>
          {earlier.map((c) => <FlashCardView key={c.id} card={c} lang={lang} />)}
        </section>
      )}
    </>
  );
}

function MethodologyPage({ lang }) {
  const t = UI[lang];
  const title = pick(methodology, "title", lang);
  const intro = pick(methodology, "intro", lang);
  return (
    <article className="method">
      <h1 className="method-title">{title || <Dash />}</h1>
      <p className="method-intro">{intro || <Dash />}</p>
      <ol className="method-steps">
        {methodology.steps.map((step, i) => (
          <li key={i} className="method-step">
            <h3 className="method-step-h">
              <Txt v={lang === "ja" ? step.step_jp : step.step_en} />
            </h3>
            <p><Txt v={lang === "ja" ? step.body_jp : step.body_en} /></p>
          </li>
        ))}
      </ol>
      <p className="disclaimer">{t.disclaimer}</p>
    </article>
  );
}

function AboutPage({ lang }) {
  const t = UI[lang];
  const email = val(profile, "email");
  const linkedin = val(profile, "linkedin");
  return (
    <article className="about">
      <h1 className="about-name"><Txt v={pick(profile, "name", lang)} /></h1>
      <p className="about-line">
        <span className="source-label">{t.credential}: </span>
        <Txt v={pick(profile, "credential", lang)} />
      </p>
      <p className="about-position"><Txt v={pick(profile, "positioning", lang)} /></p>
      <p className="about-story"><Txt v={pick(profile, "story", lang)} /></p>
      <p className="about-line">
        <span className="source-label">{t.contact}: </span>
        {email ? <a href={`mailto:${email}`}>{email}</a> : <Dash />}
        {linkedin && (
          <>
            {" · "}
            <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </>
        )}
      </p>
    </article>
  );
}

/* ---------------------------------- App ---------------------------------- */
export default function App() {
  const [route, navigate] = useRoute();
  const { lang, page } = route;
  const t = UI[lang];
  const [tag, setTag] = useState(null);
  const [headLinks, setHeadLinks] = useState([]);

  useEffect(() => {
    document.documentElement.lang = lang;
    const pageName =
      page === "about" ? t.navAbout :
      page === "flashcard" ? t.navFlash :
      page === "methodology" ? t.navMethod : null;
    document.title = pageName ? `${pageName} — ${t.site}` : t.site;
    document.head.querySelectorAll("link[data-pl]").forEach((n) => n.remove());
    const add = (rel, href, hreflang) => {
      const l = document.createElement("link");
      l.rel = rel;
      l.href = href;
      if (hreflang) l.hreflang = hreflang;
      l.setAttribute("data-pl", "1");
      document.head.appendChild(l);
    };
    add("alternate", absUrl("en", page), "en");
    add("alternate", absUrl("ja", page), "ja");
    add("canonical", absUrl(lang, page));
    setHeadLinks(
      Array.from(document.head.querySelectorAll("link[data-pl]")).map((l) => ({
        rel: l.rel, hreflang: l.hreflang, href: l.href,
      }))
    );
  }, [lang, page, t]);

  const navItem = (p, label, short) => (
    <Link lang={lang} page={p} ariaCurrent={page === p} className={"nav-link" + (page === p ? " on" : "")}>
      {short ? (
        <>
          <span className="nl">{label}</span>
          <span className="ns">{short}</span>
        </>
      ) : (
        label
      )}
    </Link>
  );

  return (
    <NavCtx.Provider value={navigate}>
      <div className="pl" lang={lang}>
        <style>{CSS}</style>
        <header className="hdr">
          <div className="wrap hdr-in">
            <Link lang={lang} page="home" className="brand">{t.site}</Link>
            <div className="hdr-right">
              <nav className="nav" aria-label="Main">
                {navItem("home", t.navHome)}
                {navItem("flashcard", t.navFlash, t.navFlashShort)}
                {navItem("methodology", t.navMethod, t.navMethodShort)}
                {navItem("about", t.navAbout)}
              </nav>
              <div className="lang" role="group" aria-label={t.langLabel}>
                <Link lang="en" page={page} hrefLang="en" ariaCurrent={lang === "en"} className={"lang-link" + (lang === "en" ? " on" : "")}>EN</Link>
                <span className="lang-sep" aria-hidden="true">/</span>
                <Link lang="ja" page={page} hrefLang="ja" ariaCurrent={lang === "ja"} className={"lang-link" + (lang === "ja" ? " on" : "")}>日本語</Link>
              </div>
            </div>
          </div>
        </header>
        <main className="wrap main">
          {page === "home" && <Home lang={lang} tag={tag} setTag={setTag} />}
          {page === "flashcard" && <FlashcardPage lang={lang} />}
          {page === "methodology" && <MethodologyPage lang={lang} />}
          {page === "about" && <AboutPage lang={lang} />}
          {SHOW_ROUTE_DEBUG && (
            <aside className="dbg" aria-label="Route debug">
              <p>Route state: <code>{pathFor(lang, page)}</code></p>
              <p>URL hash: <code>{window.location.hash || "(empty)"}</code></p>
              {headLinks.map((l) => (
                <p key={l.rel + l.hreflang}>
                  <code>{`<link rel="${l.rel}"${l.hreflang ? ` hreflang="${l.hreflang}"` : ""} href="${l.href}">`}</code>
                </p>
              ))}
            </aside>
          )}
        </main>
        <footer className="ftr">
          <div className="wrap">{t.footer}</div>
        </footer>
      </div>
    </NavCtx.Provider>
  );
}

/* --------------------------------- Styles -------------------------------- */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Sans+JP:wght@400;500;700&display=swap');
.pl{--primary:#0F4C5C;--bg:#F5F1EB;--accent:#E09F3E;--ink:#1F2A2E;--muted:#58656A;--rule:#D8D0C2;--surface:#FBF9F5;--slate:#1F3347;
min-height:100vh;background:var(--bg);color:var(--ink);font-family:'Inter','Noto Sans JP',sans-serif;font-size:16px;line-height:1.7;-webkit-text-size-adjust:100%;display:flex;flex-direction:column}
.pl[lang="ja"]{font-family:'Noto Sans JP','Inter',sans-serif;line-height:1.9}
.pl *{box-sizing:border-box}
.pl a{color:var(--primary);text-underline-offset:3px}
.pl a:focus-visible,.pl button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.pl .hdr a,.pl .hdr a:focus,.pl .hdr a:focus-visible,.pl .hdr a:active{outline:none;-webkit-tap-highlight-color:transparent}
.pl .brand:focus-visible,.pl .lang-link:focus-visible{text-decoration:underline;text-decoration-color:var(--primary);text-decoration-thickness:1px;text-underline-offset:4px}
.pl .nav-link:focus-visible{border-bottom-color:var(--primary)}
.pl .wrap{max-width:720px;margin:0 auto;padding:0 20px;width:100%}
.pl .hdr{border-bottom:1px solid var(--rule);background:var(--bg)}
.pl .hdr-in{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 16px;padding-top:10px;padding-bottom:10px}
.pl .brand{font-weight:600;font-size:.95rem;letter-spacing:.01em;color:var(--primary);text-decoration:none;white-space:nowrap}
.pl .hdr-right{display:flex;align-items:center;gap:14px;margin-left:auto}
.pl .nav{display:flex;align-items:center;gap:14px}
.pl .nav-link{font-size:.82rem;color:var(--muted);text-decoration:none;padding:4px 0;border-bottom:1.5px solid transparent;white-space:nowrap}
.pl .nav-link:hover{color:var(--primary)}
.pl .nav-link.on{color:var(--primary);border-bottom-color:var(--primary);font-weight:500}
.pl .ns{display:none}
.pl .lang{display:flex;align-items:center;gap:4px;font-size:.82rem;padding-left:14px;border-left:1px solid var(--rule);white-space:nowrap}
.pl .lang-link{color:var(--muted);text-decoration:none;padding:2px 2px}
.pl .lang-link.on{color:var(--primary);font-weight:600;text-decoration:underline;text-decoration-color:var(--primary);text-decoration-thickness:1px;text-underline-offset:4px}
.pl .lang-sep{color:var(--rule)}
@media (min-width:640px){
.pl .hdr-in{flex-wrap:nowrap}
.pl .nav-link,.pl .lang{font-size:.9rem}
.pl .brand{font-size:1.05rem}
.pl .hdr-right{gap:22px}
.pl .nav{gap:20px}
.pl .lang{padding-left:22px}
}
@media (max-width:479px){
.pl .wrap{padding:0 14px}
.pl .hdr-in{gap:6px 10px}
.pl .hdr-right,.pl .nav{gap:10px}
.pl .lang{padding-left:10px}
.pl .nl{display:none}
.pl .ns{display:inline}
}
.pl .main{padding-top:24px;padding-bottom:48px;flex:1}
.pl .section-h{font-size:.95rem;font-weight:600;color:var(--muted);margin:0 0 14px}
.pl .past{margin-top:36px}
.pl .past-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;margin-bottom:14px}
.pl .past-head .section-h{margin:0}
.pl .empty{color:var(--muted);font-size:.95rem}
.pl .chips{display:flex;flex-wrap:nowrap;gap:5px;overflow-x:auto;max-width:100%;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.pl .chips::-webkit-scrollbar{display:none}
.pl .chip{flex:none;white-space:nowrap;font:inherit;font-size:.68rem;line-height:1.2;padding:3px 8px;border:1px solid var(--primary);color:var(--primary);background:transparent;border-radius:2px;cursor:pointer}
.pl .chip:hover{background:rgba(15,76,92,.08)}
.pl .chip-on{background:var(--primary);color:var(--bg)}
.pl .chip-on:hover{background:var(--primary)}
.pl .chip-static{cursor:default;border-color:var(--rule);color:var(--muted)}
.pl .chip-static:hover{background:transparent}
.pl .card{background:var(--surface);border:1px solid var(--rule);padding:22px 20px 18px;margin-bottom:16px}
.pl .card-featured{border-left:4px solid var(--accent);padding-top:22px}
.pl .meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;margin-bottom:10px;font-size:.82rem;color:var(--muted)}
.pl .card-title{font-size:1.2rem;line-height:1.4;font-weight:600;margin:0 0 10px;color:var(--ink)}
.pl .card-title-lg{font-size:1.5rem;line-height:1.35;letter-spacing:0;color:var(--primary)}
.pl[lang="ja"] .card-title-lg{line-height:1.45}
.pl .conclusion{margin:0 0 18px;font-size:1.05rem}
.pl .dash{color:var(--muted)}
.pl .coll{border-top:1px solid var(--rule)}
.pl .coll-btn{display:flex;width:100%;align-items:center;justify-content:space-between;gap:12px;font:inherit;font-size:.95rem;font-weight:600;color:var(--slate);background:none;border:0;padding:12px 0;cursor:pointer;text-align:left}
.pl .chev{width:8px;height:8px;border-right:2px solid var(--slate);border-bottom:2px solid var(--slate);transform:rotate(45deg);transition:transform .15s ease;margin-right:4px;flex:none}
.pl .chev.open{transform:rotate(-135deg)}
.pl .coll-panel{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .28s ease,visibility 0s linear .28s}
.pl .coll-panel.open{grid-template-rows:1fr;visibility:visible;transition:grid-template-rows .28s ease,visibility 0s}
.pl .coll-inner{overflow:hidden;min-height:0}
.pl .coll-body{padding:0 0 14px;font-size:.95rem}
.pl .coll-body p{margin:0 0 10px}
.pl .coll-body .sub{font-weight:600;color:var(--slate);font-size:.85rem;margin-top:14px;margin-bottom:4px}
.pl .source{font-size:.88rem;margin:6px 0 8px;padding-top:12px;border-top:1px solid var(--rule)}
.pl .source-label{color:var(--muted)}
.pl .source a{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}
.pl .disclaimer{font-size:.78rem;color:var(--muted);margin:8px 0 0}
.pl .module-note{font-size:.85rem;color:var(--muted);margin:0 0 12px}
.pl .flash{background:#EEF3F1;border:1px solid var(--primary);border-top:4px solid var(--primary);padding:24px 22px 18px;margin-bottom:16px}
.pl .flash-small{background:var(--surface);border-color:var(--rule);border-top-color:var(--rule)}
.pl .flash-term{font-size:clamp(1.5rem,5vw,1.9rem);line-height:1.3;margin:0 0 18px;color:var(--primary);font-weight:600}
.pl .flash-small .flash-term{font-size:1.2rem}
.pl .flash-label{font-size:.88rem;font-weight:600;color:var(--primary);margin:16px 0 2px}
.pl .flash p{margin:0}
.pl .flash p.disclaimer{margin-top:18px}
.pl .about{max-width:620px}
.pl .about-name{font-size:clamp(1.6rem,5vw,2.1rem);line-height:1.25;margin:0 0 8px;color:var(--primary);font-weight:600}
.pl .about-line{margin:0 0 18px;font-size:.95rem}
.pl .about-position{font-size:1.1rem;margin:0 0 20px}
.pl .about-story{margin:0 0 24px}

/* Methodology page */
.pl .method{max-width:640px}
.pl .method-title{font-size:clamp(1.4rem,4vw,1.8rem);line-height:1.3;margin:0 0 14px;color:var(--primary);font-weight:600}
.pl .method-intro{font-size:1.02rem;margin:0 0 24px;color:var(--ink)}
.pl .method-steps{list-style:none;padding:0;margin:0}
.pl .method-step{border-left:3px solid var(--accent);padding:4px 0 18px 18px;margin-bottom:8px}
.pl .method-step-h{font-size:1rem;font-weight:600;color:var(--slate);margin:0 0 6px}
.pl .method-step p{margin:0;font-size:.95rem}

/* Footer */
.pl .ftr{border-top:1px solid var(--rule);padding:18px 0;margin-top:24px;background:var(--bg)}
.pl .ftr .wrap{font-size:.82rem;color:var(--muted);text-align:center}

.pl .dbg{margin-top:48px;padding-top:12px;border-top:1px dashed var(--rule);font-size:.7rem;color:var(--muted)}
.pl .dbg p{margin:0 0 4px;word-break:break-all;line-height:1.5}
@media (prefers-reduced-motion:reduce){.pl .chev,.pl .coll-panel,.pl .coll-panel.open{transition:none}}
`;
