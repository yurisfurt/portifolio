import React, { useEffect, useState } from 'react';
import { X, Check, Copy, Terminal, FlaskConical, FileCheck, ExternalLink } from 'lucide-react';
import { Project } from '../types';
import { RastriginSurface3D } from './RastriginSurface3D';
import { useLanguage } from '../context/LanguageContext';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { t, language } = useLanguage();
  const tr = (pt: string, en: string, de: string) => (language === 'pt' ? pt : language === 'de' ? de : en);
  const [copied, setCopied] = useState(false);
  const [automationView, setAutomationView] = useState<'apps-script' | 'n8n-gif'>('apps-script');

  useEffect(() => {
    setAutomationView('apps-script');
  }, [project?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const handleCopyCode = () => {
    if (!project.codeSnippet) return;
    navigator.clipboard.writeText(project.codeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1B2933]/75 backdrop-blur-xs overflow-y-auto">
      <div
        className="relative w-full max-w-3xl my-6 bg-[#FFFFFF] dark:bg-[#283B47] text-[#223747] dark:text-[#F5F2EC] rounded-2xl border border-[#E3DED7] dark:border-[#364C59] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-[#E3DED7] dark:border-[#364C59]">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#5B7382] dark:text-[#9EB3BF] font-mono">
              <span>{project.categoryLabel}</span>
              <span>·</span>
              <span className="flex items-center gap-1 text-[#D96B27] dark:text-[#F28C38] font-semibold">
                <FileCheck className="w-3.5 h-3.5" />
                <span>{project.provenanceLabel || t.projects.confirmedDeliverable}</span>
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#223747] dark:text-[#F5F2EC] mt-1.5 tracking-tight">
              {project.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#5B7382] dark:text-[#9EB3BF] mt-1 font-mono">
              {project.subtitle}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#5B7382] hover:text-[#223747] dark:text-[#9EB3BF] dark:hover:text-[#F5F2EC] rounded-lg border border-[#E3DED7] dark:border-[#364C59] transition-colors shrink-0"
            title={`${t.projects.close} (ESC)`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[78vh] overflow-y-auto">
          {/* Specifications */}
          {project.specs && project.specs.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-lg bg-[#F7F5F1] dark:bg-[#1B2933] border border-[#E3DED7] dark:border-[#364C59]">
              {project.specs.map((spec, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-[11px] text-[#5B7382] dark:text-[#9EB3BF] font-mono">{spec.label}</span>
                  <span className="text-xs font-semibold text-[#223747] dark:text-[#F5F2EC] font-mono mt-0.5">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Defesa Civil PDCE 2027: Merged Hero + Two Separate Deliverable Topics (Portal & Central) */}
          {project.id === 'defesa-civil-dashboard' && (
            <div className="space-y-5">
              {/* Merged Overview Image */}
              <div className="rounded-xl border border-[#E3DED7] dark:border-[#364C59] overflow-hidden bg-[#F7F5F1] dark:bg-[#1B2933]">
                <div className="p-3 bg-[#FFFFFF] dark:bg-[#283B47] border-b border-[#E3DED7] dark:border-[#364C59] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-medium text-[#223747] dark:text-[#F5F2EC]">
                    {tr(
                      'Ecossistema PDCE 2027 · Portal de Inscrições & Central de Dados',
                      'PDCE 2027 Ecosystem · Registration Portal & Data Hub',
                      'Ökosystem PDCE 2027 · Anmeldeportal & Datenzentrale'
                    )}
                  </span>
                  <span className="text-[11px] font-mono text-[#D96B27] dark:text-[#F28C38] font-semibold">
                    Eng. Yuri Furtwaengler
                  </span>
                </div>
                <div className="p-2 sm:p-4 bg-[#1B2933]/5 dark:bg-black/30 flex justify-center">
                  <img
                    src="./assets/aistudio/image_bd5070be.png"
                    alt="Portal de Inscrições e Central de Dados PDCE 2027"
                    className="w-full h-auto max-h-[420px] object-contain rounded-lg border border-[#E3DED7] dark:border-[#364C59] shadow-sm bg-white"
                  />
                </div>
              </div>

              {/* Separate Topics: Portal de Inscrições vs Central de Dados */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Topic 1: Portal de Inscrições */}
                <div className="rounded-xl border border-[#E3DED7] dark:border-[#364C59] overflow-hidden bg-[#FFFFFF] dark:bg-[#283B47] flex flex-col">
                  <div className="p-3.5 border-b border-[#E3DED7] dark:border-[#364C59] bg-[#F7F5F1] dark:bg-[#1B2933]">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#D96B27] dark:text-[#F28C38]">
                      {tr('Tópico 01 · Google Apps Script', 'Topic 01 · Google Apps Script', 'Thema 01 · Google Apps Script')}
                    </span>
                    <h4 className="text-sm font-bold text-[#223747] dark:text-[#F5F2EC] mt-0.5">
                      {tr('Portal de Inscrições PDCE 2027', 'PDCE 2027 Registration Portal', 'Anmeldeportal PDCE 2027')}
                    </h4>
                  </div>

                  <div className="bg-[#F7F5F1] dark:bg-[#1B2933] border-b border-[#E3DED7] dark:border-[#364C59]">
                    <img
                      src="./assets/aistudio/image_4262d16d.png"
                      alt="Portal de Inscrições PDCE 2027"
                      className="w-full h-44 object-cover object-top"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-4 space-y-2 text-xs text-[#223747]/85 dark:text-[#F5F2EC]/85 leading-relaxed flex-1">
                    <p>
                      {tr(
                        'Site web desenvolvido integralmente em Google Apps Script para centralizar o fluxo de entrada das escolas e professores no programa.',
                        'Web portal built entirely in Google Apps Script to handle school and teacher enrollment in the program.',
                        'Vollständig in Google Apps Script entwickeltes Webportal zur Registrierung von Schulen und Lehrkräften im Programm.'
                      )}
                    </p>
                    <ul className="space-y-1 text-[11px] text-[#5B7382] dark:text-[#9EB3BF]">
                      <li>
                        • {tr(
                          'Inscrição online da escola e do professor',
                          'Online school & teacher registration',
                          'Online-Anmeldung von Schule und Lehrkraft'
                        )}
                      </li>
                      <li>
                        • {tr(
                          'Download de cola de respostas seguindo regra de preenchimento',
                          'Rule-based answer-key cheat sheet download',
                          'Regelbasierter Download der Antwortvorlage'
                        )}
                      </li>
                      <li>
                        • {tr(
                          'Página dedicada para dúvidas dos participantes',
                          'Dedicated FAQ / Q&A support page',
                          'Eigene Hilfeseite für häufige Fragen (FAQ)'
                        )}
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Topic 2: Central de Dados */}
                <div className="rounded-xl border border-[#E3DED7] dark:border-[#364C59] overflow-hidden bg-[#FFFFFF] dark:bg-[#283B47] flex flex-col">
                  <div className="p-3.5 border-b border-[#E3DED7] dark:border-[#364C59] bg-[#F7F5F1] dark:bg-[#1B2933]">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#D96B27] dark:text-[#F28C38]">
                      {tr('Tópico 02 · Painel de Consulta', 'Topic 02 · Lookup Dashboard', 'Thema 02 · Auswertungs-Dashboard')}
                    </span>
                    <h4 className="text-sm font-bold text-[#223747] dark:text-[#F5F2EC] mt-0.5">
                      {tr('Central de Dados PDCE 2027', 'PDCE 2027 Data Hub', 'Datenzentrale PDCE 2027')}
                    </h4>
                  </div>

                  <div className="bg-[#F7F5F1] dark:bg-[#1B2933] border-b border-[#E3DED7] dark:border-[#364C59]">
                    <img
                      src="./assets/aistudio/image_96dc0a8d.png"
                      alt="Central de Dados Programa Defesa Civil na Escola 2027"
                      className="w-full h-44 object-cover object-top"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-4 space-y-2 text-xs text-[#223747]/85 dark:text-[#F5F2EC]/85 leading-relaxed flex-1">
                    <p>
                      {tr(
                        'Painel público conectado à planilha oficial da Defesa Civil para consulta rápida de informações cadastrais pelos professores de toda SC.',
                        'Public dashboard linked to Civil Defense’s official spreadsheet so teachers statewide can check registration records.',
                        'Öffentliches Dashboard mit Anbindung an die offizielle Zivilschutz-Tabelle zur schnellen Einsicht für Lehrkräfte in ganz SC.'
                      )}
                    </p>
                    <ul className="space-y-1 text-[11px] text-[#5B7382] dark:text-[#9EB3BF]">
                      <li>
                        • {tr(
                          'Consulta de situação da escola e cadastro docente 2027',
                          '2027 school & teacher registration status lookup',
                          'Abfrage des Schul- und Lehrkräftestatus 2027'
                        )}
                      </li>
                      <li>
                        • {tr(
                          'Filtros por Município, Escola, COREDEC, CRE e COMPDEC',
                          'Filtering by Municipality, School, COREDEC, CRE & COMPDEC',
                          'Filter nach Gemeinde, Schule, COREDEC, CRE & COMPDEC'
                        )}
                      </li>
                      <li>
                        • {tr(
                          'Solução gratuita com recursos já disponíveis ao órgão público',
                          'Zero-cost tooling built on existing public resources',
                          'Kostenlose Lösung auf Basis vorhandener Behördenwerkzeuge'
                        )}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Overview, Parameters & Interactive 3D for Computational Optimization */}
          {project.id === 'rastrigin-optimization' && (
            <div className="space-y-4">
              {/* Overview Benchmark Card */}
              <div className="rounded-xl border border-[#E3DED7] dark:border-[#364C59] overflow-hidden bg-[#0E1A2A]">
                <div className="p-3 bg-[#F7F5F1] dark:bg-[#283B47] border-b border-[#E3DED7] dark:border-[#364C59] flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                  <span className="font-mono font-medium text-[#223747] dark:text-[#F5F2EC]">
                    {t.projects.benchmarkGraphTitle}
                  </span>
                  <span className="font-mono text-[#0F766E] dark:text-[#2DD4BF] text-[11px] font-bold">
                    2,49× · 59,8% {tr('menos tempo', 'faster', 'weniger Zeit')} (4 {tr('proc', 'proc', 'Proz')})
                  </span>
                </div>
                <div className="p-2 sm:p-4 flex justify-center bg-[#0E1A2A]">
                  <img
                    src="./assets/aistudio/overview_337417fc.png"
                    alt="Smart Heuristic — Dividir o trabalho. Medir o resultado."
                    className="w-full h-auto max-h-[400px] object-contain rounded-lg border border-[#283B47]"
                  />
                </div>
                <div className="px-4 py-2.5 bg-[#F7F5F1] dark:bg-[#283B47] border-t border-[#E3DED7] dark:border-[#364C59] text-xs font-mono text-[#5B7382] dark:text-[#9EB3BF]">
                  {t.projects.benchmarkGraphSubtitle}
                </div>
              </div>

              {/* Parameters & 3D Measured Configs Photo Card */}
              <div className="rounded-xl border border-[#E3DED7] dark:border-[#364C59] overflow-hidden bg-[#0E1A2A]">
                <div className="p-3 bg-[#F7F5F1] dark:bg-[#283B47] border-b border-[#E3DED7] dark:border-[#364C59] flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                  <span className="font-mono font-medium text-[#223747] dark:text-[#F5F2EC]">
                    {tr(
                      'Parâmetros: Efeito do Número de Processos & TREE (Configurações Medidas)',
                      'Parameters: Process Count Effect & TREE (Measured Configurations)',
                      'Parameter: Einfluss der Prozessanzahl & TREE (Gemessene Konfigurationen)'
                    )}
                  </span>
                  <span className="font-mono text-[#D96B27] dark:text-[#F28C38] text-[11px] font-bold">
                    {tr(
                      'Blocos 16.384 vs 131.072 · 35/35 Validadas',
                      'Blocks 16,384 vs 131,072 · 35/35 Validated',
                      'Blöcke 16.384 vs. 131.072 · 35/35 validiert'
                    )}
                  </span>
                </div>
                <div className="p-2 sm:p-4 flex justify-center bg-[#0E1A2A]">
                  <img
                    src="./assets/aistudio/parameters_6dd0d8cb.png"
                    alt="Efeito do número de processos e TREE configurações medidas em 3D"
                    className="w-full h-auto max-h-[380px] object-contain rounded-lg border border-[#283B47]"
                  />
                </div>
                <div className="px-4 py-2.5 bg-[#F7F5F1] dark:bg-[#283B47] border-t border-[#E3DED7] dark:border-[#364C59] text-xs font-mono text-[#5B7382] dark:text-[#9EB3BF]">
                  {tr(
                    'Ganho = mediana sequencial / mediana da configuração. Comparação entre Divisão fixa e TREE (blocos 16.384 e 131.072).',
                    'Gain = sequential median / configuration median. Comparison between Fixed split and TREE (blocks 16,384 and 131,072).',
                    'Gewinn = sequenzieller Median / Konfigurations-Median. Vergleich zwischen fester Teilung und TREE (Blöcke 16.384 und 131.072).'
                  )}
                </div>
              </div>

              {/* Interactive 3D Simulation */}
              <div className="rounded-xl border border-[#E3DED7] dark:border-[#364C59] overflow-hidden">
                <div className="p-3 bg-[#F7F5F1] dark:bg-[#1B2933] border-b border-[#E3DED7] dark:border-[#364C59] flex items-center justify-between text-xs">
                  <span className="font-mono font-medium text-[#223747] dark:text-[#F5F2EC]">
                    {t.projects.interactive3DTitle}
                  </span>
                  <span className="font-mono text-[#D96B27] dark:text-[#F28C38] text-[11px] font-semibold">
                    {t.projects.interactive3DActive}
                  </span>
                </div>
                <div className="p-2 bg-[#F7F5F1] dark:bg-[#1B2933]">
                  <RastriginSurface3D />
                </div>
              </div>
            </div>
          )}

          {/* Automations Visual Showcase: Google Apps Script Architecture & n8n Animated GIF */}
          {project.id === 'n8n-automation-pipeline' && (
            <div className="space-y-3">
              <div className="rounded-xl border border-[#E3DED7] dark:border-[#364C59] overflow-hidden bg-[#F7F5F1] dark:bg-[#1B2933]">
                <div className="p-3 bg-[#FFFFFF] dark:bg-[#283B47] border-b border-[#E3DED7] dark:border-[#364C59] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-medium text-[#223747] dark:text-[#F5F2EC]">
                    {tr(
                      'Fluxos Automatizados · Google Apps Script & n8n',
                      'Automated Workflows · Google Apps Script & n8n',
                      'Automatisierte Abläufe · Google Apps Script & n8n'
                    )}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setAutomationView('apps-script')}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors ${
                        automationView === 'apps-script'
                          ? 'bg-[#D96B27] text-white dark:bg-[#F28C38] dark:text-[#1B2933]'
                          : 'bg-[#F7F5F1] dark:bg-[#1B2933] text-[#5B7382] dark:text-[#9EB3BF] hover:text-[#223747] dark:hover:text-[#F5F2EC]'
                      }`}
                    >
                      {tr(
                        '1. Processo Google Apps Script',
                        '1. Google Apps Script Flow',
                        '1. Google Apps Script Prozess'
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAutomationView('n8n-gif')}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors ${
                        automationView === 'n8n-gif'
                          ? 'bg-[#D96B27] text-white dark:bg-[#F28C38] dark:text-[#1B2933]'
                          : 'bg-[#F7F5F1] dark:bg-[#1B2933] text-[#5B7382] dark:text-[#9EB3BF] hover:text-[#223747] dark:hover:text-[#F5F2EC]'
                      }`}
                    >
                      {tr(
                        '2. Pipeline Animado n8n',
                        '2. n8n Animated Pipeline',
                        '2. Animierte n8n-Pipeline'
                      )}
                    </button>
                  </div>
                </div>

                <div className="p-2 sm:p-4 bg-[#1B2933]/5 dark:bg-black/30 flex justify-center">
                  <img
                    src={
                      automationView === 'apps-script'
                        ? './assets/aistudio/image_820956e5.png'
                        : './assets/aistudio/automacao/n8n-workflow.gif'
                    }
                    alt={
                      automationView === 'apps-script'
                        ? 'Fluxo completo em Google Apps Script e Google Sheets para o PDCE 2027'
                        : 'Demonstração animada de execução de pipeline no n8n'
                    }
                    className="w-full h-auto max-h-[420px] object-contain rounded-lg border border-[#E3DED7] dark:border-[#364C59] shadow-sm bg-[#0E1A2A]"
                  />
                </div>

                <div className="px-4 py-2 bg-[#FFFFFF] dark:bg-[#283B47] border-t border-[#E3DED7] dark:border-[#364C59] text-[11px] font-mono text-[#5B7382] dark:text-[#9EB3BF]">
                  {automationView === 'apps-script'
                    ? tr(
                        'Processo automatizado da Defesa Civil: Portal de Inscrições → Google Sheets & Apps Script (regras, cola de respostas, dúvidas e e-mails) → Central de Dados 2027.',
                        'Civil Defense automated process: Registration Portal → Google Sheets & Apps Script (validation rules, answer-key cheat sheet, FAQ & emails) → 2027 Data Hub.',
                        'Automatisierter Zivilschutz-Prozess: Anmeldeportal → Google Sheets & Apps Script (Regeln, Antwortvorlage, FAQ & E-Mails) → Datenzentrale 2027.'
                      )
                    : tr(
                        'Execução em n8n conectando Webhooks, tratamento de dados em Python, PostgreSQL e alertas automáticos.',
                        'n8n workflow connecting HTTP Webhooks, Python normalization, PostgreSQL persistence, and automated alerts.',
                        'n8n-Workflow mit HTTP-Webhooks, Python-Datenbereinigung, PostgreSQL-Speicherung und automatischen Benachrichtigungen.'
                      )}
                </div>
              </div>

              {/* 2-Card Selector for Apps Script Diagram & n8n GIF */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAutomationView('apps-script')}
                  className={`text-left rounded-xl overflow-hidden border transition-all bg-[#FFFFFF] dark:bg-[#283B47] ${
                    automationView === 'apps-script'
                      ? 'border-[#D96B27] dark:border-[#F28C38] ring-1 ring-[#D96B27]/40 dark:ring-[#F28C38]/40'
                      : 'border-[#E3DED7] dark:border-[#364C59] hover:border-[#D96B27]/50 dark:hover:border-[#F28C38]/50'
                  }`}
                >
                  <div className="aspect-video bg-[#F7F5F1] dark:bg-[#1B2933] overflow-hidden border-b border-[#E3DED7] dark:border-[#364C59]">
                    <img
                      src="./assets/aistudio/image_820956e5.png"
                      alt="Fluxo Google Apps Script Defesa Civil"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-2.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold text-[#223747] dark:text-[#F5F2EC]">
                      Google Apps Script · PDCE 2027
                    </span>
                    <span className="text-[10px] font-mono text-[#5B7382] dark:text-[#9EB3BF]">
                      {tr('Fluxo Completo', 'Full Flow', 'Vollständiger Ablauf')}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAutomationView('n8n-gif')}
                  className={`text-left rounded-xl overflow-hidden border transition-all bg-[#FFFFFF] dark:bg-[#283B47] ${
                    automationView === 'n8n-gif'
                      ? 'border-[#D96B27] dark:border-[#F28C38] ring-1 ring-[#D96B27]/40 dark:ring-[#F28C38]/40'
                      : 'border-[#E3DED7] dark:border-[#364C59] hover:border-[#D96B27]/50 dark:hover:border-[#F28C38]/50'
                  }`}
                >
                  <div className="aspect-video bg-[#1B2933] overflow-hidden border-b border-[#E3DED7] dark:border-[#364C59]">
                    <img
                      src="./assets/aistudio/automacao/n8n-workflow.gif"
                      alt="Pipeline n8n animado"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-2.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold text-[#223747] dark:text-[#F5F2EC]">
                      {tr('Pipeline n8n (GIF)', 'n8n Pipeline (GIF)', 'n8n-Pipeline (GIF)')}
                    </span>
                    <span className="text-[10px] font-mono text-[#5B7382] dark:text-[#9EB3BF]">
                      Webhooks & ETL
                    </span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Overview */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#D96B27] dark:text-[#F28C38] mb-2 font-semibold">
              {t.projects.overview}
            </h3>
            <p className="text-xs sm:text-sm text-[#223747]/90 dark:text-[#F5F2EC]/90 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Challenge & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-[#F7F5F1] dark:bg-[#1B2933] border border-[#E3DED7] dark:border-[#364C59]">
              <h4 className="text-xs font-mono font-semibold text-[#223747] dark:text-[#F5F2EC] uppercase tracking-wider mb-2">
                {t.projects.challenge}
              </h4>
              <p className="text-xs sm:text-sm text-[#223747]/85 dark:text-[#F5F2EC]/85 leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[#F7F5F1] dark:bg-[#1B2933] border border-[#E3DED7] dark:border-[#364C59]">
              <h4 className="text-xs font-mono font-semibold text-[#223747] dark:text-[#F5F2EC] uppercase tracking-wider mb-2">
                {t.projects.solution}
              </h4>
              <p className="text-xs sm:text-sm text-[#223747]/85 dark:text-[#F5F2EC]/85 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Methodology */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#D96B27] dark:text-[#F28C38] mb-3 font-semibold">
              {t.projects.methodology}
            </h3>
            <ul className="space-y-2">
              {project.methodology.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#223747]/90 dark:text-[#F5F2EC]/90">
                  <span className="text-[#D96B27] dark:text-[#F28C38] font-mono text-xs mt-0.5">•</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Code Snippet if present */}
          {project.codeSnippet && (
            <div className="rounded-lg overflow-hidden border border-[#E3DED7] dark:border-[#364C59] bg-[#1B2933]">
              <div className="flex items-center justify-between px-4 py-2 bg-[#283B47] border-b border-[#364C59]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#F5F2EC]">
                  <Terminal className="w-3.5 h-3.5 text-[#E5A94C]" />
                  <span>{project.codeSnippet.filename}</span>
                </div>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-[#F5F2EC] hover:text-[#FFFFFF] rounded bg-[#364C59] transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#E8B665]" /> : <Copy className="w-3.5 h-3.5 text-[#9EB3BF]" />}
                  <span>{copied ? t.projects.codeCopied : t.projects.copyCode}</span>
                </button>
              </div>
              <pre className="p-4 text-xs font-mono text-[#F5F2EC] overflow-x-auto leading-relaxed">
                {project.codeSnippet.code}
              </pre>
            </div>
          )}

          {/* Tech Stack */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#D96B27] dark:text-[#F28C38] mb-2 font-semibold">
              {t.projects.techStack}
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              {project.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs font-mono text-[#223747] dark:text-[#F5F2EC] bg-[#F7F5F1] dark:bg-[#1B2933] border border-[#E3DED7] dark:border-[#364C59] px-2 py-0.5 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end p-4 border-t border-[#E3DED7] dark:border-[#364C59]">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[#223747] dark:text-[#F5F2EC] hover:bg-[#F7F5F1] dark:hover:bg-[#1B2933] rounded-lg border border-[#E3DED7] dark:border-[#364C59] transition-colors"
          >
            {t.projects.close}
          </button>
        </div>
      </div>
    </div>
  );
};
