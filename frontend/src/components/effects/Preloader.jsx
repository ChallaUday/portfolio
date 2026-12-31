import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
export function Preloader({ initials, enabled }) {
    const [visible, setVisible] = useState(enabled);
    useEffect(() => {
        if (!enabled) {
            setVisible(false);
            return;
        }
        const timer = setTimeout(() => setVisible(false), 950);
        return () => clearTimeout(timer);
    }, [enabled]);
    return (<AnimatePresence>
      {visible && (<motion.div initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg)]" aria-hidden="true">
          <motion.div initial={{ scale: 0.75, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="relative w-24 h-24 rounded-3xl glass-strong flex items-center justify-center accent-glow">
            <span className="font-heading text-3xl font-bold gradient-text tracking-wider">
              {initials || 'YN'}
            </span>
            <motion.div className="absolute inset-0 rounded-3xl border-2 border-[var(--accent)]" initial={{ scale: 0.9, opacity: 0.8 }} animate={{ scale: 1.25, opacity: 0 }} transition={{ duration: 0.9, ease: 'easeOut' }}/>
          </motion.div>
        </motion.div>)}
    </AnimatePresence>);
}
