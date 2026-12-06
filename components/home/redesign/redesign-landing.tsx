import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Check, Clock3, Plus, TrendingUp } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroClimb } from "@/components/home/redesign/hero-climb";
import { Cloud, Ezi, ObjectArt, ProductScene, Squiggle, type EziPose, type ObjectKind } from "@/components/home/redesign/illustrations";
import { CountUp, ScrollMotion } from "@/components/home/redesign/scroll-motion";
import "@/components/home/redesign/redesign.css";

const INK = "#0B1030";
const BLUE = "#2B4BE8";
const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;
const container = "container-page";
const btnDark = "btn-dark";
const btnOutline = "btn-outline";
const muted = "text-[#5B6275]";

const steps = [
  { n: "01", title: "Түвшингээ тогтоо", text: "Ердөө 25 минутын сорил өгөөд л түвшингээ тогтоож, зөвхөн чамд зориулсан тайланг аваарай.", bg: "#E8EEFF" },
  { n: "02", title: "Хувийн төлөвлөгөө ав", text: "Шалгалтын өдөр, зорьсон оноогоо оруулаад л төлөвлөгөөгөө гаргуулж аваарай.", bg: "#FFF6CC" },
  { n: "03", title: "Зорилтот оноондоо хүр", text: "Өөрийн сул сэдвийг олж, бодлого, онолын мэдлэгээр түвшингөө ахиулаарай.", bg: "#E9FBF2" },
];
const focusTopics = [["Функц ба график", 72, BLUE], ["Тригонометр", 58, "#FFB020"], ["Магадлал & статистик", 41, "#FF6FA8"]] as const;
const planTasks = [["Функц ба график", "ЭЕШ", "30 мин"], ["Тригонометр", "ЭЕШ", "25 мин"], ["Algebra", "SAT", "15 мин"]] as const;
const stats = [{ value: "2006–2023", label: "ЭЕШ-ийн бүх хувилбар, хариутай" }, { value: 8, label: "Бүрэн SAT mock шалгалт" }, { value: "5 түвшин", label: "Чадвар бүрийн оноо, ахицын тайлан" }, { value: "100%", label: "Монгол хэл дээрх тайлбар" }];
const weekPlan = [
  { day: "21", weekday: "Да", title: "Функц ба график · 24 бодлого", meta: "40 мин · ЭЕШ", status: "Дууссан ✓", tone: "bg-[#DCFCE7] text-[#16A34A]" },
  { day: "22", weekday: "Мя", title: "Тригонометр · онолын хичээл", meta: "25 мин · Онол", status: "Эхлэх", tone: "bg-[#2B4BE8] text-white" },
  { day: "24", weekday: "Ба", title: "Бүрэн ЭЕШ сорил · 2021 A", meta: "100 мин · Mock", status: "Товлосон", tone: "bg-[#F1F3F8] text-[#5B6275]" },
];
const topicChart = [["Алгебр", 86, "#22C55E"], ["Функц", 72, "#22C55E"], ["Тригонометр", 58, "#FFB020"], ["Геометр", 67, "#FFB020"], ["Магадлал", 41, "#FF5A5A"], ["Прогресс", 80, "#22C55E"], ["Лог", 49, "#FF5A5A"]] as const;
const heat = ["#E8EEFF", "#B9C9FF", "#4C6FFF", "#2B4BE8", "#E8EEFF", "#7F98FF", "#2B4BE8"];
const moreFeatures: [ObjectKind, string, string][] = [["bulb", "#FFF6CC", "Томъёоны сан"], ["calculator", "#E8EEFF", "Оноо тооцоолуур"], ["pencil", "#FFE4E4", "Алдааны дэвтэр"], ["stopwatch", "#FFF0E6", "Цагтай сорил"], ["gradcap", "#E8EEFF", "Ангийн шалгалт"], ["laptop", "#F1F3F8", "PDF материал"], ["chart", "#FFE4EF", "Ахицын тайлан"], ["notebook", "#EFE6FF", "Онолын хичээл"], ["target", "#FFE4E4", "Зорилтот оноо"], ["flame", "#FFF0E6", "Өдрийн цуврал"], ["protractor", "#EFE6FF", "Геометрийн зураг"], ["scorecard", "#FFF6CC", "Багшийн самбар"]];
const solutionSteps: [string, ReactNode][] = [
  ["Томъёогоо сонго", <>S<sub>n</sub> = n(2a<sub>1</sub> + (n−1)d) / 2</>],
  ["Утгаа орлуул", <>2a<sub>1</sub> + 9d = 6 + 36 = 42</>],
  ["Нийлбэрээ ол", <>S<sub>10</sub> = 10 · 42 / 2 = <b>210</b></>],
];
const faqs: [string, string][] = [
  ["Багцууд юугаараа ялгаатай вэ?", "7 хоног, 1 сар, 3 сарын багц бүгд ижил боломжтой: бүх mock шалгалт, хичээл, хязгааргүй дасгал, дэлгэрэнгүй тайлан, AI дүн шинжилгээ болон 7 хоног бүрийн AI төлөвлөгөө. Бүртгүүлээд нэг бүтэн сорил, өдөрт 10 дасгал, сэдэв бүрийн эхний хичээлээр туршиж үзэх боломжтой."],
  ["ЭЕШ-ийн аль онуудын бодлого багтсан бэ?", "2006 оноос хойшхи ЭЕШ-ийн математикийн хувилбарууд багтсан бөгөөд шинэ онуудыг тогтмол нэмж байна."],
  ["SAT-д бэлдэхэд тохирох уу?", "Тийм. SAT Math-ийн бүтэн mock, хэсгийн сорил болон College Board-ийн ур чадвараар ангилсан бодлогын сан бий."],
  ["Сургууль, багш нар хэрхэн ашиглах вэ?", "Багш сургуулийн кодоор бүртгүүлж анги үүсгэнэ, сурагчдаа ангийн кодоор урина. Ангийн шалгалт өгч, сурагч бүрийн ахицыг нэг дороос хянана."],
  ["Гар утсан дээр ажилладаг уу?", "Тийм. EzMath утас, таблет, компьютер дээр хөтчөөр шууд ажиллана — апп суулгах шаардлагагүй."],
  ["Төлбөрөө хэрхэн төлөх вэ?", "Үнийн багц хуудаснаас багцаа сонгоод BYL-ийн аюулгүй хуудсаар нэг удаа төлнө. Автоматаар сунгагдахгүй."],
];

