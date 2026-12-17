export interface TelemetryData {
  range: number;
  horsepower: number;
  speed: number;
  battery: number;
  solarTracking: number;
  neuralLinkSync: number;
  starlinkSignal: number;
  blockchainSecured: boolean;
  zeroPointEnergy: number;
  quantumSync: number;
  missionStatus: string;
  hyperCubeStability: number;
  sparkPulse: number;
  kalungiResonance: number;
  kairosSequence: string;
  wealthGenerated: number;
  miningRate: number;
  stability12D: number;
  sovereignNodes: number;
  divineJusticeStatus: string;
  retinaScanVerified: boolean;
  neuralinkSync: number;
  continuityEnginePulse: number;
  celestialGridBackup: number;
  mutualisticSymbiosisLevel: number;
  learningProgress: number;
  entropyRefinement: number;
  algorithmStability: number;
  maintenanceAlerts: Array<{ id: string; component: string; status: 'nominal' | 'warning' | 'critical'; estimate: string }>;
  cacheIntegrity: number;
  orbitalAssets: Array<{ id: string; name: string; position: [number, number, number]; trajectory: string }>;
  valuation: number;
  auditStatus: 'Certified' | 'Pending' | 'None';
  transactions: Array<{ id: string; amount: number; currency: string; timestamp: string; status: string }>;
  hyperledgerSync: number;
  hyperliquidLiquidity: number;
  sparkCubeActive: boolean;
  dataRails: Array<{ id: string; source: string; target: string; throughput: number; latency: string; status: 'active' | 'syncing' | 'idle' }>;
}

export interface BiometricStatus {
  heartRate: number;
  neuralLoad: number;
  oxygen: number;
  sovereignAuthority: boolean;
}
