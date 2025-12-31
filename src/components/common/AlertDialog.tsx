import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface AlertDialogProps {
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    onConfirm: () => void;
    onCancel: () => void;
    isDanger?: boolean;
}

export const AlertDialog: React.FC<AlertDialogProps> = ({
    isOpen,
    title,
    message,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    onConfirm,
    onCancel,
    isDanger = false,
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div
                className="w-full max-w-sm glass-panel p-6 shadow-2xl animate-enter"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start gap-4 mb-4">
                    <div className="p-2 bg-[#E32E2B]/10 rounded border border-[#E32E2B]/20 text-[#E32E2B]">
                        <AlertTriangle size={24} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold uppercase tracking-widest text-white mb-1">{title}</h2>
                        <p className="text-sm text-[#888] font-data leading-relaxed">{message}</p>
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-[#333]">
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 text-xs uppercase tracking-wider font-bold text-[#888] hover:text-white transition-colors"
                    >
                        {cancelLabel}
                    </button>
                    <button
                        onClick={onConfirm}
                        className={`px-4 py-2 text-xs uppercase tracking-wider font-bold border transition-all shadow-lg
              ${isDanger
                                ? 'bg-[#E32E2B] border-[#E32E2B] text-white hover:bg-red-600'
                                : 'bg-white text-black border-white hover:bg-gray-200'
                            }`}
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
};
