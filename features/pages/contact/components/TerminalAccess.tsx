'use client';

import { useState } from 'react';

export function TerminalAccess() {
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'command', text: '> SSH nexus_admin@protocol_v4' },
    { type: 'command', text: '> Authenticating...' },
    { type: 'success', text: '> SUCCESS: Access granted to Technical Inquiry Terminal' },
    { type: 'command', text: '> Current node: US-WEST-NEXUS-01' },
    { type: 'command', text: "> Type 'help' for available commands" },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      const cmd = inputValue.toLowerCase().trim();
      const newHistory = [...terminalHistory, { type: 'input', text: `> ${cmd}` }];
      
      const commands: Record<string, string> = {
        'help': 'Available commands: status, nodes, ping, clear, help',
        'status': 'NEXUS CLOUD: ONLINE. Encryption: Active. Layer: 7.',
        'nodes': 'Tokyo: Active, Berlin: Active, SF: Standby, London: Syncing...',
        'ping': 'Pinging master-node... 12ms. Connection stable.',
      };

      if (cmd === 'clear') {
        setTerminalHistory([]);
      } else if (commands[cmd]) {
        newHistory.push({ type: 'success', text: commands[cmd] });
        setTerminalHistory(newHistory);
      } else {
        newHistory.push({ type: 'error', text: `ERR: Command '${cmd}' not found.` });
        setTerminalHistory(newHistory);
      }
      
      setInputValue('');
    }
  };

  return (
    <div 
      className="glass-panel p-[24px] flex flex-col gap-[12px] h-full text-[13px] leading-[1.4]"
      style={{ borderColor: 'rgba(0, 242, 255, 0.2)', fontFamily: "'Space Mono', monospace" }}
    >
      <div className="flex gap-[4px] mb-[12px]">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--error)' }} />
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--secondary)' }} />
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--primary-container)' }} />
      </div>
      <div 
        className="terminal-content space-y-2 overflow-y-auto max-h-[300px]"
        style={{ color: 'rgba(0, 242, 255, 0.8)' }}
      >
        {terminalHistory.map((line, idx) => (
          <p 
            key={idx}
            style={{ 
              color: line.type === 'success' ? 'var(--secondary)' : 
                     line.type === 'error' ? 'var(--error)' : 
                     line.type === 'input' ? 'rgba(0, 242, 255, 0.6)' : undefined
            }}
          >
            {line.text}
          </p>
        ))}
      </div>
      <div className="flex gap-[4px] mt-auto pt-[24px] border-t border-white/10">
        <span style={{ color: 'var(--primary-container)' }}>admin@nexus:~$</span>
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleCommand}
          className="bg-transparent border-none focus:ring-0 p-0 m-0 flex-1 outline-none"
          style={{ color: 'var(--primary-container)' }}
          autoFocus
        />
        <span className="animate-pulse">_</span>
      </div>
    </div>
  );
}
