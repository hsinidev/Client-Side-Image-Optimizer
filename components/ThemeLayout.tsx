import React, { useState, ReactNode } from 'react';

type ModalType = 'About' | 'Contact' | 'Guide' | 'Privacy' | 'Terms' | 'DMCA' | null;

const NebulaBackground: React.FC = () => {
  return (
    <>
      <style>{`
        body {
          background-color: #000;
        }
        .nebula-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          background: radial-gradient(60% 40% at 50% 50%, #8a2be240 0%, #4b008230 40%, #000000 100%),
                      radial-gradient(40% 60% at 20% 80%, #00ffff30 0%, #0000ff20 50%, #000000 100%),
                      radial-gradient(50% 50% at 80% 20%, #ff00ff30 0%, #8a2be220 50%, #000000 100%);
          animation: moveNebula 30s ease-in-out infinite alternate;
        }
        
        @keyframes moveNebula {
          0% {
            background-position: 0% 50%, 20% 80%, 80% 20%;
            background-size: 150% 150%, 120% 120%, 130% 130%;
          }
          100% {
            background-position: 100% 50%, 0% 20%, 60% 100%;
            background-size: 180% 180%, 140% 140%, 160% 160%;
          }
        }
      `}</style>
      <div className="nebula-bg"></div>
    </>
  );
};

const Modal: React.FC<{ title: string, onClose: () => void, children: ReactNode }> = ({ title, onClose, children }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4">
            <div className="bg-gray-900 border border-purple-500 rounded-lg shadow-2xl max-w-2xl w-full text-white transform transition-all duration-300 scale-95 animate-fade-in-up">
                <div className="flex justify-between items-center p-4 border-b border-gray-700">
                    <h2 className="text-xl font-bold text-purple-400">{title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                <div className="p-6 max-h-[70vh] overflow-y-auto">
                    {children}
                </div>
            </div>
             <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px) scale(0.95); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};


const ThemeLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [activeModal, setActiveModal] = useState<ModalType>(null);
    const navLinks: Exclude<ModalType, null>[] = ['About', 'Contact', 'Guide', 'Privacy', 'Terms', 'DMCA'];

    const getModalContent = (modal: ModalType) => {
        switch (modal) {
            case 'About': return <p>This is a client-side image optimizer built with React and Tailwind CSS. All processing happens in your browser, ensuring your data remains private.</p>;
            case 'Contact': return <p>For inquiries, please contact us at hsini.web@gmail.com or visit doodax.com.</p>;
            case 'Guide': return <p>How to use: 1. Upload a JPG or PNG file. 2. Adjust the quality slider. 3. Select the output format. 4. Click 'Optimize & Download' to save your compressed image.</p>;
            case 'Privacy': return <p>Privacy Policy: We respect your privacy. No images or data are ever sent to our servers. All operations are performed locally on your computer.</p>;
            case 'Terms': return <p>Terms of Service: This tool is provided for free, 'as is', without any warranty. Use it at your own risk. You are responsible for the content you process.</p>;
            case 'DMCA': return <p>DMCA Policy: As a client-side tool, we do not host any content. If you have concerns, please contact the appropriate web host, not us. We are not responsible for user-generated content.</p>;
            default: return null;
        }
    };

    return (
        <div className="relative min-h-screen font-sans text-gray-200 bg-black">
            <NebulaBackground />
            <div className="relative z-10">
                <header className="py-4 px-4 md:px-8 border-b border-gray-800 backdrop-blur-md bg-black/30 sticky top-0">
                    <div className="container mx-auto flex justify-between items-center">
                        <div className="text-2xl font-bold text-white">
                            Image<span className="text-purple-400">Optimizer</span>
                        </div>
                        <nav className="hidden md:flex space-x-6">
                            {navLinks.map(link => (
                                <button key={link} onClick={() => setActiveModal(link)} className="text-gray-300 hover:text-purple-400 transition-colors">{link}</button>
                            ))}
                        </nav>
                        <div className="md:hidden">
                           <select onChange={(e) => setActiveModal(e.target.value as Exclude<ModalType, null>)} className="bg-gray-800 border border-gray-700 text-white rounded p-2">
                                <option>Menu</option>
                                {navLinks.map(link => <option key={link} value={link}>{link}</option>)}
                           </select>
                        </div>
                    </div>
                </header>

                {children}

                <footer className="py-6 mt-16 border-t border-gray-800 bg-black/50">
                    <div className="container mx-auto text-center text-gray-400">
                        <p className="mb-2">
                            Powered by <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="font-bold text-lg" style={{color: '#FFD700'}}>HSINI MOHAMED</a>
                        </p>
                        <p className="text-sm space-x-4">
                            <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400">doodax.com</a>
                            <span>&bull;</span>
                            <a href="mailto:hsini.web@gmail.com" className="hover:text-purple-400">hsini.web@gmail.com</a>
                        </p>
                    </div>
                </footer>
            </div>

            {activeModal && (
                <Modal title={`${activeModal} Information`} onClose={() => setActiveModal(null)}>
                    {getModalContent(activeModal)}
                </Modal>
            )}
        </div>
    );
};

export default ThemeLayout;