export function RedesignLanding() {
  return <div className="rd">
    <ScrollMotion/>
    <Navbar bordered={false}/>
    <main>
      <Hero/>
      <Steps/>
      <StatsBand/>
      <FeatureQuestionBank/>
      <FeaturePlanner/>
      <FeatureAnalytics/>
      <MoreFeatures/>
      <Faq/>
      <ClosingCta/>
    </main>
    <SiteFooter/>
  </div>;
}

function Hero() {
  return <section className="rd-hero relative overflow-hidden">
    <div className={`${container} relative pb-8 pt-8 lg:pb-12 lg:pt-12 xl:pt-6`}>
      {/* From xl the copy floats over the empty sky in the scene's upper-left; below that it stacks above the scene. */}
      <div className="relative z-10 max-w-[600px] xl:absolute xl:left-[112px] xl:top-8">
        <p className="inline-flex items-center gap-2 rounded-full border-2 border-[#DDE3FF] bg-white py-1 pl-1 pr-3.5 text-[13px] font-semibold text-[#2B4BE8]" data-rv>
          <span className="rounded-full bg-[#2B4BE8] px-2.5 py-0.5 text-white">ЭЕШ</span><span className="rounded-full bg-[#F2B740] px-2.5 py-0.5 text-[#0B1030]">SAT</span>Математикийг хашраая
        </p>
        <h1 className="rd-display mt-4 text-[32px] leading-[1.1] sm:text-[40px] xl:text-[42px] min-[1440px]:text-[46px]" data-rv style={delay(0.06)}>Өнөөдрөөс ЭЕШ хүртэл оноогоо <Squiggle>алхам алхамаар</Squiggle> өсгө</h1>
        <p className={`mt-4 max-w-[520px] text-base leading-relaxed ${muted}`} data-rv style={delay(0.12)}>ЭЕШ, SAT-д бэлтгэхэд хэрэгтэй бүх зүйл нэг дор. Сүүлийн 20 жилийн ЭЕШ-ийн бодлого, бодит форматтай SAT сорил. Онолын мэдлэгээ ахиулж, шалгалтадаа үр дүнтэйгээр бэлд.</p>
        <div className="mt-6 flex flex-wrap gap-2.5" data-rv style={delay(0.18)}>
          <Link href="/register" className="btn-dark !bg-[#2B4BE8] hover:!bg-[#1E36B8] max-sm:!h-11 max-sm:!px-5 max-sm:!text-[15px]">Үнэгүй эхлэх<ArrowRight size={18}/></Link>
          <Link href="/pricing" className={`${btnOutline} max-sm:!h-11 max-sm:!px-5 max-sm:!text-[15px]`}>Би эцэг эх</Link>
          <Link href="/register" className={`${btnOutline} max-sm:!h-11 max-sm:!px-5 max-sm:!text-[15px]`}>Би багш</Link>
        </div>
        <div className={`mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] ${muted}`} data-rv style={delay(0.24)}>{["Картын мэдээлэл шаардахгүй", "Бүх тайлбар монгол хэл дээр"].map((x) => <span key={x} className="inline-flex items-center gap-1.5"><Check size={14} strokeWidth={3} className="text-[#1FA97A]"/>{x}</span>)}<Link href="/pricing" className="font-medium text-[#0B1030] underline decoration-[1.5px] underline-offset-4">Сургуулиудад зориулсан EzMath →</Link></div>
      </div>
      <HeroClimb/>
    </div>
  </section>;
}

function SectionTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`rd-display text-center text-[34px] leading-[1.1] sm:text-[44px] lg:text-[56px] ${className}`} data-rv>{children}</h2>;
}

function Steps() {
  return <section className={`${container} pb-24 pt-6 lg:pb-[120px]`}>
    <SectionTitle>Өөрийн түвшнийг шалгаж, <Squiggle>үр дүнтэйгээр</Squiggle> бэлд</SectionTitle>
    <div className="mt-14 grid gap-5 lg:grid-cols-3">{steps.map((step, i) => <article key={step.n} className="overflow-hidden rounded-3xl border-2 border-[#EEF0F6] bg-white" data-rv style={delay(i * 0.09)}>
      <div className="relative h-[300px] overflow-hidden px-[30px] pt-8" style={{ background: step.bg }}>{i === 0 ? <DiagnosticMini/> : i === 1 ? <PlanMini/> : <PracticeMini/>}</div>
      <div className="px-[26px] pb-[30px] pt-6"><p className="rd-display text-[30px] font-light text-[#8A90A2]">{step.n}</p><h3 className="rd-display mt-2.5 text-2xl">{step.title}</h3><p className={`mt-2.5 text-[15px] leading-relaxed ${muted}`}>{step.text}</p></div>
    </article>)}</div>
  </section>;
}

function DiagnosticMini() {
  return <div className="h-full rounded-t-[18px] border-2 border-b-0 border-[#0B1030]/[.06] bg-white p-5">
    <p className={`text-xs ${muted}`}>Таамагласан ЭЕШ оноо</p><p className="rd-display mt-0.5 text-[40px]"><CountUp value={640}/></p>
    <p className={`mt-2 text-xs ${muted}`}>Анхаарах сэдэв</p>
    {focusTopics.map(([topic, value, color]) => <div key={topic} className="mt-3"><div className="flex justify-between text-xs"><span>{topic}</span><span className={muted}>{value}%</span></div><div className="mt-1.5 h-1.5 rounded-full bg-[#EEF0F6]"><i className="rd-grow-w block h-full rounded-full" style={{ "--v": `${value}%`, background: color } as CSSProperties}/></div></div>)}
  </div>;
}

function PlanMini() {
  return <div className="h-full rounded-t-[18px] border-2 border-b-0 border-[#0B1030]/[.06] bg-white px-5 pt-2">{planTasks.map(([title, exam, minutes]) => <div key={title} className="border-b-2 border-[#F0F1F6] py-3 last:border-0">
    <p className="flex items-center gap-2.5 text-sm font-medium"><i className="inline-block h-4 w-4 rounded-[5px] border-2 border-[#C9CDDA]"/>{title}</p>
    <div className="mt-2.5 flex items-center justify-between"><span className={`flex items-center gap-2 text-xs ${muted}`}><span className={`rounded-md px-[7px] py-[3px] text-[11px] font-semibold ${exam === "SAT" ? "bg-[#FFF6CC] text-[#B98400]" : "bg-[#E8EEFF] text-[#2B4BE8]"}`}>{exam}</span><Clock3 size={12}/>{minutes}</span><span className={`rounded-full bg-[#F1F3F8] px-3 py-1 text-xs font-medium ${muted}`}>Эхлэх ›</span></div>
  </div>)}</div>;
}

