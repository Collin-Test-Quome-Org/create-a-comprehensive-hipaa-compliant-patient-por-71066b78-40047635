import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export function Home() {
  return (
    <div className="min-h-screen bg-white">
      <div style={{backgroundImage: "url('/branding/assets/hero-0.png')"}} className="bg-cover bg-center h-96 relative">
        <div className="bg-black bg-opacity-50 h-full flex flex-col items-center justify-center text-center">
          <motion.h1
            className="text-white text-5xl font-bold mb-6 drop-shadow-lg"
            style={{ fontFamily: 'Nunito, sans-serif', letterSpacing: '-0.01em' }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Welcome to SecureBridge
          </motion.h1>
          <motion.p
            className="text-slate-100 text-lg font-semibold mb-8 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            The modern, secure way for healthcare professionals and patients to connect. Trust, privacy, and clarity—all under one roof.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex gap-4 justify-center"
          >
            <Button asChild size="lg" className="bg-blue-600 text-white font-bold px-8 py-3 text-lg shadow-lg hover:bg-blue-700" id="cta-signup">
              <a href="/signup">Get Started</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-blue-600 text-blue-700 font-bold px-8 py-3 text-lg hover:bg-blue-50" id="cta-features">
              <a href="/features">See Features</a>
            </Button>
          </motion.div>
        </div>
      </div>
      <section className="max-w-5xl mx-auto px-5 py-16 flex flex-col md:flex-row gap-12">
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-bold mb-4 text-blue-800" style={{ fontFamily: 'Nunito, sans-serif' }}>Why SecureBridge?</h2>
          <ul className="space-y-3 text-lg text-slate-700">
            <li>🔒 <span className="font-bold">Privacy-first:</span> Data stays protected and confidential.</li>
            <li>🩺 <span className="font-bold">Built for Healthcare:</span> Designed for both providers and patients.</li>
            <li>⚡ <span className="font-bold">Fast & Reliable:</span> Immediate, seamless communication—no friction.</li>
            <li>🤝 <span className="font-bold">Trustworthy:</span> Backed by cutting-edge security and a user-friendly experience.</li>
          </ul>
        </motion.div>
        <motion.div
          className="flex-1 flex flex-col items-center justify-center"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <img src="/branding/assets/logo-2.png" className="h-40 w-40 mb-6" />
          <p className="text-slate-500 font-semibold text-center">"We believe healthcare connections should be as secure as your most important secrets."<br /><span className="text-blue-700 font-bold">— SecureBridge Team</span></p>
        </motion.div>
      </section>
    </div>
  );
}
