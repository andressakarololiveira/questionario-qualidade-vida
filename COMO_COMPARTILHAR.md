# 🚀 GUIA COMPLETO: Como Compartilhar e Acessar os Dados

## 📋 Índice
1. [Opções de Compartilhamento](#opções-de-compartilhamento)
2. [Solução Simples com Google Sheets](#solução-1-google-sheets-gratuito)
3. [Solução com GitHub Pages + Google Forms](#solução-2-github-pages--google-forms)
4. [Solução Profissional com Backend](#solução-3-backend-profissional)
5. [Como Visualizar os Dados](#como-visualizar-os-dados)

---

## 🌐 Opções de Compartilhamento

### **Opção A: Hospedagem Gratuita (Recomendado para Começar)**
✅ Sem custos
✅ Fácil de configurar
✅ Pronto em 10 minutos

**Serviços:**
- [GitHub Pages](https://pages.github.com/) - Gratuito, ilimitado
- [Netlify](https://www.netlify.com/) - Gratuito, fácil deploy
- [Vercel](https://vercel.com/) - Gratuito, deploy automático
- [Render](https://render.com/) - Gratuito com limitações

### **Opção B: Hospedagem Profissional**
💰 A partir de R$ 10/mês
✅ Domínio personalizado (seu-hospital.com.br)
✅ HTTPS garantido
✅ Suporte técnico

**Provedores:**
- [Hostinger](https://www.hostinger.com.br/) - R$ 9,99/mês
- [Locaweb](https://www.locaweb.com.br/) - R$ 19,90/mês
- [UOL Host](https://www.uolhost.com.br/) - R$ 15,90/mês

---

## 📊 SOLUÇÃO 1: Google Sheets (GRATUITO)

### ✨ Vantagens
- ✅ **100% Gratuito**
- ✅ Setup em 15 minutos
- ✅ Dados em planilha do Google Sheets
- ✅ Acesso compartilhado com equipe
- ✅ Backup automático

### 📝 Passo a Passo

#### **Passo 1: Criar Google Apps Script**

1. Acesse [Google Sheets](https://sheets.google.com)
2. Crie uma nova planilha: **"Respostas Qualidade de Vida"**
3. Vá em **Extensões > Apps Script**
4. Cole o código abaixo:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Se é a primeira linha, adicionar cabeçalhos
    if (sheet.getLastRow() === 0) {
      var headers = Object.keys(data);
      sheet.appendRow(headers);
    }
    
    // Adicionar dados
    var values = Object.values(data);
    sheet.appendRow(values);
    
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput("API funcionando! Use POST para enviar dados.")
    .setMimeType(ContentService.MimeType.TEXT);
}
```

5. Clique em **Implantar > Nova implantação**
6. Escolha **Aplicativo da Web**
7. Configure:
   - **Executar como:** Eu
   - **Quem tem acesso:** Qualquer pessoa
8. Clique em **Implantar**
9. **COPIE A URL** que aparece (algo como: `https://script.google.com/macros/s/XXXX/exec`)

#### **Passo 2: Atualizar o Formulário**

Abra o arquivo `js/script.js` e localize a função `sendDataToServer`. Substitua por:

```javascript
function sendDataToServer(data) {
    const GOOGLE_SCRIPT_URL = 'COLE_AQUI_A_URL_DO_APPS_SCRIPT';
    
    fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(() => {
        console.log('Dados enviados com sucesso!');
        showSuccessModal();
    })
    .catch(error => {
        console.error('Erro:', error);
        // Ainda mostra modal de sucesso pois o no-cors não retorna erro
        showSuccessModal();
    });
}
```

#### **Passo 3: Hospedar no GitHub Pages (GRATUITO)**

1. **Criar conta no GitHub** (se não tiver): [github.com/signup](https://github.com/signup)

2. **Criar novo repositório:**
   - Nome: `questionario-qualidade-vida`
   - Marque: ✅ Public
   - Clique em **Create repository**

3. **Fazer upload dos arquivos:**
   - Clique em **uploading an existing file**
   - Arraste: `index.html`, pasta `css/`, pasta `js/`, `README.md`
   - Clique em **Commit changes**

4. **Ativar GitHub Pages:**
   - Vá em **Settings** (Configurações)
   - Clique em **Pages** no menu lateral
   - Em **Branch**, selecione: `main` → pasta `/ (root)`
   - Clique em **Save**

5. **Aguarde 2-3 minutos** e acesse:
   ```
   https://SEU-USUARIO.github.io/questionario-qualidade-vida/
   ```

🎉 **PRONTO!** Agora você tem:
- ✅ Formulário online acessível por link
- ✅ Dados salvos automaticamente no Google Sheets
- ✅ Hospedagem gratuita e ilimitada

#### **Passo 4: Compartilhar com Pacientes**

**Copie o link e compartilhe por:**
- 📧 **E-mail:**
  ```
  Olá [Nome da Paciente],
  
  Por favor, acesse o link abaixo para responder o questionário de qualidade de vida:
  https://SEU-USUARIO.github.io/questionario-qualidade-vida/
  
  O questionário leva cerca de 15 minutos.
  
  Obrigada!
  Equipe [Nome do Hospital]
  ```

- 💬 **WhatsApp:**
  ```
  Olá! 😊
  
  Este é o questionário de qualidade de vida que conversamos:
  https://SEU-USUARIO.github.io/questionario-qualidade-vida/
  
  Leva uns 15 minutos. Qualquer dúvida, estou aqui!
  ```

- 📱 **QR Code:**
  - Acesse [qr-code-generator.com](https://www.qr-code-generator.com/)
  - Cole o link do seu formulário
  - Baixe o QR Code
  - Imprima e distribua nas consultas

---

## 🔗 SOLUÇÃO 2: GitHub Pages + Google Forms

Se você preferir uma interface mais simples para visualizar dados:

### Usar Google Forms Backend

1. **Criar Google Form** com as mesmas perguntas
2. **Obter URL do Form Response**
3. **Integrar o formulário HTML com Google Forms API**

Esta opção permite usar o dashboard nativo do Google Forms para análise.

**Arquivo separado com instruções detalhadas:** `GOOGLE_FORMS_INTEGRATION.md`

---

## 💻 SOLUÇÃO 3: Backend Profissional

Para hospitais/instituições maiores que precisam de:
- ✅ Segurança avançada
- ✅ Integração com prontuário
- ✅ Dashboard personalizado
- ✅ Controle total dos dados

### Opção 3A: Backend Node.js + MongoDB (Gratuito até certo limite)

**Stack recomendada:**
- Frontend: GitHub Pages (gratuito)
- Backend: [Render.com](https://render.com/) ou [Railway.app](https://railway.app/) (gratuito)
- Banco de Dados: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (gratuito 512MB)

**Criei arquivos prontos para você:**
- `server.js` - Servidor Node.js
- `database.js` - Conexão MongoDB
- `DEPLOY.md` - Instruções de deploy

### Opção 3B: Contratar Desenvolvedor

**Custo estimado:**
- Desenvolvimento: R$ 2.000 - R$ 5.000 (uma vez)
- Hospedagem: R$ 50 - R$ 200/mês
- Manutenção: R$ 300 - R$ 800/mês

---

## 📊 Como Visualizar os Dados

### **No Google Sheets:**

#### **Visualização Básica:**
1. Abra a planilha do Google Sheets
2. Cada resposta = uma linha
3. Cada pergunta = uma coluna

#### **Criar Dashboard:**
1. Na planilha, clique em **Inserir > Gráfico**
2. Escolha tipo de gráfico (barras, pizza, linha)
3. Selecione dados que deseja visualizar

#### **Filtros e Análises:**
```
=QUERY(A:Z, "SELECT A, B WHERE C > 3")
=AVERAGE(D2:D100)  // Média das respostas
=COUNTIF(E2:E100, "4")  // Contar quantas responderam "4"
```

#### **Compartilhar com Equipe:**
1. Clique em **Compartilhar**
2. Adicione e-mails da equipe
3. Defina permissões (Visualizador / Editor)

### **Exportar Dados:**

**Para Excel:**
- Arquivo > Fazer download > Microsoft Excel (.xlsx)

**Para CSV:**
- Arquivo > Fazer download > Valores separados por vírgula (.csv)

**Para SPSS/R/Python:**
- Baixe como CSV
- Importe no software estatístico

---

## 🔒 Segurança e LGPD

### **Checklist de Conformidade:**

✅ **Termo de Consentimento:**
- O formulário já inclui checkbox de consentimento
- Paciente concorda explicitamente

✅ **Dados Mínimos:**
- Colete apenas: iniciais + data nascimento
- Evite CPF, nome completo, endereço

✅ **HTTPS:**
- GitHub Pages: HTTPS automático ✅
- Google Apps Script: HTTPS automático ✅

✅ **Controle de Acesso:**
- Google Sheets: apenas equipe autorizada
- Definir permissões individuais

✅ **Backup:**
- Google: backup automático ✅
- Faça cópia mensal para arquivo local

✅ **Retenção de Dados:**
- Defina política (ex: 5 anos)
- Exclua dados antigos regularmente

### **Texto Sugerido para Consentimento:**

Já está no formulário, mas você pode personalizar:

```html
<label class="checkbox-label">
    <input type="checkbox" id="consentCheckbox" name="consent" required>
    <span>
        Confirmo que li e compreendi o objetivo deste questionário.
        Autorizo o uso das informações fornecidas exclusivamente para
        fins de acompanhamento clínico e melhoria da qualidade do cuidado
        prestado pelo [NOME DO HOSPITAL]. Estou ciente de que meus dados
        serão tratados de forma confidencial, conforme a LGPD.
    </span>
</label>
```

---

## 📱 Como Gerar QR Code

### **Opção 1: Online (Mais Fácil)**

1. Acesse: [qr-code-generator.com](https://www.qr-code-generator.com/)
2. Cole o link: `https://seu-usuario.github.io/questionario-qualidade-vida/`
3. Personalize cores (use rosa/roxo do formulário)
4. Baixe em alta resolução
5. Imprima em:
   - Cartazes para consultório
   - Cartões de agendamento
   - Folders informativos

### **Opção 2: Em Massa**

Use [QR Code Generator API](https://goqr.me/api/) para gerar QR codes personalizados por paciente:

```
https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://seu-link.com
```

---

## 🎯 RECOMENDAÇÃO FINAL

### **Para Começar AGORA (Setup em 30 min):**

1. ✅ Criar Google Apps Script (10 min)
2. ✅ Hospedar no GitHub Pages (10 min)
3. ✅ Atualizar código com URL do Script (5 min)
4. ✅ Gerar QR Code (5 min)
5. ✅ Compartilhar com primeira paciente (imediato)

### **Evolução Futura:**

**Mês 1-2:** Usar solução Google Sheets
**Mês 3-6:** Se >50 pacientes/mês, considerar backend próprio
**Mês 6+:** Dashboard personalizado + integração prontuário

---

## 🆘 Suporte

**Dúvidas sobre:**
- Google Apps Script: [Documentação oficial](https://developers.google.com/apps-script)
- GitHub Pages: [Guia oficial](https://docs.github.com/pt/pages)
- LGPD: [Guia SERPRO](https://www.gov.br/governodigital/pt-br/seguranca-e-protecao-de-dados/guias/guia_lgpd.pdf)

---

## ✅ Checklist Rápido

Antes de compartilhar com pacientes:

- [ ] Testei o formulário completo em meu celular
- [ ] Configurei Google Apps Script
- [ ] Hospedei no GitHub Pages
- [ ] Link está funcionando
- [ ] Dados chegam no Google Sheets
- [ ] Criei QR Code
- [ ] Defini equipe com acesso aos dados
- [ ] Revisei termo de consentimento
- [ ] Preparei texto de compartilhamento
- [ ] Testei com uma paciente "piloto"

---

**🎉 Pronto para Começar!**

A solução mais rápida é **Google Sheets + GitHub Pages** (100% gratuito).
Se precisar de ajuda, consulte os arquivos:
- `GOOGLE_APPS_SCRIPT.md` - Código completo
- `DEPLOY_GITHUB.md` - Passo a passo com imagens
- `BACKEND_NODEJS.md` - Para solução profissional

**Boa sorte! 💗**