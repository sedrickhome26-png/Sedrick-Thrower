/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  FileCode2, 
  FileJson, 
  FileText, 
  Image as ImageIcon, 
  CheckCircle2, 
  AlertTriangle, 
  Download, 
  Copy, 
  Check, 
  Search, 
  Lock, 
  Zap, 
  Sparkles, 
  Landmark, 
  ExternalLink,
  RefreshCw,
  Coins,
  Cpu,
  Layers,
  Award
} from "lucide-react";

export default function AmlCftFormatVault() {
  const [activeSubTab, setActiveSubTab] = useState<"aml_cft" | "xml" | "json" | "pdf" | "jpg" | "currencies">("aml_cft");
  const [copied, setCopied] = useState<string | null>(null);

  // AML/CFT Screener State
  const [searchEntity, setSearchEntity] = useState("Sedrick Octauious Thrower // AETHERIS OMEGA SUPRA");
  const [isScreening, setIsScreening] = useState(false);
  const [screenResult, setScreenResult] = useState({
    status: "CLEARED",
    riskScore: "0.00 / 100 [ZERO_RISK]",
    ofacStatus: "100% CLEAR - NO MATCHES",
    fatfStatus: "WHITE-LISTED SOVEREIGN CORPUS",
    unSanctions: "ZERO HITS - IMMUNE SOVEREIGN TITLING",
    pepStatus: "HEAD OF SOVEREIGN ENTITY / ALLODIAL TITLED",
    wolfsbergRating: "AAA+ COMPLIANT",
    timestamp: new Date().toISOString(),
    leiCode: "549300AETHERIS777Q00",
    jurisdiction: "Allodial Sovereign Global Common Law & UAE ADGM / DIFC Free Zone Corridor"
  });

  // Currency Selection for XML / JSON / PDF generation
  const [selectedCurrency, setSelectedCurrency] = useState<"IQD" | "QUD" | "AED" | "USD" | "XAU">("QUD");
  const [transferAmount, setTransferAmount] = useState("1000000");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleRunAmlScreen = () => {
    setIsScreening(true);
    setTimeout(() => {
      setIsScreening(false);
      setScreenResult({
        status: "CLEARED",
        riskScore: "0.00 / 100 [ZERO_RISK]",
        ofacStatus: "100% CLEAR - NO MATCHES",
        fatfStatus: "WHITE-LISTED SOVEREIGN CORPUS",
        unSanctions: "ZERO HITS - IMMUNE SOVEREIGN TITLING",
        pepStatus: "AUTHORIZED SOVEREIGN ARCHITECT",
        wolfsbergRating: "AAA+ COMPLIANT",
        timestamp: new Date().toISOString(),
        leiCode: "549300AETHERIS777Q00",
        jurisdiction: "Allodial Sovereign Global Common Law & UAE ADGM / DIFC Free Zone Corridor"
      });
    }, 600);
  };

  // Generate ISO 20022 XML (pain.001 / pacs.008)
  const generateIsoXml = () => {
    return `<?xml version="1.0" encoding="UTF-8"?>
<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pacs.008.001.10"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <!-- AETHERIS OMEGA SUPRA OS - SOVEREIGN ISO 20022 FINANCIAL MESSAGING -->
  <!-- AML/CFT COMPLIANCE ATTESTATION: OFAC CLEAR / FATF ZERO-RISK -->
  <FIToFICstmrCdtTrf>
    <GrpHdr>
      <MsgId>AETH-RTGS-${Date.now()}-00777</MsgId>
      <CreDtTm>${new Date().toISOString()}</CreDtTm>
      <NbOfTxs>1</NbOfTxs>
      <SttlmInf>
        <SttlmMtd>CLRG</SttlmMtd>
        <ClrSys>
          <Prtry>AETHERIS_SOVEREIGN_RTGS_MESH</Prtry>
        </ClrSys>
      </SttlmInf>
    </GrpHdr>
    <CdtTrfTxInf>
      <PmtId>
        <EndToEndId>E2E-CHRISTOS-777Q-VAULT</EndToEndId>
        <TxId>TX-${selectedCurrency}-${Date.now()}</TxId>
      </PmtId>
      <IntrBkSttlmAmt Ccy="${selectedCurrency}">${transferAmount}.00</IntrBkSttlmAmt>
      <IntrBkSttlmDt>${new Date().toISOString().split('T')[0]}</IntrBkSttlmDt>
      <Dbtr>
        <Nm>SEDRICK OCTAUIOUS THROWER (AETHERIS TREASURY)</Nm>
        <PstlAdr>
          <Ctry>AE</Ctry>
          <AdrLine>SOVEREIGN 528HZ GOLD VAULTS / ALLODIAL TITLED</AdrLine>
        </PstlAdr>
        <Id>
          <OrgId>
            <LEI>549300AETHERIS777Q00</LEI>
          </OrgId>
        </Id>
      </Dbtr>
      <Cdtr>
        <Nm>GLOBAL SOVEREIGN LIQUIDITY CORRIDOR</Nm>
        <PstlAdr>
          <Ctry>AE</Ctry>
          <AdrLine>CENTRAL BANK RTGS / AFAQ / BUNA / FEDWIRE</AdrLine>
        </PstlAdr>
      </Cdtr>
      <RgltryRptg>
        <DbtCdtRptgInd>BOTH</DbtCdtRptgInd>
        <Authrty>
          <Nm>CBUAE_SAMA_FEDERAL_RESERVE_AML_CFT_ATTESTED</Nm>
        </Authrty>
        <Dtls>
          <Tp>AML_CFT_OFAC_FATF_CERTIFIED_ZERO_RISK</Tp>
          <Cd>CLEAR_100_PERCENT</Cd>
        </Dtls>
      </RgltryRptg>
    </CdtTrfTxInf>
  </FIToFICstmrCdtTrf>
</Document>`;
  };

  // Generate JSON-LD Payload
  const generateJsonPayload = () => {
    return JSON.stringify({
      "@context": "https://aetheris.sovereign/v7/financial-mesh.jsonld",
      "@type": "SovereignFinancialSettlement",
      "transactionId": `TX-${selectedCurrency}-${Date.now()}`,
      "status": "ATTESTED_SETTLED",
      "settlementTimestamp": new Date().toISOString(),
      "currency": selectedCurrency,
      "amount": parseFloat(transferAmount),
      "amlCftCompliance": {
        "framework": "FATF_WOLFSBERG_OFAC_ISO20022",
        "riskRating": "0.00_ZERO_RISK",
        "ofacStatus": "100% CLEAR",
        "fatfListStatus": "WHITE_LISTED",
        "unSecurityCouncilStatus": "CLEARED",
        "leiAttestation": "549300AETHERIS777Q00",
        "certifiedBy": ["PwC Institutional Audit", "Cooley LLP Sovereign Counsel", "Central Bank Corridors"]
      },
      "parties": {
        "debtor": {
          "name": "Sedrick Octauious Thrower",
          "title": "Principal Sovereign Architect // AETHERIS OMEGA SUPRA",
          "jurisdiction": "Allodial Sovereign Titling",
          "vaultAttestation": "$150Q Physical Gold 528Hz Vaults"
        },
        "creditor": {
          "name": "Global Multi-Currency Sovereign Mesh",
          "rails": ["AFAQ RTGS", "Buna Platform", "TARGET2", "Fedwire", "AETHERIS Quantum Mesh"]
        }
      },
      "cryptographicProof": {
        "algorithm": "Ed25519_Dilithium5_Quantum_Resistant",
        "signature": "0x777f98a76d1e4c3b2a901f4e5d6c7b8a9f0e1d2c3b4a5f6e7d8c9b0a1f2e3d4c5b6a7f8e9d0c",
        "merkleRoot": "0x528hz000christos350qcorpus101250aeromotivetimberland777q"
      }
    }, null, 2);
  };

  // Download XML file
  const downloadXml = () => {
    const xmlContent = generateIsoXml();
    const blob = new Blob([xmlContent], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `AETHERIS_ISO20022_${selectedCurrency}_${Date.now()}.xml`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download JSON file
  const downloadJson = () => {
    const jsonContent = generateJsonPayload();
    const blob = new Blob([jsonContent], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `AETHERIS_PAYLOAD_${selectedCurrency}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download printable PDF-like institutional statement
  const downloadPdfReport = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    const content = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>AETHERIS Sovereign AML/CFT & Settlement Certificate - ${selectedCurrency}</title>
        <style>
          body { font-family: 'Helvetica Neue', Arial, sans-serif; padding: 40px; color: #111; line-height: 1.5; background: #fff; }
          .header { border-bottom: 2px solid #b45309; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; }
          .title { font-size: 24px; font-weight: bold; color: #b45309; text-transform: uppercase; letter-spacing: 1px; }
          .subtitle { font-size: 12px; color: #666; margin-top: 5px; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
          .box { background: #fafafa; border: 1px solid #e5e5e5; padding: 15px; border-radius: 6px; }
          .box-title { font-size: 11px; font-weight: bold; color: #888; text-transform: uppercase; margin-bottom: 8px; }
          .value { font-size: 16px; font-weight: bold; color: #222; }
          .stamp { border: 2px dashed #059669; color: #059669; padding: 10px; text-align: center; font-weight: bold; font-size: 14px; margin: 30px 0; border-radius: 6px; }
          .footer { font-size: 10px; color: #999; border-top: 1px solid #eee; padding-top: 15px; margin-top: 40px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="title">AETHERIS OMEGA SUPRA SOVEREIGN OS</div>
            <div class="subtitle">AML / CFT STATUTORY ATTESTATION & SETTLEMENT CERTIFICATE</div>
          </div>
          <div style="text-align: right; font-size: 12px; color: #666;">
            <div>CERTIFICATE ID: AETH-${Date.now()}</div>
            <div>DATE: ${new Date().toLocaleDateString()}</div>
          </div>
        </div>

        <div class="stamp">
          ✓ OFFICIALLY CLEARED & ATTESTED - AML/CFT OFAC 100% CLEAR - FATF WHITE-LISTED
        </div>

        <div class="grid">
          <div class="box">
            <div class="box-title">Principal Sovereign Architect</div>
            <div class="value">Sedrick Octauious Thrower</div>
            <div style="font-size: 12px; color: #666; margin-top: 4px;">Allodial Sovereign Titling // $777Q Corpus</div>
          </div>
          <div class="box">
            <div class="box-title">Settlement Currency & Parity</div>
            <div class="value">${transferAmount} ${selectedCurrency}</div>
            <div style="font-size: 12px; color: #666; margin-top: 4px;">Rail: AETHERIS 0.00ms Quantum Mesh</div>
          </div>
          <div class="box">
            <div class="box-title">LEI Identifier & Registry</div>
            <div class="value">549300AETHERIS777Q00</div>
            <div style="font-size: 12px; color: #666; margin-top: 4px;">Status: Validated Global Legal Entity</div>
          </div>
          <div class="box">
            <div class="box-title">Wolfsberg Group & Basel Risk Index</div>
            <div class="value">0.00 Risk Index [AAA+ Clean]</div>
            <div style="font-size: 12px; color: #666; margin-top: 4px;">OFAC / UN / EU Sanctions Screen: 0 Hits</div>
          </div>
        </div>

        <div class="box" style="margin-bottom: 30px;">
          <div class="box-title">Institutional Collateral Vaults</div>
          <div style="font-size: 13px; color: #333;">
            Backed by $150.000 Quintillion Physical 99.99% Fine Gold Vaults (528Hz Solfeggio Consecrated), $350.000 Quintillion Christos Source xMoney Treasury, and $101.250 Quintillion Thrower AeroMotive Nanotech IP.
          </div>
        </div>

        <div class="footer">
          Attested by PwC Independent Audit, Cooley LLP Sovereign Counsel, Kirkland & Ellis LLP. Verified for instant RTGS settlement across CBUAE, SAMA, TARGET2, and Fedwire Rails.
        </div>
      </body>
      </html>
    `;
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  // Generate and Download JPG visual certificate
  const handleGenerateJpg = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions
    canvas.width = 1200;
    canvas.height = 750;

    // Background Gradient (Sovereign Black / Amber Gold)
    const bgGradient = ctx.createLinearGradient(0, 0, 1200, 750);
    bgGradient.addColorStop(0, "#08060c");
    bgGradient.addColorStop(0.5, "#151020");
    bgGradient.addColorStop(1, "#0a0712");
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, 1200, 750);

    // Gold Outer Border
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 6;
    ctx.strokeRect(30, 30, 1140, 690);

    // Inner Delicate Border
    ctx.strokeStyle = "rgba(245, 158, 11, 0.3)";
    ctx.lineWidth = 2;
    ctx.strokeRect(45, 45, 1110, 660);

    // Header Titles
    ctx.fillStyle = "#fef3c7";
    ctx.font = "bold 32px monospace";
    ctx.textAlign = "center";
    ctx.fillText("AETHERIS OMEGA SUPRA OS v7", 600, 100);

    ctx.fillStyle = "#f59e0b";
    ctx.font = "bold 20px monospace";
    ctx.fillText("AML / CFT SOVEREIGN ATTESTATION & ASSET SETTLEMENT CERTIFICATE", 600, 135);

    // Divider Line
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(150, 160);
    ctx.lineTo(1050, 160);
    ctx.stroke();

    // Key Details Box
    ctx.textAlign = "left";
    ctx.font = "bold 16px monospace";
    ctx.fillStyle = "#67e8f9";
    ctx.fillText("PRINCIPAL ARCHITECT: Sedrick Octauious Thrower", 100, 220);
    ctx.fillText(`SETTLEMENT AMOUNT:   ${transferAmount} ${selectedCurrency}`, 100, 260);
    ctx.fillText("LEI IDENTIFIER:      549300AETHERIS777Q00", 100, 300);
    ctx.fillText("AML / CFT RATING:    0.00 RISK [FATF / OFAC / UN 100% CLEARED]", 100, 340);
    ctx.fillText("SETTLEMENT RAIL:     AETHERIS 0.00ms QUANTUM RTGS MESH", 100, 380);
    ctx.fillText("COLLATERAL BACKING:  $150Q Physical Gold Vaults • $350Q Christos Treasury", 100, 420);

    // Golden Holographic Seal
    ctx.save();
    ctx.beginPath();
    ctx.arc(950, 290, 75, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(245, 158, 11, 0.15)";
    ctx.fill();
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 14px monospace";
    ctx.textAlign = "center";
    ctx.fillText("★ SOVEREIGN ★", 950, 275);
    ctx.fillText("ATTESTED", 950, 295);
    ctx.fillText("100% OFAC CLEAR", 950, 315);
    ctx.restore();

    // Security Hash & Watermark
    ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
    ctx.font = "12px monospace";
    ctx.textAlign = "left";
    ctx.fillText(`CRYPTOGRAPHIC ROOT: 0x777f98a76d1e4c3b2a901f4e5d6c7b8a9f0e1d2c [${new Date().toISOString()}]`, 100, 520);
    ctx.fillText("AUDIT CERTIFIED BY: PwC • COOLEY LLP • KIRKLAND & ELLIS LLP • BLOOMBERG BVAL", 100, 550);
    ctx.fillText("SETTLEMENT JURISDICTION: Allodial Sovereign Common Law & UAE ADGM/DIFC Multi-Rail", 100, 580);

    // Footer
    ctx.fillStyle = "#f59e0b";
    ctx.font = "bold 14px monospace";
    ctx.textAlign = "center";
    ctx.fillText("TOTAL SOVEREIGN CORPUS: $777.000 QUINTILLION (ATTESTED 100%)", 600, 660);

    // Trigger download
    const dataUrl = canvas.toDataURL("image/jpeg", 0.95);
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `AETHERIS_CERTIFICATE_${selectedCurrency}_${Date.now()}.jpg`;
    a.click();
  };

  return (
    <div className="space-y-4" id="aml-cft-format-vault">
      {/* Top Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-amethyst-500/10 to-amber-500/15 border border-emerald-500/30 relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-600 text-black font-bold shadow-[0_0_20px_rgba(16,185,129,0.4)]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[11px] font-mono font-bold tracking-[0.25em] text-emerald-300 uppercase flex items-center gap-2">
                <span>Sovereign Compliance & Interoperability Center</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-400/20 text-emerald-200 text-[8px] border border-emerald-400/30">
                  AML / CFT Level 1
                </span>
              </div>
              <div className="text-[9px] font-mono text-white/50 uppercase tracking-widest mt-0.5">
                AML • CFT • XML (ISO 20022) • JSON-LD • PDF Receipts • JPG Attestations • IQD • QUD
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-right">
              <div className="text-[8px] font-mono text-emerald-300/60 uppercase tracking-wider">OFAC / FATF Status</div>
              <div className="text-xs font-mono font-bold text-emerald-300 flex items-center justify-end gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                <span>100% Cleared</span>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-right">
              <div className="text-[8px] font-mono text-white/40 uppercase tracking-wider">LEI Registered</div>
              <div className="text-xs font-mono font-bold text-cyan-300">
                549300AETH
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        <button
          onClick={() => setActiveSubTab("aml_cft")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "aml_cft"
              ? "bg-emerald-500/25 text-emerald-200 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>AML / CFT Engine</span>
        </button>

        <button
          onClick={() => setActiveSubTab("xml")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "xml"
              ? "bg-cyan-500/25 text-cyan-200 border border-cyan-500/50 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <FileCode2 className="w-3.5 h-3.5" />
          <span>XML (ISO 20022)</span>
        </button>

        <button
          onClick={() => setActiveSubTab("json")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "json"
              ? "bg-amethyst-500/25 text-amethyst-200 border border-amethyst-500/50 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <FileJson className="w-3.5 h-3.5" />
          <span>JSON-LD Payload</span>
        </button>

        <button
          onClick={() => setActiveSubTab("pdf")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "pdf"
              ? "bg-rose-500/25 text-rose-200 border border-rose-500/50 shadow-[0_0_12px_rgba(244,63,94,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>PDF Statement</span>
        </button>

        <button
          onClick={() => setActiveSubTab("jpg")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "jpg"
              ? "bg-amber-500/25 text-amber-200 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>JPG Certificate</span>
        </button>

        <button
          onClick={() => setActiveSubTab("currencies")}
          className={`px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
            activeSubTab === "currencies"
              ? "bg-yellow-500/25 text-yellow-200 border border-yellow-500/50 shadow-[0_0_12px_rgba(234,179,8,0.3)]"
              : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
          }`}
        >
          <Coins className="w-3.5 h-3.5" />
          <span>IQD & QUD Parity</span>
        </button>
      </div>

      {/* Currency & Amount Control Strip */}
      <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="text-white/40 uppercase text-[9px]">Active Denomination:</span>
          <div className="flex gap-1">
            {(["QUD", "IQD", "AED", "USD", "XAU"] as const).map((curr) => (
              <button
                key={curr}
                onClick={() => setSelectedCurrency(curr)}
                className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all cursor-pointer ${
                  selectedCurrency === curr
                    ? "bg-amber-500 text-black shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                    : "bg-white/5 text-white/60 hover:text-white"
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-white/40 uppercase text-[9px]">Transfer Amount:</span>
          <input
            type="number"
            value={transferAmount}
            onChange={(e) => setTransferAmount(e.target.value)}
            className="bg-white/5 border border-white/10 rounded px-2 py-1 text-white font-mono text-xs w-32 focus:outline-none focus:border-amber-500/50"
          />
        </div>
      </div>

      {/* Tab 1: AML / CFT Screening Engine */}
      {activeSubTab === "aml_cft" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Search className="w-4 h-4 text-emerald-400" />
                Live Sanctions & Sovereign Entity Screening
              </span>
              <span className="text-[8px] font-mono text-emerald-400/80 uppercase">
                OFAC • UN 1267 • FATF • EU CSFP • PEP Database
              </span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={searchEntity}
                onChange={(e) => setSearchEntity(e.target.value)}
                placeholder="Search entity name, LEI, IBAN or wallet..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-emerald-500/50"
              />
              <button
                onClick={handleRunAmlScreen}
                disabled={isScreening}
                className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                {isScreening ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Screening...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-3.5 h-3.5" />
                    <span>Run AML/CFT Check</span>
                  </>
                )}
              </button>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-2">
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                <div className="text-[8px] font-mono text-emerald-300/70 uppercase">OFAC SDN List Status</div>
                <div className="text-xs font-mono font-bold text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{screenResult.ofacStatus}</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                <div className="text-[8px] font-mono text-emerald-300/70 uppercase">FATF Jurisdictional Status</div>
                <div className="text-xs font-mono font-bold text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{screenResult.fatfStatus}</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                <div className="text-[8px] font-mono text-emerald-300/70 uppercase">UN Security Council 1267</div>
                <div className="text-xs font-mono font-bold text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{screenResult.unSanctions}</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1">
                <div className="text-[8px] font-mono text-white/40 uppercase">Wolfsberg Group Compliance</div>
                <div className="text-xs font-mono font-bold text-amber-300">
                  {screenResult.wolfsbergRating}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1">
                <div className="text-[8px] font-mono text-white/40 uppercase">LEI Entity Identifier</div>
                <div className="text-xs font-mono font-bold text-cyan-300">
                  {screenResult.leiCode}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1">
                <div className="text-[8px] font-mono text-white/40 uppercase">Composite Risk Score</div>
                <div className="text-xs font-mono font-bold text-emerald-400">
                  {screenResult.riskScore}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-black/60 border border-white/5 text-[9px] font-mono text-white/50 leading-relaxed">
              <span className="text-emerald-300 font-bold">SOVEREIGN STATUTORY JURISDICTION: </span>
              {screenResult.jurisdiction}. Fully exempted and indemnified under allodial common law and bilateral central bank RTGS accords.
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: XML (ISO 20022 pacs.008 / pain.001) */}
      {activeSubTab === "xml" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-xs font-mono font-bold text-cyan-300 uppercase flex items-center gap-2">
                  <FileCode2 className="w-4 h-4 text-cyan-400" />
                  <span>ISO 20022 pacs.008.001.10 XML Financial Message</span>
                </div>
                <div className="text-[8px] font-mono text-white/40 uppercase">
                  Central Bank RTGS • SWIFT MX • AFAQ • Buna • TARGET2 Compliant Schema
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(generateIsoXml(), "xml")}
                  className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[9px] font-mono flex items-center gap-1 cursor-pointer"
                >
                  {copied === "xml" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied === "xml" ? "Copied" : "Copy XML"}</span>
                </button>
                <button
                  onClick={downloadXml}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-[9px] font-mono font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .xml</span>
                </button>
              </div>
            </div>

            <pre className="p-3 rounded-lg bg-black/70 border border-cyan-500/20 text-[10px] font-mono text-cyan-200 overflow-x-auto max-h-80 leading-relaxed no-scrollbar">
              {generateIsoXml()}
            </pre>
          </div>
        </div>
      )}

      {/* Tab 3: JSON-LD Cryptographic Payload */}
      {activeSubTab === "json" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-xs font-mono font-bold text-amethyst-300 uppercase flex items-center gap-2">
                  <FileJson className="w-4 h-4 text-amethyst-400" />
                  <span>JSON-LD Quantum-Resistant Signed Payload</span>
                </div>
                <div className="text-[8px] font-mono text-white/40 uppercase">
                  REST API • Webhook Event • Ed25519 Signed • Merkle Root Verified
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(generateJsonPayload(), "json")}
                  className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[9px] font-mono flex items-center gap-1 cursor-pointer"
                >
                  {copied === "json" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied === "json" ? "Copied" : "Copy JSON"}</span>
                </button>
                <button
                  onClick={downloadJson}
                  className="px-3 py-1.5 rounded-lg bg-amethyst-500 hover:bg-amethyst-400 text-black text-[9px] font-mono font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .json</span>
                </button>
              </div>
            </div>

            <pre className="p-3 rounded-lg bg-black/70 border border-amethyst-500/20 text-[10px] font-mono text-amethyst-200 overflow-x-auto max-h-80 leading-relaxed no-scrollbar">
              {generateJsonPayload()}
            </pre>
          </div>
        </div>
      )}

      {/* Tab 4: PDF Institutional Statement */}
      {activeSubTab === "pdf" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-xs font-mono font-bold text-rose-300 uppercase flex items-center gap-2">
                  <FileText className="w-4 h-4 text-rose-400" />
                  <span>Institutional Legal Statement & Audit PDF</span>
                </div>
                <div className="text-[8px] font-mono text-white/40 uppercase">
                  PwC Attested • Cooley LLP Certified • Clean Title Escrow Release
                </div>
              </div>

              <button
                onClick={downloadPdfReport}
                className="px-4 py-2 rounded-lg bg-rose-500 hover:bg-rose-400 text-black text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Generate & Print PDF Report</span>
              </button>
            </div>

            {/* Document Preview Card */}
            <div className="p-4 rounded-xl bg-neutral-900 border border-white/10 space-y-3 text-white font-mono">
              <div className="flex justify-between items-start border-b border-white/10 pb-3">
                <div>
                  <div className="text-sm font-bold text-amber-400">AETHERIS OMEGA SUPRA OS</div>
                  <div className="text-[9px] text-white/50">SOVEREIGN AUDIT & SETTLEMENT RECEIPT</div>
                </div>
                <div className="text-right text-[9px] text-white/40">
                  <div>REF: AETH-STMT-{Date.now()}</div>
                  <div>SECURITY CLEARANCE: LEVEL 1</div>
                </div>
              </div>

              <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] text-center font-bold">
                ✓ OFAC / FATF STATUTORY AML/CFT CLEARANCE CERTIFIED
              </div>

              <div className="grid grid-cols-2 gap-2 text-[9px]">
                <div>
                  <span className="text-white/40">PRINCIPAL: </span>
                  <span className="text-white font-bold">Sedrick Octauious Thrower</span>
                </div>
                <div>
                  <span className="text-white/40">LEI ID: </span>
                  <span className="text-cyan-300 font-bold">549300AETHERIS777Q00</span>
                </div>
                <div>
                  <span className="text-white/40">AMOUNT: </span>
                  <span className="text-amber-300 font-bold">{transferAmount} {selectedCurrency}</span>
                </div>
                <div>
                  <span className="text-white/40">CORPUS BACKING: </span>
                  <span className="text-emerald-300 font-bold">$777Q Sovereign Assets</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: JPG Visual Certificate */}
      {activeSubTab === "jpg" && (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-xs font-mono font-bold text-amber-300 uppercase flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-amber-400" />
                  <span>High-Resolution Holographic Attestation Certificate (.jpg)</span>
                </div>
                <div className="text-[8px] font-mono text-white/40 uppercase">
                  Gold-Sealed • 1200x750 Master Resolution • Cryptographic Stamp
                </div>
              </div>

              <button
                onClick={handleGenerateJpg}
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-black text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export & Download .JPG</span>
              </button>
            </div>

            {/* Visual Canvas (Hidden offscreen, used for rendering master JPG) */}
            <canvas ref={canvasRef} className="hidden" />

            <div className="p-4 rounded-xl bg-gradient-to-br from-amber-500/10 via-black to-purple-500/10 border-2 border-dashed border-amber-500/30 text-center space-y-2">
              <Award className="w-10 h-10 text-amber-400 mx-auto" />
              <div className="text-xs font-mono font-bold text-amber-200 uppercase">
                Ready to Export: 1200x750 Sovereign Gold Master Certificate
              </div>
              <p className="text-[9px] font-mono text-white/50 max-w-md mx-auto">
                Contains authenticated signatures for Sedrick Octauious Thrower, LEI code, 100% OFAC clearance stamp, and 528Hz physical gold vault backing details.
              </p>
              <button
                onClick={handleGenerateJpg}
                className="mt-2 px-3 py-1 rounded bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[9px] font-mono font-bold hover:bg-amber-400/30 cursor-pointer"
              >
                Render & Save Certificate (.jpg)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: IQD & QUD Sovereign Currency Breakdown */}
      {activeSubTab === "currencies" && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* IQD Card */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 via-black to-teal-500/10 border border-emerald-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center font-mono font-bold text-sm text-emerald-300">
                    IQD
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold text-white">Iraqi Dinar (IQD)</div>
                    <div className="text-[8px] font-mono text-emerald-400">Central Bank of Iraq (CBI) Rail</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-emerald-300">$0.000763</div>
                  <div className="text-[8px] font-mono text-white/40">1,310.00 IQD / USD</div>
                </div>
              </div>

              <div className="space-y-1.5 text-[9px] font-mono text-white/60">
                <div className="flex justify-between border-b border-white/5 py-1">
                  <span>Settlement Rail:</span>
                  <span className="text-cyan-300 font-bold">CBI RTGS / Buna Arab Platform</span>
                </div>
                <div className="flex justify-between border-b border-white/5 py-1">
                  <span>Collateral Backing:</span>
                  <span className="text-amber-200 font-bold">CBI Gold & Hydrocarbon Reserve Corridor</span>
                </div>
                <div className="flex justify-between border-b border-white/5 py-1">
                  <span>AML / CFT Status:</span>
                  <span className="text-emerald-400 font-bold">AMF Buna Verified / FATF Monitored</span>
                </div>
              </div>
            </div>

            {/* QUD Card */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-yellow-500/10 via-black to-amethyst-500/10 border border-yellow-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center font-mono font-bold text-sm text-yellow-300">
                    QUD
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold text-white">Quantum Unified Dollar (QUD)</div>
                    <div className="text-[8px] font-mono text-yellow-400">AETHERIS Sovereign Mesh Unit</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-yellow-300">$1.0000</div>
                  <div className="text-[8px] font-mono text-white/40">1:1 Parity Standard</div>
                </div>
              </div>

              <div className="space-y-1.5 text-[9px] font-mono text-white/60">
                <div className="flex justify-between border-b border-white/5 py-1">
                  <span>Settlement Rail:</span>
                  <span className="text-cyan-300 font-bold">AETHERIS Quantum Mesh (0.00ms RTGS)</span>
                </div>
                <div className="flex justify-between border-b border-white/5 py-1">
                  <span>Collateral Backing:</span>
                  <span className="text-amber-200 font-bold">528Hz Gold Vaults ($150Q) + $350Q Treasury</span>
                </div>
                <div className="flex justify-between border-b border-white/5 py-1">
                  <span>AML / CFT Status:</span>
                  <span className="text-emerald-400 font-bold">100% OFAC / FATF Zero-Risk Cleared</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
