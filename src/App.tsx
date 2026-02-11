import { Cat, Heart, HandHeart, PawPrint, BookHeart, CircleDollarSign, Users } from "lucide-react";

const navItems = [
  { label: "首页", href: "#hero" },
  { label: "救助故事", href: "#stories" },
  { label: "参与方式", href: "#join" },
  { label: "关于我们", href: "#about" },
];

const stories = [
  {
    title: "小区里的橘猫一家",
    excerpt: "在志愿者连续两周的投喂与诱捕后，五只小猫与猫妈妈全部绝育并找到领养家庭。",
    date: "2025年1月",
    tag: "TNR · 领养",
  },
  {
    title: "寒冬中的车库小猫",
    excerpt: "发现人及时联系救助站，将虚弱幼猫送医救治，现已康复并开放领养。",
    date: "2024年12月",
    tag: "医疗救助",
  },
  {
    title: "校园流浪猫档案计划",
    excerpt: "与多所高校合作，为校内流浪猫建立档案、实施 TNR，并开展领养日活动。",
    date: "2024年11月",
    tag: "校园合作",
  },
];

const waysToJoin = [
  {
    icon: BookHeart,
    title: "领养代替购买",
    desc: "给流浪猫一个家，领养前请阅读领养须知并签署协议。",
  },
  {
    icon: CircleDollarSign,
    title: "捐助与物资",
    desc: "猫粮、猫砂、医疗费用等均可捐助，每一份心意都会用在猫咪身上。",
  },
  {
    icon: Users,
    title: "加入志愿者",
    desc: "参与线下救助、送养会、宣传与科普，用时间与行动创造改变。",
  },
];

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-md border-b border-bark/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 group">
            <span className="text-terracotta group-hover:text-terracotta-dark transition-colors">
              <PawPrint className="w-7 h-7" strokeWidth={1.8} />
            </span>
            <span className="font-display font-semibold text-bark text-lg tracking-tight">
              矛孩紫
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-bark-muted hover:text-terracotta text-sm font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section
          id="hero"
          className="relative min-h-[90vh] flex items-center pt-24 pb-20 px-6 overflow-hidden"
        >
          <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="opacity-0 animate-fade-in-up">
              <p className="text-sage font-medium text-sm uppercase tracking-widest mb-4 opacity-0 animate-fade-in-up stagger-1">
                流浪猫救助门户
              </p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-bark leading-tight opacity-0 animate-fade-in-up stagger-2">
                创造爱心
                <br />
                <span className="text-terracotta">美好世界</span>
              </h1>
              <p className="mt-6 text-bark-muted text-lg max-w-md leading-relaxed opacity-0 animate-fade-in-up stagger-3">
                每一只流浪猫都值得被看见。我们发布救助故事、领养信息与志愿动态，用行动温暖每一个小生命。
              </p>
              <div className="mt-10 flex flex-wrap gap-4 opacity-0 animate-fade-in-up stagger-4">
                <a
                  href="#stories"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-terracotta text-white font-medium rounded-full hover:bg-terracotta-dark transition-colors shadow-lg shadow-lg"
                >
                  <Heart className="w-4 h-4" />
                  看救助故事
                </a>
                <a
                  href="#join"
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-terracotta text-terracotta font-medium rounded-full hover:bg-terracotta/5 transition-colors"
                >
                  <HandHeart className="w-4 h-4" />
                  参与我们
                </a>
              </div>
            </div>
            <div className="relative hidden lg:block opacity-0 animate-fade-in stagger-5">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-sage/20 to-terracotta/10 rounded-[2.5rem] rotate-3 animate-float" />
                <div className="absolute inset-0 flex items-center justify-center rounded-[2.5rem] bg-cream-dark/80 border border-bark/5 shadow-2xl">
                  <Cat className="w-48 h-48 text-terracotta/40" strokeWidth={1} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stories */}
        <section id="stories" className="py-24 px-6 bg-gradient-warm">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-bark">
                救助故事
              </h2>
              <p className="mt-3 text-bark-muted max-w-xl mx-auto">
                真实记录每一次相遇与告别，让善意被看见、被传递
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {stories.map((story) => (
                <article
                  key={story.title}
                  className="group bg-white/80 backdrop-blur rounded-2xl border border-bark/5 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-xs font-medium text-sage uppercase tracking-wider">
                    {story.tag}
                  </span>
                  <h3 className="font-display font-semibold text-xl text-bark mt-2 group-hover:text-terracotta transition-colors">
                    {story.title}
                  </h3>
                  <p className="mt-3 text-bark-muted text-sm leading-relaxed">
                    {story.excerpt}
                  </p>
                  <p className="mt-4 text-xs text-bark-muted/80">{story.date}</p>
                </article>
              ))}
            </div>
            <div className="text-center mt-12">
              <a
                href="#"
                className="inline-flex items-center gap-2 text-terracotta font-medium hover:text-terracotta-dark transition-colors"
              >
                更多故事
                <span className="text-lg">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* How to Join */}
        <section id="join" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-bark">
                参与方式
              </h2>
              <p className="mt-3 text-bark-muted max-w-xl mx-auto">
                无论领养、捐助还是志愿服务，都能为流浪猫带来改变
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {waysToJoin.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="p-8 rounded-2xl bg-white border border-bark/5 shadow-sm hover:shadow-lg hover:border-sage/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-sage/15 flex items-center justify-center text-sage mb-4">
                    <Icon className="w-6 h-6" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-bark">
                    {title}
                  </h3>
                  <p className="mt-2 text-bark-muted text-sm leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About / CTA */}
        <section id="about" className="py-24 px-6 bg-bark text-cream">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display font-bold text-3xl sm:text-4xl">
              创造爱心美好世界
            </h2>
            <p className="mt-4 text-cream/85 leading-relaxed">
              矛孩紫致力于流浪猫救助信息的发布与传播，联结发现人、救助人与领养人，让每一份善意都有回响。
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-cream/75">
              <span>联系我们：contact@anxincat.example</span>
              <span>·</span>
              <span>合作与投稿欢迎来信</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-6 px-6 border-t border-bark/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-bark-muted">
            <span>© {new Date().getFullYear()} 矛孩紫 · 流浪猫救助门户</span>
            <span className="flex items-center gap-1">
              <Heart className="w-4 h-4 text-terracotta/70" fill="currentColor" />
              用爱心创造美好世界
            </span>
          </div>
          <div className="mt-4 text-center text-xs text-bark-muted/70">
            <span>深圳市宝安区矛孩紫电子工作室（个体工商户）</span>
            <span className="mx-2">·</span>
            <a
              href="https://beian.miit.gov.cn"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-terracotta transition-colors"
            >
              粤ICP备2024173846号
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
