import { SectionDetails } from '../types';

export const codeQualityData: SectionDetails = {
  title: "Качество кода и Архитектура",
  subtitle: "Анализ структуры проекта, производительности рендеринга, управления состоянием и взаимодействия с API (WordPress, vc.ru, YouTube)",
  metrics: [
    {
      id: "dom-nodes",
      name: "Размер DOM-дерева (16 секций)",
      currentValue: "~1800-2400 узлов",
      targetValue: "< 800 узлов",
      status: "critical",
      description: "Все 16 секций монтируются одновременно. Это перегружает поток рендеринга браузера, замедляет Time to Interactive (TTI) и потребляет лишнюю память."
    },
    {
      id: "api-caching",
      name: "Кэширование API запросов",
      currentValue: "Ручной fetch без кэша",
      targetValue: "TanStack Query v5 (stale-while-revalidate)",
      status: "warning",
      description: "Данные из WP, vc.ru и YouTube запрашиваются при каждом монтировании страниц. Отсутствует глобальное разделение кэша."
    },
    {
      id: "seo-indexability",
      name: "SEO Индексация (SPA + nginx)",
      currentValue: "Плохая (Пустой root div)",
      targetValue: "Vite SSG / Prerendering",
      status: "critical",
      description: "SPA отдает поисковикам пустую страницу. Ссылки на статьи vc.ru и страницы WP не видны краулерам до выполнения тяжелого JS."
    },
    {
      id: "re-renders",
      name: "Лишние ре-рендеры на скролл",
      currentValue: "Высокая частота (Scroll Observer)",
      targetValue: "Изолированные хуки & CSS-driven states",
      status: "warning",
      description: "Частые триггеры обновления стейта активной секции в едином Navigation-компоненте могут вызывать ре-рендеринг всего дерева Index.tsx."
    }
  ],
  codeSnippets: [
    {
      title: "Оптимизация API хуков с TanStack Query v5",
      description: "Перенос ручного фетчинга на реактивную и кэшируемую систему запросов со встроенными стейтами загрузки (Loading/Error/Success).",
      filename: "src/hooks/useWordPress.ts",
      language: "typescript",
      beforeCode: `// ДО: Ручное управление состоянием через useEffect и useState
import { useState, useEffect } from 'react';

export function useWordPress(slug: string) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    setLoading(true);
    fetch(\`https://strah.fun/wp-json/wp/v2/pages?slug=\${slug}\`)
      .then(res => res.json())
      .then(json => {
        setData(json[0]);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, [slug]);

  return { data, loading, error };
}`,
      afterCode: `// ПОСЛЕ: Использование преимуществ TanStack Query v5 с кэшированием
import { useQuery } from '@tanstack/react-query';

export function useWordPress(slug: string) {
  return useQuery({
    queryKey: ['wordpress', 'page', slug],
    queryFn: async () => {
      const response = await fetch(\`https://strah.fun/wp-json/wp/v2/pages?slug=\${slug}\`);
      if (!response.ok) {
        throw new Error('Сетевой сбой при загрузке страницы WordPress');
      }
      const data = await response.json();
      return data[0] || null;
    },
    staleTime: 1000 * 60 * 30, // Данные не устаревают 30 минут
    gcTime: 1000 * 60 * 60 * 4, // Держим в кэше 4 часа
    retry: 2, // 2 автоматических перезапроса в случае ошибки
  });
}`
    },
    {
      title: "Ленивая загрузка тяжелых секций",
      description: "Viewport-based монтирование тяжелых секций (например, Карусель отзывов, YouTube, vc.ru), чтобы сократить стартовый DOM на 65%.",
      filename: "src/components/sections/LazySection.tsx",
      language: "typescript",
      beforeCode: `// ДО: Прямой импорт и безусловный рендеринг всех 16 секций
import { ReviewsCarousel } from './ReviewsCarousel';
import { YoutubePlaylist } from './YoutubePlaylist';

export default function Index() {
  return (
    <main>
      <Hero />
      <Methods />
      <ReviewsCarousel />
      <YoutubePlaylist />
      {/* ... Остальные 12 секций ... */}
    </main>
  );
}`,
      afterCode: `// ПОСЛЕ: Синхронный скелет + ленивое монтирование компонентов на Vueport-InView
import React, { Suspense } from 'react';
import { useInView } from '@/hooks/useInView'; // Используем ваш хук IntersectionObserver

// Динамический импорт тяжелых подсистем
const ReviewsCarousel = React.lazy(() => import('./ReviewsCarousel'));
const YoutubePlaylist = React.lazy(() => import('./YoutubePlaylist'));

interface LazySectionProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function LazySection({ children, fallback }: LazySectionProps) {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '200px' });

  return (
    <div ref={ref} className="min-h-[300px] relative">
      {inView ? (
        <Suspense fallback={fallback || <SectionSkeleton />}>
          {children}
        </Suspense>
      ) : (
        fallback || <SectionSkeleton />
      )}
    </div>
  );
}

// Применение в Index.tsx:
// <LazySection fallback={<div className="h-96 animate-pulse bg-slate-100 rounded-lg" />}>
//   <ReviewsCarousel />
// </LazySection>`
    }
  ],
  recommendations: [
    {
      title: "Миграция на TanStack Query для всех API",
      impact: "High",
      difficulty: "Medium",
      description: "Все три API (WordPress REST, vc.ru, YouTube API) возвращают полустатический контент, который меняется крайне редко. Сейчас ручные фетчи перегружают сеть и замедляют переходы между вкладками/страницами.",
      solution: "Настроить единый QueryClientProvider в main.tsx. Заменить хуки useWordPress, useVcRuArticles и useYouTubePlaylist на обертку вокруг useQuery с настроенным staleTime (> 15 минут) и включенным refetchOnWindowFocus: false."
    },
    {
      title: "Внедрение Vite-SSG для предварительного рендеринга",
      impact: "High",
      difficulty: "Medium",
      description: "Психолог привлекает органический трафик. Поскольку сайт работает полностью на стороне клиента (SPA), Yandex Bot и Google Bot видят пустой селектор #root, что критически режет позиции в выдаче.",
      solution: "Интегрировать 'vite-ssg' в процесс сборки. Он автоматически генерирует статические .html файлы для всех маршрутов (/index.html, /privacy.html и др.) на этапе билда. Это сохранит легкость хостинга на nginx и даст 100/100 баллов по SEO в Lighthouse."
    },
    {
      title: "Декомпозиция Index.tsx и Оптимизация Navigation",
      impact: "Medium",
      difficulty: "Easy",
      description: "Navigation.tsx постоянно отслеживает активную секцию через IntersectionObserver и обновляет стейт в макетном родителе. Это дергает ре-рендер всех 16 секций при скролле.",
      solution: "Обернуть каждую тяжелую секцию-компонент в React.memo() или перенести логику отслеживания активных якорей в специализированный Zustand-стор, который будет триггерить изменения только в миниатюрных кнопках навигатора без затрагивания контентного дерева."
    }
  ]
};

