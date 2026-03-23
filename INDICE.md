# 📚 ÍNDICE GERAL DO PROJETO

## 🎯 Bem-vindo ao Sistema de Questionário de Qualidade de Vida!

Este projeto contém **tudo que você precisa** para implementar um questionário eletrônico profissional para avaliar qualidade de vida em pacientes com câncer de mama não metastático.

---

## 📁 ESTRUTURA DE ARQUIVOS

```
questionario-qualidade-vida/
│
├── 📄 index.html                    # Formulário principal (65 perguntas)
├── 📁 css/
│   └── style.css                    # Estilos profissionais e responsivos
├── 📁 js/
│   └── script.js                    # Lógica, validação e interatividade
│
├── 📖 DOCUMENTAÇÃO:
│   ├── README.md                    # Documentação técnica completa
│   ├── INICIO_RAPIDO.md            # ⭐ COMECE AQUI - Resumo executivo
│   ├── COMO_PUBLICAR.md            # ⭐ Guia completo para publicar (NOVO!)
│   ├── COMO_COMPARTILHAR.md        # Todas as opções de compartilhamento
│   ├── GOOGLE_APPS_SCRIPT.md       # Setup Google Sheets (15 min)
│   ├── DEPLOY_GITHUB.md            # Hospedar no GitHub Pages (15 min)
│   ├── LINK_COMPARTILHAR.md        # Como obter e usar seu link
│   ├── TEMPLATES_COMUNICACAO.md    # Templates prontos (email, WhatsApp, SMS)
│   └── FAQ.md                       # Perguntas frequentes
│
└── 📋 INDICE.md                     # ⭐ ESTE ARQUIVO
```

---

## 🚀 POR ONDE COMEÇAR?

### **👋 Primeira Vez Aqui?**

Leia nesta ordem:

1. **`INICIO_RAPIDO.md`** ⭐
   - Visão geral do projeto
   - O que foi entregue
   - Checklist de implementação

2. **`COMO_COMPARTILHAR.md`**
   - Opções de hospedagem (gratuita vs paga)
   - Solução recomendada (GitHub + Google Sheets)
   - Guia de 3 passos

3. **`GOOGLE_APPS_SCRIPT.md`**
   - Configurar Google Sheets para receber dados
   - Código pronto para copiar e colar
   - Passo a passo com prints

4. **`DEPLOY_GITHUB.md`**
   - Hospedar formulário no GitHub Pages
   - 100% gratuito e ilimitado
   - URL automática funcionando

5. **`LINK_COMPARTILHAR.md`**
   - Como obter seu link
   - Criar link curto
   - Gerar QR Code

6. **`TEMPLATES_COMUNICACAO.md`**
   - Templates de email prontos
   - Mensagens WhatsApp
   - Cartazes e materiais gráficos

---

## 📖 GUIA DE LEITURA POR NECESSIDADE

### **🎯 "Quero implementar AGORA"**
→ `INICIO_RAPIDO.md` + `GOOGLE_APPS_SCRIPT.md` + `DEPLOY_GITHUB.md`
⏱️ Tempo total: **30-45 minutos**

### **🔗 "Como compartilhar com pacientes?"**
→ `LINK_COMPARTILHAR.md` + `TEMPLATES_COMUNICACAO.md`
⏱️ Tempo total: **15 minutos**

### **💾 "Como ver os dados coletados?"**
→ `GOOGLE_APPS_SCRIPT.md` (seção "Visualizar os Dados")
⏱️ Tempo total: **5 minutos**

### **🎨 "Como personalizar cores/logo?"**
→ `README.md` (seção "Personalização")
⏱️ Tempo total: **10-20 minutos**

### **🐛 "Estou com problemas técnicos"**
→ `FAQ.md` + `DEPLOY_GITHUB.md` (seção "Solução de Problemas")
⏱️ Tempo total: **Variável**

### **📊 "Como analisar os dados?"**
→ `GOOGLE_APPS_SCRIPT.md` (seção "Análise de Dados")
→ Manual de Pontuação EORTC (link externo)
⏱️ Tempo total: **30 minutos**

### **🔒 "Está conforme LGPD?"**
→ `COMO_COMPARTILHAR.md` (seção "Segurança e LGPD")
⏱️ Tempo total: **10 minutos**

---

## 📄 DESCRIÇÃO DETALHADA DOS ARQUIVOS

### **🔵 APLICAÇÃO WEB**

#### **`index.html`** (103 KB)
- Formulário completo HTML5
- 7 seções organizadas
- 65 perguntas dos questionários validados:
  - EORTC QLQ-C30 (30 itens)
  - EORTC QLQ-BR23 (23 itens)
  - BREAST-Q (5 itens)
  - FACT-ES (6 itens)
  - EORTC QLQ-LMC21 (1 item)
- Estrutura semântica e acessível

