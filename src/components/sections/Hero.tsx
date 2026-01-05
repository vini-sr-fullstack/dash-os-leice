'use client';
import Button from '@/components/ui/Button';
import { useI18n } from '@/lib/i18n';
import { useThemeMode } from '@/lib/theme'; // ✅ importa o hook do tema

export default function Hero() {
  const { t } = useI18n();
  const { theme } = useThemeMode(); // ✅ identifica tema atual

  // Define cor e imagem com base no tema
  const isDark = theme === 'dark';
  const bgColor = isDark ? '#161845' : '#21315a';
  const imgSrc = isDark ? '/moon.gif' : '/sun.gif';

  return (
    <section className="relative mt-12">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {t('hero.title')}
            </h1>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              {t('hero.subtitle')}
            </p>
            <div className="mt-6 flex gap-3">
              <Button>{t('cta.learnMore')}</Button>
            </div>
          </div>

          {/* Card visual dinâmico */}
          {/* Card visual dinâmico com largura máxima */}
          <div
            className="rounded-2xl overflow-hidden transition-colors duration-500 mx-auto lg:ml-auto"
            style={{
              backgroundColor: bgColor,
              maxWidth: '400px',     // 🔥 limita a largura máxima
              width: '100%',         // ainda permite ajustar em telas menores
            }}
          >
            <img
              src={imgSrc}
              alt="Hero"
              className="w-full h-56 object-contain rounded-2xl transition-all duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
