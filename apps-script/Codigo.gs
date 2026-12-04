// Lab Digital: recebe o formulário do site e grava uma linha na planilha.
// Cole este código no Apps Script da planilha (Extensões > Apps Script) e publique como app da Web.

const ABA = 'Inscrições';
const CAMPOS = ['enviado_em', 'nome', 'faixa_idade', 'area', 'trilha_interesse', 'ja_produz', 'horas_semana', 'consentimento'];
const LIMITES = { nome: 60, area: 80 };

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    if (p.site) return resposta('ignorado'); // campo invisível: robô
    if (p.consentimento !== 'sim') return resposta('sem consentimento');

    const planilha = SpreadsheetApp.getActiveSpreadsheet();
    let aba = planilha.getSheetByName(ABA);
    if (!aba) {
      aba = planilha.insertSheet(ABA);
      aba.appendRow(['Enviado em', 'Nome', 'Faixa de idade', 'Área de atuação', 'Trilha de interesse', 'Já produz', 'Horas por semana', 'Consentimento']);
      aba.setFrozenRows(1);
    }
    const linha = CAMPOS.map(function (c) {
      let v = String(p[c] || '').trim();
      if (LIMITES[c]) v = v.slice(0, LIMITES[c]);
      if (/^[=+\-@]/.test(v)) v = "'" + v; // impede fórmula injetada
      return v;
    });
    aba.appendRow(linha);
    return resposta('ok');
  } finally {
    lock.releaseLock();
  }
}

function resposta(texto) {
  return ContentService.createTextOutput(texto);
}