#### **`css/style.css`** (16 KB)
- Design moderno e profissional
- Cores rosa/roxo (tema câncer de mama)
- 100% responsivo:
  - Mobile (320px+)
  - Tablet (768px+)
  - Desktop (1200px+)
- Animações suaves
- Modo de impressão

#### **`js/script.js`** (17 KB)
- Navegação entre seções
- Validação em tempo real
- Barra de progresso dinâmica
- Auto-save (localStorage)
- Perguntas condicionais (Q35, Q46)
- Prevenção de perda de dados
- Acessibilidade (navegação por teclado)
- Integração com Google Apps Script

---

### **🟢 DOCUMENTAÇÃO PRINCIPAL**

#### **`INICIO_RAPIDO.md`** ⭐ (8.9 KB)
**O QUE É:** Resumo executivo do projeto
**PARA QUEM:** Todos - comece aqui!
**CONTEÚDO:**
- O que foi entregue
- Características principais
- 3 passos para implementar
- Custos (gratuito vs pago)
- Checklist completo
- Próximos passos

#### **`README.md`** (11.4 KB)
**O QUE É:** Documentação técnica completa
**PARA QUEM:** Desenvolvedores e equipe técnica
**CONTEÚDO:**
- Características do sistema
- Estrutura de arquivos
- Instruções de uso
- Personalização
- Referências científicas
- Licenças

---

### **🟡 GUIAS DE IMPLEMENTAÇÃO**

#### **`COMO_COMPARTILHAR.md`** (10.8 KB)
**O QUE É:** Todas as opções para compartilhar
**PARA QUEM:** Coordenadores do projeto
**CONTEÚDO:**
- Opções de hospedagem
- Solução 1: Google Sheets (gratuito)
- Solução 2: GitHub Pages + Forms
- Solução 3: Backend profissional
- Como visualizar dados
- Segurança e LGPD

#### **`GOOGLE_APPS_SCRIPT.md`** (13.1 KB)
**O QUE É:** Setup completo do Google Sheets
**PARA QUEM:** Quem vai configurar o sistema
**CONTEÚDO:**
- Passo a passo visual
- Código completo pronto para copiar
- Como implantar
- Como testar
- Solução de problemas
- Funções auxiliares
- Notificações por email

#### **`DEPLOY_GITHUB.md`** (9.4 KB)
**O QUE É:** Hospedar no GitHub Pages
**PARA QUEM:** Quem vai colocar formulário no ar
**CONTEÚDO:**
- O que é GitHub Pages
- Criar conta GitHub
- Criar repositório
- Upload de arquivos
- Ativar GitHub Pages
- Obter link final
- Atualizar o site
- Domínio personalizado (opcional)

---

### **🟠 GUIAS DE USO**

#### **`LINK_COMPARTILHAR.md`** (8.1 KB)
**O QUE É:** Como obter e usar seu link
**PARA QUEM:** Equipe que vai enviar para pacientes
**CONTEÚDO:**
- Como obter o link do GitHub Pages
- Construir manualmente
- Criar link curto (Bitly, TinyURL)
- Gerar QR Code
- Como compartilhar (email, WhatsApp, SMS)
- Monitorar acessos
- Checklist antes de compartilhar

#### **`TEMPLATES_COMUNICACAO.md`** (12.5 KB)
**O QUE É:** Templates prontos para usar
**PARA QUEM:** Equipe de comunicação com pacientes
**CONTEÚDO:**
- Email - primeiro envio
- Email - lembrete
- Email - follow-up
- WhatsApp - diversos cenários
- SMS
- Cartazes para consultório
- Cartões de agendamento
- Folders informativos
- Posts redes sociais
- Script para vídeo
- Script para ligação telefônica
- Dicas de comunicação

---

### **🔴 SUPORTE**

#### **`FAQ.md`** (Perguntas Frequentes)
**O QUE É:** Respostas para dúvidas comuns
**PARA QUEM:** Todos
**CONTEÚDO:**
- Questões gerais
- Compartilhamento
- Dados e segurança
- Questões técnicas
- Personalização
- Problemas comuns
- Análise de dados
- Custos
- Equipe
- Suporte

---

## 🎯 FLUXO RECOMENDADO DE IMPLEMENTAÇÃO

```
📖 1. LER
   └─→ INICIO_RAPIDO.md
   └─→ COMO_COMPARTILHAR.md

⚙️ 2. CONFIGURAR
   └─→ GOOGLE_APPS_SCRIPT.md (15 min)
   └─→ DEPLOY_GITHUB.md (15 min)

🔗 3. PREPARAR
   └─→ LINK_COMPARTILHAR.md (5 min)
   └─→ TEMPLATES_COMUNICACAO.md (10 min)

✅ 4. TESTAR
   └─→ Preencher formulário completo
   └─→ Verificar dados no Sheets
   └─→ Testar em celular

🚀 5. LANÇAR
   └─→ Enviar para pacientes piloto (5-10)
   └─→ Coletar feedback
   └─→ Ajustar se necessário
   └─→ Lançar para todas

📊 6. MONITORAR
   └─→ Taxa de resposta
   └─→ Análise de dados
   └─→ Feedback contínuo
```

