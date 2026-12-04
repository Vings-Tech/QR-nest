
import React from 'react';
import {
  Palette,
  Maximize,
  Image as ImageIcon,
  Layout,
  Type,
  ShieldCheck,
  Upload,
  Trash2,
  Sparkles,
  Scan
} from 'lucide-react';

import { QRConfig } from '../types';
import { ERROR_CORRECTION_LEVELS } from '../constants';

interface CustomizerProps {
  config: QRConfig;
  onChange: (updates: Partial<QRConfig>) => void;
}

const Customizer: React.FC<CustomizerProps> = ({
  config,
  onChange,
}) => {

  // Logo Upload
  const handleLogoUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!['image/png', 'image/jpeg'].includes(file.type)) {
      e.target.value = '';
      return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
      if (typeof event.target?.result === 'string') {
        onChange({
          logoUrl: event.target.result,
        });
      }
    };

    reader.readAsDataURL(file);

    // Allow selecting the same file again
    e.target.value = '';
  };

  // Shared Styles
  const labelClasses =
    "flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200";

  const inputBgClasses =
    "bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all";

  const cardClasses =
    "rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white dark:bg-slate-800/30 p-5 transition-all duration-300 hover:border-indigo-400/50 hover:shadow-lg hover:shadow-indigo-500/[0.04]";

  const sectionTitleClasses =
    "text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.16em]";

  // Color Input
  const renderColorInput = (
    label: string,
    value: string,
    key: 'fgColor' | 'bgColor'
  ) => (
    <div className={cardClasses}>
      <span className={`${sectionTitleClasses} block mb-4`}>
        {label}
      </span>

      <div className="flex items-center gap-3">

        <div
          className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-600 shadow-sm"
          style={{ backgroundColor: value }}
        >
          <input
            type="color"
            value={/^#[0-9A-Fa-f]{6}$/.test(value) ? value : '#000000'}
            aria-label={`${label} color picker`}
            onChange={(e) =>
              onChange({ [key]: e.target.value })
            }
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
          <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-black/5" />
        </div>

        <input
          type="text"
          value={value}
          aria-label={`${label} hex color`}
          onChange={(e) =>
            onChange({ [key]: e.target.value })
          }
          className={`min-w-0 flex-1 px-4 py-3 text-sm font-mono font-semibold uppercase tracking-wide dark:text-white ${inputBgClasses}`}
        />

      </div>
    </div>
  );

  return (
    <div className="space-y-8">

      {/* COLORS */}
      <section className="space-y-4">

        <div className="flex items-center justify-between">
          <label className={labelClasses}>
            <Palette
              size={18}
              className="text-indigo-500"
            />
            Colors
          </label>

          <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            Customize appearance
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {renderColorInput(
            'Foreground',
            config.fgColor,
            'fgColor'
          )}

          {renderColorInput(
            'Background',
            config.bgColor,
            'bgColor'
          )}

        </div>
      </section>


      {/* SIZE & ERROR CORRECTION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        {/* QR SIZE */}
        <section className={`${cardClasses} space-y-6`}>

          <div className="flex items-center justify-between">

            <label className={labelClasses}>
              <Maximize
                size={18}
                className="text-indigo-500"
              />
              QR Size
            </label>

            <span className="rounded-lg bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {config.size}px
            </span>

          </div>

          <input
            type="range"
            min="150"
            max="400"
            step="10"
            value={config.size}
            aria-label="QR code size"
            onChange={(e) =>
              onChange({
                size: parseInt(e.target.value, 10),
              })
            }
            className="w-full h-2 appearance-none cursor-pointer rounded-full bg-slate-200 dark:bg-slate-700 accent-indigo-600"
          />

          <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <span>150px</span>
            <span>400px</span>
          </div>

        </section>


        {/* ERROR CORRECTION */}
        <section className={`${cardClasses} space-y-5`}>

          <label className={labelClasses}>
            <Layout
              size={18}
              className="text-indigo-500"
            />
            Error Correction
          </label>

          <select
            value={config.level}
            onChange={(e) =>
              onChange({
                level: e.target.value as QRConfig['level'],
              })
            }
            className={`w-full px-4 py-3.5 text-sm font-medium cursor-pointer dark:text-white ${inputBgClasses}`}
          >
            {ERROR_CORRECTION_LEVELS.map((lvl) => (
              <option
                key={lvl.value}
                value={lvl.value}
              >
                {lvl.label}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck size={14} className="text-emerald-500" />
            Adjust QR code recovery capability.
          </div>

        </section>

      </div>


      {/* CENTER LOGO */}
      <section className="space-y-4">

        <div className="flex items-center justify-between">

          <label className={labelClasses}>
            <ImageIcon
              size={18}
              className="text-indigo-500"
            />
            Center Logo
          </label>

          <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Optional
          </span>

        </div>

        <div className="group relative overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/20 transition-all duration-300 hover:border-indigo-500/60 hover:bg-indigo-50/40 dark:hover:bg-indigo-500/5">

          <label className="flex min-h-[150px] flex-col items-center justify-center gap-3 cursor-pointer p-6">

            {config.logoUrl ? (

              <>
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-slate-200 dark:border-slate-600 bg-white shadow-md">
                  <img
                    src={config.logoUrl}
                    alt="Center logo preview"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="text-center">
                  <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                    Logo uploaded successfully
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Click to replace your image
                  </p>
                </div>
              </>

            ) : (

              <>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 transition-transform duration-300 group-hover:scale-110">
                  <Upload size={22} />
                </div>

                <div className="text-center space-y-1">
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                    Upload your logo
                  </p>

                  <p className="text-xs text-slate-400">
                    PNG or JPG · Click to browse
                  </p>
                </div>
              </>

            )}

            <input
              type="file"
              className="hidden"
              accept="image/png,image/jpeg"
              onChange={handleLogoUpload}
            />

          </label>

        </div>

        {config.logoUrl && (

          <button
            type="button"
            onClick={() =>
              onChange({ logoUrl: undefined })
            }
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
          >
            <Trash2 size={14} />
            Remove logo
          </button>

        )}

      </section>


      {/* FRAME TEXT */}
      <section className="space-y-3">

        <label className={labelClasses}>
          <Type
            size={18}
            className="text-indigo-500"
          />
          Frame Text
        </label>

        <input
          type="text"
          placeholder="Scan Me!"
          value={config.frameText || ''}
          onChange={(e) =>
            onChange({
              frameText: e.target.value,
            })
          }
          className={`w-full px-4 py-3.5 text-sm dark:text-white placeholder-slate-400 ${inputBgClasses}`}
        />

        <p className="text-[11px] text-slate-400 dark:text-slate-500">
          Add a personalized message to your QR code.
        </p>

      </section>


      {/* OUTER PADDING */}
      <section className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white dark:bg-slate-800/30 p-4 transition-all duration-300 hover:border-indigo-400/50">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <Maximize size={19} />
          </div>

          <div>
            <label
              htmlFor="includeMargin"
              className="block cursor-pointer text-sm font-bold text-slate-700 dark:text-slate-200"
            >
              Include Outer Padding
            </label>

            <p className="mt-1 text-[11px] text-slate-400">
              Add breathing space around your QR code.
            </p>
          </div>

        </div>

        <input
          type="checkbox"
          id="includeMargin"
          checked={config.includeMargin}
          onChange={(e) =>
            onChange({
              includeMargin: e.target.checked,
            })
          }
          className="h-5 w-5 shrink-0 cursor-pointer rounded-md border-slate-300 text-indigo-600 accent-indigo-600 focus:ring-2 focus:ring-indigo-500/30"
        />

      </section>


      {/* PRIVACY / QUALITY NOTE */}
      <div className="flex items-start gap-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-500/[0.06] border border-indigo-100 dark:border-indigo-500/10 p-4">

        <Sparkles
          size={17}
          className="mt-0.5 shrink-0 text-indigo-500"
        />

        <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
          Your customization settings update your QR code preview.
          Always test your final QR code with a scanner before sharing.
        </p>

      </div>

    </div>
  );
};

export default Customizer;
