# 🚀 Deploy no GitHub Pages - Guia Passo a Passo

## ✨ O que é GitHub Pages?

GitHub Pages é um serviço **100% GRATUITO** do GitHub que permite hospedar sites estáticos diretamente do seu repositório.

**Vantagens:**
- ✅ **Gratuito e ilimitado**
- ✅ **HTTPS automático** (seguro)
- ✅ **URL automática** (seu-usuario.github.io/projeto)
- ✅ **Fácil de atualizar**
- ✅ **Sem necessidade de servidor**

---

## 📋 PASSO A PASSO COMPLETO

### **PASSO 1: Criar Conta no GitHub**

1. Acesse: [github.com/signup](https://github.com/signup)
2. Preencha:
   - **Email:** seu-email@exemplo.com
   - **Password:** crie uma senha forte
   - **Username:** escolha um nome (ex: `hospital-esperanca`)
3. Clique em **Create account**
4. Confirme o email

**✅ Pronto! Agora você tem uma conta no GitHub.**

---

### **PASSO 2: Criar Repositório**

1. Na página inicial do GitHub, clique em **New** (ou **+ > New repository**)

2. Preencha:
   - **Repository name:** `questionario-qualidade-vida`
   - **Description:** Questionário de Qualidade de Vida - Câncer de Mama
   - **Public** (deixe marcado)
   - ✅ Marque: **Add a README file**
   - Clique em **Create repository**

**✅ Repositório criado!**

---

### **PASSO 3: Fazer Upload dos Arquivos**

#### **Opção A: Interface Web (Mais Fácil)**

1. No seu repositório, clique em **Add file > Upload files**

2. Arraste ou selecione os arquivos:
   ```
   index.html
   README.md
   COMO_COMPARTILHAR.md
   GOOGLE_APPS_SCRIPT.md
   ```

3. Arraste as **pastas inteiras**:
   ```
   css/ (com style.css dentro)
   js/ (com script.js dentro)
   ```

   **⚠️ IMPORTANTE:** Mantenha a estrutura de pastas!
   ```
   questionario-qualidade-vida/
   ├── index.html
   ├── css/
   │   └── style.css
   ├── js/
   │   └── script.js
   └── README.md
   ```

4. Em **Commit changes:**
   - Escreva: `Adicionar questionário completo`
   - Clique em **Commit changes**

**✅ Arquivos enviados!**

#### **Opção B: GitHub Desktop (Para usuários avançados)**

Se você prefere usar um aplicativo:

1. Baixe: [desktop.github.com](https://desktop.github.com/)
2. Clone o repositório
3. Copie os arquivos para a pasta local
4. Commit e Push

---

### **PASSO 4: Ativar GitHub Pages**

1. No seu repositório, clique em **⚙️ Settings** (Configurações)

2. No menu lateral esquerdo, clique em **Pages**

3. Em **Source:**
   - **Branch:** Selecione `main`
   - **Folder:** Selecione `/ (root)`
   - Clique em **Save**

4. Aguarde 2-3 minutos...

5. **Atualize a página**

6. Você verá uma mensagem verde:
   ```
   ✅ Your site is published at https://seu-usuario.github.io/questionario-qualidade-vida/
   ```

**🎉 SITE NO AR!**

---

## 🔗 Seu Link Final

Sua URL será:
```
https://SEU-USUARIO.github.io/questionario-qualidade-vida/
```

**Exemplo:**
```
https://hospital-esperanca.github.io/questionario-qualidade-vida/
```

---

## 📱 COMPARTILHAR COM PACIENTES

### **1. Link Direto**

Copie e compartilhe:
```
https://SEU-USUARIO.github.io/questionario-qualidade-vida/
```

### **2. Email Template**

```
Assunto: Questionário de Qualidade de Vida - [Nome do Hospital]

Olá [Nome da Paciente],

Como parte do seu acompanhamento, gostaríamos que você respondesse a um questionário sobre sua qualidade de vida.

📝 Acesse aqui: https://seu-link.github.io/questionario-qualidade-vida/

⏱️ Tempo estimado: 15-20 minutos
📱 Pode responder pelo celular
💾 Suas respostas são salvas automaticamente

Qualquer dúvida, entre em contato conosco.

Atenciosamente,
Equipe [Nome do Hospital]
```

### **3. WhatsApp Template**

```
Olá! 😊

Aqui está o link do questionário de qualidade de vida que conversamos:

🔗 https://seu-link.github.io/questionario-qualidade-vida/

Leva cerca de 15 minutinhos e pode responder com calma pelo celular 📱

Suas respostas nos ajudam muito a melhorar seu tratamento! 💗

Qualquer dúvida, estou aqui!
```

### **4. SMS Template**

```
[Hospital Esperanca] Olá! Responda o questionário de qualidade de vida em: https://seu-link.github.io/questionario-qualidade-vida
```

---

## 📊 QR CODE

### **Como Gerar:**

1. Acesse: [qr-code-generator.com](https://www.qr-code-generator.com/)

2. Cole seu link:
   ```
   https://seu-usuario.github.io/questionario-qualidade-vida/
   ```

3. Personalize:
   - **Cores:** Rosa (#E91E63) e branco
   - **Logo:** Adicione logo do hospital (opcional)
   - **Tamanho:** Mínimo 300x300px

4. Baixe em **alta resolução** (PNG ou SVG)

### **Onde Usar o QR Code:**

✅ **Consultórios**
- Cartaz A4 na parede
- Porta-folhetos na recepção

✅ **Materiais Impressos**
- Cartão de agendamento
- Folder informativo
- Receita médica (rodapé)

✅ **Digital**
- Assinatura de email da equipe
- Tela de espera do consultório
- Redes sociais do hospital

**📄 Texto sugerido para cartaz:**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

    🩷 QUESTIONÁRIO DE QUALIDADE DE VIDA
    
         [QR CODE AQUI]
    
    📱 Aponte a câmera do celular
    ⏱️ Leva apenas 15 minutos
    💾 Suas respostas são confidenciais
    
    Ajude-nos a melhorar seu tratamento!
    
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 🔄 ATUALIZAR O SITE

### **Quando precisar fazer alterações:**

#### **Método 1: Interface Web**

1. Vá ao seu repositório no GitHub
2. Navegue até o arquivo que deseja editar
3. Clique no ícone **✏️ (lápis)** para editar
4. Faça as alterações
5. Role até embaixo e clique em **Commit changes**
6. Aguarde 1-2 minutos
7. **Atualize seu site** - as mudanças aparecerão!

#### **Método 2: Upload de Novo Arquivo**

1. Clique em **Add file > Upload files**
2. Arraste o arquivo atualizado
3. Marque: **✅ Replace existing files**
4. Commit

---

## 🌐 DOMÍNIO PERSONALIZADO (Opcional)

Se você quiser usar um domínio próprio (ex: `questionario.seuhospital.com.br`):

### **1. Comprar Domínio**
- [Registro.br](https://registro.br/) - R$ 40/ano (.br)
- [GoDaddy](https://www.godaddy.com/pt-br) - R$ 50/ano
- [Hostinger](https://www.hostinger.com.br/) - R$ 39/ano

### **2. Configurar DNS**

No painel do seu provedor de domínio, adicione:

```
Tipo: CNAME
Nome: questionario
Valor: seu-usuario.github.io
```

### **3. Configurar no GitHub**

1. Vá em **Settings > Pages**
2. Em **Custom domain**, digite: `questionario.seuhospital.com.br`
3. Clique em **Save**
4. ✅ Marque: **Enforce HTTPS**

Aguarde 24-48 horas para propagar.

---

## 🔒 SEGURANÇA

### **HTTPS Automático**
✅ GitHub Pages fornece HTTPS automaticamente
✅ Seus dados são criptografados
✅ Selo de segurança no navegador 🔒

### **Privacidade**
- Apenas você e quem você autorizar pode ver os dados no Google Sheets
- O formulário não salva dados no GitHub (apenas o código)
- Dados vão direto para seu Google Sheets privado

---

## 📊 MONITORAR ACESSOS (Opcional)

### **Google Analytics (Gratuito)**

1. Crie conta em: [analytics.google.com](https://analytics.google.com)
2. Copie seu código de rastreamento (começa com `G-XXXXXXXXXX`)
3. Adicione antes do `</head>` no `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

Você poderá ver:
- Quantas pessoas acessaram
- Quanto tempo ficaram
- De onde acessaram (desktop/mobile)
- Taxa de conclusão

---

## 🐛 SOLUÇÃO DE PROBLEMAS

### **Site não carrega (erro 404)**
- Aguarde 2-3 minutos após ativar Pages
- Verifique se `index.html` está na raiz (não dentro de pasta)
- Force refresh: Ctrl+Shift+R (Windows) ou Cmd+Shift+R (Mac)

### **CSS/JS não carregam**
- Verifique se as pastas `css/` e `js/` estão corretas
- Veja se os caminhos no HTML estão corretos: `css/style.css` e `js/script.js`
- Abra Console (F12) para ver erros

### **Mudanças não aparecem**
- Aguarde 1-2 minutos
- Limpe cache: Ctrl+Shift+Delete
- Abra em aba anônima

### **Erro "Build failed"**
- Vá em **Actions** no GitHub
- Veja qual arquivo causou o erro
- Corrija e faça novo commit

---

## 📞 SUPORTE GITHUB

**Documentação oficial:**
- [GitHub Pages](https://docs.github.com/pt/pages)
- [Guia de início rápido](https://docs.github.com/pt/pages/quickstart)

**Comunidade:**
- [Fórum GitHub](https://github.community/)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/github-pages)

---

## ✅ CHECKLIST FINAL

- [ ] Criei conta no GitHub
- [ ] Criei repositório `questionario-qualidade-vida`
- [ ] Fiz upload de todos os arquivos
- [ ] Ativei GitHub Pages
- [ ] Testei o link - site carrega!
- [ ] Configurei Google Apps Script
- [ ] Atualizei URL no `script.js`
- [ ] Testei envio de formulário completo
- [ ] Dados aparecem no Google Sheets
- [ ] Gerei QR Code
- [ ] Testei em celular
- [ ] Preparei template de email/WhatsApp
- [ ] Compartilhei com primeira paciente teste

---

## 🎉 PARABÉNS!

Seu questionário está:
- ✅ **Online** e acessível 24/7
- ✅ **Seguro** com HTTPS
- ✅ **Responsivo** (funciona em celular)
- ✅ **Salvando dados** no Google Sheets
- ✅ **Gratuito** para sempre

**Agora é só compartilhar com as pacientes!** 💗

---

## 📈 EVOLUÇÃO FUTURA

Quando seu projeto crescer, considere:

1. **Domínio próprio** (questionario.seuhospital.com.br)
2. **Backend próprio** para mais controle
3. **Dashboard personalizado** para análises
4. **Integração com prontuário eletrônico**
5. **App mobile nativo** (iOS/Android)

Mas por enquanto, esta solução é perfeita para começar! 🚀