
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Target, Shield, Zap, Globe, Search, BarChart3, Users, ShoppingCart, Lock } from 'lucide-react';

// --- Scenario 1: The Impact Portal (Introduction) ---
export const ImpactPortal = () => {
  const [role, setRole] = useState<'marketer' | 'consumer' | null>(null);

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-200 my-12">
      <div className="bg-stone-900 p-6 text-white flex justify-between items-center">
        <h3 className="font-serif text-2xl">The Impact Portal</h3>
        <div className="text-xs font-mono uppercase tracking-widest text-nobel-gold">Select Your Lens</div>
      </div>
      
      <div className="p-8 md:p-12">
        {!role ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <button 
              onClick={() => setRole('marketer')}
              className="group relative p-8 rounded-xl border-2 border-stone-100 hover:border-nobel-gold transition-all duration-300 text-left hover:shadow-lg"
            >
              <div className="mb-4 p-3 bg-stone-100 w-fit rounded-full group-hover:bg-nobel-gold group-hover:text-white transition-colors">
                <Target size={32} />
              </div>
              <h4 className="text-xl font-bold mb-2">The Marketer</h4>
              <p className="text-stone-500 text-sm">Navigate the algorithmic era seeking 100% addressability and accountability.</p>
            </button>

            <button 
              onClick={() => setRole('consumer')}
              className="group relative p-8 rounded-xl border-2 border-stone-100 hover:border-blue-500 transition-all duration-300 text-left hover:shadow-lg"
            >
              <div className="mb-4 p-3 bg-stone-100 w-fit rounded-full group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <User size={32} />
              </div>
              <h4 className="text-xl font-bold mb-2">The Consumer</h4>
              <p className="text-stone-500 text-sm">Experience a world of micro-moments, hyper-personalization, and zero-click discovery.</p>
            </button>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4 mb-6">
              <button onClick={() => setRole(null)} className="text-sm text-stone-400 hover:text-stone-900 underline">← Back</button>
              <h4 className="text-2xl font-serif font-bold">
                {role === 'marketer' ? 'The Marketer\'s Reality 2025' : 'The Consumer\'s Reality 2025'}
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {role === 'marketer' ? (
                <>
                  <div className="p-4 bg-stone-50 rounded-lg border border-stone-100">
                    <div className="font-bold text-nobel-gold mb-1">Challenge</div>
                    <p className="text-sm">Fragmented attention across walled gardens.</p>
                  </div>
                  <div className="p-4 bg-stone-50 rounded-lg border border-stone-100">
                    <div className="font-bold text-nobel-gold mb-1">Tool</div>
                    <p className="text-sm">Algorithm Planning & GenAI Asset Creation.</p>
                  </div>
                  <div className="p-4 bg-stone-50 rounded-lg border border-stone-100">
                    <div className="font-bold text-nobel-gold mb-1">Goal</div>
                    <p className="text-sm">Drive impact beyond the "noise".</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="font-bold text-blue-600 mb-1">Experience</div>
                    <p className="text-sm">Zero-click searches & anticipatory AI.</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="font-bold text-blue-600 mb-1">Expectation</div>
                    <p className="text-sm">Hyper-relevant content, respecting privacy.</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="font-bold text-blue-600 mb-1">Reality</div>
                    <p className="text-sm">Algorithms curate your entire worldview.</p>
                  </div>
                </>
              )}
            </div>
            <p className="text-stone-600 italic border-l-4 border-stone-200 pl-4">
              "In this expansive world, media is playing a growing role in our lives, fast becoming 100% addressable, 100% shoppable, and 100% accountable."
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

// --- Scenario 2: The AI Sandbox (Part 1) ---
export const AISandbox = () => {
  const [efficiency, setEfficiency] = useState(50);
  const [trust, setTrust] = useState(100);
  const [tools, setTools] = useState<string[]>([]);

  const toggleTool = (tool: string, effChange: number, trustChange: number) => {
    if (tools.includes(tool)) {
      setTools(tools.filter(t => t !== tool));
      setEfficiency(prev => prev - effChange);
      setTrust(prev => Math.min(100, prev - trustChange)); // Trust usually goes back up if you remove the risky thing
    } else {
      setTools([...tools, tool]);
      setEfficiency(prev => Math.min(100, prev + effChange));
      setTrust(prev => Math.max(0, prev + trustChange));
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-stone-900 text-white rounded-2xl shadow-2xl overflow-hidden my-12 border border-stone-700">
      <div className="p-6 border-b border-stone-700 flex justify-between items-center">
        <h3 className="font-serif text-2xl">The AI Sandbox</h3>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-yellow-400" />
            <span>Efficiency: {efficiency}%</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield size={16} className={trust < 50 ? "text-red-500" : "text-green-400"} />
            <span>Consumer Trust: {trust}%</span>
          </div>
        </div>
      </div>

      <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <p className="text-stone-400 text-sm mb-4">Deploy AI tools to your media chain. Watch the trade-offs.</p>
          
          <button 
            onClick={() => toggleTool('gen-content', 30, -20)}
            className={`w-full p-4 rounded-lg border transition-all flex justify-between items-center ${tools.includes('gen-content') ? 'bg-stone-800 border-nobel-gold' : 'border-stone-700 hover:bg-stone-800'}`}
          >
            <span>Automated Content Generation</span>
            {tools.includes('gen-content') && <span className="text-xs text-nobel-gold">ACTIVE</span>}
          </button>

          <button 
            onClick={() => toggleTool('chatbot', 20, -5)}
            className={`w-full p-4 rounded-lg border transition-all flex justify-between items-center ${tools.includes('chatbot') ? 'bg-stone-800 border-nobel-gold' : 'border-stone-700 hover:bg-stone-800'}`}
          >
            <span>AI Customer Service (Klarna Model)</span>
            {tools.includes('chatbot') && <span className="text-xs text-nobel-gold">ACTIVE</span>}
          </button>

          <button 
            onClick={() => toggleTool('disclosure', -5, 25)}
            className={`w-full p-4 rounded-lg border transition-all flex justify-between items-center ${tools.includes('disclosure') ? 'bg-stone-800 border-green-400' : 'border-stone-700 hover:bg-stone-800'}`}
          >
            <span>Transparent AI Disclosure</span>
            {tools.includes('disclosure') && <span className="text-xs text-green-400">ACTIVE</span>}
          </button>
        </div>

        <div className="bg-stone-950 rounded-xl p-6 flex flex-col justify-center items-center relative overflow-hidden">
            {/* Visualization of the balance */}
            <div className="relative w-full h-48 flex items-end justify-center gap-8">
                <div className="w-16 bg-yellow-500/20 rounded-t-lg relative transition-all duration-500" style={{ height: `${efficiency}%` }}>
                    <div className="absolute bottom-0 w-full bg-yellow-400 transition-all duration-500" style={{ height: '100%', opacity: 0.8 }}></div>
                    <div className="absolute -top-8 w-full text-center text-xs font-mono text-yellow-400">SPEED</div>
                </div>
                <div className="w-16 bg-green-500/20 rounded-t-lg relative transition-all duration-500" style={{ height: `${trust}%` }}>
                    <div className={`absolute bottom-0 w-full transition-all duration-500 ${trust < 50 ? 'bg-red-500' : 'bg-green-400'}`} style={{ height: '100%', opacity: 0.8 }}></div>
                    <div className={`absolute -top-8 w-full text-center text-xs font-mono ${trust < 50 ? 'text-red-500' : 'text-green-400'}`}>TRUST</div>
                </div>
            </div>
            <div className="mt-6 text-center text-sm text-stone-400">
                {trust < 60 && tools.includes('gen-content') && !tools.includes('disclosure') ? 
                    "Warning: 84% of consumers want brands to disclose AI usage. Trust is eroding." :
                    "Balance achieved. Efficiency is up, and transparency maintains trust."
                }
            </div>
        </div>
      </div>
    </div>
  );
};

// --- Scenario 3: The Fandom Decoder (Part 2) ---
export const FandomDecoder = () => {
  const [matches, setMatches] = useState<Record<string, string>>({});
  
  const niches = [
    { id: 'costco', label: 'r/Costco Community', type: 'niche' },
    { id: 'onepiece', label: 'One Piece (Netflix)', type: 'fandom' },
    { id: 'xianyu', label: 'Xianyu Literature', type: 'culture' }
  ];

  const strategies = [
    { id: 'retail', label: 'Retail Media Network', match: 'costco' },
    { id: 'collab', label: 'Creator Collab / Resale', match: 'xianyu' },
    { id: 'bundle', label: 'Streaming Bundle Ad', match: 'onepiece' }
  ];

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('strategyId', id);
  };

  const handleDrop = (e: React.DragEvent, nicheId: string) => {
    const strategyId = e.dataTransfer.getData('strategyId');
    setMatches(prev => ({ ...prev, [nicheId]: strategyId }));
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-200 my-12">
      <div className="bg-orange-600 p-6 text-white">
        <h3 className="font-serif text-2xl">The Fandom Decoder</h3>
        <p className="text-orange-100 text-sm">Match the niche interest to the correct media strategy.</p>
      </div>

      <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h4 className="font-bold text-stone-400 uppercase tracking-widest text-xs mb-4">Niche Communities</h4>
          {niches.map(niche => {
             const matchedStrategy = strategies.find(s => s.id === matches[niche.id]);
             const isCorrect = matchedStrategy?.match === niche.id;

             return (
              <div 
                key={niche.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(e, niche.id)}
                className={`p-4 rounded-lg border-2 border-dashed transition-all ${matches[niche.id] ? (isCorrect ? 'border-green-500 bg-green-50' : 'border-red-300 bg-red-50') : 'border-stone-300 bg-stone-50'}`}
              >
                <div className="font-bold text-stone-800">{niche.label}</div>
                {matches[niche.id] ? (
                    <div className={`mt-2 text-sm font-medium ${isCorrect ? 'text-green-700' : 'text-red-600'}`}>
                        {isCorrect ? '✓ ' : '✗ '} {matchedStrategy?.label}
                    </div>
                ) : (
                    <div className="mt-2 text-xs text-stone-400">Drop strategy here</div>
                )}
              </div>
            );
          })}
        </div>

        <div className="space-y-4">
          <h4 className="font-bold text-stone-400 uppercase tracking-widest text-xs mb-4">Media Strategies (Drag Me)</h4>
          {strategies.map(strategy => (
            <div 
              key={strategy.id}
              draggable
              onDragStart={(e) => handleDragStart(e, strategy.id)}
              className="p-4 rounded-lg bg-white border border-stone-200 shadow-sm cursor-grab active:cursor-grabbing hover:border-orange-400 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-2">
                <Users size={16} className="text-orange-500" />
                <span className="font-medium">{strategy.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Scenario 4: The Quality Auditor (Part 3) ---
export const QualityAuditor = () => {
    const [audited, setAudited] = useState<string[]>([]);
    
    const sites = [
        { id: 'site1', name: 'Premium News Publisher', type: 'good', c02: 'Low', attention: 'High' },
        { id: 'site2', name: 'MFA Clickbait Farm', type: 'bad', c02: 'High', attention: 'Low' },
        { id: 'site3', name: 'Retail Media Network', type: 'good', c02: 'Med', attention: 'High' },
    ];

    const audit = (id: string) => {
        if (!audited.includes(id)) setAudited([...audited, id]);
    };

    return (
        <div className="w-full max-w-4xl mx-auto bg-stone-100 rounded-2xl shadow-inner overflow-hidden border border-stone-200 my-12 p-8">
            <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-stone-900 text-white rounded-full"><Search size={24} /></div>
                <div>
                    <h3 className="font-serif text-2xl text-stone-900">The Quality Auditor</h3>
                    <p className="text-stone-500 text-sm">Identify high-quality inventory. Avoid MFA (Made-for-Advertising) waste.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {sites.map(site => {
                    const isAudited = audited.includes(site.id);
                    return (
                        <div 
                            key={site.id} 
                            onClick={() => audit(site.id)}
                            className={`relative p-6 rounded-xl bg-white border-2 transition-all cursor-pointer ${isAudited ? (site.type === 'good' ? 'border-green-500' : 'border-red-500 opacity-50') : 'border-white hover:border-stone-300 shadow-sm'}`}
                        >
                            <div className="font-bold text-lg mb-2">{site.name}</div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-stone-500">Attention</span>
                                    <span className="font-mono">{isAudited ? site.attention : '???'}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-stone-500">Carbon</span>
                                    <span className="font-mono">{isAudited ? site.c02 : '???'}</span>
                                </div>
                            </div>
                            {isAudited && (
                                <div className={`absolute top-2 right-2 px-2 py-1 text-xs font-bold rounded ${site.type === 'good' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {site.type === 'good' ? 'APPROVED' : 'BLOCKED'}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

// --- Scenario 5: Global Regulation Chessboard (Part 4) ---
export const GlobalChessboard = () => {
    const [region, setRegion] = useState('EU');

    const regions: Record<string, { title: string, desc: string, strategy: string }> = {
        'EU': { 
            title: 'European Union', 
            desc: 'Strict privacy (GDPR), DMA regulations. Apple Intelligence features delayed.', 
            strategy: 'Focus on contextual targeting & first-party data compliance.' 
        },
        'US': { 
            title: 'United States', 
            desc: 'Market driven, high fragmentation. TikTok potential ban looming.', 
            strategy: 'Diversify mix across platforms, leverage retail media data.' 
        },
        'JP': { 
            title: 'Japan', 
            desc: 'Opening of third-party app stores. High mobile penetration.', 
            strategy: 'Explore alternative app distribution & direct consumer relationships.' 
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto bg-stone-900 text-white rounded-2xl shadow-2xl overflow-hidden my-12 border border-stone-700">
             <div className="p-6 border-b border-stone-700 flex justify-between items-center">
                <h3 className="font-serif text-2xl">Global Regulation Chessboard</h3>
                <Globe className="text-stone-500" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-4 border-r border-stone-700 bg-stone-950">
                    {Object.keys(regions).map(r => (
                        <button 
                            key={r}
                            onClick={() => setRegion(r)}
                            className={`w-full text-left p-4 border-b border-stone-800 hover:bg-stone-900 transition-colors ${region === r ? 'bg-stone-800 text-nobel-gold border-l-4 border-l-nobel-gold' : 'text-stone-400'}`}
                        >
                            {regions[r].title}
                        </button>
                    ))}
                </div>
                <div className="md:col-span-8 p-8">
                    <motion.div
                        key={region}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h4 className="text-3xl font-serif mb-4">{regions[region].title}</h4>
                        <div className="mb-6">
                            <div className="text-xs uppercase tracking-widest text-stone-500 mb-2">Regulatory Landscape</div>
                            <p className="text-lg leading-relaxed">{regions[region].desc}</p>
                        </div>
                        <div className="p-4 bg-stone-800 rounded-lg border border-stone-600">
                            <div className="text-xs uppercase tracking-widest text-nobel-gold mb-2 flex items-center gap-2">
                                <Lock size={12} /> Recommended Strategy
                            </div>
                            <p className="font-medium">{regions[region].strategy}</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};
