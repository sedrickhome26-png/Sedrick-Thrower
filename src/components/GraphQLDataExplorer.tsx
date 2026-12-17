import React, { useState, useEffect } from 'react';
import { Database, Server, RefreshCw } from 'lucide-react';

export default function GraphQLDataExplorer() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const queryGraphQL = async () => {
    setLoading(true);
    setError(null);
    try {
      const query = `
        query {
          systemStatus
          getAgents {
            id
            name
            type
            status
            efficiency
          }
          getVehicles {
            id
            model
            range
            horsepower
            status
          }
        }
      `;

      const response = await fetch('/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      if (result.errors) {
        throw new Error(result.errors[0].message);
      }
      
      setData(result.data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    queryGraphQL();
  }, []);

  return (
    <div className="space-y-4 font-mono text-xs text-white" id="graphql-sql-explorer">
      <div className="p-4 rounded-xl bg-gradient-to-r from-blue-950/40 via-indigo-950/30 to-purple-950/40 border border-blue-500/30 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2 mb-3">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-blue-400" />
            <div>
              <span className="font-bold text-white uppercase text-sm">
                GraphQL & SQL Sovereign Data Layer
              </span>
              <div className="text-[8px] text-blue-300/80">
                Apollo Server • Drizzle ORM • Local Relational DB
              </div>
            </div>
          </div>
          <button 
            onClick={queryGraphQL}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 rounded-lg text-blue-300 font-bold transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Query Backend
          </button>
        </div>

        {error ? (
          <div className="p-3 bg-red-950/50 border border-red-500/50 text-red-400 rounded-lg">
            Error: {error}
          </div>
        ) : loading && !data ? (
          <div className="p-3 text-blue-300 animate-pulse">Initializing GraphQL SQL connection...</div>
        ) : data && (
          <div className="space-y-4">
            <div className="p-2.5 bg-black/40 rounded-lg border border-white/5 flex items-center justify-between text-[9px]">
              <span className="text-white/60">System Status:</span>
              <span className="text-emerald-400 font-bold">{data.systemStatus}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="text-[10px] font-bold text-blue-300 uppercase flex items-center gap-1.5">
                  <Server className="w-3 h-3" /> Agent Matrix
                </div>
                {data.getAgents.map((agent: any) => (
                  <div key={agent.id} className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex flex-col gap-1 hover:border-blue-500/30 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{agent.name}</span>
                      <span className="text-[8px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/20">
                        {agent.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[8px] text-white/50">
                      <span>Type: {agent.type}</span>
                      <span>Efficiency: {agent.efficiency}%</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="text-[10px] font-bold text-purple-300 uppercase flex items-center gap-1.5">
                  <Server className="w-3 h-3" /> Fleet Vehicles
                </div>
                {data.getVehicles.map((vehicle: any) => (
                  <div key={vehicle.id} className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex flex-col gap-1 hover:border-purple-500/30 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{vehicle.model}</span>
                      <span className="text-[8px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/20">
                        {vehicle.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[8px] text-white/50">
                      <span>Range: {vehicle.range} MI</span>
                      <span>Power: {vehicle.horsepower} HP</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
