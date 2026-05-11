import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Moon, 
  Sun, 
  User, 
  Menu, 
  Bell, 
  Clock, 
  Eye, 
  MessageSquare, 
  ThumbsUp, 
  ChevronRight, 
  Github, 
  MessageCircle,
  Share2,
  Lock,
  Code2,
  FileText,
  Layout,
  Link2,
  Home,
  Terminal,
  Box,
  Zap,
  Globe,
  Heart,
  Flame,
  X,
  Mail,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  ArrowUp,
  Send,
  Maximize,
  Link,
  Edit3,
  Plus,
  Check
} from 'lucide-react';
import { MOCK_POSTS, MOCK_USERS, MOCK_COMMENTS, TAGS } from './constants';
import { Post as PostType } from './types';

function MobileTabBar({ currentView, setView }: { currentView: string; setView: (view: any) => void }) {
  const tabs = [
    { id: 'home', icon: <Home size={20} />, label: '首页' },
    { id: 'links', icon: <Link2 size={20} />, label: '友链' },
    { id: 'notifications', icon: <Bell size={20} />, label: '通知' },
    { id: 'profile', icon: <User size={20} />, label: '我的' },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border-t border-slate-100 dark:border-slate-800 px-6 py-2 pb-6 flex justify-between items-center z-[60] shadow-[0_-4px_20px_rgba(0,0,0,0.05)] transition-colors">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setView(tab.id === 'home' ? 'home' : tab.id)}
          className={`flex flex-col items-center gap-1 transition-all ${
            currentView === tab.id ? 'text-primary scale-110' : 'text-slate-300 dark:text-slate-600'
          }`}
        >
          {tab.icon}
          <span className="text-[10px] font-black">{tab.label}</span>
        </button>
      ))}
    </div>
  );
}

function SearchModal({ isOpen, onClose, onSearch }: { isOpen: boolean; onClose: () => void; onSearch: (q: string) => void }) {
  const [q, setQ] = useState('');
  const hotSearches = [
    '插件', '2025', '源码', '破解', '服务器', '激活', '主题', '学生', 'windows', '分享', '小白',
    '&type=post', '系统', '虚拟', 'index', '水印', '源码\'', '2026', 'WP Rocket', '视频'
  ];

  const hotArticles = [
    { title: 'Clash Verge 进阶配置...', image: 'https://picsum.photos/seed/clash/400/300' },
    { title: 'Win11 25H2 跳过微软...', image: 'https://picsum.photos/seed/win11/400/300' },
    { title: '10个实用CSS属性盘...', image: 'https://picsum.photos/seed/css/400/300' },
    { title: 'WordPress 性能优化...', image: 'https://picsum.photos/seed/wp/400/300' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[85vh] rounded-[2rem] sm:rounded-[3rem] shadow-2xl overflow-hidden flex flex-col transition-colors"
          >
            {/* Header / Search Input Area */}
            <div className="p-6 sm:p-10 pb-4 border-b border-slate-50 dark:border-slate-800 relative transition-colors">
              <button 
                onClick={onClose}
                className="absolute right-6 top-6 sm:right-8 sm:top-8 w-10 h-10 bg-slate-50 dark:bg-slate-800 text-slate-400 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors shadow-sm z-10"
              >
                <X size={20} />
              </button>

              <div className="relative mt-8 sm:mt-2">
                <input 
                  autoFocus
                  type="text" 
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && onSearch(q)}
                  placeholder="试试搜关键词：源码" 
                  className="w-full bg-transparent py-4 pl-0 pr-12 text-2xl sm:text-3xl font-black text-slate-800 dark:text-white focus:outline-none placeholder:text-slate-200 dark:placeholder:text-slate-700 transition-colors"
                />
                <Search onClick={() => onSearch(q)} size={28} className="absolute right-0 top-1/2 -translate-y-1/2 text-primary/30 cursor-pointer hover:text-primary transition-colors" />
              </div>
            </div>

            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 pt-8 custom-scrollbar">
              <div className="mb-12">
                <h3 className="text-xs font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest mb-6 pl-1 flex items-center gap-2 transition-colors">
                  <div className="w-1 h-3 bg-primary rounded-full"></div> 热门搜索
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {hotSearches.map((tag) => (
                    <span 
                      key={tag} 
                      onClick={() => onSearch(tag)}
                      className="px-4 py-2 bg-slate-50/80 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-500 dark:text-slate-400 hover:bg-primary hover:text-white hover:border-primary hover:shadow-lg hover:shadow-primary/20 dark:hover:shadow-primary/40 transition-all cursor-pointer transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 pl-1 flex items-center gap-2">
                  <div className="w-1 h-3 bg-primary rounded-full"></div> 热门文章
                </h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {hotArticles.map((article, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ y: -5, scale: 1.02 }}
                      className="group cursor-pointer"
                    >
                      <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-3 shadow-lg shadow-slate-200/50 border border-slate-50">
                        <img src={article.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      </div>
                      <h4 className="text-[11px] font-black text-slate-700 leading-tight line-clamp-2 px-1 group-hover:text-primary transition-colors">
                        {article.title}
                      </h4>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Navbar({ onHomeClick, onLinksClick, onAboutClick, onCategoryClick, onMenuClick, onSearchClick, onThemeToggle }: { onHomeClick: () => void; onLinksClick: () => void; onAboutClick: () => void; onCategoryClick: (cat: string) => void; onMenuClick: () => void; onSearchClick: () => void; onThemeToggle: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* MOBILE VIEW: [MENU] --- [LOGO] --- [SEARCH] */}
        <div className="flex lg:hidden w-full items-center justify-between">
          <button onClick={onMenuClick} className="p-2 text-white bg-pink-400 rounded-xl shadow-lg shadow-pink-100">
            <Menu size={22} strokeWidth={3} />
          </button>
          <button onClick={onHomeClick} className="flex flex-col items-center">
            <span className="text-xl font-black text-slate-800 dark:text-white tracking-tighter transition-colors">星眸有光</span>
            <span className="text-[8px] font-bold text-slate-400 tracking-[0.2em] -mt-1 uppercase transition-colors">www.swszz.cn</span>
          </button>
          <button onClick={onSearchClick} className="p-2 text-slate-400">
            <Search size={22} />
          </button>
        </div>

        {/* DESKTOP VIEW: [LOGO] --- [CENTER NAV] --- [USER/THEME/SEARCH] */}
        <div className="hidden lg:flex items-center w-full">
          <div className="flex items-center gap-2 shrink-0 cursor-pointer" onClick={onHomeClick}>
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">W</div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 transition-colors">星眸有光</span>
          </div>

          <div className="flex-1 flex justify-center items-center gap-8 text-sm font-bold text-slate-600 dark:text-slate-300">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); onHomeClick(); }}
              className="hover:text-primary transition-colors flex items-center gap-1 group relative pb-1"
            >
              首页 <span className="bg-orange-500 text-[10px] text-white px-1 rounded shadow-sm">home</span>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </a>
            <div 
              onClick={() => onCategoryClick('编程技术')}
              className="relative group cursor-pointer flex items-center gap-1 hover:text-primary transition-colors"
            >
              编程技术 <ChevronRight size={14} className="rotate-90 text-slate-400 group-hover:text-primary transition-colors" />
            </div>
            <div 
              onClick={() => onCategoryClick('资源分享')}
              className="relative group cursor-pointer flex items-center gap-1 hover:text-primary transition-colors"
            >
              资源分享 <ChevronRight size={14} className="rotate-90 text-slate-400 group-hover:text-primary transition-colors" />
            </div>
            <div 
              onClick={() => onCategoryClick('WordPress')}
              className="relative group cursor-pointer flex items-center gap-1 hover:text-primary transition-colors"
            >
              WordPress <ChevronRight size={14} className="rotate-90 text-slate-400 group-hover:text-primary transition-colors" />
            </div>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); onLinksClick(); }}
              className="hover:text-primary transition-colors flex items-center gap-1 group"
            >
              友情链接 <span className="bg-green-500 text-[10px] text-white px-1 rounded shadow-sm font-mono">+1</span>
            </a>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); onAboutClick(); }}
              className="hover:text-primary transition-colors"
            >
              关于我们
            </a>
          </div>

            <div className="hidden lg:flex items-center gap-4 shrink-0">
              <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400">
                 <Bell size={18} />
              </button>
              <button onClick={onSearchClick} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400">
                <Search size={18} />
              </button>
              <button onClick={onThemeToggle} className="p-1.5 border border-slate-200 dark:border-slate-700 rounded-full text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <Moon size={16} />
              </button>
            </div>
        </div>
      </div>
    </nav>
  );
}

