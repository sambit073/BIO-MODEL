const { useState, useEffect, useRef, useMemo, useCallback } = React;
const { motion, AnimatePresence } = window.Motion;
const { createPortal } = ReactDOM;

// --- Icons ---
const Cpu = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>;
const Memory = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4Z"></path><path d="M2 8h2"></path><path d="M2 12h2"></path><path d="M2 16h2"></path><path d="M20 8h2"></path><path d="M20 12h2"></path><path d="M20 16h2"></path></svg>;
const Zap = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>;
const Activity = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>;
const AlertTriangle = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>;
const RotateCcw = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>;
const RefreshCw = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>;
const LayoutDashboard = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>;
const Presentation = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/></svg>;
const Users = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const Expand = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>;
const Minimize = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>;
const Menu = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>;
const X = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;

// --- Helper Functions ---
const interpolateColor = (color1, color2, factor) => {
    let result = color1.slice();
    for (let i = 0; i < 3; i++) {
        result[i] = Math.round(result[i] + factor * (color2[i] - color1[i]));
    }
    return `rgb(${result.join(",")})`;
};

// Colors: Cool Blue (0, 180, 255) to High-intensity Orange/Red (255, 60, 0)
const colorStart = [0, 180, 255];
const colorEnd = [255, 60, 0];

// --- Subcomponents ---