function PracticeMini() {
  const cards: [string, string, string, ObjectKind, string][] = [["Бодлогын сан", "2006–2023 оны ЭЕШ-ийн бодлогыг бодолттой нь", "Үргэлжлүүлэх", "notebook", "8deg"], ["Цагтай сорил", "Бодит шалгалтын нөхцөлд хурдаа сорь", "Эхлэх", "stopwatch", "-8deg"]];
  return <div className="flex flex-col gap-2.5">{cards.map(([title, text, cta, kind, rotate], i) => <div key={title} className="relative rounded-[18px] border-2 border-[#EEF0F6] bg-white px-4 py-3.5">
    <p className="text-sm font-semibold">{title}</p><p className={`mt-1.5 w-[170px] text-xs ${muted}`}>{text}</p><span className={`mt-3 inline-block rounded-full bg-[#F1F3F8] px-3 py-1 text-xs font-medium ${muted}`}>{cta}</span>
    <div className="absolute right-2.5 top-4" style={{ rotate }}><div data-pop data-float style={delay(0.3 + i * 0.12)}><ObjectArt kind={kind} size={76}/></div></div>
  </div>)}</div>;
}

function StatsBand() {
  return <section className="bg-[#0B1030] py-[72px] text-white"><div className={container}>
    <h3 className="rd-display text-center text-[22px]" data-rv>EzMath-ийн сан ба боломжууд</h3>
    <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{stats.map((stat, i) => <div key={stat.label} className="rounded-[20px] border-[1.5px] border-white/[.12] bg-white/[.04] p-[26px]" data-rv style={delay(i * 0.09)}>
      <b className="rd-display block text-[44px] font-medium">{typeof stat.value === "number" ? <CountUp value={stat.value}/> : stat.value}</b><span className="mt-1.5 block text-[15px] text-[#AEB4CC]">{stat.label}</span>
    </div>)}</div>
  </div></section>;
}

function FeatureHead({ chip, chipBg, chipIcon, title, text }: { chip: string; chipBg: string; chipIcon: ReactNode; title: ReactNode; text: string }) {
  return <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-[60px]">
    <div data-rv><span className="inline-flex items-center gap-2.5 text-[15px] font-medium"><i className="rd-display inline-flex h-[30px] w-[30px] items-center justify-center rounded-[9px] text-[15px] font-bold not-italic text-white" style={{ background: chipBg }}>{chipIcon}</i>{chip}</span><h2 className="rd-display mt-[18px] text-4xl leading-[1.08] lg:text-[52px]">{title}</h2><Link href="/register" className={`${btnDark} mt-7`}>Бүртгүүлэх</Link></div>
    <p className={`max-w-[500px] text-lg leading-relaxed lg:justify-self-end lg:text-[19px] ${muted}`} data-rv style={delay(0.1)}>{text}</p>
  </div>;
}

/** Эзи standing on top of each feature mockup. */
function Peek({ pose }: { pose: EziPose }) {
  return <div className="absolute right-3 top-[-88px] z-[2] lg:left-[470px] lg:right-auto lg:top-[-118px]"><div data-pop data-float style={delay(0.45)}><Ezi pose={pose} size={134} className="h-auto w-[98px] lg:w-[134px]"/></div></div>;
}

function Mock({ children, peek, tile, tilePos }: { children: ReactNode; peek: ReactNode; tile: [ObjectKind, string]; tilePos: CSSProperties }) {
  return <div className="relative mt-24 rounded-[28px] border-2 border-[#EEF0F6] bg-[#F7F8FC] p-4 sm:p-6 lg:mt-16" data-rv>
    {peek}
    <div className="absolute z-[3] hidden sm:block" style={tilePos}><div className="flex h-[104px] w-[104px] items-center justify-center rounded-[30px] border-2 border-[#0B1030]/[.06] shadow-[0_16px_34px_-14px_rgba(11,16,48,.28)]" style={{ background: tile[1] }} data-pop data-float><ObjectArt kind={tile[0]}/></div></div>
    {children}
  </div>;
}

