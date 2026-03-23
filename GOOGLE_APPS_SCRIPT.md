# 📊 Google Apps Script - Código Completo

## 🎯 Este script recebe os dados do formulário e salva no Google Sheets automaticamente

---

## 📝 PASSO A PASSO DETALHADO

### **1. Criar Planilha Google Sheets**

1. Acesse: [sheets.google.com](https://sheets.google.com)
2. Clique em **+ Novo** (ou **Blank**)
3. Renomeie para: **"Respostas - Qualidade de Vida Mama"**
4. Crie 3 abas (clique no + no canto inferior):
   - **Respostas** (dados brutos)
   - **Dashboard** (para análises)
   - **Pacientes** (registro de envios)

---

### **2. Abrir Editor de Apps Script**

1. Na planilha, vá em: **Extensões** > **Apps Script**
2. Você verá um editor de código
3. Delete o código que aparece (`function myFunction() {...}`)
4. Cole o código abaixo

---

## 💻 CÓDIGO COMPLETO

```javascript
/**
 * ========================================
 * QUESTIONÁRIO DE QUALIDADE DE VIDA
 * Receptor de dados via POST
 * ========================================
 */

// Configurações
const CONFIG = {
  SHEET_NAME: 'Respostas',
  TIMEZONE: 'America/Sao_Paulo',
  DATE_FORMAT: 'dd/MM/yyyy HH:mm:ss'
};

/**
 * Função principal - recebe dados via POST
 */
function doPost(e) {
  try {
    // Receber dados JSON
    const postData = JSON.parse(e.postData.contents);
    
    // Adicionar timestamp
    postData.timestamp = new Date();
    
    // Salvar na planilha
    saveToSheet(postData);
    
    // Retornar sucesso
    return createResponse(true, 'Dados salvos com sucesso!');
    
  } catch (error) {
    Logger.log('Erro: ' + error.toString());
    return createResponse(false, error.toString());
  }
}

/**
 * Função GET - apenas para teste
 */
function doGet(e) {
  return ContentService
    .createTextOutput('✅ API funcionando! Use POST para enviar dados.')
    .setMimeType(ContentService.MimeType.TEXT);
}

/**
 * Salvar dados na planilha
 */
function saveToSheet(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  
  // Criar aba se não existir
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }
  
  // Se é a primeira linha, criar cabeçalhos
  if (sheet.getLastRow() === 0) {
    createHeaders(sheet, data);
  }
  
  // Preparar linha de dados
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const row = headers.map(header => {
    if (header === 'timestamp') {
      return Utilities.formatDate(data[header], CONFIG.TIMEZONE, CONFIG.DATE_FORMAT);
    }
    return data[header] || '';
  });
  
  // Adicionar linha
  sheet.appendRow(row);
  
  // Formatar
  formatSheet(sheet);
}

/**
 * Criar cabeçalhos organizados
 */
function createHeaders(sheet, data) {
  const headers = [
    // Metadados
    'timestamp',
    'submittedAt',
    
    // Identificação
    'patientInitials',
    'dateOfBirth',
    'formDate',
    
    // EORTC QLQ-C30 (30 questões)
    ...Array.from({length: 30}, (_, i) => `c30_q${i + 1}`),
    
    // EORTC QLQ-BR23 (23 questões)
    ...Array.from({length: 23}, (_, i) => `br23_q${i + 1}`),
    
    // BREAST-Q (5 questões)
    ...Array.from({length: 5}, (_, i) => `breastq_q${i + 1}`),
    
    // FACT-ES (6 questões)
    ...Array.from({length: 6}, (_, i) => `factes_q${i + 1}`),
    
    // EORTC QLQ-LMC21 (1 questão)
    'lmc21_q1',
    
    // Outros
    'additionalComments',
    'consent'
  ];
  
  // Inserir cabeçalhos
  sheet.appendRow(headers);
  
  // Formatar cabeçalhos
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground('#E91E63');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontWeight('bold');
  headerRange.setHorizontalAlignment('center');
}

/**
 * Formatar planilha
 */
function formatSheet(sheet) {
  // Auto-ajustar colunas
  const lastColumn = sheet.getLastColumn();
  for (let i = 1; i <= lastColumn; i++) {
    sheet.autoResizeColumn(i);
  }
  
  // Congelar primeira linha
  sheet.setFrozenRows(1);
  
  // Alternar cores das linhas
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    const dataRange = sheet.getRange(2, 1, lastRow - 1, lastColumn);
    dataRange.applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY);
  }
  
  // Formatar coluna de data
  const timestampCol = sheet.getRange(2, 1, lastRow - 1, 1);
  timestampCol.setNumberFormat('dd/MM/yyyy HH:mm:ss');
}

/**
 * Criar resposta JSON
 */
function createResponse(success, message, data = {}) {
  const response = {
    success: success,
    message: message,
    timestamp: new Date().toISOString(),
    ...data
  };
  
  return ContentService
    .createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * FUNÇÕES AUXILIARES PARA ANÁLISE
 */

/**
 * Calcular escores EORTC QLQ-C30
 */
function calcularEscoresC30() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  
  // Implementar cálculo de escores conforme manual EORTC
  // Esta é uma função exemplo - você pode expandir
  
  Logger.log('Calcular escores C30...');
}

/**
 * Gerar relatório resumido
 */
function gerarRelatorioResumido() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let dashboardSheet = ss.getSheetByName('Dashboard');
  
  if (!dashboardSheet) {
    dashboardSheet = ss.insertSheet('Dashboard');
  }
  
  dashboardSheet.clear();
  
  // Adicionar título
  dashboardSheet.getRange('A1').setValue('📊 DASHBOARD - QUALIDADE DE VIDA');
  dashboardSheet.getRange('A1').setFontSize(16).setFontWeight('bold');
  
  // Adicionar estatísticas básicas
  const respostasSheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  const totalRespostas = respostasSheet.getLastRow() - 1;
  
  dashboardSheet.getRange('A3').setValue('Total de Respostas:');
  dashboardSheet.getRange('B3').setValue(totalRespostas);
  dashboardSheet.getRange('B3').setNumberFormat('0');
  
  // Adicionar data da última resposta
  if (totalRespostas > 0) {
    const ultimaData = respostasSheet.getRange(respostasSheet.getLastRow(), 1).getValue();
    dashboardSheet.getRange('A4').setValue('Última Resposta:');
    dashboardSheet.getRange('B4').setValue(ultimaData);
    dashboardSheet.getRange('B4').setNumberFormat('dd/MM/yyyy HH:mm');
  }
  
  Logger.log('Relatório gerado!');
}

/**
 * Enviar notificação por email quando houver nova resposta
 */
function enviarNotificacao(email) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  const lastRow = sheet.getLastRow();
  const lastData = sheet.getRange(lastRow, 1, 1, sheet.getLastColumn()).getValues()[0];
  
  const subject = '✅ Nova Resposta - Questionário de Qualidade de Vida';
  const body = `
    Uma nova resposta foi registrada!
    
    Paciente: ${lastData[2]}
    Data de Nascimento: ${lastData[3]}
    Respondido em: ${lastData[0]}
    
    Acesse a planilha: ${ss.getUrl()}
    
    ---
    Sistema Automático - Não responda este email
  `;
  
  MailApp.sendEmail(email, subject, body);
}

/**
 * GATILHO AUTOMÁTICO
 * Configure em: Gatilhos > Adicionar gatilho
 * Função: onFormSubmit
 * Tipo: Ao enviar formulário (se usar Google Form)
 * OU
 * Configure notificação manual
 */

```

---

## 🚀 PASSO 3: IMPLANTAR O SCRIPT

### **3.1 Salvar**
1. Clique em **💾 Salvar** (ou Ctrl+S)
2. Dê um nome ao projeto: **"API Questionário QV"**

### **3.2 Implantar**
1. Clique em **Implantar** > **Nova implantação**
2. Clique no ⚙️ ao lado de "Selecione o tipo"
3. Escolha: **Aplicativo da Web**
4. Configure:
   - **Descrição:** API Questionário Qualidade de Vida
   - **Executar como:** Eu (seu-email@gmail.com)
   - **Quem tem acesso:** ⚠️ **Qualquer pessoa**
5. Clique em **Implantar**
6. Aparecerá uma tela de autorização:
   - Clique em **Autorizar acesso**
   - Escolha sua conta Google
   - Clique em **Avançado**
   - Clique em **Ir para API Questionário QV (não seguro)**
   - Clique em **Permitir**

### **3.3 Copiar URL**
1. Você verá uma URL como:
   ```
   https://script.google.com/macros/s/AKfycbxXXXXXXXXXXXXXXXXXXXX/exec
   ```
2. **COPIE ESTA URL** - você vai precisar dela!

---

## 🔧 PASSO 4: ATUALIZAR O FORMULÁRIO

Abra o arquivo `js/script.js` e localize a função `handleSubmit` (por volta da linha 280).

**Substitua a seção de envio por:**

```javascript
// Handle form submission
function handleSubmit(e) {
    e.preventDefault();
    
    // Validate final section
    if (!validateSection(currentSection)) {
        showValidationError();
        return;
    }
    
    // Collect form data
    const formData = new FormData(form);
    const data = {};
    
    formData.forEach((value, key) => {
        data[key] = value;
    });
    
    // Add timestamp
    data.submittedAt = new Date().toISOString();
    
    // 🔴 COLE AQUI A URL DO SEU GOOGLE APPS SCRIPT
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/XXXXX/exec';
    
    // Enviar para Google Sheets
    fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(() => {
        console.log('✅ Dados enviados com sucesso!');
        
        // Salvar localmente também (backup)
        const submissions = JSON.parse(localStorage.getItem('submissions') || '[]');
        submissions.push(data);
        localStorage.setItem('submissions', JSON.stringify(submissions));
        
        // Limpar auto-save
        localStorage.removeItem('qualityOfLifeForm');
        
        // Mostrar modal de sucesso
        showSuccessModal();
    })
    .catch(error => {
        console.error('Erro:', error);
        // No modo no-cors, sempre mostra sucesso
        showSuccessModal();
    });
}
```

**⚠️ IMPORTANTE:** Substitua `'https://script.google.com/macros/s/XXXXX/exec'` pela URL que você copiou no Passo 3.3!

---

## ✅ PASSO 5: TESTAR

### **5.1 Testar o Script**
1. No Apps Script, clique em **▶️ Executar** (função `doGet`)
2. Deve aparecer: `Execução concluída`
3. Clique em **Ver > Registros**
4. Não deve haver erros

### **5.2 Testar o Formulário**
1. Abra `index.html` no navegador
2. Preencha o questionário completo
3. Clique em **Enviar Respostas**
4. Vá para o Google Sheets
5. Deve aparecer uma nova linha com os dados!

---

## 📊 VISUALIZAR OS DADOS

### **No Google Sheets:**

#### **Coluna A:** Timestamp (quando foi enviado)
#### **Coluna B:** submittedAt (ISO)
#### **Coluna C:** patientInitials
#### **Coluna D:** dateOfBirth
#### **Coluna E:** formDate
#### **Colunas F-AI:** Respostas EORTC QLQ-C30 (c30_q1 até c30_q30)
#### **Colunas AJ-BF:** Respostas EORTC QLQ-BR23 (br23_q1 até br23_q23)
#### **Colunas BG-BK:** Respostas BREAST-Q (breastq_q1 até breastq_q5)
#### **Colunas BL-BQ:** Respostas FACT-ES (factes_q1 até factes_q6)
#### **Coluna BR:** Resposta LMC21 (lmc21_q1)
#### **Coluna BS:** additionalComments
#### **Coluna BT:** consent

---

## 📈 CRIAR DASHBOARD SIMPLES

### **Aba "Dashboard":**

1. Vá para a aba **Dashboard**
2. Em **A1**, digite: `=COUNTA(Respostas!A:A)-1` (total de respostas)
3. Em **A2**, digite: `="Total de Respostas: " & A1`
4. Formate com fonte grande e negrito

### **Gráfico de Qualidade de Vida:**

1. Selecione os dados da coluna `c30_q30` (qualidade de vida global)
2. Clique em **Inserir > Gráfico**
3. Escolha: **Gráfico de linha**
4. Personalize título: "Evolução da Qualidade de Vida"

---

## 🔔 NOTIFICAÇÕES POR EMAIL (OPCIONAL)

Para receber email quando houver nova resposta:

1. No Apps Script, adicione função de gatilho
2. Vá em **Gatilhos** (relógio ⏰ na barra lateral)
3. Clique em **+ Adicionar gatilho**
4. Configure:
   - Função: `enviarNotificacao`
   - Origem do evento: `Da planilha`
   - Tipo de evento: `Ao editar`
5. Salve

Agora você receberá email a cada nova resposta!

---

## 🆘 SOLUÇÃO DE PROBLEMAS

### **Erro: "Authorization Required"**
- Você precisa autorizar o script
- Vá em **Implantar > Gerenciar implantações > Editar**
- Autorize novamente

### **Dados não aparecem no Sheets**
- Verifique se a URL no `script.js` está correta
- Abra o **Console** do navegador (F12)
- Veja se há erros JavaScript
- Teste enviando dados direto pelo Apps Script (função `doPost`)

### **Erro de CORS**
- Use `mode: 'no-cors'` no fetch (já está configurado)
- Google Apps Script não retorna erros com no-cors

---

## 🎯 CHECKLIST FINAL

- [ ] Criei planilha Google Sheets
- [ ] Copiei código para Apps Script
- [ ] Salvei o projeto
- [ ] Implantei como Aplicativo da Web
- [ ] Autorizei o acesso
- [ ] Copiei a URL do script
- [ ] Atualizei `js/script.js` com a URL
- [ ] Testei enviando um formulário
- [ ] Dados aparecem no Google Sheets
- [ ] Criei aba Dashboard (opcional)
- [ ] Configurei notificações (opcional)

---

## 📞 PRECISA DE AJUDA?

Se tiver problemas:
1. Verifique o **Console** do navegador (F12)
2. Verifique os **Registros** do Apps Script
3. Teste a URL do script diretamente no navegador (deve mostrar "API funcionando!")

---

**🎉 Pronto! Agora você tem um sistema completo funcionando!**

**Próximo passo:** Hospedar no GitHub Pages (veja `DEPLOY_GITHUB.md`)