const ConventionalSimulation = ({ workload, setWorkload, throttled, setThrottled }) => {
    // Permanent thermal throttling logic
    useEffect(() => {
        if (workload > 80 && !throttled) {
            setThrottled(true);
        }
    }, [workload, throttled, setThrottled]);

    const isCongested = throttled || workload > 80;

    // Calculate heat color based on workload OR throttled state
    const effectiveWorkload = throttled ? Math.max(workload, 95) : workload;
    const heatColor = interpolateColor(colorStart, colorEnd, effectiveWorkload / 100);
    const glowOpacity = 0.2 + (effectiveWorkload / 100) * 0.6;

    const [isCooling, setIsCooling] = useState(false);

    const resetSystem = () => {
        setIsCooling(true);
        setTimeout(() => {
            setWorkload(0);
            setThrottled(false);
            setIsCooling(false);
        }, 800);
    };

    // Render idle data packets
    const packetCount = 3 + Math.floor((workload / 100) * 12);
    const packets = Array.from({ length: 15 });

    return (
        <div className="glass-panel p-6 flex flex-col relative overflow-hidden h-full flex-1">
            <div className="flex justify-between items-center mb-6 z-10">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-blue-400" />
                    Von Neumann
                    <span className="text-xs font-normal text-slate-400 bg-white/5 px-2 py-1 rounded-full border border-white/10">Conventional</span>
                </h2>
                <div className="text-right">
                    <p className="text-sm text-slate-400">Workload</p>
                    <p className="font-mono font-bold text-lg" style={{ color: heatColor }}>{workload}%</p>
                </div>
            </div>

            {/* Slider */}
            <div className="mb-10 z-10">
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={workload}
                    onChange={(e) => setWorkload(Math.max(10, parseInt(e.target.value)))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer outline-none"
                    style={{
                        background: `linear-gradient(to right, rgb(${colorStart.join(',')}) 0%, ${heatColor} ${workload}%, #1e293b ${workload}%)`
                    }}
                />
            </div>

            {/* Simulation Canvas */}
            <div className="flex-1 w-full mx-auto max-w-sm flex items-center justify-between relative mt-4">
                {/* Background Heat Glow */}
                <motion.div
                    className="absolute inset-0 rounded-full blur-3xl pointer-events-none"
                    animate={{ backgroundColor: heatColor, opacity: glowOpacity, scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                />

                {/* CPU Block */}
                <motion.div
                    className="w-24 h-24 rounded-xl border relative flex flex-col items-center justify-center bg-zinc-900/80 backdrop-blur-md z-10"
                    style={{ borderColor: heatColor, boxShadow: `0 0 20px ${heatColor}40` }}
                >
                    <Cpu className="w-8 h-8 mb-1" style={{ color: heatColor }} />
                    <span className="text-xs font-mono font-bold text-slate-300">CPU</span>

                    {/* Ghost power indicator */}
                    <div className="absolute -bottom-6 w-full text-center">
                        <span className="text-[10px] uppercase font-bold tracking-wider" style={{ color: heatColor }}>
                            Heat Leak
                        </span>
                    </div>
                </motion.div>

                {/* Bus Path */}
                <div className="absolute left-24 right-24 h-4 top-1/2 -translate-y-1/2 overflow-hidden bg-black/40 border-y border-white/5 flex items-center">
                    {/* Active Packets on Bus */}
                    <AnimatePresence>
                        {packets.map((_, i) => (
                            i < packetCount && (
                                <motion.div
                                    key={i}
                                    className="h-1.5 w-3 rounded-full absolute"
                                    style={{ backgroundColor: heatColor, left: isCongested ? '50%' : '0%' }}
                                    initial={{ x: isCongested ? (Math.random() * 40 - 20) : -20, opacity: 0 }}
                                    animate={isCongested ? {
                                        x: (Math.random() * 60 - 30),
                                        y: (Math.random() * 4 - 2),
                                        opacity: [0.5, 1, 0.5]
                                    } : {
                                        x: 300,
                                        opacity: [0, 1, 1, 0]
                                    }}
                                    transition={isCongested ? {
                                        repeat: Infinity,
                                        duration: 0.5 + Math.random() * 0.5,
                                    } : {
                                        repeat: Infinity,
                                        duration: 0.8 + Math.random() * 1.5,
                                        delay: i * 0.15,
                                        ease: "linear"
                                    }}
                                />
                            )
                        ))}
                    </AnimatePresence>
                </div>

                {/* Memory Block */}
                <div className="w-24 h-24 rounded-xl border border-slate-700/50 relative flex flex-col items-center justify-center bg-zinc-900/80 backdrop-blur-md z-10 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                    <Memory className="w-8 h-8 mb-1 text-slate-400" />
                    <span className="text-xs font-mono font-bold text-slate-300">RAM</span>
                </div>
            </div>

            {/* Reset System Button */}
            <div className={`mt-6 flex justify-center z-30 relative transition-all duration-500 ${throttled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}>
                <button
                    onClick={resetSystem}
                    disabled={!throttled || isCooling}
                    className="flex items-center justify-center min-w-[150px] gap-2 px-5 py-2.5 rounded-full border border-blue-500/40 bg-blue-950/30 text-blue-300 hover:text-white hover:bg-blue-900/50 hover:border-blue-400 backdrop-blur-md transition-all uppercase tracking-widest text-xs font-bold shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                >
                    {isCooling ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-blue-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                            Systems Cooled
                        </>
                    ) : (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
                            Cool Down
                        </>
                    )}
                </button>
            </div>

            {/* Congestion Overlay */}
            <AnimatePresence>
                {isCongested && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute inset-0 bg-red-950/30 backdrop-blur-[2px] z-20 flex items-center justify-center"
                    >
                        <motion.div
                            className="bg-zinc-900/90 border border-red-500/30 rounded-lg p-4 flex items-center gap-3 shadow-2xl shadow-red-900/20"
                            animate={{ y: [0, -5, 0] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                        >
                            <AlertTriangle className="w-6 h-6 text-red-500" />
                            <div>
                                <h3 className="font-bold text-red-400 leading-tight">Von Neumann Bottleneck</h3>
                                <p className="text-xs text-red-300">Data bus overloaded. Energy wasted as heat.</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Node Action Portal
const NodeActionPortal = ({ neuron, containerRef, triggerSpike, offlineNeurons, setOfflineNeurons, setSelectedNeuron }) => {
    const [pos, setPos] = useState(null);
    const menuRef = useRef(null);

    const updatePosition = useCallback(() => {
        if (!containerRef.current || !neuron) return;
        const rect = containerRef.current.getBoundingClientRect();
        
        // Calculate center anchor point mathematically mapped from CSS relative percentage logic
        const x = rect.left + (rect.width * (neuron.x / 100)) + window.scrollX;
        const y = rect.top + (rect.height * (neuron.y / 100)) + window.scrollY;
        
        // Flip orientation if clipped at top of viewport
        const flipTop = (rect.top + (rect.height * (neuron.y / 100))) < 120;
        
        setPos({ x, y, flipTop });
    }, [neuron, containerRef]);

    useEffect(() => {
        updatePosition();
        if (!containerRef.current) return;
        
        const observer = new ResizeObserver(() => requestAnimationFrame(updatePosition));
        observer.observe(containerRef.current);
        window.addEventListener('scroll', updatePosition);
        window.addEventListener('resize', updatePosition);
        
        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', updatePosition);
            window.removeEventListener('resize', updatePosition);
        };
    }, [updatePosition, containerRef]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setSelectedNeuron(null);
            }
        };
        const timer = setTimeout(() => document.addEventListener("mousedown", handleClickOutside), 10);
        return () => {
            clearTimeout(timer);
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [setSelectedNeuron]);

    if (!pos || !neuron) return null;

    return createPortal(
        <div 
            ref={menuRef}
            className="absolute z-[9999] pointer-events-auto"
            style={{ 
                left: pos.x, 
                top: pos.y, 
                // Position popup either 16px above or below the node dot avoiding collision
                transform: `translateX(-50%) ${pos.flipTop ? 'translateY(16px)' : 'translateY(calc(-100% - 16px))'}`
            }}
        >
            <AnimatePresence mode="wait">
                <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="bg-black/85 backdrop-blur-xl border border-emerald-500/20 rounded-xl p-2 flex items-center gap-2 shadow-[0_10px_30px_rgba(0,0,0,0.9)] relative"
                >
                    <button
                        onClick={(e) => { e.stopPropagation(); triggerSpike(neuron.id); setSelectedNeuron(null); }}
                        className="flex flex-col items-center justify-center min-w-[56px] min-h-[56px] rounded-lg bg-emerald-950/40 text-emerald-400 hover:bg-emerald-900/80 transition-colors border border-transparent hover:border-emerald-500/30"
                    >
                        <Zap className="w-5 h-5 mb-1" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Spike</span>
                    </button>

                    <div className="w-px h-12 bg-white/10 mx-1 shrink-0"></div>

                    {offlineNeurons.includes(neuron.id) ? (
                        <button
                            onClick={(e) => { e.stopPropagation(); setOfflineNeurons(prev => prev.filter(id => id !== neuron.id)); setSelectedNeuron(null); }}
                            className="flex flex-col items-center justify-center min-w-[56px] min-h-[56px] rounded-lg bg-blue-950/40 text-blue-400 hover:bg-blue-900/80 transition-colors border border-transparent hover:border-blue-500/30"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" className="mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
                            <span className="text-[10px] font-bold uppercase tracking-wider">Repair</span>
                        </button>
                    ) : (
                        <button
                            onClick={(e) => { e.stopPropagation(); setOfflineNeurons(prev => [...prev, neuron.id]); setSelectedNeuron(null); }}
                            className="flex flex-col items-center justify-center min-w-[56px] min-h-[56px] rounded-lg bg-red-950/40 text-red-500 hover:bg-red-900/80 transition-colors border border-transparent hover:border-red-500/30"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" className="mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                            <span className="text-[10px] font-bold uppercase tracking-wider">Disable</span>
                        </button>
                    )}

                    <div className={`w-0 h-0 border-l-[8px] border-r-[8px] border-l-transparent border-r-transparent absolute left-1/2 -translate-x-1/2 ${pos.flipTop ? 'border-b-[10px] border-b-emerald-500/20 -top-[9px]' : 'border-t-[10px] border-t-emerald-500/20 -bottom-[9px]'}`}></div>
                </motion.div>
            </AnimatePresence>
        </div>,
        document.body
    );
};

// Mesh Generator featuring BFS continuous path validation
const generateMesh = () => {
    let isValid = false;
    let neurons = [];
    let synapses = [];
    let attempts = 0;

    while (!isValid && attempts < 100) {
        attempts++;
        neurons = [];
        synapses = [];
        const numNodes = Math.floor(Math.random() * 6) + 15; // 15 to 20 nodes
        const meshId = Math.random().toString(36).substring(7); // Used to mount new Framer loops

        // Input Layer (Explicitly 3 nodes on the Left Frame to ensure distributed firing)
        for (let i = 0; i < 3; i++) {
            neurons.push({ id: `n${i}_${meshId}`, x: 5 + Math.random() * 5, y: 15 + Math.random() * 70, isInput: true });
        }

        // Output Node (Right Frame)
        neurons.push({ id: `n3_${meshId}`, x: 90 + Math.random() * 5, y: 40 + Math.random() * 20 });

        // Middle scatter plot
        for (let i = 4; i < numNodes; i++) {
            neurons.push({ id: `n${i}_${meshId}`, x: 18 + Math.random() * 64, y: 5 + Math.random() * 90 });
        }

        const maxDist = 38;
        for (let i = 0; i < neurons.length; i++) {
            for (let j = i + 1; j < neurons.length; j++) {
                const dx = neurons[i].x - neurons[j].x;
                const dy = neurons[i].y - neurons[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < maxDist) {
                    synapses.push({ id: `s_${i}_${j}_${meshId}`, source: neurons[i], target: neurons[j], dist });
                }
            }
        }

        // Validate complete path from Input to Output via BFS
        const adj = {};
        neurons.forEach(n => adj[n.id] = []);
        synapses.forEach(s => {
            adj[s.source.id].push(s.target.id);
            adj[s.target.id].push(s.source.id);
        });

        // Connectivity Check: Every node must have at least 2 connections to avoid dead-ends
        let allNodesConnected = true;
        for (const n of neurons) {
            if (adj[n.id].length < 2) {
                allNodesConnected = false;
                break;
            }
        }

        if (!allNodesConnected) continue;

        const visited = new Set();
        const queue = [neurons[0].id, neurons[1].id, neurons[2].id]; // Check if *any* input node connects to output
        let found = false;

        while (queue.length > 0) {
            const curr = queue.shift();
            if (curr === neurons[3].id) { // The output node
                found = true;
                break;
            }
            if (!visited.has(curr)) {
                visited.add(curr);
                adj[curr].forEach(neighbor => {
                    if (!visited.has(neighbor)) queue.push(neighbor);
                });
            }
        }
        if (found) isValid = true;
    }
    return { neurons, synapses };
};

const NeuromorphicSimulation = ({ spikes, setSpikes, setAvgSynapseStrength }) => {
    const [activeNeurons, setActiveNeurons] = useState([]);
    const [activePulses, setActivePulses] = useState([]);
    const [autoSpike, setAutoSpike] = useState(false);
    const [stimulus, setStimulus] = useState(50);
    const [synapseStrength, setSynapseStrength] = useState({});
    const [offlineNeurons, setOfflineNeurons] = useState([]);
    const [selectedNeuron, setSelectedNeuron] = useState(null);

    // Safety cleanup for propagation intervals
    const activeIntervals = useRef([]);
    const containerRef = useRef(null);

    useEffect(() => {
        return () => {
            activeIntervals.current.forEach(clearInterval);
        };
    }, []);

    // Mesh layout
    const [{ neurons, synapses }, setMeshData] = useState(() => generateMesh());

    const triggerSpike = useCallback((targetId = null) => {
        let startId = targetId;

        // Pick target neuron explicitly, else default to randomized layer mapping across ANY active node
        if (startId === null) {
            const validNodes = neurons.filter(n => !offlineNeurons.includes(n.id));
            if (validNodes.length > 0) {
                startId = validNodes[Math.floor(Math.random() * validNodes.length)].id;
            } else {
                startId = neurons[0].id; // Fallback
            }
        }

        // If implicitly starting from offline (bad reroll), re-roll. Skip if manual click (targetId !== null)
        if (offlineNeurons.includes(startId) && targetId === null) {
            const available = neurons.map(n => n.id).filter(id => !offlineNeurons.includes(id));
            if (available.length === 0) return;
            startId = available[Math.floor(Math.random() * available.length)];
        }

        setSpikes(prev => prev + 1);

        // Propagate spike
        let currentActive = [startId];
        setActiveNeurons(currentActive);

        // Simple breadth-first wave for visual effect
        let distance = 0;
        const interval = setInterval(() => {
            distance += 15;
            let newlyActive = [];
            let newPulses = [];
            let strengthenedSynapses = {};

            synapses.forEach(syn => {
                // Ignore offline paths
                if (offlineNeurons.includes(syn.source.id) || offlineNeurons.includes(syn.target.id)) return;

                if (currentActive.includes(syn.source.id) && !currentActive.includes(syn.target.id)) {
                    newlyActive.push(syn.target.id);
                    newPulses.push({ id: Math.random().toString(), from: syn.source, to: syn.target, variance: (Math.random() * 0.1 - 0.05) });
                    strengthenedSynapses[syn.id] = true;
                }
                if (currentActive.includes(syn.target.id) && !currentActive.includes(syn.source.id)) {
                    newlyActive.push(syn.source.id);
                    newPulses.push({ id: Math.random().toString(), from: syn.target, to: syn.source, variance: (Math.random() * 0.1 - 0.05) });
                    strengthenedSynapses[syn.id] = true;
                }
            });

            if (Object.keys(strengthenedSynapses).length > 0) {
                setSynapseStrength(prev => {
                    const next = { ...prev };
                    for (const key in strengthenedSynapses) {
                        next[key] = Math.min((next[key] || 0) + 1, 20); // Cap at 20 max strength
                    }
                    return next;
                });
            }

            if (newlyActive.length === 0 || distance > 100) {
                clearInterval(interval);
                setTimeout(() => { setActiveNeurons([]); setActivePulses([]); }, 400); // Cool down
            } else {
                currentActive = [...currentActive, ...newlyActive];
                setActiveNeurons(currentActive);
                setActivePulses(prev => [...prev, ...newPulses]);
            }
        }, 100);
        activeIntervals.current.push(interval);
    }, [neurons, synapses, setSpikes, offlineNeurons]);

    // Calculate and share average synapse strength
    useEffect(() => {
        const values = Object.values(synapseStrength);
        const avg = values.length > 0 ? values.reduce((a, b) => a + b, 0) / synapses.length : 0;
        if (setAvgSynapseStrength) setAvgSynapseStrength(avg);
    }, [synapseStrength, synapses.length, setAvgSynapseStrength]);

    const handleReloadMesh = () => {
        setMeshData(generateMesh());
        setSynapseStrength({});
        setOfflineNeurons([]);
        setActiveNeurons([]);
        setActivePulses([]);
        setSelectedNeuron(null);
    };

    const resetSynapses = () => {
        setSynapseStrength({});
        setOfflineNeurons([]);
    };

    // Auto-Spike Effect
    useEffect(() => {
        if (!autoSpike) return;

        // Stimulus controls frequency: 0 = slow (2000ms), 100 = fast (200ms)
        const intervalMs = Math.max(200, 2000 - (stimulus * 18));
        const timer = setInterval(() => triggerSpike(), intervalMs);

        return () => clearInterval(timer);
    }, [autoSpike, stimulus, triggerSpike]);

    return (
        <div className="glass-panel p-6 flex flex-col relative h-full flex-1">
            <div className="flex justify-between items-start mb-6 z-10 gap-4">
                <h2 className="text-xl font-semibold flex items-center flex-wrap gap-2">
                    <Activity className="w-5 h-5 text-emerald-400" />
                    <span>Spiking Neural Network</span>
                    <span className="text-xs font-normal text-slate-400 bg-white/5 px-2 py-1 rounded-full border border-white/10 hidden sm:inline-block">Neuromorphic</span>
                </h2>
                <div className="text-right flex items-center gap-3 shrink-0 flex-wrap justify-end">
                    <button
                        onClick={resetSynapses}
                        className="p-2 rounded-lg bg-emerald-950/20 hover:bg-emerald-900/40 text-emerald-500/80 hover:text-emerald-300 transition-colors border border-emerald-500/10 hover:border-emerald-500/30 flex items-center justify-center min-w-[44px] min-h-[44px]"
                        title="Reset Synapses"
                    >
                        <RotateCcw className="w-[18px] h-[18px]" />
                    </button>
                    <button
                        onClick={handleReloadMesh}
                        className="p-2 mr-3 rounded-lg bg-blue-950/20 hover:bg-blue-900/40 text-blue-500/80 hover:text-blue-300 transition-colors border border-blue-500/10 hover:border-blue-500/30 flex items-center justify-center min-w-[44px] min-h-[44px] shadow-sm"
                        title="Reload Mesh Generator"
                    >
                        <RefreshCw className="w-[18px] h-[18px]" />
                    </button>
                    <div className="flex flex-col items-end">
                        <p className="text-sm text-slate-400">Total Spikes</p>
                        <p className="font-mono font-bold text-lg text-emerald-400 leading-tight">{spikes}</p>
                    </div>
                </div>
            </div>

            {/* Mesh Canvas */}
            <div
                className="flex-1 w-full m-auto rounded-xl bg-black/40 border border-emerald-900/30 relative flex items-center justify-center cursor-crosshair overflow-hidden"
                onClick={() => setSelectedNeuron(null)}
            >
                {/* Cold background */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,30,20,0.5)_0%,rgba(0,5,5,1)_100%)] pointer-events-none" />

                <svg ref={containerRef} className="absolute inset-x-0 w-full h-full p-4 overflow-visible" style={{ padding: '2rem' }}>
                    <defs>
                        <filter id="glow-snn" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                        <radialGradient id="neuron-gradient" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#34d399" />
                            <stop offset="100%" stopColor="#064e3b" />
                        </radialGradient>
                    </defs>

                    {/* Synapses */}
                    {synapses.map(syn => {
                        const isOffline = offlineNeurons.includes(syn.source.id) || offlineNeurons.includes(syn.target.id);
                        const isActive = !isOffline && activeNeurons.includes(syn.source.id) && activeNeurons.includes(syn.target.id);
                        const strength = synapseStrength[syn.id] || 0;
                        const strokeW = isOffline ? 1 : (isActive ? 2 : 1 + Math.min(4, strength * 0.2)); // Scale up to 5px
                        const opacity = isOffline ? 0.05 : (isActive ? 1 : Math.min(1, 0.2 + (strength * 0.05)));

                        return (
                            <motion.line
                                key={syn.id}
                                x1={`${syn.source.x}%`}
                                y1={`${syn.source.y}%`}
                                x2={`${syn.target.x}%`}
                                y2={`${syn.target.y}%`}
                                stroke={isActive ? "#34d399" : (isOffline ? "#111" : "#022c22")}
                                strokeWidth={strokeW}
                                className="transition-all duration-300 pointer-events-none"
                                filter={(isActive || strength > 5) && !isOffline ? "url(#glow-snn)" : ""}
                                initial={{ pathLength: 1, opacity: 0.3 }}
                                animate={{ opacity }}
                                style={{ willChange: 'filter, stroke-width, opacity' }}
                            />
                        );
                    })}

                    {/* Traveling Pulses */}
                    {activePulses.map(pulse => {
                        const isOffline = offlineNeurons.includes(pulse.from.id) || offlineNeurons.includes(pulse.to.id);
                        if (isOffline) return null;
                        return (
                            <motion.circle
                                key={pulse.id}
                                fill="#fff"
                                filter="url(#glow-snn)"
                                initial={{ cx: `${pulse.from.x}%`, cy: `${pulse.from.y}%`, opacity: 0, r: 2 }}
                                animate={{
                                    cx: `${pulse.to.x}%`,
                                    cy: `${pulse.to.y}%`,
                                    opacity: [0, 1, 0.5, 0],
                                    r: [2, 5, 4, 1]
                                }}
                                transition={{ duration: 0.5 + (pulse.variance || 0), ease: "easeOut" }}
                                style={{ willChange: 'cx, cy, opacity, r' }}
                            />
                        );
                    })}

                    {/* Neurons */}
                    {neurons.map(neuron => {
                        const isOffline = offlineNeurons.includes(neuron.id);
                        const isActive = activeNeurons.includes(neuron.id);
                        const isSelected = selectedNeuron?.id === neuron.id;

                        return (
                            <motion.circle
                                key={neuron.id}
                                cx={`${neuron.x}%`}
                                cy={`${neuron.y}%`}
                                r={isActive ? 7 : (isOffline ? 4 : 5)}
                                fill={isActive ? "white" : (isOffline ? "#333" : "url(#neuron-gradient)")}
                                stroke={isActive ? "#34d399" : (isOffline ? "#111" : "#065f46")}
                                strokeWidth={isOffline ? 1 : 2}
                                filter={isActive && !isOffline ? "url(#glow-snn)" : ""}
                                className={`transition-all duration-200 shadow-xl pointer-events-auto ${isOffline ? 'cursor-pointer' : 'cursor-pointer hover:stroke-emerald-300'} ${isSelected ? 'stroke-white' : ''}`}
                                style={{ pointerEvents: 'auto' }}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedNeuron(neuron);
                                }}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={isActive ? { scale: [1, 1.5, 1], opacity: 1 } : { scale: 1, opacity: 1 }}
                                transition={{ duration: 0.3 }}
                            />
                        );
                    })}
                </svg>

                <NodeActionPortal 
                    neuron={selectedNeuron} 
                    containerRef={containerRef} 
                    triggerSpike={triggerSpike} 
                    offlineNeurons={offlineNeurons} 
                    setOfflineNeurons={setOfflineNeurons} 
                    setSelectedNeuron={setSelectedNeuron} 
                />

                {/* Overlaid Data Sparks */}
                <AnimatePresence>
                    {activeNeurons.length > 0 && (
                        <motion.div
                            className="absolute inset-0 bg-emerald-500/5 mix-blend-screen pointer-events-none"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />
                    )}
                </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 z-10 w-full">
                {/* Auto-Spike Control */}
                <div className="flex-1 min-w-[280px] flex items-center justify-between gap-3 bg-emerald-950/20 border border-emerald-500/10 rounded-full px-4 py-2 backdrop-blur-sm">
                    <label className="text-xs text-emerald-100 font-bold uppercase tracking-wide cursor-pointer flex items-center gap-2 whitespace-nowrap">
                        <input
                            type="checkbox"
                            checked={autoSpike}
                            onChange={(e) => setAutoSpike(e.target.checked)}
                            className="accent-emerald-500 w-4 h-4 cursor-pointer"
                        />
                        Auto-Spike
                    </label>
                    <div className="h-4 w-px bg-emerald-500/20 mx-1 shrink-0"></div>
                    <span className={`text-[10px] uppercase font-bold text-slate-400 transition-opacity shrink-0 ${autoSpike ? 'opacity-100' : 'opacity-50'}`}>Stimulus</span>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={stimulus}
                        onChange={(e) => setStimulus(parseInt(e.target.value))}
                        disabled={!autoSpike}
                        className={`flex-1 min-w-[60px] h-1.5 bg-slate-800 rounded-lg appearance-none outline-none cursor-pointer transition-opacity ${!autoSpike ? 'opacity-30' : 'opacity-100'}`}
                        style={autoSpike ? { background: `linear-gradient(to right, #10b981 0%, #34d399 ${stimulus}%, #1e293b ${stimulus}%)` } : {}}
                    />
                </div>

                <button
                    onClick={() => triggerSpike(null)}
                    className="group relative flex-1 min-w-[200px] flex items-center justify-center gap-2 px-6 py-2.5 bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-500/30 hover:border-emerald-400 rounded-full font-medium text-emerald-100 transition-all overflow-hidden shrink-0"
                >
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-emerald-500/0 via-emerald-500/20 to-emerald-500/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                    <Zap className="w-4 h-4 text-emerald-400 shrink-0" />
                    Trigger Spike
                </button>
            </div>
        </div>
    );
};

const LiveDashboard = ({ workload, throttled, spikes, lastSpikeTime, avgSynapseStrength = 0 }) => {
    const isCongested = throttled || workload > 80;

    // Conventional base power is very high, goes higher with workload
    const effectiveWorkload = throttled ? Math.max(workload, 95) : workload;
    const convPower = throttled ? (120 + effectiveWorkload * 0.2) : (45 + workload * 0.85);
    const convLatency = throttled ? 45 : (isCongested ? (20 + (workload - 80) * 1.5) : 20); // High when throttled

    // Neuromorphic base power is ~0. Only spikes when active.
    const [snnPower, setSnnPower] = useState(0.01);
    const snnLatency = Math.max(1.2, 2.0 - (avgSynapseStrength * 0.15)); // Always snappy, gets faster with learning

    // Real world approximations
    const convBatteryHours = 100 / (convPower / 10);
    const snnBatteryDays = 100 / (Math.max(0.01, snnPower));

    useEffect(() => {
        if (spikes > 0) {
            setSnnPower(0.5); // 500mW peak
            const timer = setTimeout(() => setSnnPower(0.01), 300); // Back down extremely fast
            return () => clearTimeout(timer);
        }
    }, [spikes, lastSpikeTime]);

    return (
        <div className="glass-panel p-6 flex flex-col lg:flex-row gap-6 lg:items-center">
            <div className="flex-1">
                <h2 className="text-xl font-semibold mb-6 text-white border-b border-white/10 pb-4">Live Performance Telemetry</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8">
                    {/* Conventional Stats */}
                    <div className="space-y-4 relative p-4 rounded-xl bg-gradient-to-b from-blue-900/10 to-transparent border border-blue-500/10 hover:border-blue-500/30 transition-colors">
                        <div className="flex items-center gap-2 text-slate-400 mb-2">
                            <Cpu className="w-4 h-4" />
                            <span className="text-sm font-medium uppercase tracking-wider">Conventional</span>
                        </div>

                        <div>
                            <div className="flex justify-between items-end mb-1">
                                <span className="text-xs text-slate-500">Power Draw</span>
                                <span className={`font-mono font-bold text-xl ${isCongested ? 'text-red-400' : 'text-blue-400'}`}>
                                    {convPower.toFixed(1)} W
                                </span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-blue-500"
                                    animate={{ width: `${Math.min(100, (convPower / 130) * 100)}%`, backgroundColor: isCongested ? '#ef4444' : '#3b82f6' }}
                                    transition={{ type: "spring", stiffness: 100 }}
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between items-end mb-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-slate-500">Latency</span>
                                    {throttled && (
                                        <span className="text-[9px] uppercase font-bold text-red-400 bg-red-950/40 border border-red-500/20 px-1.5 py-0.5 rounded animate-pulse">
                                            Thermal Throttling
                                        </span>
                                    )}
                                </div>
                                <span className={`font-mono font-bold ${isCongested ? 'text-orange-400' : 'text-slate-200'}`}>
                                    {convLatency.toFixed(1)} ms
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Neuromorphic Stats */}
                    <div className="space-y-4 p-4 rounded-xl bg-gradient-to-b from-emerald-900/10 to-transparent border border-emerald-500/10 hover:border-emerald-500/30 transition-colors">
                        <div className="flex items-center gap-2 text-slate-400 mb-2">
                            <Activity className="w-4 h-4" />
                            <span className="text-sm font-medium uppercase tracking-wider">Neuromorphic</span>
                        </div>

                        <div>
                            <div className="flex justify-between items-end mb-1">
                                <span className="text-xs text-slate-500">Power Draw</span>
                                <span className="font-mono font-bold text-xl text-emerald-400">
                                    {(snnPower * 1000).toFixed(0)} mW
                                </span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-emerald-500"
                                    animate={{ width: `${Math.max(2, (snnPower / 1) * 100)}%` }}
                                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                                />
                            </div>
                            <span className="text-[10px] text-emerald-500/50 block mt-1">Zero idle base, milliwatt spikes.</span>
                        </div>

                        <div>
                            <div className="flex justify-between items-end mb-1">
                                <span className="text-xs text-slate-500">Latency</span>
                                <span className="font-mono font-bold text-emerald-400">
                                    {snnLatency.toFixed(1)} ms
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hidden lg:flex w-px h-32 bg-gradient-to-b from-transparent via-white/10 to-transparent" />

            <div className="lg:w-1/3 flex flex-col justify-center gap-4">
                {/* Battery Comparison */}
                <div className="p-4 rounded-lg bg-zinc-900/50 border border-white/5 shadow-inner">
                    <h3 className="text-sm font-medium text-slate-300 mb-3 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-500"><rect x="1" y="6" width="18" height="12" rx="2" ry="2"></rect><line x1="23" y1="13" x2="23" y2="11"></line></svg>
                        Device Runtime Estimate
                    </h3>

                    <div className="space-y-3">
                        <div className="flex justify-between items-end border-b border-white/5 pb-2">
                            <span className="text-xs text-slate-500">Conv. Hardware</span>
                            <span className="font-mono font-bold text-blue-400">
                                {convBatteryHours.toFixed(1)} <span className="text-xs font-normal text-slate-500">hours</span>
                            </span>
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="text-xs text-slate-500">Neuromorphic SNN</span>
                            <span className="font-mono font-bold text-emerald-400">
                                {snnBatteryDays.toFixed(0)} <span className="text-xs font-normal text-emerald-600/60">days</span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Efficiency Gain */}
                <div className="p-4 rounded-lg bg-emerald-950/20 border border-emerald-500/20 shadow-inner">
                    <h3 className="text-sm font-medium text-emerald-500 mb-2">Efficiency Gain</h3>
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                            {((convPower * 1000) / (snnPower * 1000 || 1)).toFixed(0)}x
                        </span>
                        <span className="text-sm text-slate-400">Less Energy</span>
                    </div>
                </div>
            </div>
        </div>
    );
};


const PresentationViewer = ({ isFullscreen, setFullscreen }) => {
    return (
        <div className="flex flex-col h-full w-full relative group">
            <div className="absolute top-4 right-4 z-[50]">
                <button 
                    onClick={() => setFullscreen(!isFullscreen)}
                    className="p-3 rounded-xl bg-black/60 backdrop-blur-md hover:bg-black/80 text-white border border-white/10 transition-colors shadow-2xl flex items-center gap-2"
                >
                    {isFullscreen ? <Minimize className="w-5 h-5" /> : <Expand className="w-5 h-5" />}
                    <span className="text-sm font-semibold hidden md:inline-block">{isFullscreen ? 'Exit Fullscreen' : 'Presentation Mode'}</span>
                </button>
            </div>
            
            <div className="flex-1 w-full h-full bg-zinc-900 border border-white/5 shadow-2xl overflow-hidden rounded-xl relative flex items-center justify-center">
                <iframe 
                    src="./presentation.pdf" 
                    className="w-full h-full border-none"
                    title="BIO Presentation"
                >
                    <p className="p-8 text-center text-slate-400">Your browser does not support rendering PDF documents. Please download the presentation file directly.</p>
                </iframe>
            </div>
        </div>
    );
};

const ResearchTeam = () => {
    const team = [
        { name: "Anjaneya Mishra", id: "1042", image: "ishita.jpeg" },
        { name: "Ishita Mishra", id: "1043", image: "ishita_profile.jpeg" },
        { name: "Sambit Mohanty", id: "1044", image: "dwight.jpeg" },
        { name: "Tanishka Pendkar", id: "1051", image: "tanishka.jpeg" }
    ];

    return (
        <div className="h-full w-full relative flex flex-col justify-center items-center overflow-auto p-4 md:p-8">
            {/* Neural Background SVG */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" className="text-emerald-500/20" strokeWidth="0.5"/>
                            <circle cx="20" cy="20" r="1.5" className="fill-emerald-500/30" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>
            
            <div className="z-10 w-full max-w-5xl">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-4 drop-shadow-sm">
                        Research Team
                    </h2>
                    <p className="text-slate-400 font-medium tracking-wide max-w-2xl mx-auto">
                        Pioneering the boundary between biological intelligence and synthetic architecture.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                    {team.map((member, i) => (
                        <motion.div 
                            key={member.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-all cursor-crosshair group relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-transparent to-emerald-500/5 group-hover:to-emerald-500/20 transition-colors" />
                            <div className="relative z-10 flex flex-col items-center text-center">
                                <div className="w-20 h-20 rounded-full bg-zinc-900 border-2 border-emerald-500/30 flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(52,211,153,0.15)] group-hover:shadow-[0_0_25px_rgba(52,211,153,0.4)] transition-shadow overflow-hidden">
                                    {member.image ? (
                                        <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <Users className="w-8 h-8 text-emerald-400" />
                                    )}
                                </div>
                                <h3 className="font-bold text-lg text-slate-100 mb-2">{member.name}</h3>
                                <p className="text-xs font-mono text-emerald-500/80 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">{member.id}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const App = () => {
    const [workload, setWorkload] = useState(30);
    const [throttled, setThrottled] = useState(false);
    const [spikes, setSpikes] = useState(0);
    const [lastSpikeTime, setLastSpikeTime] = useState(Date.now());
    const [avgSynapseStrength, setAvgSynapseStrength] = useState(0);

    // Routing & Nav State
    const [currentTab, setCurrentTab] = useState('model');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleSpike = (newTotal) => {
        setSpikes(newTotal);
        setLastSpikeTime(Date.now());
    };

    const tabs = [
        { id: 'model', label: 'Interactive Model', icon: LayoutDashboard },
        { id: 'slides', label: 'BIO Presentation', icon: Presentation },
        { id: 'team', label: 'Research Team', icon: Users }
    ];

    return (
        <div className="h-screen w-screen flex flex-col md:flex-row overflow-hidden bg-black relative">
            
            {/* Mobile Navigation Drawer */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="md:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-[45]"
                        />
                        <motion.aside 
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                            className="md:hidden fixed top-0 left-0 w-[260px] h-full bg-zinc-950/95 border-r border-white/10 z-[50] flex flex-col"
                        >
                            <div className="p-6 border-b border-white/5 flex justify-between items-center h-[85px]">
                                <h1 className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-sm flex items-center gap-2">
                                    <Zap className="shrink-0 w-5 h-5 text-emerald-400" />
                                    Neural Leap
                                </h1>
                                <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400 hover:text-white p-2">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            
                            <nav className="flex-1 px-4 py-6 flex flex-col gap-2">
                                {tabs.map(tab => {
                                    const Icon = tab.icon;
                                    const isActive = currentTab === tab.id;
                                    return (
                                        <button
                                            key={tab.id}
                                            onClick={() => {
                                                setCurrentTab(tab.id);
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className={`relative flex items-center gap-3 px-4 py-4 rounded-xl transition-colors text-sm font-medium ${isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}
                                        >
                                            {isActive && (
                                                <motion.div layoutId="activeTabMobile" className="absolute inset-0 bg-emerald-500/10 border border-emerald-500/20 rounded-xl" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
                                            )}
                                            <div className="relative z-10 flex items-center gap-3">
                                                <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-emerald-400' : ''}`} />
                                                <span>{tab.label}</span>
                                            </div>
                                        </button>
                                    );
                                })}
                            </nav>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Desktop Navigation Drawer */}
            <motion.aside 
                initial={false}
                animate={{ width: isSidebarOpen ? 260 : 80 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="hidden md:flex flex-col h-full bg-zinc-950/80 backdrop-blur-xl border-r border-white/10 z-[40] shrink-0 overflow-hidden relative"
            >
                <div className="p-6 border-b border-white/5 whitespace-nowrap overflow-hidden flex items-center h-[85px] relative">
                    <h1 className={`text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-sm flex items-center gap-2 transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
                        <Zap className="shrink-0 w-6 h-6 text-emerald-400" />
                        Neural Leap
                    </h1>
                    {!isSidebarOpen && (
                        <div className="absolute left-0 top-0 w-full h-full flex items-center justify-center pointer-events-none">
                            <Zap className="w-8 h-8 text-emerald-400 animate-pulse" />
                        </div>
                    )}
                </div>
                
                <nav className="flex-1 px-4 py-6 flex flex-col gap-2">
                    {tabs.map(tab => {
                        const Icon = tab.icon;
                        const isActive = currentTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setCurrentTab(tab.id)}
                                title={!isSidebarOpen ? tab.label : ''}
                                className={`relative flex items-center p-4 rounded-xl transition-colors text-sm font-medium overflow-hidden whitespace-nowrap ${isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}
                            >
                                {isActive && (
                                    <motion.div layoutId="activeTabDesktop" className="absolute inset-0 bg-emerald-500/10 border border-emerald-500/20 rounded-xl" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
                                )}
                                <div className="relative z-10 flex items-center gap-5 w-full">
                                    <div className="flex w-6 justify-center shrink-0">
                                        <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-400' : ''}`} />
                                    </div>
                                    <span className={`transition-opacity duration-300 drop-shadow-sm ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`}>{tab.label}</span>
                                </div>
                            </button>
                        );
                    })}
                </nav>
            </motion.aside>

            {/* Main Application Workspace */}
            <main className="flex-1 h-full overflow-hidden relative">
                {/* Global Mobile Header Ribbon */}
                <div className="md:hidden w-full bg-zinc-950/80 backdrop-blur-md border-b border-white/5 p-4 flex items-center justify-between sticky top-0 z-[30]">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 -ml-2 text-emerald-400 hover:bg-white/5 rounded-lg border border-transparent">
                            <Menu className="w-6 h-6" />
                        </button>
                        <h1 className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-sm flex items-center gap-1">
                            Neural Leap
                        </h1>
                    </div>
                </div>

                <div className="w-full h-full overflow-y-auto p-4 md:p-8 relative">
                    
                    {/* Model Render (Kept Alive via display: block/none to preserve interval loops) */}
                    <div style={{ display: currentTab === 'model' ? 'block' : 'none' }}>
                        <div className="flex flex-col gap-6 md:gap-8 max-w-7xl mx-auto min-h-full">
                            <header className="mb-4 mt-2 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                                        className="hidden md:flex p-2 rounded-lg bg-emerald-950/30 hover:bg-emerald-900/50 border border-emerald-500/20 text-emerald-400 transition-colors"
                                    >
                                        <Menu className="w-6 h-6" />
                                    </button>
                                    <div>
                                        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-500 mb-2 drop-shadow-sm">
                                            The Neural Leap
                                        </h1>
                                        <p className="text-slate-400 font-medium tracking-wide">Architecture Evolution: Von Neumann vs Neuromorphic</p>
                                    </div>
                                </div>
                            </header>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch flex-1">
                                <ConventionalSimulation workload={workload} setWorkload={setWorkload} throttled={throttled} setThrottled={setThrottled} />
                                <NeuromorphicSimulation spikes={spikes} setSpikes={handleSpike} setAvgSynapseStrength={setAvgSynapseStrength} />
                            </div>

                            <footer className="mt-2 mb-8">
                                <LiveDashboard workload={workload} throttled={throttled} spikes={spikes} lastSpikeTime={lastSpikeTime} avgSynapseStrength={avgSynapseStrength} />
                            </footer>
                        </div>
                    </div>

                    {/* Slides Render */}
                    {currentTab === 'slides' && (
                        <PresentationViewer isFullscreen={!isSidebarOpen} setFullscreen={(val) => setIsSidebarOpen(!val)} />
                    )}

                    {/* Team Render */}
                    {currentTab === 'team' && (
                        <ResearchTeam />
                    )}

                </div>
            </main>

            <style jsx global>{`
                @keyframes shimmer {
                    100% { transform: translateX(100%); }
                }
            `}</style>
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
