import { UI_TEXT } from '../data/experienceContent';
import type { Language } from '../types/game';

interface ResetConfirmModalProps {
  language: Language;
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ResetConfirmModal({
  language,
  isOpen,
  onCancel,
  onConfirm,
}: ResetConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1B16]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-dialog-title"
    >
      <div className="animate-modal-fade w-full max-w-md rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] p-5 sm:p-6 shadow-xl">
        <h2
          id="reset-dialog-title"
          className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1B16] mb-2"
        >
          {UI_TEXT.resetConfirmTitle[language]}
        </h2>
        <p className="text-sm text-[#5A5247] leading-relaxed mb-5 sm:mb-6">
          {UI_TEXT.resetConfirmBody[language]}
        </p>
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#D8CEBC] bg-[#EDE5D5]/60 text-sm font-medium text-[#1F1B16] hover:bg-[#EDE5D5] transition-colors cursor-pointer text-center"
          >
            {UI_TEXT.cancel[language]}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#A14A3B] text-[#FBF8F2] text-sm font-semibold hover:bg-[#893C2F] transition-colors cursor-pointer text-center"
          >
            {UI_TEXT.resetConfirmAction[language]}
          </button>
        </div>
      </div>
    </div>
  );
}
