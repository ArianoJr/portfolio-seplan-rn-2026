/**
 * ============================================================================
 * CONFIGURAÇÃO DO PAINEL — PORTFÓLIO DE PROJETOS SEPLAN/RN 2026
 * ============================================================================
 * Link CSV publicado da aba Portfolio já configurado abaixo.
 * Caso precise trocar a planilha no futuro, basta substituir o valor de
 * GOOGLE_SHEETS_CSV_URL ou usar o botão "Baixar config.js pronto" no painel.
 * ============================================================================
 */
window.SEPLAN_DASHBOARD_CONFIG = {
  // Link CSV publicado da sua planilha Google Sheets (já preenchido):
  GOOGLE_SHEETS_CSV_URL: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQSfeMmMO12sNUzPUmaUy5IMXvMgpb3sKNrzAVAeTp7msZez0yvJVHSKOcsMyAVuhup_kkdQRWFHhiR/pub?gid=2128862016&single=true&output=csv",

  // Mapeamento opcional de colunas (deixe "" para detecção automática inteligente)
  COLUMN_MAP: {
    id: "",
    titulo: "",
    objeto: "",
    valor: "",
    orgao: "",
    programa: "",
    municipio: "",
    situacao: "",
    governo: "",
    ppa: "",
    ods: ""
  },

  // Identidade institucional
  TITULO: "Portfólio de Projetos Monitorados",
  SUBTITULO: "SEPLAN/RN · Sala de Situação Estratégica 2026",

  // Atualização automática em minutos (0 = atualiza ao abrir ou clicar em Atualizar)
  ATUALIZACAO_AUTO_MIN: 0
};
