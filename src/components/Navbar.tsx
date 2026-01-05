'use client';
import Button from '@/components/ui/Button';
import { useI18n } from '@/lib/i18n';
import { useThemeMode } from '@/lib/theme';

export default function Navbar() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggle } = useThemeMode();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 nav-gradient backdrop-blur-xl shadow-lg py-4">
      <div className="mx-auto max-w-7xl px-4 flex items-center justify-between">
        {/* <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-white/20" />
          <span className="font-extrabold text-xl text-white">Hello!</span>
        </div> */}

        <div className="flex items-center gap-3">
          <div className="flex gap-2 text-2xl cursor-pointer select-none">
            <button
              onClick={() => setLang('pt')}
              className={lang === 'pt' ? 'opacity-100' : 'opacity-60 hover:opacity-100'}
            >
              🇧🇷
            </button>
            <button
              onClick={() => setLang('en')}
              className={lang === 'en' ? 'opacity-100' : 'opacity-60 hover:opacity-100'}
            >
              🇺🇸
            </button>
            <button
              onClick={() => setLang('es')}
              className={lang === 'es' ? 'opacity-100' : 'opacity-60 hover:opacity-100'}
            >
              🇪🇸
            </button>
          </div>
          <Button
            onClick={toggle}
            className="bg-white/20 text-white hover:bg-white/30 border border-white/10"
          >
            {theme !== 'dark'
              ? '☀️ ' 
              : '🌙 ' }
          </Button>
          <a
            href="#"
            className="text-sm font-medium underline text-white/90 hover:text-white"
          >
            {t('nav.docs')}
          </a>
        </div>
      </div>
    </nav>
  );
}