const panel = "rounded-[18px] border-2 border-[#EEF0F6] bg-white p-[22px]";

function FeatureQuestionBank() {
  return <section className={`${container} pt-24 lg:pt-[120px]`}>
    <FeatureHead chip="Бодлогын сан" chipBg={BLUE} chipIcon="∑" title={<>Нэг бодлогыг олон цаг боддог<br/>үе ард өнгөрсөн</>} text="Сүүлийн 20 жилийн ЭЕШ-ийн бүх бодлого, алхам алхамаар тайлбарласан хариултуудын сан."/>
    <Mock peek={<Peek pose="point"/>} tile={["notebook", "#E8EEFF"]} tilePos={{ left: -34, top: -40, rotate: "-9deg" }}>
      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div className={panel}>
          <div className="flex items-center justify-between text-[13px]"><span className="flex items-center gap-2.5"><span className="rounded-md bg-[#E8EEFF] px-[7px] py-[3px] text-[11px] font-semibold text-[#2B4BE8]">ЭЕШ 2019 · B хувилбар</span><span className={muted}>Бодлого 21</span></span><span className={`font-medium ${muted}`}>⏱ 01:42</span></div>
          <p className="rd-serif mt-[22px] text-lg leading-[1.7]">Арифметик прогрессийн эхний гишүүн a<sub>1</sub> = 3, ялгавар d = 4 бол <span className="rounded bg-[#FFF1A8] px-[3px]">эхний 10 гишүүний нийлбэр</span> S<sub>10</sub>-ийг ол.</p>
          <div className="mt-[22px] grid grid-cols-2 gap-2.5">{[["A", "180"], ["B", "200"], ["C", "210"], ["D", "230"]].map(([letter, value]) => { const ok = letter === "C"; return <div key={letter} className={`rd-serif flex items-center gap-3 rounded-xl border-2 px-3 py-[9px] text-[15px] ${ok ? "border-[#22C55E] bg-[#F0FDF4]" : "border-[#E4E7F0]"}`}><span className={`inline-flex h-6 w-6 items-center justify-center rounded-full border-2 font-sans text-[11px] font-semibold ${ok ? "border-[#22C55E] bg-[#22C55E] text-white" : "border-[#0B1030]"}`}>{ok ? <Check size={14} strokeWidth={3}/> : letter}</span>{value}</div>; })}</div>
          <div className="mt-[22px] flex items-center justify-between border-t-2 border-[#F0F1F6] pt-4"><span className={`text-[13px] ${muted}`}>21 / 36</span><span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1030] px-4 py-2.5 text-[13px] font-semibold text-white">Дараагийн бодлого <ArrowRight size={14}/></span></div>
        </div>
        <div className={`${panel} flex flex-col gap-3 text-sm leading-normal`}>
          <div className="flex items-center justify-between"><span className="text-[15px] font-semibold">Алхам алхмаар бодолт</span><span className="rounded-md bg-[#E9FBF2] px-[7px] py-[3px] text-[11px] font-semibold text-[#16A34A]">Хариулт C</span></div>
          {solutionSteps.map(([title, math], i) => <div key={title} className="flex gap-3 rounded-2xl bg-[#F4F5FA] px-3.5 py-3"><span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2B4BE8] text-[11px] font-semibold text-white">{i + 1}</span><div><p className="font-medium">{title}</p><p className="rd-serif mt-1 text-[15px]">{math}</p></div></div>)}
          <div className="mt-auto flex items-center justify-between gap-3 rounded-xl border-2 border-[#EEF0F6] p-3 font-medium"><span className="flex items-center gap-2.5"><span className="rounded-md bg-[#EFE6FF] px-[7px] py-[3px] text-[11px] font-semibold text-[#7C4DEB]">Онол</span>Арифметик прогресс</span><ArrowRight size={14} className="shrink-0"/></div>
        </div>
      </div>
    </Mock>
  </section>;
}

