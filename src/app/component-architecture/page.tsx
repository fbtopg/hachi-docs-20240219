import React from 'react';

const ComponentArchitecture = () => {
  const components = [
    {
      name: 'Dispatcher',
      role: 'Receives user messages, plans, spawns workers',
      model: 'Claude 3.5 Sonnet'
    },
    {
      name: 'Workers',
      role: 'Execute subtasks with tools',
      model: 'Routed by complexity'
    },
    {
      name: 'Codex',
      role: 'Specialized coding pipeline',
      model: 'gpt-5.3-codex'
    },
    {
      name: 'MessageBus',
      role: 'Routes messages between components',
      model: 'Python (lanes)'
    },
    {
      name: 'SubagentManager',
      role: 'Spawns, tracks, manages workers',
      model: 'Python'
    },
    {
      name: 'Preflight Scout',
      role: 'Pre-spawn task analysis',
      model: 'Python (no LLM)'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
        Component Architecture
      </h1>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-100">
          Process Hierarchy
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <pre className="text-sm text-gray-600 dark:text-gray-300 font-mono">
{`systemd --user
└─ hachi-gateway.service
   └─ Python (async)
      ├─ Telegram listener (inbound)
      ├─ MessageBus (routing + lanes)
      ├─ AgentLoop (Dispatcher)
      ├─ SubagentManager (worker pool)
      └─ Codex subprocess pool`}
          </pre>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-100">
          Core Components
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {components.map((component, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-medium mb-2 text-gray-800 dark:text-gray-100">
                {component.name}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Role</p>
                  <p className="text-gray-600 dark:text-gray-300">{component.role}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Implementation</p>
                  <p className="text-gray-600 dark:text-gray-300">{component.model}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-100">
          Architecture Flow
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-300">
              The message flow follows this pattern:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-300 mt-4">
              <li>Telegram → MessageBus (lanes)</li>
              <li>MessageBus → Dispatcher (AgentLoop)</li>
              <li>Preflight Scout analyzes task</li>
              <li>SubagentManager spawns workers (up to 12 concurrent)</li>
              <li>Workers execute tools/Codex operations</li>
              <li>Results flow back via MessageBus</li>
              <li>PhaseChain handles sequential/parallel tracking</li>
              <li>Auto-Retry detects incomplete work</li>
              <li>Dispatcher synthesizes final response</li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ComponentArchitecture;