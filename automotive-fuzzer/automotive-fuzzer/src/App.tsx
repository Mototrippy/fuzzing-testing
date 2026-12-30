import { useState, useEffect } from 'react';
import { Activity, Zap, Shield, AlertTriangle, Network } from 'lucide-react';
import { CANMessageFeed } from './components/CANMessageFeed';
import { FuzzingControls } from './components/FuzzingControls';
import { ECUStatus } from './components/ECUStatus';
import { VulnerabilityLog } from './components/VulnerabilityLog';
import { StatsPanel } from './components/StatsPanel';
import { NetworkTopology } from './components/NetworkTopology';

export default function App() {
  const [isFuzzing, setIsFuzzing] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [vulnerabilities, setVulnerabilities] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalMessages: 0,
    fuzzedMessages: 0,
    vulnerabilitiesFound: 0,
    errorRate: 0,
    uptime: 0
  });

  // Simulate CAN message generation when fuzzing is active
  useEffect(() => {
    if (!isFuzzing) return;

    const interval = setInterval(() => {
      const canIds = ['0x7DF', '0x7E0', '0x7E8', '0x7E9', '0x123', '0x456'];
      const newMessage = {
        id: Math.random().toString(36).substr(2, 9),
        canId: canIds[Math.floor(Math.random() * canIds.length)],
        data: Array.from({ length: 8 }, () =>
          Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase()
        ).join(' '),
        timestamp: new Date().toISOString(),
        type: Math.random() > 0.8 ? 'fuzzed' : 'normal',
        ecu: ['Engine ECU', 'Transmission ECU', 'ABS ECU', 'Airbag ECU'][Math.floor(Math.random() * 4)]
      };

      setMessages(prev => [newMessage, ...prev.slice(0, 49)]);

      // Randomly detect vulnerabilities
      if (Math.random() > 0.95 && newMessage.type === 'fuzzed') {
        const vulnTypes = [
          { severity: 'critical', type: 'Buffer Overflow', desc: 'ECU crashed on malformed payload' },
          { severity: 'high', type: 'Authentication Bypass', desc: 'Unauthorized command accepted' },
          { severity: 'medium', type: 'Information Disclosure', desc: 'Sensitive data leaked in response' },
          { severity: 'low', type: 'Unexpected Behavior', desc: 'ECU entered unknown state' }
        ];
        const vuln = vulnTypes[Math.floor(Math.random() * vulnTypes.length)];

        setVulnerabilities(prev => [{
          id: Math.random().toString(36).substr(2, 9),
          ...vuln,
          canId: newMessage.canId,
          ecu: newMessage.ecu,
          timestamp: new Date().toISOString(),
          payload: newMessage.data
        }, ...prev.slice(0, 19)]);

        setStats(prev => ({
          ...prev,
          vulnerabilitiesFound: prev.vulnerabilitiesFound + 1
        }));
      }

      setStats(prev => ({
        ...prev,
        totalMessages: prev.totalMessages + 1,
        fuzzedMessages: newMessage.type === 'fuzzed' ? prev.fuzzedMessages + 1 : prev.fuzzedMessages,
        errorRate: Math.random() * 5
      }));
    }, 500);

    return () => clearInterval(interval);
  }, [isFuzzing]);

  // Uptime counter
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({ ...prev, uptime: prev.uptime + 1 }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="size-full bg-background text-foreground overflow-hidden relative">
      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none z-50 opacity-5"
           style={{
             background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #00ff41 2px, #00ff41 4px)'
           }} />

      {/* Grid background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
           style={{
             backgroundImage: 'linear-gradient(#00ff41 1px, transparent 1px), linear-gradient(90deg, #00ff41 1px, transparent 1px)',
             backgroundSize: '50px 50px'
           }} />

      {/* Header */}
      <header className="border-b border-primary/30 bg-card/50 backdrop-blur-sm relative z-10">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Shield className="w-8 h-8 text-primary" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl tracking-wider text-primary">AUTOMOTIVE FUZZER</h1>
                <p className="text-xs text-muted-foreground tracking-widest">ECU CYBERSECURITY TESTING PLATFORM</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              <span className="text-sm tracking-wider">
                UPTIME: {Math.floor(stats.uptime / 3600).toString().padStart(2, '0')}:
                {Math.floor((stats.uptime % 3600) / 60).toString().padStart(2, '0')}:
                {(stats.uptime % 60).toString().padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className={`w-4 h-4 ${isFuzzing ? 'text-warning animate-pulse' : 'text-muted-foreground'}`} />
              <span className="text-sm tracking-wider">
                STATUS: {isFuzzing ? 'ACTIVE' : 'IDLE'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="h-[calc(100vh-80px)] grid grid-cols-12 grid-rows-12 gap-3 p-4 overflow-hidden">
        {/* Network Topology */}
        <div className="col-span-4 row-span-5 border border-primary/30 bg-card/30 backdrop-blur-sm overflow-hidden rounded-sm">
          <NetworkTopology isFuzzing={isFuzzing} />
        </div>

        {/* Stats Panel */}
        <div className="col-span-4 row-span-5 border border-primary/30 bg-card/30 backdrop-blur-sm overflow-hidden rounded-sm">
          <StatsPanel stats={stats} />
        </div>

        {/* Fuzzing Controls */}
        <div className="col-span-4 row-span-5 border border-primary/30 bg-card/30 backdrop-blur-sm overflow-hidden rounded-sm">
          <FuzzingControls
            isFuzzing={isFuzzing}
            onToggleFuzzing={() => setIsFuzzing(!isFuzzing)}
          />
        </div>

        {/* CAN Message Feed */}
        <div className="col-span-5 row-span-7 border border-primary/30 bg-card/30 backdrop-blur-sm overflow-hidden rounded-sm">
          <CANMessageFeed messages={messages} />
        </div>

        {/* ECU Status */}
        <div className="col-span-3 row-span-7 border border-primary/30 bg-card/30 backdrop-blur-sm overflow-hidden rounded-sm">
          <ECUStatus messages={messages} />
        </div>

        {/* Vulnerability Log */}
        <div className="col-span-4 row-span-7 border border-primary/30 bg-card/30 backdrop-blur-sm overflow-hidden rounded-sm">
          <VulnerabilityLog vulnerabilities={vulnerabilities} />
        </div>
      </div>
    </div>
  );
}