---

## ⏱️ TEMPO TOTAL ESTIMADO

| Fase | Tempo |
|------|-------|
| **Leitura inicial** | 30 min |
| **Configuração técnica** | 30 min |
| **Preparação de materiais** | 15 min |
| **Testes** | 15 min |
| **TOTAL** | **~1h30min** |

---

## 📊 CONTEÚDO TOTAL DO PROJETO

| Tipo | Quantidade | Tamanho Total |
|------|-----------|---------------|
| Arquivos HTML | 1 | 103 KB |
| Arquivos CSS | 1 | 16 KB |
| Arquivos JavaScript | 1 | 17 KB |
| Arquivos Markdown (docs) | 8 | ~90 KB |
| **TOTAL** | **11 arquivos** | **~226 KB** |

---

## 🎓 RECURSOS EDUCACIONAIS

### **Para Aprender Mais:**

**GitHub Pages:**
- [Documentação oficial](https://docs.github.com/pt/pages)
- [Tutorial em vídeo](https://www.youtube.com/results?search_query=github+pages+tutorial)

**Google Apps Script:**
- [Documentação oficial](https://developers.google.com/apps-script)
- [Guia para iniciantes](https://www.youtube.com/results?search_query=google+apps+script+tutorial)

**EORTC QLQ:**
- [Site oficial](https://qol.eortc.org/)
- [Manual de pontuação](https://www.eortc.org/app/uploads/sites/2/2018/02/SCmanual.pdf)

**ICHOM:**
- [Breast Cancer Standard Set](https://connect.ichom.org/breast-cancer/)
- [Implementação](https://ichom.org/patient-centered-outcome-measures/)

---

## 💡 DICAS DE USO DESTE ÍNDICE

1. **Marque** os arquivos que já leu (✓)
2. **Destaque** os mais importantes para seu caso
3. **Compartilhe** este índice com a equipe
4. **Volte aqui** sempre que precisar encontrar algo
5. **Use Ctrl+F** para buscar palavras-chave

---

## 🆘 PRECISA DE AJUDA?

### **Ordem de consulta:**

1. **Procure no arquivo específico** relacionado à sua dúvida
2. **Consulte `FAQ.md`** para dúvidas comuns
3. **Veja seção "Solução de Problemas"** nos guias
4. **Busque documentação oficial** (links acima)
5. **Pergunte em fóruns** (Stack Overflow, GitHub Community)

---

## ✅ CHECKLIST GERAL DO PROJETO

### **Fase 1: Preparação**
- [ ] Li `INICIO_RAPIDO.md`
- [ ] Li `COMO_COMPARTILHAR.md`
- [ ] Decidi qual solução usar (GitHub + Sheets)
- [ ] Reservei 1-2 horas para implementação

### **Fase 2: Configuração**
- [ ] Segui `GOOGLE_APPS_SCRIPT.md`
- [ ] Google Sheets configurado
- [ ] URL do Apps Script copiada
- [ ] Segui `DEPLOY_GITHUB.md`
- [ ] Conta GitHub criada
- [ ] Repositório criado
- [ ] Arquivos enviados
- [ ] GitHub Pages ativado
- [ ] Link funcionando

### **Fase 3: Integração**
- [ ] Atualizei `js/script.js` com URL do Apps Script
- [ ] Testei envio de formulário
- [ ] Dados chegam no Google Sheets

### **Fase 4: Preparação para Uso**
- [ ] Li `LINK_COMPARTILHAR.md`
- [ ] Obtive meu link do GitHub Pages
- [ ] Criei link curto (Bitly)
- [ ] Gerei QR Code
- [ ] Li `TEMPLATES_COMUNICACAO.md`
- [ ] Personalizei templates de comunicação

### **Fase 5: Teste**
- [ ] Testei em desktop
- [ ] Testei em celular
- [ ] Testei em tablet
- [ ] Preenchi formulário completo
- [ ] Dados apareceram no Sheets corretamente

### **Fase 6: Lançamento**
- [ ] Testei com 2-3 pacientes piloto
- [ ] Coletei feedback
- [ ] Ajustei conforme necessário
- [ ] Preparei equipe
- [ ] Lancei para todas as pacientes

### **Fase 7: Monitoramento**
- [ ] Monitorando taxa de resposta
- [ ] Enviando lembretes
- [ ] Analisando dados
- [ ] Ajustando tratamentos conforme QoL

---

## 🎉 CONCLUSÃO

Este índice é seu **mapa** para navegar pelo projeto. Use-o sempre que precisar encontrar informações específicas.

**Lembre-se:** Tudo está documentado. Se tiver dúvida, a resposta está aqui! 📚

---

**🚀 Pronto para começar? Vá para `INICIO_RAPIDO.md`!**

**💗 Boa sorte com seu projeto de qualidade de vida!**