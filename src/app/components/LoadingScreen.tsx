import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import darshanLogo from '../../images/WhatsApp_Image_2025-11-27_at_2.16.38_PM-removebg-preview.png';

export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#F7F4EE] dark:bg-[#0D1017]"
    >
      <div className="text-center px-6">
        <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-white p-2 shadow-sm flex items-center justify-center overflow-hidden border border-black/10">
          <img
            src={darshanLogo}
            alt="Darshan 360 logo"
            className="w-full h-full object-contain"
          />
        </div>

        <h1 className="text-2xl font-bold text-[#161412] dark:text-[#F5F2EB] mb-1 font-display tracking-tight">
          DARSHAN 360°
        </h1>

        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B43B16] dark:text-[#D99B26] mb-5">
          Uttar Pradesh Travel Support System
        </p>

        <div className="w-36 h-0.5 mx-auto bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-1/2 bg-[#B43B16] dark:bg-[#D99B26]"
          />
        </div>
      </div>
    </motion.div>
  );
}