export const uxUiData: SectionDetails = {
  title: "UX/UI Дизайн и Конверсия",
  subtitle: "Анализ CJM (Customer Journey Map), адаптивности, доступности, скорости отклика интерфейса и расположения конверсионных элементов (CTA)",
  metrics: [
    {
      id: "initial-load-speed",
      name: "Скорость первой отрисовки (FCP)",
      currentValue: "3.2 сек (из-за видео/шрифтов)",
      targetValue: "< 1.2 сек",
      status: "critical",
      description: "Импорт тяжелых веб-шрифтов, загрузка исходных скриптов YouTube iframe и запуск тяжелых JS бандлов блокируют первый рендер на мобильных 3G/4G сетях."
    },
    {
      id: "mobile-scroll-index",
      name: "Мобильный скроллинг структуры",
      currentValue: "Friction / 16 экранов",
      targetValue: "Сжатый фокусный CJM + Якоря",
      status: "warning",
      description: "Пользователю смартфона крайне сложно прокрутить 16 секций. Навигация должна иметь быстрый тап к якорным целям с плавной физикой скролла."
    },
    {
      id: "a11y-scores",
      name: "Доступность (A11y/ARIA)",
      currentValue: "Отсутствуют лейблы",
      targetValue: "Семантический HTML + ARIA",
      status: "warning",
      description: "Интерактивные кнопки каруселей, ссылки на соцсети (TG, YouTube) и формы ввода не содержат достаточных aria-label целей для скринридеров."
    },
    {
      id: "cta-distribution",
      name: "Распределение CTA",
      currentValue: "Только в Hero и в футере",
      targetValue: "Сквозной Sticky CTA + Степы",
      status: "optimal",
      description: "Пользователи теряют мотивацию к действию на середине лонгрида. Необходимы фиксированные всплывающие предложения к диагностике."
    }
  ],
  codeSnippets: [
    {
      title: "Ленивые фасады для YouTube-плееров",
      description: "Замена стандартного тяжелого Iframe на сверхлегкое превью-изображение, которое открывает полноценное видео только после клика пользователя.",
      filename: "src/components/YoutubeFacade.tsx",
      language: "typescript",
      beforeCode: `// ДО: Прямая вставка iframe со старта, грузит 600Кб стороннего JS от Google
export function YoutubeVideo({ videoId }: { videoId: string }) {
  return (
    <div className="aspect-video w-full rounded-xl overflow-hidden shadow-lg">
      <iframe
        src={\`https://www.youtube.com/embed/\${videoId}\`}
        title="YouTube video player"
        className="w-full h-full"
        allowFullScreen
      />
    </div>
  );
}`,
      afterCode: `// ПОСЛЕ: Компонент-фасад. Моментальная отрисовка превью, iframe грузится только при клике
import { useState } from 'react';
import { Play } from 'lucide-react';

export function YoutubeFacade({ videoId, title }: { videoId: string, title?: string }) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) {
    return (
      <div className="aspect-video w-full rounded-xl overflow-hidden shadow-lg bg-black">
        <iframe
          src={\`https://www.youtube.com/embed/\${videoId}?autoplay=1\`}
          title={title || "YouTube video"}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div 
      className="group aspect-video w-full rounded-xl overflow-hidden shadow-md relative cursor-pointer bg-slate-900"
      onClick={() => setIsPlaying(true)}
    >
      {/* Оптимизированная картинка-превью */}
      <img
        src={\`https://img.youtube.com/vi/\${videoId}/hqdefault.jpg\`}
        alt={title || "Превью видео"}
        className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
      {/* Кастомная кнопка запуска по центру */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition-colors duration-200">
        <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
          <Play className="w-8 h-8 fill-current ml-1" />
        </div>
      </div>
    </div>
  );
}`
    }
  ],
  recommendations: [
    {
      title: "Сквозной плавающий CTA-микроконтакт",
      impact: "High",
      difficulty: "Easy",
      description: "На мобильных экранах после пролистывания Hero кнопки «Записаться» пропадают из поля зрения на 10 экранов вперед. Это снижает конверсию подогретых пользователей.",
      solution: "Добавить компактную плавающую кнопку (или фиксированную нижнюю плашку на мобильных) «Записаться» с мягким сиянием (pulse-эффект), активирующуюся при скролле дальше чем 600px. Она не должна отвлекать, но обязана постоянно давать точку мгновенного контакта."
    },
    {
      title: "Замена форматов медиа на WebP/Avif",
      impact: "High",
      difficulty: "Easy",
      description: "Психологический сайт содержит качественные фото Антона, изображения сертификатов и отзывы клиентов. Использование исходных PNG весом по 1-2 МБ критически режет скорость открытия с мобильных.",
      solution: "Сжать все используемые в проекте растровые изображения до modern WebP / Avif форматов. Настроить адаптивные пресеты (srcset) или установить srcset на стороне WordPress API для динамически подгружаемых медиа."
    },
    {
      title: "Анимационная разгрузка (Less is More)",
      impact: "Medium",
      difficulty: "Medium",
      description: "Множество пересекающихся анимаций появления (motion + useInView) создают визуальный хаос и тормозят отрисовку на бюджетных Android устройствах.",
      solution: "Оставить сложные анимации только для Hero и ключевых переходов методов. Для остальных секций применить стандартные, нативные CSS-переходы непрозрачности ('transition-opacity duration-300'), отключая тяжелые 3D трансформы framer-motion на мобильных устройствах."
    }
  ]
};