function Hero({ onSearchClick, onSearch }: { onSearchClick: () => void; onSearch: (q: string) => void }) {
  const [q, setQ] = useState('');
  const animeHero = "https://picsum.photos/seed/anya/800/1000"; // anime character background

  return (
    <section className="relative pt-20 pb-8 sm:pt-32 sm:pb-20 overflow-hidden min-h-[400px] sm:min-h-[700px] flex items-center transition-colors">
      {/* Background for Desktop / Mobile */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors">
        <img 
          src={animeHero} 
          className="absolute sm:hidden inset-0 w-full h-full object-cover object-top opacity-100 dark:opacity-40 transition-opacity" 
          referrerPolicy="no-referrer" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white/10 dark:from-slate-950/30 dark:to-slate-950/10 sm:hidden"></div>
        <div className="hidden sm:block absolute inset-0 bg-slate-900">
           {/* Desktop can still have video or other bg */}
           <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-transparent to-slate-50/90 dark:to-slate-950/90 z-10 transition-colors"></div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center w-full relative z-20">
        {/* Mobile Large Logo Overlay */}
        <div className="sm:hidden mb-4 opacity-70">
           <span className="text-5xl font-black text-slate-800 dark:text-white tracking-tighter flex items-center justify-center gap-2">
             W <div className="w-1.5 h-10 bg-slate-800 dark:bg-white rotate-12 transition-colors"></div> Z
           </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative max-w-2xl mx-auto mb-6 sm:mb-8 mt-4">
            <div className="absolute inset-y-0 left-0 pl-4 sm:pl-6 flex items-center pointer-events-none">
              <Search className="text-slate-400 w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <input 
              type="text" 
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onSearch(q)}
              placeholder="嘀哩嘀哩" 
              className="w-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-white/50 dark:border-white/10 shadow-lg rounded-full py-2.5 sm:py-5 pl-10 sm:pl-16 pr-4 sm:pr-6 text-xs sm:text-lg focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-slate-400 font-bold dark:text-white"
            />
            <button 
              onClick={() => onSearch(q)}
              className="hidden sm:block absolute right-3 top-2 bottom-2 px-8 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
            >
              搜索
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
            {['插件', '2025', '源码', '破解', '服务器', '激活'].map((tag) => (
              <span 
                key={tag} 
                onClick={() => onSearch(tag)}
                className="px-3 py-1 sm:px-4 sm:py-1.5 bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm shadow-sm border border-slate-100 dark:border-white/10 rounded-full text-[10px] sm:text-sm text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary hover:border-primary/30 dark:hover:border-primary/30 transition-all cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CategoryCard({ title, desc, icon, color, bg, hot, go, onClick }: { title: string; desc: string; icon: any; color: string; bg: string; hot?: boolean; go?: boolean; onClick?: () => void; key?: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group cursor-pointer flex items-center gap-3"
    >
      <div className={`w-10 h-10 ${bg} dark:bg-opacity-20 ${color} rounded-full flex items-center justify-center shrink-0 shadow-sm group-hover:rotate-12 transition-transform`}>
        {icon}
      </div>
      <div className="flex-1 overflow-hidden">
        <div className="flex items-center gap-1.5 mb-0.5">
          <h3 className="font-bold text-xs text-slate-800 dark:text-white transition-colors leading-none">{title}</h3>
          {hot && <span className="bg-red-500 dark:bg-red-600 text-[8px] text-white px-1 rounded-full font-black uppercase tracking-tighter transition-colors">HOT</span>}
          {go && <span className="bg-blue-500 dark:bg-blue-600 text-[8px] text-white px-1 px-1.5 rounded-sm font-black uppercase flex items-center gap-0.5 transition-colors">GO <ChevronRight size={8} /></span>}
        </div>
        <p className="text-[10px] text-slate-400 dark:text-slate-500 transition-colors truncate font-medium">{desc}</p>
      </div>
    </motion.div>
  );
}

function AboutPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto px-4 pt-32 pb-20"
    >
      {/* Hero Banner */}
      <div className="relative h-[400px] rounded-[3rem] overflow-hidden mb-12 shadow-2xl border border-white/20">
        <img 
          src="https://picsum.photos/seed/girl_glasses/1600/900" 
          className="w-full h-full object-cover" 
          alt="Privacy Policy Hero"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-4 tracking-tight">隐私政策</h1>
          <div className="w-16 h-1.5 bg-primary rounded-full"></div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-sm border border-slate-100 dark:border-slate-800 p-8 sm:p-16 transition-colors">
        <div className="max-w-3xl mx-auto space-y-12">
          <section>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-6 flex items-center gap-3 transition-colors">
              <span className="w-1.5 h-6 bg-primary rounded-full"></span> 评论
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium transition-colors">
              当访客留下评论时，我们会收集评论表单所显示的数据，和访客的 IP 地址及浏览器的 User-Agent 字符串来帮助检查垃圾评论。
            </p>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium mt-4 transition-colors">
              由您的邮箱地址所生成的匿名化字符串（又称为哈希）可能会被提供给 Gravatar 服务确认您是否有使用该服务。Gravatar 服务的隐私政策在此：https://automattic.com/privacy/。在您的评论获批准后，您的资料图片将在您的评论旁公开展示。
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-6 flex items-center gap-3 transition-colors">
              <span className="w-1.5 h-6 bg-primary rounded-full"></span> 媒体
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium transition-colors">
              如果您向此网站上传图片，您应当避免上传那些有嵌入地理位置信息（EXIF GPS）的图片。此网站的访客将可以下载并提取此网站的图片中的位置信息。
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-6 flex items-center gap-3 transition-colors">
              <span className="w-1.5 h-6 bg-primary rounded-full"></span> Cookies
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium transition-colors">
              如果您在我们的站点上留下评论，您可以选择用 Cookies 保存您的名字、邮箱地址和网站地址。这是通过让您可以不用在评论时再次填写相关内容向您提供方便。这些 Cookies 会保留一年。
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-6 flex items-center gap-3 transition-colors">
              <span className="w-1.5 h-6 bg-primary rounded-full"></span> 来自其他网站的嵌入内容
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium transition-colors">
              此站点上的文章可能会包含嵌入的内容（如视频、图片、文章等）。来自其他站点的嵌入内容的行为和您直接访问这些其他站点没有区别。
            </p>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium mt-4 transition-colors">
              这些站点可能会收集关于您的数据、使用 Cookies、嵌入额外的第三方跟踪程序及监视您与这些嵌入内容的交互，包括在您有这些站点的账户并登录了这些站点时，跟踪您与嵌入内容的交互。
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-6 flex items-center gap-3 transition-colors underline decoration-primary/30 underline-offset-8">
              我们与谁共享您的信息
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium transition-colors">
              若您请求重置密码，您的 IP 地址将包含于密码重置邮件中。
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-6 flex items-center gap-3 transition-colors underline decoration-primary/30 underline-offset-8">
              我们保留多久您的信息
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium transition-colors">
              如果您留下评论，评论及其元数据将被无期限保存。我们这样做以便能识别并自动批准任何后续评论，而不用将这些后续评论加入待审队列。
            </p>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium mt-4 transition-colors">
              对于本网站的注册用户，我们也会保存用户在个人资料中提供的个人信息。所有用户可以在任何时候查看、编辑或删除他们的个人信息（除了不能变更用户名称外）。站点管理员也可以查看及编辑那些信息。
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-6 flex items-center gap-3 transition-colors">
              您对您的信息有什么权利
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium transition-colors">
              如果您有此站点的账户，或曾经留下评论，您可以请求我们提供我们所拥有的您的个人数据的导出文件，这也包括了所有您提供给我们的数据。您也可以要求我们抹除所有关于您的个人数据。这不包括我们因管理、法规或安全需要而必须保留的数据。
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-3 underline decoration-primary/30 underline-offset-8">
              您的数据将被发送到何处
            </h2>
            <p className="text-slate-500 leading-relaxed font-medium">
              访客评论可能会被自动垃圾评论监测服务检查。
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
}

function CategoryPage({ name, onPostClick }: { name: string; onPostClick: (post: any) => void }) {
  const posts = [
    {
      id: 'c1',
      title: 'U 盘装随身系统：3 个顶级便携软件网站，绿色免安装，告别装机焦虑 |...',
      excerpt: '你是否经常遇到这样的场景：换电脑办公、用公共设备...',
      tags: ['精简工具', '轻量软件'],
      author: '微生',
      time: '23天前',
      comments: 1,
      views: 75,
      likes: 7,
      image: 'https://picsum.photos/seed/usb/400/250'
    },
    {
      id: 'c2',
      title: 'Nuxt3项目宝塔部署教程 (2026最新版，避坑指南)',
      excerpt: 'Nuxt3项目宝塔部署教程（2026最新版，避坑指南）前...',
      tags: ['Linux运维', '代码片段'],
      author: '微生',
      time: '38天前',
      comments: 0,
      views: 74,
      likes: 0,
      image: 'https://picsum.photos/seed/nuxt/400/250'
    },
    {
      id: 'c3',
      title: 'RustDesk远程桌面服务器搭建教程 (2026最新) | 自建ID中继服务器+API后台+Nginx...',
      excerpt: '随着远程办公、异地运维需求激增，RustDesk远程桌面...',
      tags: ['windows', '绿色软件'],
      author: '微生',
      time: '48天前',
      comments: 0,
      views: 79,
      likes: 5,
      image: 'https://picsum.photos/seed/rustdesk/400/250'
    },
    {
      id: 'c4',
      title: '一款用于搭建本地受信任 CA 证书的工具：mkcert 使用教程 (本地 HTTPS/SSL 证书..',
      excerpt: '简介 (本地HTTPS开发必备工具) mkcert 是一款使用...',
      tags: ['免费 SSL'],
      author: '微生',
      time: '1个月前',
      comments: 0,
      views: 74,
      likes: 7,
      image: 'https://picsum.photos/seed/mkcert/400/250'
    },
    {
      id: 'c5',
      title: '彻底删除 Windows 11 AI 功能教程 (25H/24H2 适用) | 禁用 Copilot、卸载系...',
      excerpt: '随着Windows 11 25H、24H2版本及后续更新，系统内置...',
      tags: ['windows'],
      author: '微生',
      time: '1个月前',
      comments: 0,
      views: 159,
      likes: 6,
      image: 'https://picsum.photos/seed/win11/400/250'
    },
    {
      id: 'c6',
      title: '使用 ZeroSSL 免费 SSL 证书手动部署到 Nginx (90 天证书 + DNS 验证完整教程)',
      excerpt: '很多开发者、站长常用acme.sh自动续签SSL证书，但常...',
      tags: ['免费 SSL', '证书标签'],
      author: '微生',
      time: '1个月前',
      comments: 0,
      views: 76,
      likes: 8,
      image: 'https://picsum.photos/seed/zerossl/400/250'
    },
    {
      id: 'c7',
      title: '白嫖 50G 永久对象存储 | 免费搭建图床 / 私有网盘 (支持 S3 + CDN 加速)',
      excerpt: '还在为对象存储付费高昂、图床搭建复杂、私有网盘难...',
      tags: ['网络安全', 'CDN加速', '图床'],
      author: '微生',
      time: '2个月前',
      comments: 2,
      views: 107,
      likes: 15,
      image: 'https://picsum.photos/seed/storage/400/250'
    },
    {
      id: 'c8',
      title: '解决必应站长工具 (Bing Webmaster Tools) 必应网站管理员支持显示“无可用数据”的问题',
      excerpt: '很多站长在使用必应站长工具（Bing Webmaster Tools...',
      author: '微生',
      time: '2个月前',
      comments: 1,
      views: 74,
      likes: 14,
      image: 'https://picsum.photos/seed/bing/400/250'
    },
    {
      id: 'c9',
      title: 'Hexo 博客追番神器：hexo-bilibili-bangumi 插件教程，一键同步 B 站 / Bangumi 追番列表',
      excerpt: '对于 Hexo 搭建个人博客的二次元博主而言，在博客中展...',
      tags: ['绿化插件'],
      author: '微生',
      time: '2个月前',
      comments: 0,
      views: 92,
      likes: 12,
      image: 'https://picsum.photos/seed/hexo/400/250'
    },
    {
      id: 'c10',
      title: '免费域名怎么申请？ FreeDomain 免费域名注册平台详解 (2026 最新)',
      excerpt: '无需费用即可获取属于您的专属域名！ FreeDomain提供...',
      tags: ['免费域名'],
      author: '微生',
      time: '2个月前',
      comments: 0,
      views: 110,
      likes: 7,
      image: 'https://picsum.photos/seed/domain/400/250'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pt-20 dark:bg-slate-950 transition-colors"
    >
      {/* Category Hero */}
      <div className="relative h-[400px] overflow-hidden">
        <img 
          src="https://picsum.photos/seed/girl_glasses/1600/900" 
          className="w-full h-full object-cover dark:opacity-60"
          alt="Category Hero"
        />
        <div className="absolute inset-0 bg-black/40 dark:bg-slate-950/40 backdrop-blur-[2px] flex flex-col justify-end p-8 sm:p-12">
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex items-center gap-3 text-white mb-4">
              <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl">
                <FileText size={24} />
              </div>
              <h1 className="text-3xl sm:text-4xl font-black">{name} <span className="text-sm font-normal opacity-60 ml-2">· 共21篇</span></h1>
            </div>
            <p className="text-white/80 text-sm max-w-2xl leading-relaxed font-medium">
              提供实用编程与网络技术资料，涵盖前端后端开发、计算机基础与网络安全，适合初学者与进阶程序员。
            </p>
          </div>
          <button className="absolute top-8 right-8 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all">
            <Search size={24} />
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-6 text-[13px] font-bold text-slate-400 dark:text-slate-500 mb-8 border-b border-slate-100 dark:border-slate-800 pb-4 transition-colors">
          <span className="text-slate-800 dark:text-white transition-colors">排序</span>
          <button className="hover:text-primary transition-colors">更新</button>
          <button className="hover:text-primary transition-colors">浏览</button>
          <button className="hover:text-primary transition-colors">点赞</button>
          <button className="hover:text-primary transition-colors">评论</button>
        </div>

        {/* Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {posts.map((post) => (
            <motion.div 
              key={post.id}
              whileHover={{ y: -5 }}
              onClick={() => onPostClick(post)}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col sm:flex-row group cursor-pointer transition-colors"
            >
              <div className="w-full sm:w-48 h-48 sm:h-auto shrink-0 relative overflow-hidden">
                <img 
                  src={post.image} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 dark:opacity-80" 
                  alt={post.title}
                />
                {post.id === 'c1' && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <img src="https://img.icons8.com/color/96/000000/shopping-bag.png" className="w-16 h-16 drop-shadow-lg" />
                  </div>
                )}
              </div>
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-sm font-black text-slate-800 dark:text-white mb-2 leading-snug group-hover:text-primary dark:group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-2 mb-4 font-medium transition-colors">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags?.map(tag => (
                      <span key={tag} className="px-2 py-0.5 bg-pink-50 dark:bg-pink-950/20 text-pink-500 dark:text-pink-400 rounded-md text-[9px] font-black italic transition-colors">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full overflow-hidden border border-slate-100 dark:border-slate-800 transition-colors">
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=weisheng" alt="Author" className="dark:opacity-80" />
                    </div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold transition-colors">{post.author}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-200 dark:bg-slate-800 transition-colors"></span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold transition-colors">{post.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-slate-300 dark:text-slate-700 font-black transition-colors">
                     <span className="flex items-center gap-1"><MessageSquare size={10} /> {post.comments}</span>
                     <span className="flex items-center gap-1"><Eye size={10} /> {post.views}</span>
                     <span className="flex items-center gap-1"><ThumbsUp size={10} /> {post.likes}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center pb-20">
          <button className="flex items-center gap-2 px-8 py-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-full text-xs font-black text-slate-400 dark:text-slate-500 shadow-sm hover:shadow-md hover:text-slate-600 dark:hover:text-slate-300 transition-all transition-colors">
            <ChevronRight size={14} className="rotate-90" /> 加载更多
          </button>
        </div>
      </div>
      <Footer onAboutClick={() => {}} onLinksClick={() => {}} />
    </motion.div>
  );
}

function CategoryCards({ onLinksClick, onCategoryClick }: { onLinksClick: () => void; onCategoryClick: (cat: string) => void }) {
  const categories = [
    { name: '编程技术', desc: '计算机与网络开发学...', icon: <span className="font-serif italic font-black text-lg">I</span>, color: 'text-orange-500', bg: 'bg-orange-50', onClick: () => onCategoryClick('编程技术') },
    { name: '资源分享', desc: '免费资源每日更新', icon: <Box size={18} />, color: 'text-blue-500', bg: 'bg-blue-50', hot: true, onClick: () => onCategoryClick('资源分享') },
    { name: 'wordpress', desc: '插件与主题', icon: <Flame size={18} fill="currentColor" />, color: 'text-pink-500', bg: 'bg-pink-50', onClick: () => onCategoryClick('WordPress') },
    { name: '友情链接', desc: '一起做朋友吧', icon: <div className="w-5 h-5 rounded-full border-2 border-cyan-500 flex items-center justify-center"><div className="w-2 h-0.5 bg-cyan-500"></div></div>, color: 'text-cyan-500', bg: 'bg-cyan-50', go: true, onClick: onLinksClick },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      {categories.map((cat) => (
        <CategoryCard key={cat.name} title={cat.name} desc={cat.desc} icon={cat.icon} color={cat.color} bg={cat.bg} hot={cat.hot} go={cat.go} onClick={cat.onClick} />
      ))}
    </div>
  );
}

function ArticleDetail({ post, onBack }: { post: any; onBack: () => void }) {
  const [activeTopic, setActiveTopic] = useState('intro');

  const topics = [
    { title: '简介', id: 'intro' },
    { title: '功能', id: 'features' },
    { title: '下载', id: 'download' },
    { title: '操作方法', id: 'usage' },
    { title: '一些提示', id: 'tips' },
    { title: '下载地址', id: 'links' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveTopic(entry.target.id);
          }
        });
      },
      { threshold: 0.5, rootMargin: '-10% 0% -70% 0%' }
    );

    topics.forEach((topic) => {
      const el = document.getElementById(topic.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      {/* Top Breadcrumb & Header */}
      <div className="relative h-[250px] sm:h-[400px] overflow-hidden">
        <img 
          src={post?.thumbnail || "https://picsum.photos/seed/detail/1920/1080?blur=2"} 
          className="w-full h-full object-cover" 
          alt="Featured" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 flex flex-col justify-end p-6 sm:p-12">
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex items-center gap-4 text-white/60 text-[10px] sm:text-xs font-bold mb-4 uppercase tracking-widest">
              <div className="flex items-center gap-1 hover:text-white cursor-pointer" onClick={onBack}>
                <Home size={14} /> 首页
              </div>
              <span>/</span>
              <span className="hover:text-white cursor-pointer">{post?.tags?.[0] || '资源分享'}</span>
              <span>/</span>
              <span className="hover:text-white cursor-pointer">{post?.tags?.[1] || '绿色资源'}</span>
              <span>/</span>
              <span className="text-white">正文</span>
            </div>
            
            <h1 className="text-xl sm:text-4xl font-black text-white mb-6 leading-tight max-w-4xl tracking-tighter">
              {post?.title || '极域电子教室破解软件防控制与断网阻止工具'}
            </h1>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-white/80 text-[10px] sm:text-xs font-black">
                <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full">
                  <MessageSquare size={12} fill="currentColor" className="opacity-50" /> 1
                </div>
                <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full">
                  <Eye size={12} fill="currentColor" className="opacity-50" /> {post?.views || 176}
                </div>
                <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-orange-400">
                  <ThumbsUp size={12} fill="currentColor" /> {post?.likes || 14}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content Column */}
          <div className="flex-1 space-y-6">
            {/* Author Info Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-4 sm:p-6 flex items-center justify-between transition-colors">
              <div className="flex items-center gap-4">
                <img 
                  src="https://api.dicebear.com/7.x/pixel-art/svg?seed=weisheng" 
                  className="w-12 h-12 rounded-full border-4 border-slate-50 dark:border-slate-800 shadow-sm transition-colors" 
                  alt="Author"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-slate-800 dark:text-white text-sm transition-colors">微生</span>
                    <div className="flex items-center gap-1">
                      <img src="https://img.shields.io/badge/SVIP-f1c40f?style=flat-square&logo=star&logoColor=white" className="h-3 rounded-xs" />
                      <Globe size={12} className="text-blue-400" />
                      <Zap size={12} className="text-red-400" />
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 dark:text-slate-600 font-bold transition-colors">2个月前更新</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-1 px-4 py-1.5 rounded-full border border-pink-100 dark:border-pink-900/30 text-pink-500 font-black text-xs hover:bg-pink-50 dark:hover:bg-pink-900/10 transition-colors shadow-sm">
                  <Heart size={14} /> 关注
                </button>
                <button className="flex items-center gap-1 px-4 py-1.5 rounded-full border border-blue-100 dark:border-blue-900/30 text-blue-400 font-black text-xs hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-colors shadow-sm">
                  <MessageCircle size={14} /> 私信
                </button>
              </div>
            </div>

            {/* Article Body */}
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm p-8 sm:p-12 prose prose-slate dark:prose-invert max-w-none transition-colors">
              <h2 id="intro" className="text-2xl font-black text-slate-800 dark:text-white flex items-center gap-3 mb-8 transition-colors">
                <div className="w-1.5 h-6 bg-primary rounded-full"></div> 简介
              </h2>
              
              <div className="flex justify-center mb-10">
                <div className="w-40 h-40 sm:w-60 sm:h-60 bg-gradient-to-br from-green-400 to-emerald-500 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-emerald-200 group hover:rotate-6 transition-transform">
                  <img src="https://picsum.photos/seed/appicon/200/200" className="w-3/4 h-3/4 object-contain contrast-125" referrerPolicy="no-referrer" />
                </div>
              </div>

              <p className="text-slate-600 font-medium leading-relaxed mb-8">
                这是一个可以使 <strong>极域电子教室全屏广播失效</strong> 的软件，也就是说，在被老师全屏广播时，会将自其自动调整为窗口模式，你不仅可以自由操作电脑，还可以看老师的演示和防止被老师控制（有点狠），以及自动关闭“<strong>黑屏安静</strong>”这种东西和 <strong>阻止极域断网</strong>，由于本软件是将全屏调整为窗口，因此老师并不会发现你断线或是进行了非法操作。
              </p>

              <h2 id="features" className="text-2xl font-black text-slate-800 flex items-center gap-3 mb-8 pt-4">
                <div className="w-1.5 h-6 bg-primary rounded-full"></div> 功能
              </h2>
              <ul className="space-y-4 text-slate-600 font-medium list-none pl-0">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div>
                  在不影响极域正常运行的情况下将 全屏的广播 转为 窗口广播 模式，您不仅可自己操作，也可看老师讲解课程。
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div>
                  内置强杀、启停极域 StudentMain.exe 进程功能，无需依赖其他软件。
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div>
                  内置破解极域卸载与解锁密码功能，支持新版极域。
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div>
                  反监视功能，经测试，开启反监视，教师端就无法监视您所用的电脑。
                </li>
              </ul>

              <h2 id="download" className="text-2xl font-black text-slate-800 flex items-center gap-3 mb-8 pt-4">
                <div className="w-1.5 h-6 bg-primary rounded-full"></div> 下载
              </h2>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 mb-8 italic text-slate-500 text-sm font-bold border-l-4 border-l-primary">
                提示：由于本软件会对极域电子教室进行必要的操作（远程注入、替换模块），某些杀毒软件可能会报毒，可能需要关闭杀毒软件或添加白名单。
              </div>

              {/* Locked Content */}
              <div className="bg-gradient-to-b from-slate-50 to-white border-2 border-dashed border-slate-200 rounded-[2rem] p-8 text-center my-12 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Lock size={120} />
                </div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl shadow-blue-200 animate-bounce">
                    <Lock size={24} />
                  </div>
                  <h4 className="text-slate-800 font-black text-lg mb-2">此处内容已隐藏</h4>
                  <p className="text-slate-400 text-xs font-bold mb-6">请评论后刷新页面查看隐藏内容</p>
                  <button className="bg-primary text-white px-8 py-3 rounded-full font-black text-sm shadow-xl shadow-primary/20 hover:scale-105 transition-all">
                    立即评论
                  </button>
                </div>
              </div>

              <h2 id="usage" className="text-2xl font-black text-slate-800 flex items-center gap-3 mb-8 pt-4">
                <div className="w-1.5 h-6 bg-primary rounded-full"></div> 操作方法
              </h2>
              <div className="space-y-6 text-slate-600 font-medium mb-12">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-400 shrink-0">1</div>
                  <p>解压下载的压缩包到任意非中文路径文件夹下（推荐桌面）。</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-400 shrink-0">2</div>
                  <p>以 <strong>管理员身份运行</strong> 本工具，首次运行可能需要几秒钟初始化。</p>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-400 shrink-0">3</div>
                  <p>在极域广播时，点击工具中的“窗口化”按钮即可实现窗口模式切换。</p>
                </div>
              </div>

              <h2 id="tips" className="text-2xl font-black text-slate-800 flex items-center gap-3 mb-8 pt-4">
                <div className="w-1.5 h-6 bg-primary rounded-full"></div> 一些提示
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100">
                  <div className="flex items-center gap-2 font-black text-orange-600 text-sm mb-2">
                    <Zap size={16} /> 快捷键支持
                  </div>
                  <p className="text-[11px] text-orange-800/70 font-bold">支持 Ctrl+Alt+D 快速调出工具界面，方便在老师不注意时操作。</p>
                </div>
                <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
                  <div className="flex items-center gap-2 font-black text-blue-600 text-sm mb-2">
                    <Code2 size={16} /> 适配版本
                  </div>
                  <p className="text-[11px] text-blue-800/70 font-bold">完美适配极域电子教室 2021/2022/2023 全系列版本。</p>
                </div>
              </div>

              <h2 id="links" className="text-2xl font-black text-slate-800 flex items-center gap-3 mb-8 pt-4">
                <div className="w-1.5 h-6 bg-primary rounded-full"></div> 下载地址
              </h2>
              <div className="space-y-3 mb-12">
                {[
                  { name: '123云盘 (推荐)', link: 'https://www.123pan.com/s/xxxx', color: 'bg-blue-500' },
                  { name: '百度网盘', link: 'https://pan.baidu.com/s/xxxx', color: 'bg-red-500' },
                  { name: '本地直接下载', link: '#', color: 'bg-green-500' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl group hover:border-primary transition-all cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 ${item.color} text-white rounded-lg flex items-center justify-center`}>
                        <FileText size={18} />
                      </div>
                      <span className="font-black text-slate-700 text-sm">{item.name}</span>
                    </div>
                    <ChevronRight className="text-slate-300 group-hover:text-primary transition-colors" />
                  </div>
                ))}
              </div>

              {/* Copyright Section */}
              <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-100 rounded-3xl p-6 sm:p-8 mt-16 relative overflow-hidden">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                    <Link2 className="text-indigo-500" />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800 text-base">版权保护声明</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Copyright Protection Note</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold text-slate-500">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div>
                    原创保护：本站所有原创内容均受著作权法保护
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                    转载规范：如需转载请注明出处并保留原文链接
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-indigo-100/50 flex flex-wrap gap-3">
                   <button className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-xl text-[10px] font-black text-indigo-500 hover:bg-white transition-all shadow-sm flex items-center gap-2">
                      <Terminal size={14} /> 复制链接
                   </button>
                   <button className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-xl text-[10px] font-black text-indigo-500 hover:bg-white transition-all shadow-sm flex items-center gap-2">
                      <Layout size={14} /> 返回首页
                   </button>
                   <button className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-xl text-[10px] font-black text-indigo-500 hover:bg-white transition-all shadow-sm flex items-center gap-2">
                      <MessageCircle size={14} /> 联系我们
                   </button>
                </div>
              </div>
            </div>

            {/* Interaction Footer */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 flex flex-col items-center gap-8">
              <span className="text-[10px] text-slate-300 font-black tracking-[0.3em] uppercase">喜欢就支持一下吧</span>
              <div className="flex gap-8">
                <div className="flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full border-2 border-slate-50 flex items-center justify-center text-slate-300 group-hover:border-primary group-hover:text-primary transition-all bg-slate-50 group-hover:bg-white group-hover:shadow-xl group-hover:shadow-primary/10">
                    <ThumbsUp size={24} />
                  </div>
                  <span className="text-[10px] font-black text-slate-400 group-hover:text-primary transition-colors">点赞 14</span>
                </div>
                <div className="flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full border-2 border-slate-50 flex items-center justify-center text-slate-300 group-hover:border-blue-500 group-hover:text-blue-500 transition-all bg-slate-50 group-hover:bg-white group-hover:shadow-xl group-hover:shadow-blue-500/10">
                    <Share2 size={24} />
                  </div>
                  <span className="text-[10px] font-black text-slate-400 group-hover:text-blue-500 transition-colors">分享</span>
                </div>
                <div className="flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full border-2 border-slate-50 flex items-center justify-center text-slate-300 group-hover:border-orange-500 group-hover:text-orange-500 transition-all bg-slate-50 group-hover:bg-white group-hover:shadow-xl group-hover:shadow-orange-500/10">
                    <Heart size={24} />
                  </div>
                  <span className="text-[10px] font-black text-slate-400 group-hover:text-orange-500 transition-colors">收藏</span>
                </div>
              </div>
            </div>

            {/* Next/Prev Navigation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm group cursor-pointer hover:shadow-lg transition-all">
                  <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase mb-2">
                    <ChevronRight size={14} className="rotate-180" /> 上一篇
                  </div>
                  <h4 className="text-xs font-bold text-slate-600 truncate group-hover:text-primary transition-colors">免费 WPS 特供版推荐：10 款无广告 + 永久激活...</h4>
               </div>
               <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-right group cursor-pointer hover:shadow-lg transition-all">
                  <div className="flex items-center justify-end gap-2 text-[10px] font-black text-slate-300 uppercase mb-2">
                     下一篇 <ChevronRight size={14} />
                  </div>
                  <h4 className="text-xs font-bold text-slate-600 truncate group-hover:text-primary transition-colors">2025热门Windows效率工具MousePlus - 一键优化...</h4>
               </div>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="w-full lg:w-80 space-y-6">
            {/* User Profile Summary */}
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden group">
              <div className="h-24 relative">
                <img src="https://picsum.photos/seed/userbg/800/200" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/20"></div>
              </div>
              <div className="px-6 pb-6 text-center -mt-10 relative z-10">
                <img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=weisheng" className="w-20 h-20 rounded-full border-4 border-white mx-auto shadow-xl mb-4" />
                <h3 className="font-black text-slate-800 mb-1 flex items-center justify-center gap-1">
                  微生 <Globe size={14} className="text-blue-500" /> <Zap size={14} className="text-red-500" />
                </h3>
                <button className="text-[10px] font-black text-pink-500 mb-6 flex items-center justify-center gap-1 mx-auto hover:scale-105 transition-transform">
                  <Heart size={14} fill="currentColor" /> 关注
                </button>
                
                <div className="flex justify-center gap-4 border-t border-slate-50 pt-6">
                  {[
                    { label: '帖子', count: 49, color: 'text-blue-500' },
                    { label: '评论', count: 2, color: 'text-green-500' },
                    { label: '获赞', count: 456, color: 'text-orange-500' },
                    { label: '热度', count: '8.6k', color: 'text-red-500' },
                  ].map((stat, i) => (
                    <div key={i} className="flex flex-col items-center">
                       <span className={`text-xs font-black ${stat.color}`}>{stat.count}</span>
                       <span className="text-[10px] text-slate-300 font-bold">{stat.label}</span>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-300 italic mt-6 opacity-60">烟花再美，终究成灰</p>
              </div>
            </div>

            {/* Table of Contents */}
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm p-8 sticky top-24 transition-colors">
              <h3 className="font-black text-slate-800 dark:text-white text-sm flex items-center gap-2 mb-8 transition-colors">
                 <div className="w-1.5 h-4 bg-primary rounded-full"></div> 文章目录
              </h3>
              
              <div className="relative pl-6 space-y-4">
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-slate-50 dark:bg-slate-800"></div>
                {topics.map((topic) => (
                  <a 
                    key={topic.id}
                    href={`#${topic.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveTopic(topic.id);
                      document.getElementById(topic.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`block text-xs font-bold transition-all relative group transition-colors ${
                      activeTopic === topic.id ? 'text-primary scale-105' : 'text-slate-400 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-300'
                    }`}
                  >
                    <div className={`absolute -left-[27px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 bg-white dark:bg-slate-900 z-10 transition-colors ${
                      activeTopic === topic.id ? 'border-primary ring-4 ring-primary/10' : 'border-slate-100 dark:border-slate-800 group-hover:border-slate-300 dark:group-hover:border-slate-700'
                    }`}></div>
                    {topic.title}
                  </a>
                ))}
              </div>

              {/* Sidebar Hot List */}
              <div className="mt-12 space-y-4">
                {[
                  { title: 'Clash Verge 进阶配置教程：彻底解决 WebRTC / DNS IP 泄露...', hot: 1422, color: 'bg-red-500' },
                  { title: 'Win11 25H2 跳过微软账户教程：8 种有效方法创建本地...', hot: 336, color: 'bg-orange-500' },
                  { title: '10 个实用 CSS 属性盘点：提升界面质感与前端开发...', hot: 335, color: 'bg-amber-500' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 group cursor-pointer">
                    <div className="w-16 h-12 rounded-xl overflow-hidden shrink-0 bg-slate-50 dark:bg-slate-800 relative transition-colors">
                       <img src={`https://picsum.photos/seed/hot_${i}/200/150`} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                       <div className={`absolute top-0 left-0 ${item.color} text-white font-black text-[8px] px-1 py-0.5 rounded-br-lg shadow-lg`}>TOP{i+1}</div>
                    </div>
                    <div className="flex-1 overflow-hidden">
                       <h4 className="text-[10px] font-bold text-slate-600 dark:text-slate-400 line-clamp-2 leading-snug group-hover:text-primary transition-colors transition-colors">{item.title}</h4>
                       <div className="flex items-center gap-2 mt-1 text-[8px] text-slate-300 dark:text-slate-600 font-black transition-colors">
                          <Eye size={10} /> {item.hot} 人已阅读
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HorizontalPostCard({ post, isSticky = false, onClick }: { post: any; isSticky?: boolean; onClick?: () => void; key?: any }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white dark:bg-slate-900 rounded-2xl p-3 border border-slate-50 dark:border-slate-800 shadow-sm flex gap-3 cursor-pointer group hover:shadow-md transition-all sm:flex-col sm:p-0 sm:overflow-hidden sm:rounded-3xl sm:border-slate-100 dark:sm:border-slate-800"
    >
      <div className="w-24 h-24 sm:w-full sm:h-40 rounded-xl sm:rounded-none overflow-hidden relative shrink-0">
        <img 
          src={`https://picsum.photos/seed/post_${post.id}/400/300`} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
          referrerPolicy="no-referrer" 
        />
        {isSticky && (
          <div className="absolute top-0 left-0 bg-orange-500 text-white text-[10px] font-black px-2 py-0.5 rounded-br-lg shadow-sm">置顶</div>
        )}
        <div className="absolute inset-0 bg-black/5 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-between sm:p-4">
        <h3 className="text-xs sm:text-sm font-black text-slate-700 sm:text-slate-800 dark:text-white transition-colors line-clamp-2 leading-snug group-hover:text-primary mb-2 transition-colors">{post.title}</h3>
        
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1 overflow-hidden h-5">
            {post.tags?.slice(0, 3).map((tag: string, i: number) => (
              <span key={i} className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase whitespace-nowrap transition-colors ${
                tag.includes('资源') ? 'bg-blue-500 dark:bg-blue-600/80 text-white' : 
                tag.includes('精简') ? 'bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400' : 
                'bg-pink-500 dark:bg-pink-600/80 text-white'
              }`}>
                {tag.includes('精简') || tag.includes('windows') ? `# ${tag}` : tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=admin" className="w-4 h-4 rounded-full border border-slate-100 dark:border-slate-800 transition-colors" />
              <span className="text-[10px] font-bold text-slate-300 dark:text-slate-600 transition-colors">○ {post.time}</span>
            </div>
            <span className="text-[10px] font-black text-slate-300 dark:text-slate-600 transition-colors flex items-center gap-0.5">
              <ThumbsUp size={10} className="text-slate-200 dark:text-slate-700 transition-colors" /> {post.likes}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function PostCard({ post, onClick }: { post: PostType; onClick?: () => void; key?: any }) {
  return (
    <motion.div
      layout
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-xl transition-all group relative cursor-pointer"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden shrink-0">
        <img 
          src={post.thumbnail} 
          alt={post.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        {/* Traffic Light Dots */}
        <div className="absolute top-3 left-3 flex gap-1 z-10">
          <div className="w-2 h-2 rounded-full bg-[#ff5f56]"></div>
          <div className="w-2 h-2 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-2 h-2 rounded-full bg-[#27c93f]"></div>
        </div>
        {post.isSticky && (
          <div className="absolute top-0 right-0 bg-gradient-to-l from-orange-600 to-yellow-500 text-white text-[9px] font-black px-3 py-1 rounded-bl-xl shadow-lg z-10">
             置顶
          </div>
        )}
      </div>
      
      <div className="flex-1 p-4 flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-white line-clamp-2 md:h-10 group-hover:text-primary transition-colors mb-3 leading-relaxed">
            {post.title}
          </h3>
          
          <div className="flex flex-wrap gap-1 mb-4 h-[44px] overflow-hidden">
            {post.tags.map((tag, i) => {
              const bgColors = [
                'bg-blue-500 dark:bg-blue-600/80',
                'bg-orange-500 dark:bg-orange-600/80',
                'bg-pink-500 dark:bg-pink-600/80',
                'bg-purple-500 dark:bg-purple-600/80'
              ];
              return (
                <span key={i} className={`flex items-center gap-1 px-2 py-1 rounded-md text-[9px] font-bold text-white ${bgColors[i % bgColors.length]} opacity-90 dark:opacity-80 hover:opacity-100 transition-opacity cursor-pointer transition-colors`}>
                  <FileText size={8} /> {tag}
                </span>
              );
            })}
          </div>
        </div>
        
        <div className="pt-3 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between transition-colors">
          <div className="flex items-center gap-2">
            <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${post.author}`} className="w-6 h-6 rounded-full border border-slate-100 dark:border-slate-700" />
            <span className="text-[10px] text-slate-400 font-bold whitespace-nowrap">{post.time}</span>
          </div>
          
          <div className="flex items-center gap-2.5 text-slate-300 dark:text-slate-600 text-[10px] font-bold transition-colors">
            <div className="flex items-center gap-0.5">
              <MessageCircle size={10} className="opacity-40" />
              <span>0</span>
            </div>
            <div className="flex items-center gap-0.5">
              <Eye size={10} className="opacity-40" />
              <span>{post.views}</span>
            </div>
            <div className="flex items-center gap-0.5">
              <ThumbsUp size={10} className="opacity-40" />
              <span>14</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FeatureSection({ title, desc, hot, wide = false }: { title: string; desc: string; hot: number, wide?: boolean }) {
  const displayItems = title === '资源分享' ? [
    { title: '极域电子教室免费开源替代品 Veyon | 跨平台机房教学管理软件', time: '19天前' },
    { title: 'WinRAR 解压压缩软件免费版下载 | 32/64 位无广告版 + 完整安装配置教程', time: '23天前' },
    { title: 'Windows 实时系统监控工具 Process Monitor (ProcMon) 下载使用指南', time: '35天前' },
    { title: '完美复活！迅雷优化版高速下载器实测：Win 版速度高达 10MB/s', time: '35天前' },
  ] : title === '编程技术' ? [
    { title: 'U 盘装随身系统：3 个顶级便携软件网站，绿色免安装...', time: '23天前' },
    { title: '网站灵动岛动态效果代码 | 响应式美化标题交互特效', time: '35天前' },
    { title: '免费域名怎么申请？Freenom 免费域名注册平台详...', time: '35天前' },
    { title: 'Hexo 博客追番神器：hexo-bilibili-bangumi 插件教程...', time: '35天前' },
  ] : [
    { title: 'Astra Starter Templates Pro 高效建站模板大全-免费获取使用指南', time: '35天前' },
    { title: 'WordPress Rank Math Pro 高级版深度解析下载 | SEO 功能解锁使用指南 (2026)', time: '35天前' },
    { title: 'WordPress 静态缓存优化插件 WP Rocket破解版下载', time: '2个月前' },
    { title: 'WordPress 最受欢迎的 SEO 插件Yoast SEO Premium破解版下载', time: '2个月前' },
  ];

  return (
    <div className={`bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-5 h-full flex flex-col hover:shadow-lg transition-all ${wide ? 'lg:col-span-2' : ''}`}>
      <div className="flex flex-row gap-5 mb-6 shrink-0 items-start">
        <div className="w-1/3 sm:w-2/5 relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 shadow-inner transition-colors">
          <img src={`https://picsum.photos/seed/${title}_v2/600/400`} className="w-full h-full object-cover" referrerPolicy="no-referrer" alt="thumb" />
          <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-red-500 text-white text-[10px] px-3 py-0.5 rounded-full font-black shadow-lg z-10 scale-90 sm:scale-100">
             <Flame size={12} fill="currentColor" /> {hot}
          </div>
        </div>
        <div className="flex-1 flex flex-col pt-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-black text-slate-800 dark:text-white text-base sm:text-xl tracking-tight transition-colors">{title}</h3>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 font-bold line-clamp-2 leading-relaxed mb-4 opacity-80 transition-colors">{desc}</p>
          <div className="flex items-center justify-between mt-auto">
             <div className="flex items-center gap-2 text-slate-300 dark:text-slate-600 text-[10px] font-black uppercase tracking-wider transition-colors">
                <FileText size={12} /> {displayItems.length + 17} 篇文章
             </div>
             <motion.span 
                whileHover={{ x: 3 }}
                className="text-[10px] sm:text-xs text-blue-500 bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-full font-black hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors flex items-center gap-1 cursor-pointer"
             >
                更多文章 <ChevronRight size={12} />
             </motion.span>
          </div>
        </div>
      </div>
      <div className="space-y-4 border-t border-slate-50 dark:border-slate-800 pt-5 flex-1 transition-colors">
        {displayItems.map((item, i) => (
          <div key={i} className="flex items-center justify-between text-xs gap-4 group cursor-pointer">
            <div className="flex items-center gap-3 overflow-hidden flex-1">
              <div className="w-1.5 h-1.5 rounded-full border-2 border-purple-400 dark:border-purple-600 group-hover:bg-purple-400 transition-all shrink-0" />
              <span className="text-slate-600 dark:text-slate-300 truncate group-hover:text-primary transition-colors font-bold leading-none">{item.title}</span>
            </div>
            <span className="text-slate-300 dark:text-slate-600 shrink-0 whitespace-nowrap flex items-center gap-1.5 font-black text-[10px] opacity-80 transition-colors">
              <Clock size={11} /> {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AuthModal({ isOpen, onClose, initialMode = 'register' }: { isOpen: boolean; onClose: () => void; initialMode?: 'login' | 'register' }) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  
  useEffect(() => {
    if (isOpen) setMode(initialMode);
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-md" 
        onClick={onClose}
      />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden flex max-w-4xl w-full max-h-[90vh] md:h-[600px] border border-white/20 transition-colors"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full flex items-center justify-center text-slate-500 transition-colors z-50 shadow-sm"
        >
          <X size={20} />
        </button>

        {/* Left Panel: Comic Style */}
        <div className="hidden lg:flex w-[45%] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative p-8 flex-col justify-end overflow-hidden group">
          <div className="absolute top-[-10%] right-[-10%] w-60 h-60 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-60 h-60 bg-purple-900/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000"></div>

          <div className="relative z-10 bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl p-6 shadow-2xl">
            <div className="bg-white text-indigo-600 px-4 py-1.5 rounded-full font-black text-xs inline-block mb-4 shadow-lg shadow-black/10">
              星眸有光
            </div>
            <h2 className="text-4xl font-black text-white leading-tight mb-4 tracking-tighter">
              {mode === 'register' ? '注册 / 登录' : '欢迎回来'}
            </h2>
            <div className="space-y-3">
              {[
                "数码咨询抢先知",
                "热门资源快速更新",
                "技术教程在线更新"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3 text-white/90 font-bold text-sm">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  {text}
                </div>
              ))}
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 top-0 pointer-events-none opacity-40 mix-blend-overlay">
            <img src="https://picsum.photos/seed/comic_char/800/1200" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
          </div>
          <div className="mt-12 text-white/60 text-xs font-mono tracking-widest uppercase">Joining us {">>"} Better World</div>
        </div>

        {/* Right Panel: Form */}
        <div className="flex-1 bg-white dark:bg-slate-900 p-8 sm:p-12 flex flex-col items-center overflow-y-auto transition-colors">
          <div className="flex flex-col items-center mb-6">
             <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-blue-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-xl mb-3">
                W
             </div>
             <h3 className="text-xl font-black text-slate-800 dark:text-white tracking-tight transition-colors">星眸有光</h3>
             <span className="text-[9px] text-slate-300 dark:text-slate-600 font-black tracking-widest uppercase transition-colors">WWW.SWSZZ.CN</span>
          </div>

          <div className="w-full max-w-sm">
            <div className="mb-6">
              <h4 className="text-lg font-black text-slate-800 dark:text-white mb-1 transition-colors">{mode === 'register' ? '注册' : '登录'}</h4>
              <div className="w-6 h-1 bg-primary rounded-full mb-2"></div>
              {mode === 'register' ? (
                <button onClick={() => setMode('login')} className="text-[10px] text-slate-400 dark:text-slate-500 font-bold hover:text-primary transition-colors">
                  已有账号，立即登录 <ArrowRight size={8} className="inline ml-0.5" />
                </button>
              ) : (
                <button onClick={() => setMode('register')} className="text-[10px] text-slate-400 dark:text-slate-500 font-bold hover:text-primary transition-colors">
                  没有账号？立即注册 <ArrowRight size={8} className="inline ml-0.5" />
                </button>
              )}
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              {mode === 'register' && (
                <div>
                  <label className="block text-[9px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest mb-1 ml-2 transition-colors">设置用户名</label>
                  <div className="relative">
                    <input type="text" placeholder="Your Username" className="w-full h-11 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl px-4 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all pr-12" />
                    <User size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600" />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[9px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest mb-1 ml-2 transition-colors">邮箱</label>
                <div className="relative">
                  <input type="email" placeholder="moujimeng61739@163.com" className="w-full h-11 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl px-4 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all pr-12" />
                  <Mail size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600" />
                </div>
              </div>

              {mode === 'register' ? (
                <>
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <label className="block text-[9px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest mb-1 ml-2 transition-colors">验证码</label>
                        <input type="text" className="w-full h-11 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl px-4 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                      </div>
                      <button className="h-11 px-4 bg-primary/10 text-primary font-black text-[10px] rounded-xl hover:bg-primary/20 transition-colors mt-4 shrink-0 px-6">
                        发送验证码
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[9px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest mb-1 ml-2 transition-colors">设置密码</label>
                    <div className="relative">
                      <input type="password" placeholder="••••••••••••" className="w-full h-11 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl px-4 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all pr-12" />
                      <Eye size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600" />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <label className="block text-[9px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest mb-1 ml-2 transition-colors">验证码</label>
                        <input type="text" placeholder="验证码" className="w-full h-11 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl px-4 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" />
                      </div>
                      <button className="h-11 px-4 bg-blue-50 dark:bg-blue-900/20 text-blue-500 dark:text-blue-400 font-black text-[10px] rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors mt-4 shrink-0 px-6">
                        发送验证码
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="remember" className="w-3.5 h-3.5 rounded border-slate-200 dark:border-slate-800 text-blue-500 focus:ring-blue-500 bg-transparent" defaultChecked />
                      <label htmlFor="remember" className="text-[10px] text-slate-400 dark:text-slate-500 font-bold">记住登录</label>
                    </div>
                    <button className="text-[10px] text-slate-300 hover:text-slate-500 font-bold transition-colors underline decoration-slate-200 underline-offset-2">账号密码登录</button>
                  </div>
                </>
              )}

              <div className="mt-8 flex flex-col items-center gap-4">
                {mode === 'register' ? (
                  <button className="w-full h-12 bg-green-500 text-white rounded-xl font-black shadow-xl shadow-green-100 hover:shadow-green-200 transition-all flex items-center justify-center gap-2 group text-sm">
                    <User size={18} fill="white" className="group-hover:scale-110 transition-transform" /> 
                    注册
                  </button>
                ) : (
                  <button className="w-full h-12 bg-blue-400 text-white rounded-xl font-black shadow-xl shadow-blue-100 hover:shadow-blue-200 transition-all flex items-center justify-center gap-2 group text-sm">
                    <Lock size={16} fill="white" className="group-hover:scale-110 transition-transform" /> 
                    登录
                  </button>
                )}
                
                {mode === 'register' ? (
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="agree" className="w-3.5 h-3.5 rounded border-slate-200 text-primary focus:ring-primary" />
                    <label htmlFor="agree" className="text-[10px] text-slate-400 font-bold">
                       已阅读并同意<span className="text-primary/70 hover:underline cursor-pointer">隐私声明</span>
                    </label>
                  </div>
                ) : (
                  <div className="w-full">
                    <div className="relative flex justify-center text-[10px] my-6">
                      <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-50"></div></div>
                      <span className="relative px-4 bg-white text-slate-300 font-bold uppercase tracking-widest">社交账号登录</span>
                    </div>
                    <div className="flex justify-center gap-4">
                       <div className="w-10 h-10 rounded-full bg-[#03a9f4] flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform shadow-md shadow-blue-100"><Bell size={18} fill="white" /></div>
                       <div className="w-10 h-10 rounded-full bg-[#4caf50] flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform shadow-md shadow-green-100"><MessageCircle size={18} fill="white" /></div>
                       <div className="w-10 h-10 rounded-full bg-[#f44336] flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform shadow-md shadow-red-100"><Share2 size={18} fill="white" /></div>
                       <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform shadow-md shadow-slate-200 font-black italic">G</div>
                    </div>
                    <p className="text-[9px] text-slate-300 text-center mt-6">使用社交账号登录即表示同意<span className="text-purple-400/60 hover:underline cursor-pointer">隐私声明</span></p>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Sidebar({ onRegisterClick, onLoginClick }: { onRegisterClick?: () => void; onLoginClick?: () => void }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 6) return '凌晨好';
    if (hour < 12) return '上午好';
    if (hour < 14) return '中午好';
    if (hour < 18) return '下午好';
    return '晚上好';
  };

  const getQuote = () => {
    const hour = time.getHours();
    if (hour < 6) return '夜深了，注意休息哦，好梦！';
    if (hour < 12) return '一日之计在于晨，加油工作/学习！';
    if (hour < 14) return '吃个午饭休息一下吧，下午更有精神！';
    if (hour < 18) return '下午的时光如此宝贵，加油向前冲！';
    return '工作了一天辛苦了，早点休息哦！';
  };

  return (
    <aside className="w-full lg:w-80 flex flex-col gap-6 lg:sticky lg:top-24 h-fit">
      {/* Login Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col items-center transition-colors">
        <div className="w-full h-28 relative">
          <img src="https://picsum.photos/seed/login_bg/800/400" className="w-full h-full object-cover" alt="Banner" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20"></div>
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-1 flex items-center justify-center z-10 border-4 border-white dark:border-slate-800 transition-colors">
            <div className="w-full h-full bg-gradient-to-br from-purple-600 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-inner">W</div>
          </div>
        </div>
        
        <div className="pt-12 pb-6 px-6 w-full text-center">
          <p className="text-sm font-bold text-slate-400 mb-6 font-black uppercase tracking-widest">HI！请登录</p>
          <div className="flex gap-3 mb-8">
            <button 
              onClick={onLoginClick}
              className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg font-bold shadow-lg shadow-blue-200 dark:shadow-blue-900/20 hover:bg-blue-600 transition-all flex items-center justify-center gap-2 text-xs"
            >
              <Lock size={12} fill="white" /> 登录
            </button>
            <button 
              onClick={onRegisterClick}
              className="flex-1 bg-orange-500 text-white py-2 px-4 rounded-lg font-bold shadow-lg shadow-orange-200 dark:shadow-orange-900/20 hover:bg-orange-600 transition-all text-xs"
            >
               <User size={12} fill="white" className="inline mr-1" /> 注册
            </button>
          </div>
          
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100 dark:border-slate-800 transition-colors"></div>
            </div>
            <div className="relative flex justify-center text-[10px]">
              <span className="px-2 bg-white dark:bg-slate-900 text-slate-300 font-bold uppercase tracking-widest transition-colors text-[9px] translate-y-[1px]">社交账号登录</span>
            </div>
          </div>
          
          <div className="flex justify-center gap-3">
             <div className="w-8 h-8 rounded-full bg-[#03a9f4] flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform"><Bell size={14} fill="white" /></div>
             <div className="w-8 h-8 rounded-full bg-[#4caf50] flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform"><MessageCircle size={14} fill="white" /></div>
             <div className="w-8 h-8 rounded-full bg-[#f44336] flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform"><Share2 size={14} fill="white" /></div>
             <div className="w-8 h-8 rounded-full bg-[#333] flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform"><Github size={14} fill="white" /></div>
          </div>
        </div>
      </div>

      {/* Wechat Search Card */}
      <div className="bg-[#00c853] dark:bg-[#008a39] rounded-2xl p-4 text-white shadow-lg overflow-hidden relative group transition-colors">
        <div className="flex items-start justify-between mb-4 relative z-10">
          <div className="flex items-center gap-3">
             <div className="bg-white dark:bg-slate-800 p-1 rounded-lg transition-colors">
               <img src="https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=wechat_search" className="w-12 h-12 dark:invert" alt="QR" />
             </div>
             <div>
               <div className="flex items-center gap-1 font-bold text-sm">
                 <MessageCircle size={14} fill="white" /> 微信搜一搜
               </div>
               <div className="text-[10px] opacity-80 font-black mt-0.5 tracking-widest uppercase">Wechat Search</div>
             </div>
          </div>
        </div>
        <div className="relative z-10 flex items-center bg-white dark:bg-slate-800/80 rounded-lg px-3 py-2 text-slate-400 group-hover:scale-[1.02] transition-all">
          <Search size={14} className="mr-2" />
          <span className="text-xs font-bold text-slate-800 dark:text-white transition-colors">星眸有光</span>
        </div>
        <div className="absolute -right-4 -bottom-6 opacity-10 rotate-12 transition-transform group-hover:scale-125">
          <MessageCircle size={100} fill="white" />
        </div>
      </div>

      {/* Clock & Quote */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-4 text-center transition-colors">
        <div className="mb-2">
          <h4 className="text-sm font-bold text-blue-500 uppercase tracking-widest">{getGreeting()}</h4>
          <div className="w-8 h-1 bg-blue-100 dark:bg-blue-900/30 mx-auto mt-1 rounded-full transition-colors"></div>
        </div>
        <div className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter tabular-nums mb-1 transition-colors">
          {time.toLocaleTimeString('zh-CN', { hour12: false })}
        </div>
        <p className="text-[10px] text-slate-400 font-medium leading-relaxed transition-colors">
          {getQuote()}
        </p>
      </div>

      {/* Top Users */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-4 transition-colors">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2 transition-colors">
             <div className="w-1 h-4 bg-primary rounded-full"></div> 本站用户
          </h3>
          <ChevronRight size={14} className="text-slate-300 dark:text-slate-600 transition-colors" />
        </div>
        <div className="flex flex-col gap-5">
          {MOCK_USERS.map((user) => (
            <div key={user.id} className="flex items-center justify-between gap-3 group px-1">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-slate-50 dark:border-slate-800 transition-colors" />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center border border-slate-100 dark:border-slate-700 transition-colors">
                     <span className="text-[8px] scale-90">🏆</span>
                  </div>
                </div>
                <div className="overflow-hidden">
                  <div className="text-xs font-black text-slate-700 dark:text-slate-300 flex items-center gap-1 truncate mb-0.5 transition-colors">
                    {user.name} 
                    <img src="https://img.shields.io/badge/SVIP1-f1c40f?style=flat-square&logo=star&logoColor=white" className="h-3 rounded-xs" />
                  </div>
                  <div className="text-[10px] text-slate-400 dark:text-slate-600 truncate opacity-70 transition-colors">这家伙很懒，什么都没有写...</div>
                </div>
              </div>
              <button className="text-[10px] font-black text-primary flex items-center gap-0.5 hover:bg-primary/5 dark:hover:bg-primary/10 px-2 py-1 rounded transition-colors shrink-0">
                <Heart size={10} /> 关注
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Comments */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-4 transition-colors">
        <h3 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2 mb-4 transition-colors">
           <div className="w-1 h-4 bg-primary rounded-full"></div> 最近评论
        </h3>
        <div className="flex flex-col gap-4">
          {MOCK_COMMENTS.map((comment) => (
            <div key={comment.id} className="flex gap-3 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 p-1 rounded-lg transition-colors">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.user}`} className="w-9 h-9 rounded-full shrink-0 border border-slate-100 dark:border-slate-800 shadow-sm transition-colors" />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-black text-slate-700 dark:text-slate-300 transition-colors">{comment.user}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-slate-300 dark:text-slate-600 font-bold transition-colors">{comment.time}</span>
                    <ThumbsUp size={10} className="text-slate-200 dark:text-slate-700 transition-colors" />
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 opacity-90 leading-relaxed transition-colors">{comment.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tag Cloud */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-4 overflow-hidden transition-colors">
        <h3 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2 mb-6 transition-colors">
           <div className="w-1 h-4 bg-primary rounded-full"></div> 标签云
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {[
            { n: '项目实战', c: 2, bg: 'bg-[#3498db]/10 text-[#3498db] border-[#3498db]/20 dark:bg-[#3498db]/20 dark:text-blue-400 dark:border-blue-800/30' },
            { n: '轻量软件', c: 12, bg: 'bg-[#e67e22]/10 text-[#e67e22] border-[#e67e22]/20 dark:bg-[#e67e22]/20 dark:text-orange-400 dark:border-orange-800/30' },
            { n: '软件绿化', c: 7, bg: 'bg-[#2ecc71]/10 text-[#2ecc71] border-[#2ecc71]/20 dark:bg-[#2ecc71]/20 dark:text-green-400 dark:border-green-800/30' },
            { n: '证书续签', c: 1, bg: 'bg-[#9b59b6]/10 text-[#9b59b6] border-[#9b59b6]/20 dark:bg-[#9b59b6]/20 dark:text-purple-400 dark:border-purple-800/30' },
            { n: '网络安全', c: 4, bg: 'bg-[#e74c3c]/10 text-[#e74c3c] border-[#e74c3c]/20 dark:bg-[#e74c3c]/20 dark:text-red-400 dark:border-red-800/30' },
            { n: '绿色软件', c: 2, bg: 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700' },
            { n: '精简工具', c: 15, bg: 'bg-[#2ecc71]/10 text-[#2ecc71] border-green-200 dark:bg-[#2ecc71]/20 dark:text-green-400 dark:border-green-800/30' },
            { n: '无广告版', c: 4, bg: 'bg-[#3498db]/10 text-[#3498db] border-blue-200 dark:bg-[#3498db]/20 dark:text-blue-400 dark:border-blue-800/30' },
            { n: 'wordpress', c: 32, bg: 'bg-orange-50 dark:bg-orange-900/10 text-orange-400 dark:text-orange-300 border-orange-100 dark:border-orange-900/20' },
          ].map((tag) => (
             <div key={tag.n} className={`px-1 py-2 rounded-lg border flex flex-col items-center justify-center gap-1 cursor-pointer hover:scale-105 transition-all ${tag.bg} transition-colors`}>
                <span className="text-[10px] font-black whitespace-nowrap">{tag.n}</span>
                <span className="text-[9px] opacity-60 font-bold">({tag.c})</span>
             </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

function Footer({ onAboutClick, onLinksClick }: { onAboutClick?: () => void; onLinksClick?: () => void }) {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 pt-10 pb-8 overflow-hidden transition-colors">
      {/* DESKTOP FOOTER */}
      <div className="hidden lg:flex max-w-7xl mx-auto px-4 items-center justify-between gap-12">
        <div className="max-w-xs shrink-0">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">W</div>
            <span className="text-2xl font-bold dark:text-white transition-colors">星眸有光</span>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed transition-colors">
            星眸有光致力于为编程爱好者提供优质教程、破解软件下载与绿色资源，让技术交流更高效、资源获取更便捷！
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div className="flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400 font-bold mb-4 opacity-80 transition-colors">
            <a href="#" onClick={(e) => { e.preventDefault(); onLinksClick?.(); }} className="hover:text-primary transition-colors">友链申请</a>
            <span className="text-slate-200 dark:text-slate-800 transition-colors">|</span>
            <a href="#" onClick={(e) => { e.preventDefault(); onAboutClick?.(); }} className="hover:text-primary transition-colors">关于我们</a>
            <span className="text-slate-200 dark:text-slate-800 transition-colors">|</span>
            <a href="#" className="hover:text-primary transition-colors">网站地图</a>
          </div>
          <div className="text-[11px] text-slate-300 dark:text-slate-600 font-mono mb-6 transition-colors">
             陕ICP备2024024726号-2
          </div>
          <div className="flex gap-4">
            {[MessageCircle, Bell, Share2, Bell].map((Icon, i) => (
              <div key={i} className="w-9 h-9 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-300 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-400 transition-colors cursor-pointer shadow-sm">
                <Icon size={16} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-12 shrink-0">
          <div className="flex flex-col items-center">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=example" className="w-20 h-20 p-2 border border-slate-100 dark:border-slate-800 rounded-lg grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
            <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-2 transition-colors">扫码加QQ</span>
          </div>
          <div className="flex flex-col items-center">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=example2" className="w-20 h-20 p-2 border border-slate-100 dark:border-slate-800 rounded-xl grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
            <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-2 transition-colors">扫码加微信</span>
          </div>
        </div>
      </div>

      {/* MOBILE FOOTER (As requested in mobile screenshot) */}
      <div className="lg:hidden max-w-7xl mx-auto px-4 flex flex-col items-center text-center">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-slate-500 dark:text-slate-400 mb-4 opacity-70 font-bold transition-colors">
          <a href="#" onClick={(e) => { e.preventDefault(); onLinksClick?.(); }} className="hover:text-primary transition-colors">友链申请</a>
          <span className="text-slate-200 dark:text-slate-800">•</span>
          <a href="#" onClick={(e) => { e.preventDefault(); onAboutClick?.(); }} className="hover:text-primary transition-colors">关于我们</a>
          <span className="text-slate-200 dark:text-slate-800">•</span>
          <a href="#" className="hover:text-primary transition-colors">网站地图</a>
        </div>
        <div className="text-xs text-slate-300 dark:text-slate-600 mb-6 font-mono transition-colors">
          陕ICP备2024024726号-2
        </div>
        <div className="flex justify-center gap-6 mb-10">
          {[MessageCircle, Bell, Share2, Bell].map((Icon, i) => (
            <div key={i} className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-300 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-400 transition-colors cursor-pointer">
              <Icon size={18} />
            </div>
          ))}
        </div>
        <div className="flex gap-12 mb-8 items-center">
          <div className="flex flex-col items-center shrink-0">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=example" className="w-20 h-20 p-2 border border-slate-100 dark:border-slate-800 rounded-xl" />
            <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-2 whitespace-nowrap transition-colors">扫码加QQ</span>
          </div>
          <div className="flex flex-col items-center shrink-0">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=example2" className="w-20 h-20 p-2 border border-slate-100 dark:border-slate-800 rounded-xl" />
            <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-2 whitespace-nowrap transition-colors">扫码加微信</span>
          </div>
        </div>
        <p className="text-[10px] text-slate-300 dark:text-slate-600 opacity-60 transition-colors">© 2026 星眸有光 · 尽享资源探索之乐</p>
      </div>
    </footer>
  );
}

function LinksApplyModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden transition-colors"
      >
        <div className="p-8 pb-4 flex items-center justify-between border-b border-slate-50 dark:border-slate-800 transition-colors">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-purple-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-purple-200 dark:shadow-purple-900/20">
                <Edit3 size={20} />
             </div>
             <h2 className="text-lg font-black text-slate-800 dark:text-white transition-colors">申请入驻</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Rules / Notice */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 transition-colors">
             <ul className="space-y-2 text-[11px] text-slate-500 dark:text-slate-400 font-bold list-disc pl-4 leading-relaxed transition-colors">
                <li>您的网站已稳定运行，且有一定的文章量</li>
                <li>原创、技术、设计类网站优先考虑</li>
                <li>不收录有反动、色情、赌博等不良内容或提供不良内容链接的网站</li>
                <li>您需要将本站链接放置在您的网站中</li>
                <li>请选择正方形的LOGO图像</li>
             </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest pl-1">网站名称 (必填)</label>
              <input 
                type="text" 
                placeholder="请输入网站名称" 
                className="w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-2xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-purple-500/10 placeholder:text-slate-300"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest pl-1">网站地址 (必填)</label>
              <input 
                type="text" 
                placeholder="https://..." 
                className="w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-2xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-purple-500/10 placeholder:text-slate-300"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest pl-1">网站简介</label>
            <textarea 
              placeholder="一句话介绍网站" 
              rows={2}
              className="w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-2xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-purple-500/10 placeholder:text-slate-300 resize-none"
            ></textarea>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest pl-1">网站类别</label>
            <div className="relative group cursor-pointer">
              <select className="w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-2xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-purple-500/10 appearance-none text-slate-600">
                <option>友情链接</option>
                <option>推荐站点</option>
                <option>合作伙伴</option>
              </select>
              <ChevronRight size={16} className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-slate-300 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest pl-1">LOGO图像</label>
            <div className="w-full aspect-square max-w-[200px] mx-auto sm:mx-0 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center gap-4 group cursor-pointer hover:border-purple-300 hover:bg-purple-50 transition-all">
              <Plus size={32} className="text-slate-300 group-hover:text-purple-400 transition-colors" />
            </div>
            <p className="text-[10px] text-slate-300 font-bold mt-2">请选择正方形LOGO图像，支持jpg/png/gif格式</p>
          </div>
        </div>

        <div className="p-8 pt-4 flex justify-end">
          <button className="bg-blue-500/10 text-blue-500 px-8 py-3 rounded-2xl font-black text-xs flex items-center gap-2 hover:bg-blue-500 hover:text-white transition-all shadow-sm">
            <Check size={16} /> 确认提交
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function ProfilePage({ onBack }: { onBack: () => void }) {
  const services = [
    { name: '我的等级', icon: <Zap size={18} fill="currentColor" />, color: 'bg-blue-500', iconColor: 'text-white' },
    { name: '官方认证', icon: <Check size={18} strokeWidth={3} />, color: 'bg-blue-500', iconColor: 'text-white' },
  ];

  const settings = [
    { name: '消息通知', icon: <Bell size={18} fill="currentColor" />, color: 'bg-orange-500', iconColor: 'text-white' },
    { name: '个人资料', icon: <User size={18} fill="currentColor" />, color: 'bg-blue-400', iconColor: 'text-white' },
    { name: '账户安全', icon: <Lock size={18} fill="currentColor" />, color: 'bg-blue-600', iconColor: 'text-white' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 sm:pb-0 transition-colors"
    >
      <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 min-h-screen shadow-xl transition-colors">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-20 transition-colors">
          <button onClick={onBack} className="p-2 text-slate-800 dark:text-slate-200">
            <X size={24} />
          </button>
          <div className="text-center flex-1">
            <h2 className="text-sm font-black text-slate-800 dark:text-white">用户中心-星眸有光</h2>
            <p className="text-[8px] font-bold text-slate-400 dark:text-slate-600 tracking-widest uppercase">www.swszz.cn</p>
          </div>
          <button className="p-2 text-slate-800 dark:text-slate-200">
            <Menu size={24} />
          </button>
        </div>

        {/* Banner section */}
        <div className="relative h-48 sm:h-64 overflow-hidden">
          <img src="https://picsum.photos/seed/portrait/800/600" className="w-full h-full object-cover dark:opacity-60" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 dark:from-slate-950 to-transparent"></div>
          
          {/* Avatar overlap */}
          <div className="absolute -bottom-10 left-6">
            <div className="w-24 h-24 rounded-full border-4 border-white dark:border-slate-800 overflow-hidden shadow-xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center transition-colors">
               <div className="text-white text-5xl font-black italic tracking-tighter scale-y-110">W</div>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="pt-14 px-6 mb-8">
          <h1 className="text-2xl font-black text-pink-500 dark:text-pink-400 mb-1">Hi! 请登录</h1>
        </div>

        <div className="px-4 space-y-4">
          {/* Points Card */}
          <div className="bg-white dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm flex items-center justify-between group cursor-pointer hover:shadow-md transition-all transition-colors">
            <div>
              <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500 font-black text-xs mb-2 transition-colors">
                积分 <ChevronRight size={14} />
              </div>
              <span className="text-3xl font-black text-orange-500 dark:text-orange-400 tracking-tighter transition-colors">0</span>
            </div>
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-950/30 rounded-full flex items-center justify-center group-hover:rotate-12 transition-all">
               <div className="relative">
                 <div className="w-6 h-4 bg-orange-400 dark:bg-orange-500 rounded-sm"></div>
                 <div className="absolute -top-1 -right-1 w-2 h-2 bg-orange-300 dark:bg-orange-400 rounded-full"></div>
               </div>
            </div>
          </div>

          {/* My Services */}
          <div className="bg-white dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm transition-colors">
             <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-6 pl-1 transition-colors">我的服务</h3>
             <div className="grid grid-cols-2 gap-4">
               {services.map((s, i) => (
                 <div key={i} className="flex flex-col items-center gap-3">
                   <div className={`w-12 h-12 ${s.color} rounded-2xl flex items-center justify-center shadow-lg shadow-blue-100 dark:shadow-blue-900/10`}>
                     <div className="text-white">{s.icon}</div>
                   </div>
                   <span className="text-[10px] font-black text-slate-400 dark:text-slate-500">{s.name}</span>
                 </div>
               ))}
             </div>
          </div>

          {/* Function Settings */}
          <div className="bg-white dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm transition-colors">
             <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-6 pl-1 transition-colors">功能设置</h3>
             <div className="grid grid-cols-3 gap-4">
               {settings.map((s, i) => (
                 <div key={i} className="flex flex-col items-center gap-3">
                   <div className={`w-12 h-12 ${s.color} rounded-2xl flex items-center justify-center shadow-lg shadow-slate-100 dark:shadow-black/20`}>
                     <div className="text-white">{s.icon}</div>
                   </div>
                   <span className="text-[10px] font-black text-slate-400 dark:text-slate-500">{s.name}</span>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Footer info (same as notification) */}
        <div className="mt-12 text-center space-y-4 pb-12">
          <div className="flex justify-center items-center gap-2 text-[11px] font-black text-slate-300 dark:text-slate-700 transition-colors">
             <span>友链申请</span>
             <span className="w-1 h-1 rounded-full bg-slate-200 dark:bg-slate-800 transition-colors"></span>
             <span>关于我们</span>
             <span className="w-1 h-1 rounded-full bg-slate-200 dark:bg-slate-800 transition-colors"></span>
             <span>网站地图</span>
          </div>
          <p className="text-[10px] font-bold text-slate-300 dark:text-slate-700 opacity-60">陕ICP备2024024726号-2</p>
          
          <div className="pt-8 flex justify-center gap-6 text-slate-200 dark:text-slate-800 transition-colors">
            <MessageCircle size={20} />
            <User size={20} />
            <Flame size={20} />
            <Mail size={20} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function NotificationCenter({ onBack }: { onBack: () => void }) {
  const categories = [
    { name: '未读消息', icon: 'NEW', color: 'bg-cyan-500', iconColor: 'text-white' },
    { name: '文章评论', icon: <MessageSquare size={18} />, color: 'bg-blue-400', iconColor: 'text-white' },
    { name: '点赞喜欢', icon: <Heart size={18} fill="currentColor" />, color: 'bg-pink-400', iconColor: 'text-white' },
    { name: '私信消息', icon: <MessageCircle size={18} />, color: 'bg-emerald-400', iconColor: 'text-white' },
    { name: '系统通知', icon: <Bell size={18} fill="currentColor" />, color: 'bg-blue-600', iconColor: 'text-white' },
  ];

  const socialLogins = [
    { icon: <div className="w-5 h-5 bg-blue-400 rounded-full flex items-center justify-center text-white"><User size={12} fill="currentColor" /></div>, color: 'bg-white' }, // Penguin placeholder
    { icon: <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center text-white"><MessageCircle size={12} fill="currentColor" /></div>, color: 'bg-white' }, // WeChat
    { icon: <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white"><Flame size={12} fill="currentColor" /></div>, color: 'bg-white' }, // Weibo
    { icon: <div className="w-5 h-5 bg-red-800 rounded-full flex items-center justify-center text-white"><Github size={12} fill="currentColor" /></div>, color: 'bg-white' }, // G placeholder
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white dark:bg-slate-900 min-h-screen pt-4 pb-20 sm:pb-0 transition-colors"
    >
      <div className="max-w-xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <button onClick={onBack} className="p-2 text-slate-800 dark:text-slate-200">
            <X size={24} />
          </button>
          <div className="text-center flex-1">
            <h2 className="text-sm font-black text-slate-800 dark:text-white">消息中心-星眸有光</h2>
            <p className="text-[8px] font-bold text-slate-400 dark:text-slate-600 tracking-widest uppercase">www.swszz.cn</p>
          </div>
          <button className="p-2 text-slate-800 dark:text-slate-200">
            <Menu size={24} />
          </button>
        </div>

        <div className="flex justify-between items-center mb-12 sm:mb-16">
          {categories.map((cat, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <div className={`w-12 h-12 ${cat.color} rounded-full flex items-center justify-center shadow-lg shadow-${cat.color.split('-')[1]}-100 dark:shadow-black/20`}>
                {cat.icon === 'NEW' ? (
                  <span className="text-[10px] font-black text-white">{cat.icon}</span>
                ) : (
                  <div className="text-white">{cat.icon}</div>
                )}
              </div>
              <span className="text-[10px] font-black text-slate-400 dark:text-slate-500">{cat.name}</span>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-slate-950/50 rounded-3xl border border-slate-50 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-black/20 p-12 text-center transition-colors">
          <h3 className="text-xl font-bold text-slate-400 dark:text-slate-600 mb-8 transition-colors">Hi! 请登录</h3>
          
          <div className="flex gap-4 mb-12">
            <button className="flex-1 bg-cyan-500 text-white rounded-xl py-3.5 font-black text-xs shadow-lg shadow-cyan-100 dark:shadow-cyan-900/20 flex items-center justify-center gap-2">
              <ArrowRight size={16} className="rotate-180" /> 登录
            </button>
            <button className="flex-1 bg-orange-500 text-white rounded-xl py-3.5 font-black text-xs shadow-lg shadow-orange-100 dark:shadow-orange-900/20 flex items-center justify-center gap-2">
              <User size={16} fill="currentColor" /> 注册
            </button>
          </div>

          <div className="relative mb-8 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100 dark:border-slate-800 transition-colors"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white dark:bg-slate-900 px-4 text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-widest transition-colors">社交账号登录</span>
            </div>
          </div>

          <div className="flex justify-center gap-6 mb-4">
             {socialLogins.map((social, i) => (
                <button key={i} className="w-10 h-10 rounded-full border border-slate-50 dark:border-slate-800 bg-white dark:bg-slate-800 shadow-md flex items-center justify-center hover:scale-110 transition-all transition-colors">
                 {social.icon}
                </button>
             ))}
          </div>
        </div>

        <div className="mt-16 text-center space-y-4 pb-12">
          <div className="flex justify-center items-center gap-2 text-[11px] font-black text-slate-300 dark:text-slate-700 transition-colors">
             <span>友链申请</span>
             <span className="w-1 h-1 rounded-full bg-slate-200 dark:bg-slate-800 transition-colors"></span>
             <span>关于我们</span>
             <span className="w-1 h-1 rounded-full bg-slate-200 dark:bg-slate-800 transition-colors"></span>
             <span>网站地图</span>
          </div>
          <p className="text-[10px] font-bold text-slate-300 dark:text-slate-700 opacity-60">陕ICP备2024024726号-2</p>
          
          <div className="pt-8 flex justify-center gap-6 text-slate-200 dark:text-slate-800 transition-colors">
            <MessageCircle size={20} />
            <User size={20} />
            <Flame size={20} />
            <Mail size={20} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SearchPage({ query, setQuery, onPostClick }: { query: string; setQuery: (q: string) => void; onPostClick: (post: any) => void }) {
  const [history, setHistory] = useState(['bilibili']);
  const hotSearches = [
    '插件', '2025', '源码', '破解', '服务器', '激活', '主题', '学生', 'windows', '分享', '小白',
    '&type=post', '系统', '虚拟', 'index', '水印', '源码\'', '2026', 'WP Rocket', '视频'
  ];

  const filteredPosts = query ? MOCK_POSTS.filter(post => 
    post.title.toLowerCase().includes(query.toLowerCase()) || 
    post.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
  ) : [];

  const handleSearch = (q: string) => {
    setQuery(q);
    if (q && !history.includes(q)) {
      setHistory([q, ...history]);
    }
  };

  const clearHistory = () => setHistory([]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden mb-8">
        <div className="p-6 sm:p-10 border-b border-slate-50 relative flex items-center gap-4">
          <div className="flex-1 relative">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
              placeholder="嘀哩嘀哩" 
              className="w-full bg-slate-50/50 border border-slate-100 py-3 pr-10 pl-4 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-200"
            />
            <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300" />
          </div>
          <button 
            onClick={() => handleSearch(query)}
            className="px-6 py-3 bg-primary text-white rounded-xl font-black text-sm shadow-lg shadow-primary/20 hover:scale-105 transition-all"
          >
            搜索
          </button>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          <div>
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <div className="w-1 h-3 bg-primary rounded-full"></div> 热门搜索
            </h3>
            <div className="flex flex-wrap gap-2">
              {hotSearches.map((tag) => (
                <button 
                  key={tag} 
                  onClick={() => handleSearch(tag)}
                  className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold text-slate-500 hover:bg-primary/5 hover:text-primary transition-all shadow-sm"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <div className="w-1 h-3 bg-primary rounded-full"></div> 历史搜索
              </h3>
              <button 
                onClick={clearHistory}
                className="p-1 px-3 bg-slate-50 rounded-lg text-slate-300 hover:text-red-400 transition-colors"
                title="清空历史"
              >
                <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest">
                  <Plus size={12} className="rotate-45" /> 清空
                </div>
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {history.length > 0 ? history.map((item) => (
                <button 
                  key={item} 
                  onClick={() => handleSearch(item)}
                  className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold text-slate-500 hover:bg-primary/5 hover:text-primary transition-all shadow-sm"
                >
                  {item}
                </button>
              )) : (
                <span className="text-xs text-slate-300 font-bold italic ml-1">暂无历史记录</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-12 min-h-[500px] flex flex-col items-center justify-center text-center">
        {query ? (
          filteredPosts.length > 0 ? (
            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {filteredPosts.map(post => (
                 <HorizontalPostCard 
                   key={post.id}
                   post={post}
                   onClick={() => onPostClick(post)}
                 />
               ))}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="w-64 h-64 bg-slate-50 rounded-full flex items-center justify-center mx-auto grayscale opacity-50">
                <Search size={100} className="text-slate-200" />
              </div>
              <p className="text-slate-400 font-black tracking-widest uppercase text-sm">未找到相关资源</p>
            </div>
          )
        ) : (
          <div className="space-y-6">
            <div className="w-64 h-64 mx-auto relative group">
              <img src="https://illustrations.popsy.co/amber/searching.svg" className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="w-full max-w-xs h-px bg-slate-100 mx-auto mt-8 mb-4 opacity-50"></div>
            <p className="text-slate-300 font-black tracking-widest uppercase text-sm">请输入搜索关键词</p>
          </div>
        )}
      </div>
    </div>
  );
}

function LinksPage({ onApplyClick }: { onApplyClick: () => void }) {
  const links = [
    { name: '乐趣享外链网盘', desc: '一个为数不多的免费网盘', avatar: 'https://picsum.photos/seed/link1/100/100' },
    { name: '荣~小站', desc: '欲买桂花同载酒', avatar: 'https://picsum.photos/seed/link2/100/100' },
    { name: 'CNLOVAU 自留地', desc: '一个记录自己学习、生活和...', avatar: 'https://picsum.photos/seed/link3/100/100' },
    { name: '晴雨技术笔记', desc: '一个有梦想的小站', avatar: 'https://picsum.photos/seed/link4/100/100' },
    { name: '彩豆博客', desc: '专注于互联网最精品内容...', avatar: 'https://picsum.photos/seed/link5/100/100' },
    { name: 'Echo 的小窝', desc: '漂泊于互联网的一个小窝', avatar: 'https://picsum.photos/seed/link6/100/100' },
    { name: '零一物语', desc: '致力于编程技术分享、共同...', avatar: 'https://picsum.photos/seed/link7/100/100' },
    { name: '语幕', desc: '九凌少子的个人网站', avatar: 'https://picsum.photos/seed/link8/100/100' },
    { name: 'Oyiso\'s Blog', desc: 'The shortest answer is doing', avatar: 'https://picsum.photos/seed/link9/100/100' },
    { name: '森鹿语', desc: '有幸遇见, 恰巧合拍', avatar: 'https://picsum.photos/seed/link10/100/100' },
    { name: '半日闲', desc: '偷得浮生半日闲', avatar: 'https://picsum.photos/seed/link11/100/100' },
    { name: '青云网', desc: '青云网是一个专注于计算机...', avatar: 'https://picsum.photos/seed/link12/100/100' },
    { name: 'Hary 的博客', desc: '宁缺毋滥', avatar: 'https://picsum.photos/seed/link13/100/100' },
    { name: '凡星爱分享', desc: '专注于网络技术分享', avatar: 'https://picsum.photos/seed/link14/100/100' },
    { name: '幻想云社', desc: '幻想云社是一个网络博客...', avatar: 'https://picsum.photos/seed/link15/100/100' },
    { name: '顾渊博客', desc: '羁鸟恋旧林, 池鱼思故渊', avatar: 'https://picsum.photos/seed/link16/100/100' },
    { name: '清羽飞扬', desc: '柳影曳曳, 清语孤灯, 扬笔...', avatar: 'https://picsum.photos/seed/link17/100/100' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors"
    >
      {/* Hero Section */}
      <div className="relative h-[300px] sm:h-[450px] flex items-center justify-center overflow-hidden">
        <img src="https://picsum.photos/seed/links_hero/1920/1080" className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-4 tracking-tighter">友情链接</h1>
          <div className="w-16 h-1.5 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full shadow-lg"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {links.map((link, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-3 transition-all cursor-pointer group shadow-sm hover:shadow-xl hover:border-primary/20 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 shadow-sm border border-slate-50 dark:border-slate-800 transition-colors">
                <img src={link.avatar} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="overflow-hidden">
                <h4 className="text-xs font-black text-slate-800 dark:text-white truncate group-hover:text-primary transition-colors">{link.name}</h4>
                <p className="text-[10px] text-slate-400 dark:text-slate-600 font-bold truncate opacity-80 leading-snug transition-colors">{link.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 sm:mt-24 flex justify-center">
           <button 
             onClick={onApplyClick}
             className="w-full max-w-4xl py-6 sm:py-8 border-2 border-dashed border-purple-200 dark:border-purple-900/30 rounded-3xl text-purple-400 dark:text-purple-500 font-black text-sm hover:bg-purple-50 dark:hover:bg-purple-900/10 hover:border-purple-300 transition-all uppercase tracking-widest flex items-center justify-center gap-3 group"
           >
              <span className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center group-hover:scale-110 transition-transform transition-colors">
                <Link2 size={16} />
              </span>
              申请入驻
           </button>
        </div>
      </div>
    </motion.div>
  );
}

function ContextMenu({ x, y, visible, onClose, onRefresh, onHome, onTop, onThemeToggle }: { x: number; y: number; visible: boolean; onClose: () => void; onRefresh: () => void; onHome: () => void; onTop: () => void; onThemeToggle: () => void }) {
  if (!visible) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    onClose();
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
    onClose();
  };

  const items = [
    { icon: <MessageSquare size={16} />, label: '空降评论', action: onClose },
    { icon: <Link size={16} />, label: '复制本文地址', action: handleCopyLink },
    { divider: true },
    { icon: <Send size={16} />, label: '随便逛逛', action: onHome },
    { icon: <Moon size={16} />, label: '昼夜切换', action: () => { onThemeToggle(); onClose(); } },
    { icon: <Globe size={16} />, label: '繁简转换', action: onClose },
    { icon: <Maximize size={16} />, label: '切换全屏', action: handleToggleFullscreen },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      style={{ top: y, left: x }}
      className="fixed z-[300] w-52 bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden py-2"
    >
      {/* Top Nav Row */}
      <div className="flex items-center justify-around px-2 py-3 border-b border-white/5 mb-1">
        <button onClick={() => { window.history.back(); onClose(); }} className="text-white/40 hover:text-white transition-colors"><ArrowLeft size={18} /></button>
        <button onClick={() => { window.history.forward(); onClose(); }} className="text-white/40 hover:text-white transition-colors"><ArrowRight size={18} /></button>
        <button onClick={() => { onRefresh(); onClose(); }} className="text-white/40 hover:text-white transition-colors"><RotateCcw size={18} /></button>
        <button onClick={() => { onTop(); onClose(); }} className="text-white/40 hover:text-white transition-colors"><ArrowUp size={18} /></button>
      </div>

      {/* List Items */}
      <div className="px-1.5 space-y-0.5">
        {items.map((item, idx) => (
          item.divider ? (
            <div key={idx} className="h-px bg-white/5 my-1 mx-2" />
          ) : (
            <button
              key={idx}
              onClick={item.action}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-bold text-white/70 hover:bg-white/5 hover:text-white transition-all group"
            >
              <span className="text-white/30 group-hover:text-primary transition-colors">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          )
        ))}
      </div>
    </motion.div>
  );
}

function LoadingScreen() {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[200] bg-[#f0f4f9] dark:bg-slate-950 flex flex-col items-center justify-center transition-colors"
    >
      <div className="relative mb-8">
        <motion.div
          animate={{ 
            y: [0, -10, 0],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-24 h-24 relative"
        >
          {/* Pixel-style mascot placeholder using DiceBear pixel art */}
          <img 
            src="https://api.dicebear.com/7.x/pixel-art/svg?seed=weisheng-loading" 
            className="w-full h-full object-contain"
            alt="Loading Mascot"
          />
        </motion.div>
      </div>

      <div className="w-48 h-1.5 bg-blue-100 rounded-full overflow-hidden relative">
        <motion.div 
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute inset-y-0 left-0 bg-blue-500 rounded-full"
        />
      </div>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 text-[10px] font-black text-blue-300 uppercase tracking-[0.3em]"
      >
        Loading Resources...
      </motion.p>
    </motion.div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; visible: boolean }>({ x: 0, y: 0, visible: false });
  const [activeTab, setActiveTab] = useState('热门推荐');
  
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      setContextMenu({ x: e.clientX, y: e.clientY, visible: true });
    };

    const handleClick = () => {
      if (contextMenu.visible) setContextMenu({ ...contextMenu, visible: false });
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('click', handleClick);
    };
  }, [contextMenu.visible]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLinksApplyModalOpen, setIsLinksApplyModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [currentView, setCurrentView] = useState<'home' | 'article' | 'links' | 'categories' | 'notifications' | 'profile' | 'search' | 'about' | 'category'>('home');
  const [selectedCategory, setSelectedCategory] = useState('编程技术');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;
    const handleScroll = () => {
      setIsScrolling(true);
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 1000); // Wait 1 second after scroll stop to show
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  const handlePostClick = (post: any) => {
    setSelectedPost(post);
    setCurrentView('article');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHomeClick = () => {
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinksClick = () => {
    setCurrentView('links');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAboutClick = () => {
    setCurrentView('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentView('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    setCurrentView('search');
    setIsSearchModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className={`min-h-screen flex flex-col ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'} font-sans pb-20 lg:pb-0 transition-colors duration-500`}>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loading" />}
      </AnimatePresence>
      
      <Navbar 
        onHomeClick={handleHomeClick} 
        onLinksClick={handleLinksClick} 
        onAboutClick={handleAboutClick}
        onCategoryClick={handleCategoryClick}
        onMenuClick={() => setIsAuthModalOpen(true)} 
        onSearchClick={() => setIsSearchModalOpen(true)}
        onThemeToggle={handleThemeToggle}
      />
      
      <main className="flex-1">
        {currentView === 'article' ? (
          <ArticleDetail post={selectedPost} onBack={() => setCurrentView('home')} />
        ) : currentView === 'links' ? (
          <LinksPage onApplyClick={() => setIsLinksApplyModalOpen(true)} />
        ) : currentView === 'about' ? (
          <AboutPage />
        ) : currentView === 'category' ? (
          <CategoryPage name={selectedCategory} onPostClick={handlePostClick} />
        ) : currentView === 'notifications' ? (
          <NotificationCenter onBack={() => setCurrentView('home')} />
        ) : currentView === 'profile' ? (
          <ProfilePage onBack={() => setCurrentView('home')} />
        ) : currentView === 'search' ? (
          <SearchPage query={searchQuery} setQuery={setSearchQuery} onPostClick={handlePostClick} />
        ) : (
          <>
            <Hero onSearchClick={() => setIsSearchModalOpen(true)} onSearch={handleSearch} />
            
            <div className="max-w-7xl mx-auto px-4 pb-12">
              <CategoryCards onLinksClick={handleLinksClick} onCategoryClick={handleCategoryClick} />

      {/* Announcement Bar Mobile Style */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="bg-red-50/50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 rounded-full py-3 px-6 flex items-center gap-3 shadow-sm hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors group cursor-pointer sm:rounded-2xl transition-colors">
          <div className="w-5 h-5 sm:w-6 sm:h-6 bg-red-500 text-white rounded-full flex items-center justify-center shadow-md grow-0 shrink-0">
            <Home size={10} fill="currentColor" />
          </div>
          <p className="text-[10px] sm:text-xs font-bold text-red-500 dark:text-red-400 truncate tracking-wide transition-colors">如有资源失效请在对应文章下评论</p>
        </div>
      </div>

              <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1 overflow-hidden space-y-6">
                  {/* Mobile-Style Horizontal Post List (Mocking Screenshot) - Now inside left column */}
                  <div className="flex flex-col gap-4">
                    <HorizontalPostCard 
                      isSticky
                      onClick={() => handlePostClick({
                        id: '99',
                        title: '极域电子教室破解软件防控制与断网阻止工具',
                        tags: ['绿色资源', '资源分享', '精简工具'],
                        author: '微生',
                        time: '4个月前',
                        likes: 14,
                        views: 1280
                      })}
                      post={{
                        id: '99',
                        title: '极域电子教室破解软件防控制与断网阻止工具',
                        tags: ['绿色资源', '资源分享', '精简工具'],
                        author: '微生',
                        time: '4个月前',
                        likes: 14
                      }}
                    />
                    <HorizontalPostCard 
                      onClick={() => handlePostClick({
                        id: '98',
                        title: '极域电子教室免费开源替代品 Veyon | 跨平台机房教学管理软件',
                        tags: ['绿化资源', '精简工具', 'windows'],
                        author: '微生',
                        time: '19天前',
                        likes: 12,
                        views: 950
                      })}
                      post={{
                        id: '98',
                        title: '极域电子教室免费开源替代品 Veyon | 跨平台机房教学管理软件',
                        tags: ['绿化资源', '精简工具', 'windows'],
                        author: '微生',
                        time: '19天前',
                        likes: 12
                      }}
                    />
                    <HorizontalPostCard 
                      onClick={() => handlePostClick({
                        id: '97',
                        title: 'WinRAR 解压压缩软件免费版下载 | 32/64 位无广告版 + 完整安装配置教程',
                        tags: ['绿化资源', '资源分享', '轻量软件'],
                        author: '微生',
                        time: '23天前',
                        likes: 13,
                        views: 3420
                      })}
                      post={{
                        id: '97',
                        title: 'WinRAR 解压压缩软件免费版下载 | 32/64 位无广告版 + 完整安装配置教程',
                        tags: ['绿化资源', '资源分享', '轻量软件'],
                        author: '微生',
                        time: '23天前',
                        likes: 13
                      }}
                    />
                    <HorizontalPostCard 
                      onClick={() => handlePostClick({
                        id: '96',
                        title: 'U 盘装随身系统：3 个顶级便携软件网站，绿色免安装，告别装机焦虑 | PortableApps...',
                        tags: ['编程技术', '计算机编程', '精简工具'],
                        author: '微生',
                        time: '23天前',
                        likes: 7,
                        views: 1120
                      })}
                      post={{
                        id: '96',
                        title: 'U 盘装随身系统：3 个顶级便携软件网站，绿色免安装，告别装机焦虑 | PortableApps...',
                        tags: ['编程技术', '计算机编程', '精简工具'],
                        author: '微生',
                        time: '23天前',
                        likes: 7
                      }}
                    />
                    <HorizontalPostCard 
                      onClick={() => handlePostClick({
                        id: '95',
                        title: 'Nuxt3项目宝塔部署教程 (2026最新版，避坑指南)',
                        tags: ['编程技术', '计算机编程', 'Linux运维'],
                        author: '微生',
                        time: '38天前',
                        likes: 13,
                        views: 670
                      })}
                      post={{
                        id: '95',
                        title: 'Nuxt3项目宝塔部署教程 (2026最新版，避坑指南)',
                        tags: ['编程技术', '计算机编程', 'Linux运维'],
                        author: '微生',
                        time: '38天前',
                        likes: 13
                      }}
                    />
                    <HorizontalPostCard 
                      onClick={() => handlePostClick({
                        id: '94',
                        title: '冰点还原精灵历史版 最新版安装激活教程 | Deep Freeze系统还原软件完整...',
                        tags: ['绿化资源', '资源分享', '精简工具'],
                        author: '微生',
                        time: '38天前',
                        likes: 11,
                        views: 890
                      })}
                      post={{
                        id: '94',
                        title: '冰点还原精灵历史版 最新版安装激活教程 | Deep Freeze系统还原软件完整...',
                        tags: ['绿化资源', '资源分享', '精简工具'],
                        author: '微生',
                        time: '38天前',
                        likes: 11
                      }}
                    />
                    <HorizontalPostCard 
                      onClick={() => handlePostClick({
                        id: '93',
                        title: '普通摄像头刷脸登录Windows! FaceWinUnlock教程 替代Windows...',
                        tags: ['绿色资源', '资源分享', '精简工具'],
                        author: '微生',
                        time: '38天前',
                        likes: 9,
                        views: 1450
                      })}
                      post={{
                        id: '93',
                        title: '普通摄像头刷脸登录Windows! FaceWinUnlock教程 替代Windows...',
                        tags: ['绿色资源', '资源分享', '精简工具'],
                        author: '微生',
                        time: '38天前',
                        likes: 9
                      }}
                    />
                  </div>

                  {/* Feed Tabs */}
                  <div className="flex items-center gap-2 mb-6 bg-white dark:bg-slate-900 p-1.5 rounded-full w-fit border border-slate-100 dark:border-slate-800 shadow-sm transition-colors">
                    {['热门推荐', '最近更新', '猜你喜欢'].map((tab) => (
                      <button 
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all ${
                          activeTab === tab 
                            ? 'bg-primary text-white shadow-md shadow-primary/20 scale-105' 
                            : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* Post Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {MOCK_POSTS.map((post) => (
                      <PostCard key={post.id} post={post} onClick={() => handlePostClick(post)} />
                    ))}
                  </div>

                  <button className="w-full mt-8 py-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-slate-500 dark:text-slate-400 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-sm mb-12 transition-colors">
                    加载更多 <ChevronRight size={18} />
                  </button>

                  {/* Feature Sections Grid - Moved below Load More */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <FeatureSection 
                      title="资源分享" 
                      desc="汇聚热门破解软件与纯净绿色软件下载资源，免费无毒，持续更..."
                      hot={3949}
                    />
                    <FeatureSection 
                      title="编程技术" 
                      desc="提供实用编程与网络技术资料，涵盖前端后端开发、计算机基..."
                      hot={8046}
                    />
                    <FeatureSection 
                      title="绿化插件" 
                      desc="分享热门WordPress绿化插件与汉化资源，涵盖SEO、优化、安全等各类扩展功能，无需额外付费，助力站长高效建站、便捷拓展站点功能。"
                      hot={805}
                      wide
                    />
                  </div>

                  {/* Desktop Banner - Moved below Load More */}
                  <div className="hidden lg:block relative w-full h-48 rounded-[2rem] overflow-hidden mb-8 shadow-2xl shadow-blue-500/10 group bg-blue-600 border-4 border-white/20">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 opacity-90"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10 p-6 pointer-events-none">
                      <h2 className="text-2xl sm:text-3xl font-black tracking-widest mb-2 group-hover:scale-105 transition-transform drop-shadow-lg">星眸有光</h2>
                      <p className="text-xs sm:text-sm font-bold tracking-[0.2em] opacity-90 uppercase text-center drop-shadow-md">从微观到宏观，用技术改变世界</p>
                    </div>
                    <motion.div 
                      animate={{ x: [-100, 100], opacity: [0, 0.5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
                    />
                    <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
                    <div className="absolute -top-8 -left-8 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
                  </div>
                </div>

                <Sidebar 
                  onRegisterClick={() => { setAuthMode('register'); setIsAuthModalOpen(true); }} 
                  onLoginClick={() => { setAuthMode('login'); setIsAuthModalOpen(true); }} 
                />
              </div>
            </div>
          </>
        )}
      </main>

      <Footer 
        onAboutClick={handleAboutClick} 
        onLinksClick={handleLinksClick} 
      />

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        initialMode={authMode}
      />
      <LinksApplyModal isOpen={isLinksApplyModalOpen} onClose={() => setIsLinksApplyModalOpen(false)} />
      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} onSearch={handleSearch} />
      
      <ContextMenu 
        {...contextMenu} 
        onClose={() => setContextMenu({ ...contextMenu, visible: false })}
        onRefresh={() => window.location.reload()}
        onHome={handleHomeClick}
        onTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onThemeToggle={handleThemeToggle}
      />

      <AnimatePresence>
        {!isScrolling && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-0 left-0 right-0 z-[60]"
          >
            <MobileTabBar currentView={currentView} setView={setCurrentView} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* consolidated Floating Action Icons */}
      <AnimatePresence>
        {!isScrolling && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed right-3 bottom-24 lg:bottom-12 z-50 flex flex-col gap-3 scale-90 sm:scale-100"
          >
            {[
              { icon: <MessageCircle size={20} />, action: () => setIsAuthModalOpen(true) },
              { icon: <Bell size={20} />, action: () => setCurrentView('notifications'), active: true, bg: 'bg-pink-400 text-white ring-4 ring-pink-100 dark:ring-pink-900/20' },
              { icon: isDarkMode ? <Sun size={20} /> : <Moon size={20} />, action: handleThemeToggle },
              { icon: <Layout size={20} />, action: () => setCurrentView('home') },
            ].map((fab, i) => (
              <motion.button
                key={i}
                onClick={fab.action}
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.9 }}
                className={`w-11 h-11 ${fab.bg || 'bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-500 border border-slate-100 dark:border-slate-800'} rounded-2xl flex items-center justify-center shadow-xl shadow-slate-200/50 dark:shadow-black/20 transition-all`}
              >
                {fab.icon}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