function FeaturePlanner() {
  return <section className={`${container} pt-24 lg:pt-[120px]`}>
    <FeatureHead chip="Сорил төлөвлөгч" chipBg="#FFB020" chipIcon={<Clock3 size={16}/>} title={<>Чаддаг сэдвээ л дахин дахин<br/>давтсаар байна уу?</>} text="7 хоног бүр зөвхөн чамд зориулсан төлөвлөгөө, анализыг гаргаж өгнө. Тогтмол сорил өгч өөрийн ахицыг тэмдэглээрэй."/>
    <Mock peek={<Peek pose="laptop"/>} tile={["stopwatch", "#FFF6CC"]} tilePos={{ right: -30, top: -44, rotate: "8deg" }}>
      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="flex flex-col gap-3"><p className="p-1 text-[15px] font-semibold">Энэ долоо хоног</p>{weekPlan.map((item) => <div key={item.day} className={`${panel} grid grid-cols-[56px_1fr_auto] items-center gap-4 !p-4`}>
          <div className="text-center"><p className="rd-display text-[28px]">{item.day}</p><p className={`text-xs ${muted}`}>{item.weekday}</p></div>
          <div><p className="text-[15px] font-semibold">{item.title}</p><p className={`mt-1 text-[13px] ${muted}`}>{item.meta}</p></div>
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${item.tone}`}>{item.status}</span>
        </div>)}</div>
        <div className="flex flex-col gap-3">
          <div className="rounded-[18px] bg-[#0B1030] p-[22px] text-white"><p className="text-[13px] text-[#AEB4CC]">ЭЕШ хүртэл</p><p className="rd-display mt-1.5 text-[54px]"><CountUp value={48}/> <span className="text-xl text-[#AEB4CC]">өдөр</span></p><div className="mt-3.5 flex gap-1.5">{Array.from({ length: 14 }, (_, i) => <i key={i} className={`h-2 flex-1 rounded-full ${i < 9 ? "bg-[#4C6FFF]" : "bg-white/15"}`}/>)}</div><p className="mt-3 text-[13px] text-[#AEB4CC]">Төлөвлөгөөний 64% биелсэн</p></div>
          <div className={`${panel} flex items-center gap-4`}><div className="flex h-[76px] w-[76px] items-center justify-center rounded-[22px] bg-[#FFF0E6]" data-pop><ObjectArt kind="flame" size={64}/></div><div><p className="rd-display text-[30px]"><CountUp value={12}/> өдөр</p><p className={`text-[13px] ${muted}`}>дараалан бодсон цуврал</p></div></div>
        </div>
      </div>
    </Mock>
  </section>;
}

function FeatureAnalytics() {
  return <section className={`${container} pt-24 lg:pt-[120px]`}>
    <FeatureHead chip="Ахицын анализ" chipBg="#FF6FA8" chipIcon={<TrendingUp size={16}/>} title={<>Өдөр бүр сорил өгч<br/>өөрийн сул сэдвийг ол</>} text="Аль сэдэв дээр хамгийн их оноо алдаж байгаагаа тодорхойл. Мөн сэдэв тус бүрийн гүйцэтгэлийн тайлангаа аваарай."/>
    <Mock peek={<Peek pose="think"/>} tile={["chart", "#FFE4EF"]} tilePos={{ left: -30, bottom: -36, rotate: "-7deg" }}>
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className={panel}><div className="flex items-center justify-between"><p className="text-[15px] font-semibold">Сэдэв тус бүрийн гүйцэтгэл</p><span className={`rounded-md bg-[#F1F3F8] px-[7px] py-[3px] text-[11px] font-semibold ${muted}`}>Сүүлийн 30 хоног</span></div>
          <div className="mt-[22px] flex gap-2 sm:gap-3.5">{topicChart.map(([topic, value, color]) => <div key={topic} className="flex flex-1 flex-col items-center gap-2"><div className="flex h-[180px] w-full items-end"><i className="rd-grow-h block w-full rounded-t-lg rounded-b" style={{ "--v": `${value}%`, background: color } as CSSProperties}/></div><span className={`break-all text-center text-[11px] ${muted}`}>{topic}</span></div>)}</div>
        </div>
        <div className="flex flex-col gap-3">
          <div className={`${panel} flex items-center gap-[18px]`}><svg width="96" height="96" viewBox="0 0 36 36" aria-hidden><circle cx="18" cy="18" r="15" stroke="#EEF0F6" strokeWidth="5" fill="none"/><circle cx="18" cy="18" r="15" stroke={BLUE} strokeWidth="5" fill="none" strokeDasharray="68 94" strokeLinecap="round" transform="rotate(-90 18 18)"/><text x="18" y="21" textAnchor="middle" fontSize="9" fontWeight="600" fill={INK}>72%</text></svg><div><p className="text-[15px] font-semibold">Зөв хариулт</p><p className={`mt-1 text-[13px] ${muted}`}>1,284 бодлогоос 924 зөв</p><p className="mt-2 text-[13px] font-semibold text-[#16A34A]">↑ 9% өмнөх сараас</p></div></div>
          <div className={panel}><p className="text-[15px] font-semibold">Өдөр тутмын идэвх</p><div className="mt-3.5 grid grid-cols-[repeat(14,14px)] gap-1.5">{Array.from({ length: 42 }, (_, i) => <i key={i} className="h-3.5 w-3.5 rounded" style={{ background: heat[i % heat.length] }}/>)}</div></div>
        </div>
      </div>
    </Mock>
  </section>;
}

function MoreFeatures() {
  return <section className={`${container} pt-28 text-center lg:pt-[130px]`}>
    <SectionTitle>Мөн 12+ <Squiggle>хэрэгтэй</Squiggle> боломж</SectionTitle>
    <div className="mt-14 grid grid-cols-2 gap-[18px] sm:grid-cols-3 lg:grid-cols-6">{moreFeatures.map(([kind, bg, label], i) => <div key={label} className="flex flex-col items-center gap-3 rounded-[22px] border-2 border-[#EEF0F6] px-3 pb-[18px] pt-[22px] text-sm font-medium" data-rv style={delay((i % 6) * 0.05)}>
      <div className="flex h-[84px] w-[84px] items-center justify-center rounded-3xl" style={{ background: bg }} data-pop><ObjectArt kind={kind} size={72}/></div>{label}
    </div>)}</div>
  </section>;
}

function Faq() {
  return <section className={`${container} pt-24 lg:pt-[110px]`}>
    <SectionTitle>Түгээмэл асуултууд</SectionTitle>
    <div className="mx-auto mt-12 max-w-[880px]">{faqs.map(([question, answer]) => <details key={question} className="group border-b-2 border-[#EEF0F6] px-1 py-6" data-rv><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[19px] font-medium [&::-webkit-details-marker]:hidden"><span>{question}</span><Plus className="shrink-0 text-[#9AA0B4] transition group-open:rotate-45"/></summary><p className="mt-3 text-[16px] leading-relaxed text-[#5B6275]">{answer}</p></details>)}</div>
  </section>;
}

function ClosingCta() {
  return <section className="relative mt-[120px] overflow-hidden bg-[linear-gradient(180deg,#E8EEFF_0%,#D4E7FF_60%,#C3F0E2_100%)] pb-[340px] pt-24" data-parallax>
    <Cloud className="rd-cloud" style={{ left: "4%", top: 60, width: 260, opacity: 0.9 }}/>
    <Cloud className="rd-cloud" style={{ left: "78%", top: 40, width: 300, opacity: 0.9 }}/>
    <Cloud className="rd-cloud" style={{ left: "57%", top: 180, width: 180, opacity: 0.6 }}/>
    <div className={`${container} relative z-[2] text-center`}>
      <h2 className="rd-display text-[34px] leading-[1.1] sm:text-5xl lg:text-[56px]" data-rv>Маргааш гэж хойшлуулалгүй<br/><Squiggle>яг одооноос</Squiggle> эхэл.</h2>
      <p className={`mt-[18px] text-lg lg:text-[19px] ${muted}`} data-rv style={delay(0.08)}>25 минутын сорил өгөөд өөртөө тохирсон төлөвлөгөөгөө аваарай.</p>
      <div className="mt-[30px] flex flex-wrap justify-center gap-2.5" data-rv style={delay(0.16)}><Link href="/tests" className={btnDark}>Үнэгүй сорил өгөх</Link><Link href="/pricing" className={btnOutline}>Үнийн багц харах</Link></div>
    </div>
    <ProductScene/>
  </section>;
}
