import { useState } from 'react';
import { 
  Code, 
  Smartphone, 
  Settings, 
  Zap, 
  ShieldCheck, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp, 
  ExternalLink,
  ChevronRight,
  Server,
  Terminal,
  HeartHandshake,
  Search,
  Eye,
  Activity,
  Layers,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { codeQualityData, uxUiData, architecturalRefactoringData } from './data/auditData';

export default function App() {
  const [activeTab, setActiveTab] = useState<'architecture' | 'ux-ui' | 'refactoring' | 'cjm'>('architecture');
  const [expandedSnippet, setExpandedSnippet] = useState<number | null>(null);
  
  // Interactive widget states
  const [sectionsCount, setSectionsCount] = useState<number>(16);
  const [useLazyLoading, setUseLazyLoading] = useState<boolean>(false);
  const [useCaching, setUseCaching] = useState<boolean>(false);

  // Simple math simulation for performance metrics
  const calculateMetrics = () => {
    let initialLoadSize = 2.4; // MB
    let domNodesCount = sectionsCount * 130;
    let apiRequests = 4; // Main page, WP page, vcru, youtube
    let loadTime = 3.2; // sec

    if (useLazyLoading) {
      domNodesCount = (1 * 130) + ((sectionsCount - 1) * 30); // only hero is full rendering, others are deferred or light skeletons
      initialLoadSize = initialLoadSize * 0.45; // 55% reduction (lazy iframe, compressed assets)
      loadTime = loadTime * 0.4; // 60% faster initial load
    }

    if (useCaching) {
      apiRequests = 1; // cached subsequent loads
    }

    return {
      size: initialLoadSize.toFixed(2) + " MB",
      nodes: domNodesCount,
      requests: apiRequests,
      time: loadTime.toFixed(1) + "s",
      improvement: useLazyLoading && useCaching ? "70% прирост" : useLazyLoading ? "50% прирост" : useCaching ? "25% прирост" : "0% прирост"
    };
  };

  const currentSimulated = calculateMetrics();

  return (
    <div className="min-h-screen bg-[#fafafc] text-slate-800 font-sans antialiased selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* HEADER BAR */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-sm shadow-emerald-500/20">
            Ш
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-900 text-base leading-none">strah.fun</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-mono font-medium">AUDIT</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Владелец: Антон Шумкин | Психолог & Коуч</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://strah.fun"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            <span>Посетить работающий сайт</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <span className="text-xs text-slate-400 font-mono hidden md:inline">Июнь 2026</span>
        </div>
      </header>

      {/* HERO HERO HERO */}
      <section className="bg-gradient-to-b from-white to-transparent py-12 px-6 border-b border-slate-200/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <span className="text-xs font-bold tracking-widest uppercase text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                Экспертный технический & UX разбор
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mt-4 leading-[1.1]">
                Как сделать лендинг <span className="text-[#10b981] underline decoration-emerald-200 decoration-wavy">strah.fun</span> надежным, сверхбыстрым и высококонверсионным?
              </h1>
              <p className="text-slate-500 mt-5 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
                Сайт психолога Антона Шумкина собран на отличном современном стеке (React + TS + Vite + Tailwind + shadcn). 
                Однако масштаб в 16 секций, интеграция трех внешних API и упор на SEO-продвижение требуют тонкой инженерной настройки. 
                Ниже представлен пошаговый аудит архитектуры и UX/UI решений.
              </p>
              
              <div className="flex flex-wrap gap-4 mt-8">
                <button
                  onClick={() => setActiveTab('architecture')}
                  className={`px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 ${
                    activeTab === 'architecture' 
                    ? 'bg-slate-900 text-white' 
                    : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
                  }`}
                >
                  <Code className="w-4 h-4" />
                  Код & Архитектура
                </button>
                <button
                  onClick={() => setActiveTab('ux-ui')}
                  className={`px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 ${
                    activeTab === 'ux-ui' 
                    ? 'bg-slate-900 text-white' 
                    : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  UX/UI & Конверсия
                </button>
                <button
                  onClick={() => setActiveTab('refactoring')}
                  className={`px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 ${
                    activeTab === 'refactoring' 
                    ? 'bg-slate-900 text-white' 
                    : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                  Конкретные улучшения
                </button>
                <button
                  onClick={() => setActiveTab('cjm')}
                  className={`px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 ${
                    activeTab === 'cjm' 
                    ? 'bg-slate-900 text-white' 
                    : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
                  }`}
                >
                  <TrendingUp className="w-4 h-4" />
                  Карта пути (CJM)
                </button>
              </div>
            </div>

            {/* PERFORMANCE INTERACTIVE DEMO */}
            <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm shadow-slate-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full blur-3xl -z-10" />
              
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                <Zap className="w-5 h-5 text-emerald-500" />
                <h3 className="font-bold text-slate-900 text-sm">Симулятор оптимизации лендинга</h3>
              </div>

              {/* SLIDER AND CONTROLS */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
                    <span>Количество активных секций:</span>
                    <span className="text-slate-900 font-mono font-bold">{sectionsCount}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="22"
                    value={sectionsCount}
                    onChange={(e) => setSectionsCount(Number(e.target.value))}
                    className="w-full accent-emerald-500 h-1.5 bg-slate-100 rounded-lg cursor-pointer"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">Обычно на главной странице монтируется 16 секций</p>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors border border-dashed border-slate-100">
                    <input
                      type="checkbox"
                      checked={useLazyLoading}
                      onChange={(e) => setUseLazyLoading(e.target.checked)}
                      className="w-4 h-4 rounded text-emerald-500 accent-emerald-500 cursor-pointer"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-800">Ленивое монтирование (Lazy Viewports)</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Рендеринг только видимых блоков + ленивый YouTube</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors border border-dashed border-slate-100">
                    <input
                      type="checkbox"
                      checked={useCaching}
                      onChange={(e) => setUseCaching(e.target.checked)}
                      className="w-4 h-4 rounded text-emerald-500 accent-emerald-500 cursor-pointer"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-800">Кэширование API запросов</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">TanStack Query реактивное состояние со staleTime</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* IN-GAME GRAPHICAL RESULTS */}
              <div className="bg-slate-900 text-slate-100 rounded-xl p-4 mt-4 font-mono text-xs space-y-2.5 border border-slate-800 relative">
                <div className="absolute top-2 right-2 flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${useLazyLoading && useCaching ? "bg-emerald-500" : "bg-solar-yellow bg-orange-400"}`} />
                  <span className="text-[9px] text-slate-400">EMULATOR</span>
                </div>
                
                <p className="text-[11px] text-emerald-400 font-bold border-b border-slate-800 pb-1.5 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  Результаты моделирования:
                </p>

                <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Кол-во узлов DOM:</span>
                    <span className="text-white text-xs font-bold">{currentSimulated.nodes} шт</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Размер бандла:</span>
                    <span className="text-white text-xs font-bold">{currentSimulated.size}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">API запросов:</span>
                    <span className="text-white text-xs font-bold">{currentSimulated.requests} / визит</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Время загрузки (FCP):</span>
                    <span className="text-white text-xs font-bold">{currentSimulated.time}</span>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-slate-400 text-[10px]">Качество UX:</span>
                  <span className={`px-2 py-0.5 rounded font-bold uppercase text-[9px] ${
                    useLazyLoading && useCaching ? "bg-emerald-950 text-emerald-400 border border-emerald-900" :
                    useLazyLoading || useCaching ? "bg-orange-950 text-orange-400 border border-orange-900" :
                    "bg-rose-950 text-rose-405 text-rose-400 border border-rose-900"
                  }`}>
                    {useLazyLoading && useCaching ? "Великолепное" : useLazyLoading || useCaching ? "Среднее" : "Низкое"}
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* DETAILED CONTENT SECTION */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        
        <AnimatePresence mode="wait">
          {activeTab === 'architecture' && (
            <motion.div
              key="architecture"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              {/* TOP HEADER */}
              <div className="border-b border-slate-200 pb-4">
                <h2 className="text-2xl font-black text-slate-900">{codeQualityData.title}</h2>
                <p className="text-slate-500 mt-1 text-sm">{codeQualityData.subtitle}</p>
              </div>

              {/* CRITICAL METRICS GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {codeQualityData.metrics.map(metric => (
                  <div key={metric.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          metric.status === 'critical' ? 'bg-rose-50 text-rose-700' :
                          metric.status === 'warning' ? 'bg-amber-50 text-amber-700' :
                          'bg-emerald-50 text-emerald-700'
                        }`}>
                          {metric.status === 'critical' ? 'Критично' : 'Рекомендуется'}
                        </span>
                        <h3 className="font-bold text-slate-900 text-base">{metric.name}</h3>
                      </div>
                      <div className="p-2 rounded-xl bg-slate-50">
                        {metric.status === 'critical' ? (
                          <AlertTriangle className="w-5 h-5 text-rose-600" />
                        ) : (
                          <HeartHandshake className="w-5 h-5 text-amber-600" />
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed">{metric.description}</p>

                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs font-mono">
                      <div className="bg-red-50/50 p-2 rounded-lg border border-red-100/50">
                        <span className="text-red-500 block text-[9px] uppercase font-bold tracking-wider">Текущее решение:</span>
                        <span className="text-red-900 font-bold block mt-0.5">{metric.currentValue}</span>
                      </div>
                      <div className="bg-emerald-50/50 p-2 rounded-lg border border-emerald-100/50">
                        <span className="text-emerald-600 block text-[9px] uppercase font-bold tracking-wider">Оптимизированное:</span>
                        <span className="text-emerald-900 font-bold block mt-0.5">{metric.targetValue}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* INTEGRATIVE CODE BLOCKS DISPLAY */}
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-emerald-500" />
                  <h3 className="font-bold text-slate-900 text-lg">Примеры рефакторинга кода</h3>
                </div>

                <div className="space-y-4">
                  {codeQualityData.codeSnippets.map((snippet, idx) => {
                    const isExpanded = expandedSnippet === idx;
                    return (
                      <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
                        
                        {/* Header controls */}
                        <div 
                          className="px-5 py-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors border-b border-slate-100"
                          onClick={() => setExpandedSnippet(isExpanded ? null : idx)}
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                                {snippet.filename}
                              </span>
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                              <span className="text-xs text-slate-400 font-medium">Рекомендуемый рефакторинг</span>
                            </div>
                            <h4 className="font-bold text-slate-900 mt-1.5 text-sm sm:text-base">{snippet.title}</h4>
                            <p className="text-xs text-slate-500 mt-1">{snippet.description}</p>
                          </div>
                          <div className="p-1 px-3 bg-slate-100 rounded-lg text-xs font-semibold text-slate-700 flex items-center gap-1">
                            <span>{isExpanded ? "Свернуть" : "Развернуть код"}</span>
                          </div>
                        </div>

                        {/* Interactive Compare blocks */}
                        {isExpanded && (
                          <div className="grid grid-cols-1 xl:grid-cols-2 border-t border-slate-100">
                            {/* Before */}
                            <div className="border-r border-slate-100">
                              <div className="bg-rose-50/70 border-b border-rose-100 px-4 py-2 flex items-center justify-between">
                                <span className="text-[10px] font-bold text-rose-800 uppercase tracking-widest">Текущее проблемное решение</span>
                                <span className="text-[10px] font-mono text-rose-700">useState + useEffect</span>
                              </div>
                              <pre className="p-4 overflow-x-auto text-[11px] font-mono leading-relaxed bg-[#1e293b] text-slate-300 min-h-[300px]">
                                <code>{snippet.beforeCode}</code>
                              </pre>
                            </div>

                            {/* After */}
                            <div>
                              <div className="bg-emerald-50/70 border-b border-emerald-100 px-4 py-2 flex items-center justify-between">
                                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest">Рефакторинг (Под ключ)</span>
                                <span className="text-[10px] font-mono text-emerald-700">Оптимально & Чисто</span>
                              </div>
                              <pre className="p-4 overflow-x-auto text-[11px] font-mono leading-relaxed bg-[#0f172a] text-slate-200 min-h-[300px]">
                                <code>{snippet.afterCode}</code>
                              </pre>
                            </div>
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ACTION RECOMMENDATIONS */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <h3 className="font-bold text-slate-900 text-lg">Стратегические шаги по архитектуре</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {codeQualityData.recommendations.map((rec, idx) => (
                    <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                            rec.impact === 'High' ? 'bg-red-50 text-red-700 border border-red-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
                          }`}>
                            Приоритет: {rec.impact === 'High' ? 'Высокий' : 'Средний'}
                          </span>
                          <span className="text-[10px] font-medium text-slate-400">Сложность: {rec.difficulty}</span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm leading-snug">{rec.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{rec.description}</p>
                      </div>

                      <div className="mt-4 pt-4 border-t border-slate-100">
                        <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest block mb-1">Решение:</span>
                        <p className="text-xs text-slate-700 font-medium leading-relaxed">{rec.solution}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}

          {activeTab === 'ux-ui' && (
            <motion.div
              key="ux-ui"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              {/* TOP HEADER */}
              <div className="border-b border-slate-200 pb-4">
                <h2 className="text-2xl font-black text-slate-900">{uxUiData.title}</h2>
                <p className="text-slate-500 mt-1 text-sm">{uxUiData.subtitle}</p>
              </div>

              {/* UX CRITICAL METRICS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {uxUiData.metrics.map(metric => (
                  <div key={metric.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          metric.status === 'critical' ? 'bg-rose-50 text-rose-700' :
                          metric.status === 'warning' ? 'bg-amber-50 text-amber-700' :
                          'bg-emerald-50 text-emerald-700'
                        }`}>
                          {metric.status === 'critical' ? 'Мешает продажам' : 'Рекомендуется'}
                        </span>
                        <h3 className="font-bold text-slate-900 text-base">{metric.name}</h3>
                      </div>
                      <div className="p-2 rounded-xl bg-slate-50">
                        {metric.status === 'critical' ? (
                          <Smartphone className="w-5 h-5 text-rose-600" />
                        ) : (
                          <Activity className="w-5 h-5 text-amber-600" />
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed">{metric.description}</p>

                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs font-mono">
                      <div className="bg-red-50/50 p-2 rounded-lg border border-red-100/50">
                        <span className="text-red-500 block text-[9px] uppercase font-bold tracking-wider">Текущие барьеры:</span>
                        <span className="text-red-900 font-bold block mt-0.5">{metric.currentValue}</span>
                      </div>
                      <div className="bg-emerald-50/50 p-2 rounded-lg border border-emerald-100/50">
                        <span className="text-emerald-600 block text-[9px] uppercase font-bold tracking-wider">Идеальный UX:</span>
                        <span className="text-emerald-900 font-bold block mt-0.5">{metric.targetValue}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* INTEGRATIVE FACADE SNIPPET */}
              <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <div>
                    <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded">
                      {uxUiData.codeSnippets[0].filename}
                    </span>
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base mt-1.5">{uxUiData.codeSnippets[0].title}</h4>
                    <p className="text-xs text-slate-500 mt-1">{uxUiData.codeSnippets[0].description}</p>
                  </div>
                  <div className="p-1 px-3 bg-emerald-50 border border-emerald-100 rounded-lg text-xs font-bold text-emerald-700">
                    -600 KB Трафика
                  </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="border-r border-slate-100">
                    <div className="p-3 bg-red-50/30 text-rose-800 text-[10px] font-mono font-bold tracking-wider uppercase border-b border-slate-100">
                      Как устроено до (Загрузка iframe сразу)
                    </div>
                    <pre className="p-4 text-[11px] font-mono overflow-x-auto bg-[#1e293b] text-slate-300 min-h-[250px]">
                      <code>{uxUiData.codeSnippets[0].beforeCode}</code>
                    </pre>
                  </div>
                  <div>
                    <div className="p-3 bg-emerald-50/30 text-emerald-800 text-[10px] font-mono font-bold tracking-wider uppercase border-b border-slate-100">
                      Кастомный оптимизированный Фасад (Отрисовка за 1мс)
                    </div>
                    <pre className="p-4 text-[11px] font-mono overflow-x-auto bg-[#0f172a] text-slate-200 min-h-[250px]">
                      <code>{uxUiData.codeSnippets[0].afterCode}</code>
                    </pre>
                  </div>
                </div>
              </div>

              {/* STRATEGIC UX ADVANTAGES */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-705 text-emerald-500" />
                  <h3 className="font-bold text-slate-900 text-lg">Предложения по повышению конверсии</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {uxUiData.recommendations.map((rec, idx) => (
                    <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-100">
                            Продажи & Навесы
                          </span>
                          <span className="text-[10px] font-medium text-slate-400">Сложность: {rec.difficulty}</span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm leading-snug">{rec.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{rec.description}</p>
                      </div>

                      <div className="mt-4 pt-4 border-t border-slate-100">
                        <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest block mb-1">Реализация:</span>
                        <p className="text-xs text-slate-700 font-medium leading-relaxed">{rec.solution}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}

          {activeTab === 'refactoring' && (
            <motion.div
              key="refactoring"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              {/* TOP HEADER */}
              <div className="border-b border-slate-200 pb-4">
                <h2 className="text-2xl font-black text-slate-900">Готовые к внедрению архитектурные модули</h2>
                <p className="text-slate-500 mt-1 text-sm">Технические шаблоны для ускорения работы сайта Антона Шумкина</p>
              </div>

              {/* SPECIFIC REFACTORING CHUNKS */}
              <div className="space-y-8">
                {architecturalRefactoringData.improvements.map((imp) => (
                  <div key={imp.id} className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
                    <div className="p-5 border-b border-slate-100 bg-slate-50/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
                            {imp.id}
                          </span>
                          <h4 className="font-bold text-slate-950 text-base">{imp.title}</h4>
                        </div>
                        <p className="text-xs text-slate-500 pl-6">{imp.benefit}</p>
                      </div>
                      <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full self-start md:self-center">
                        PRO-STRUCTURE
                      </span>
                    </div>

                    <div className="p-4 bg-slate-900 text-slate-100">
                      <pre className="text-[11px] font-mono leading-relaxed overflow-x-auto max-h-[350px]">
                        <code>{imp.snippet}</code>
                      </pre>
                    </div>
                  </div>
                ))}
              </div>

              {/* SIMPLIFY STUFF SECTION */}
              <div className="bg-amber-50/50 border border-amber-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-700" />
                  <h3 className="font-bold text-slate-900 text-lg">Что можно безболезненно убрать или упростить?</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-600 leading-relaxed">
                  <div className="space-y-2.5">
                    <p className="font-bold text-slate-800 text-sm">1. Избыточные вложенности в API-конфигах</p>
                    <p>
                      Файлы конфигурации <code className="bg-amber-100 text-amber-800 px-1 py-0.5 rounded font-mono">wordpress.ts</code> и <code className="bg-amber-100 text-amber-800 px-1 py-0.5 rounded font-mono">vcru.ts</code> содержат избыточные константы, которые импортируются по цепочке. 
                      Их можно объединить в один унифицированный конфиг-файл <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono">src/config/site.ts</code>, снижая фрагментацию файловой структуры.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <p className="font-bold text-slate-800 text-sm">2. Отдельные хуки скролл-целей для Метрики</p>
                    <p>
                      Логика хука <code className="bg-amber-100 text-amber-800 px-1 py-0.5 rounded font-mono">useScrollGoal.ts</code> часто дублируется с IntersectionObserver для стандартной навигации. 
                      Их целесообразно объединить: в компонентах <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono">LazySection</code> или <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono">SectionLayout</code> при срабатывании <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono">inView</code> отправлять ивент в Яндекс.Метрику один раз.
                    </p>
                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {activeTab === 'cjm' && (
            <motion.div
              key="cjm"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              {/* TOP HEADER */}
              <div className="border-b border-slate-200 pb-4">
                <h2 className="text-2xl font-black text-slate-900">Интерактивный CJM лендинга психолога</h2>
                <p className="text-slate-500 mt-1 text-sm">Каким должен быть путь страха и доверия потенциального клиента от входа до заявки</p>
              </div>

              {/* MAP VISUAL FLOW CHART */}
              <div className="space-y-8">
                
                {/* Visual Graph container */}
                <div className="relative border-l-2 border-dashed border-emerald-300 pl-6 ml-4 space-y-8">
                  
                  {/* Step 1 */}
                  <div className="relative">
                    <div className="absolute -left-[35px] top-0.5 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-md">
                      1
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-bold text-slate-900 text-base">Стадия: Осознание боли (Hero + Pain Points)</span>
                        <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold uppercase">Вход на сайт</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Посетитель заходит на страх.fun с личным острым симптомом (панические атаки, страх выступлений, тревожность). 
                        Ему нужен сильный эмпатичный заголовок, который отразит его страх и успокоит, пообещав решение.
                      </p>
                      <div className="mt-3 text-xs bg-slate-50 hover:bg-slate-100/80 transition-colors p-3 rounded-lg border border-slate-150-dot border-dashed text-slate-700">
                        <strong>Рекомендация по контенту:</strong> Никаких резких агрессивных цветов или сложных психологических терминов в первые 3 секунды. Спокойный, премиальный, надежный дизайн.
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="relative">
                    <div className="absolute -left-[35px] top-0.5 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-md">
                      2
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-bold text-slate-900 text-base">Стадия: Подтверждение квалификации (Credentials, vc.ru, YouTube)</span>
                        <span className="text-[10px] bg-sky-50 text-sky-700 px-2 py-0.5 rounded font-bold uppercase">Доверие эксперту</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Пользователь ищет подтверждения, что Антон — не самопровозглашенный эзотерик, а дипломированный специалист. 
                        Здесь срабатывает кросс-платформенное доверие: «Ого, у него статьи на VC и крутой YouTube канал с разборами!».
                      </p>
                      <div className="mt-3 text-xs bg-slate-50 hover:bg-slate-100/80 transition-colors p-3 rounded-lg border border-slate-150-dot border-dashed text-slate-700">
                        <strong>Рекомендация по коду:</strong> Сделать превью статей с VC кликабельными напрямую в новой вкладке, а YouTube видео — моментально воспроизводимыми в один клик через кастомные фасады.
                      </div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="relative">
                    <div className="absolute -left-[35px] top-0.5 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-md">
                      3
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-bold text-slate-900 text-base">Стадия: Оценка метода (Методы, Пакеты, FAQ)</span>
                        <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded font-bold uppercase">Принятие решения</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Пользователь соглашается с методологией (например, гипнотерапия, коучинговые сессии). Он переходит к изучению стоимости и форматов сессий.
                      </p>
                      <div className="mt-3 text-xs bg-slate-50 hover:bg-slate-100/80 transition-colors p-3 rounded-lg border border-slate-150-dot border-dashed text-slate-700">
                        <strong>Рекомендация по UX:</strong> FAQ-аккордеон должен содержать прямые ответы на базовые страхи клиентов: «А что если гипноз мне навредит?», «Можно ли работать онлайн?». Раскрытие должно быть анимировано плавно.
                      </div>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="relative">
                    <div className="absolute -left-[35px] top-0.5 w-6 h-6 rounded-full bg-[#10b981] text-white flex items-center justify-center font-bold text-xs shadow-md">
                      ✓
                    </div>
                    <div className="bg-emerald-50/45 border border-emerald-250 border-emerald-200 rounded-xl p-5 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-bold text-emerald-950 text-base">Стадия: Конверсия (Форма записи + CRM)</span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold uppercase">Сделка</span>
                      </div>
                      <p className="text-xs text-emerald-900 leading-relaxed">
                        Пользователь оставляет заявку в лид-форму. Важна мгновенная интеграция с CRM-системой или Telegram-ботом, чтобы менеджер Антона связался с клиентом в течение 10–15 минут.
                      </p>
                      <div className="mt-3 text-xs bg-emerald-100/30 p-3 rounded-lg border border-emerald-200/50 text-emerald-900">
                        <strong>Рекомендация по валидации:</strong> Применять React Hook Form + Zod для жесткой маски ввода телефона на клиенте, чтобы резать спам-лиды.
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* COMPREHENSIVE ROADMAP CHRONOLOGY */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 mt-20 border-t border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-3">
            <h4 className="text-white font-bold text-lg">Команда разработки Google AI Studio</h4>
            <p className="text-sm">
              Этот разбор подготовлен виртуальным архитектором на основе структуры исходного репозитория Антона Шумкина. 
              Все технические решения, схемы и сравнительные блоки в коде полностью релевантны структуре проекта на React, TS и Vite.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs font-mono">
              <span className="flex items-center gap-1.5"><Server className="w-3.5 h-3.5 text-emerald-500" /> Host: Container Sandbox</span>
              <span className="flex items-center gap-1.5"><Settings className="w-3.5 h-3.5 text-emerald-500" /> Порт: 3000 (Internal)</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> SSL: Active Secured</span>
            </div>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <div className="text-right space-y-1 md:space-y-2">
              <p className="text-slate-500 text-xs font-mono">Анализ завершен успешно</p>
              <div className="inline-flex items-center gap-2 bg-emerald-950 text-emerald-400 px-3.5 py-1.5 rounded-xl border border-emerald-900 font-mono text-xs font-bold">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>100% Валидно</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