export const architecturalRefactoringData = {
  improvements: [
    {
      id: "1",
      title: "Унификация стилей & Custom Layout Component",
      benefit: "Убирает дублирование padding, margin, контейнеров и семантическую кашу во всех 16 секциях. Делает дизайн целостным.",
      snippet: `// src/components/SectionLayout.tsx
import { motion } from 'motion/react';
import { useInView } from '@/hooks/useInView';

interface SectionLayoutProps {
  id: string;
  badge?: string;
  title: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
}

export function SectionLayout({ id, badge, title, subtitle, className = "", children }: SectionLayoutProps) {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '-10% 0px' });

  return (
    <section id={id} ref={ref} className={\`py-16 md:py-24 border-b border-slate-100 \${className}\`}>
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-12 max-w-2xl mx-auto"
        >
          {badge && (
            <span className="text-xs font-semibold tracking-wider uppercase text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              {badge}
            </span>
          )}
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mt-3 font-sans">
            {title}
          </h2>
          {subtitle && (
            <p className="text-slate-500 mt-4 text-base md:text-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}`
    },
    {
      id: "2",
      title: "Звено кэширования: Настройка TanStack Query Client в App",
      benefit: "Создает правильный жизненный цикл данных и предотвращает спам API сервера при частой навигации пользователя.",
      snippet: `// src/main.tsx (или App.tsx)
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Отключаем рефетч при фокусе вкладки для статичных постов
      refetchOnReconnect: false,
      staleTime: 1000 * 60 * 15, // Считаем данные свежими 15 минут
      gcTime: 1000 * 60 * 60 * 24, // Храним в кэше 24 часа
      retry: (failureCount, error: any) => {
        // Не перезапрашиваем роуты, которые выдали 404
        if (error?.status === 404) return false;
        return failureCount < 2;
      }
    }
  }
});

// Рендерим:
// <QueryClientProvider client={queryClient}>
//   <App />
// </QueryClientProvider>`
    },
    {
      id: "3",
      title: "Zustand для управления Global Modals & Form-State",
      benefit: "Удаляет дублирование разметки всплывающих окон (Dialog) из секций. Позволяет вызвать форму записи из любой точки сайта одной строчкой кода.",
      snippet: `// src/hooks/useBookingModal.ts
import { create } from 'zustand';

interface BookingModalStore {
  isOpen: boolean;
  sourceSection: string;
  selectedOption: string | null;
  openModal: (source: string, option?: string) => void;
  closeModal: () => void;
}

export const useBookingModal = create<BookingModalStore>((set) => ({
  isOpen: false,
  sourceSection: 'unknown',
  selectedOption: null,
  openModal: (source, option = null) => set({ isOpen: true, sourceSection: source, selectedOption: option }),
  closeModal: () => set({ isOpen: false, selectedOption: null })
}));

// Вызов из любой секции (например, из Reviews или Hero):
// const openBooking = useBookingModal(state => state.openModal);
// <button onClick={() => openBooking('ReviewsSection', 'Diagnostic_Session')}>Записаться</button>`
    }
  ]
};
