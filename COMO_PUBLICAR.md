# 🚀 GUIA COMPLETO: Como Publicar o Questionário

## 📋 ÍNDICE
1. [Visão Geral](#visão-geral)
2. [Método 1: GitHub Pages (RECOMENDADO)](#método-1-github-pages-gratuito-e-fácil)
3. [Método 2: Netlify (Alternativa)](#método-2-netlify-ainda-mais-fácil)
4. [Método 3: Hospedagem Profissional](#método-3-hospedagem-profissional)
5. [Testando o Site](#testando-o-site-publicado)
6. [Obtendo o Link](#obtendo-o-link-para-compartilhar)
7. [Solução de Problemas](#solução-de-problemas)

---

## 🎯 VISÃO GERAL

**O que significa "publicar"?**
= Colocar o formulário na internet para que qualquer pessoa com o link possa acessar.

**O que você precisa:**
- ✅ Os arquivos do projeto (index.html, css/, js/)
- ✅ 20-30 minutos
- ✅ Email (para criar conta)
- ✅ Nenhum conhecimento técnico avançado!

**Resultado final:**
Um link como: `https://seu-nome.github.io/questionario/` que você compartilha com pacientes.

---

---

# 🎯 MÉTODO 1: GitHub Pages (GRATUITO E FÁCIL)

## ⭐ POR QUE USAR GITHUB PAGES?

✅ **100% Gratuito** para sempre
✅ **Sem limites** de acesso ou armazenamento
✅ **HTTPS automático** (seguro)
✅ **Fácil de atualizar**
✅ **Confiável** (usado por milhões de sites)

---

## 📝 PASSO A PASSO COMPLETO

### **ETAPA 1: Criar Conta no GitHub (5 minutos)**

#### 1.1 - Acessar o Site
- Abra seu navegador
- Acesse: **[github.com](https://github.com)**

#### 1.2 - Clicar em "Sign Up" (Cadastrar)
- No canto superior direito, clique em **"Sign up"**

#### 1.3 - Preencher Dados
```
Email: seu-email@exemplo.com
Password: [Crie uma senha forte]
Username: [Escolha um nome]
```

**💡 DICA para Username:**
- Use algo profissional: `hospital-esperanca`, `clinica-vida`, `oncologia-hsp`
- Evite números aleatórios
- Será parte da URL do seu site!

#### 1.4 - Verificar Email
- Abra seu email
- Clique no link de verificação que o GitHub enviou
- Pronto! Conta criada! ✅

---

### **ETAPA 2: Criar Repositório (5 minutos)**

**O que é repositório?** 
É como uma "pasta" no GitHub onde você guarda seus arquivos.

#### 2.1 - Criar Novo Repositório
- Após fazer login, clique no **botão verde "New"** (ou "+" no canto superior direito > "New repository")

#### 2.2 - Configurar o Repositório

Preencha os campos:

```
Repository name: questionario-qualidade-vida
Description: Questionário de Qualidade de Vida - Câncer de Mama
```

**⚠️ IMPORTANTE:**
- ✅ Marque: **Public** (público)
- ✅ Marque: **Add a README file**

#### 2.3 - Criar
- Clique no botão verde **"Create repository"**
- Pronto! Repositório criado! ✅

---

### **ETAPA 3: Fazer Upload dos Arquivos (10 minutos)**

#### 3.1 - Abrir o Repositório
Você já está nele! Deve ver uma página com o nome do repositório no topo.

#### 3.2 - Upload dos Arquivos
- Clique em **"Add file"** > **"Upload files"**

#### 3.3 - Selecionar os Arquivos

**OPÇÃO A - Arrastar e Soltar:**
- Abra a pasta onde estão os arquivos do projeto no seu computador
- Selecione TODOS os arquivos e pastas:
  ```
  index.html
  README.md
  INICIO_RAPIDO.md
  COMO_COMPARTILHAR.md
  ... (todos os arquivos .md)
  css/ (pasta inteira)
  js/ (pasta inteira)
  ```
- **Arraste** tudo de uma vez para a área do GitHub

**OPÇÃO B - Botão "choose your files":**
- Clique em **"choose your files"**
- Selecione todos os arquivos (Ctrl+A ou Cmd+A)
- Clique em "Abrir"

#### 3.4 - Verificar Estrutura

**⚠️ IMPORTANTE:** Confirme que a estrutura está assim:

```
questionario-qualidade-vida/
├── index.html          ← Deve estar na raiz (não dentro de pasta)
├── css/
│   └── style.css
├── js/
│   └── script.js
├── README.md
└── [outros arquivos .md]
```

#### 3.5 - Fazer Commit
- Role para baixo
- Na caixa "Commit changes", escreva: `Adicionar questionário completo`
- Clique no botão verde **"Commit changes"**

**⏱️ Aguarde o upload terminar...**

Pronto! Arquivos enviados! ✅

---

### **ETAPA 4: Ativar GitHub Pages (2 minutos)**

Esta é a parte que "publica" seu site na internet!

#### 4.1 - Ir para Configurações
- No seu repositório, clique na aba **⚙️ Settings** (Configurações)

#### 4.2 - Acessar Pages
- No menu lateral **esquerdo**, role para baixo
- Clique em **"Pages"**

#### 4.3 - Configurar Source

Você verá uma seção "Build and deployment" (Construir e implantar):

```
Source: Deploy from a branch
Branch: [Selecione aqui]
```

- No dropdown **"Branch"**, selecione: **main**
- No dropdown ao lado, selecione: **/ (root)**
- Clique em **"Save"** (Salvar)

#### 4.4 - Aguardar Publicação

Uma mensagem azul aparecerá:
```
🔄 GitHub Pages source saved
```

**⏱️ Aguarde 2-3 minutos...**

#### 4.5 - Atualizar a Página
- Aperte **F5** (atualizar)
- Uma caixa **VERDE** deve aparecer:

```
✅ Your site is live at 
https://seu-usuario.github.io/questionario-qualidade-vida/
```

**🎉 PARABÉNS! SEU SITE ESTÁ NO AR!**

---

### **ETAPA 5: Testar o Site (3 minutos)**

#### 5.1 - Copiar o Link
- Clique no link que apareceu na caixa verde
- OU copie manualmente: `https://seu-usuario.github.io/questionario-qualidade-vida/`

#### 5.2 - Abrir em Nova Aba
- Cole o link no navegador
- Aperte Enter

#### 5.3 - Verificar
✅ O formulário carregou?
✅ As cores aparecem corretamente?
✅ Consegue navegar entre seções?

#### 5.4 - Testar no Celular
- Pegue seu celular
- Abra o navegador (Chrome/Safari)
- Acesse o mesmo link
- Teste preencher algumas perguntas

**✅ Se tudo funciona = SUCESSO!**

---

## 📱 SEU LINK FINAL

Seu questionário está acessível em:

```
https://SEU-USUARIO.github.io/questionario-qualidade-vida/
```

**Exemplo real:**
- Usuário: `hospital-esperanca`
- Link: `https://hospital-esperanca.github.io/questionario-qualidade-vida/`

**🔗 Este é o link que você vai compartilhar com as pacientes!**

---

---

# 🎨 MÉTODO 2: Netlify (AINDA MAIS FÁCIL!)

Se você não quer usar GitHub, o **Netlify** é ainda mais simples!

## 📝 PASSO A PASSO

### **ETAPA 1: Acessar Netlify**
- Vá em: **[netlify.com](https://www.netlify.com/)**
- Clique em **"Sign up"**

### **ETAPA 2: Fazer Login**
- Escolha: **"Sign up with email"**
- OU use sua conta do GitHub (se já criou)

### **ETAPA 3: Deploy Direto**

#### Opção A - Arrastar e Soltar

1. Na página inicial do Netlify, você verá:
   ```
   Want to deploy a new site without connecting to Git?
   Drag and drop your site folder here
   ```

2. **Arraste a PASTA** do projeto direto para esta área
   - A pasta deve conter: index.html, css/, js/

3. **Aguarde o upload** (20-30 segundos)

4. **Pronto!** Seu link aparece:
   ```
   https://random-name-123.netlify.app
   ```

#### Opção B - Upload Manual

1. Clique em **"Add new site"** > **"Deploy manually"**
2. Arraste a pasta ou clique para selecionar
3. Aguarde deploy
4. Pronto!

### **ETAPA 4: Personalizar Nome (Opcional)**

1. No dashboard do site, clique em **"Site settings"**
2. Clique em **"Change site name"**
3. Digite: `questionario-qualidade-vida`
4. Seu link vira: `https://questionario-qualidade-vida.netlify.app`

**🎉 AINDA MAIS FÁCIL QUE GITHUB!**

---

---

# 💼 MÉTODO 3: Hospedagem Profissional

Se sua instituição exige servidor próprio ou domínio específico.

## 📝 PASSO A PASSO

### **ETAPA 1: Contratar Hospedagem**

**Provedores recomendados no Brasil:**

#### Hostinger (R$ 9,99/mês)
- Site: [hostinger.com.br](https://www.hostinger.com.br)
- Plano: Hospedagem Premium
- Inclui: Domínio grátis, SSL, cPanel

#### Locaweb (R$ 19,90/mês)
- Site: [locaweb.com.br](https://www.locaweb.com.br)
- Plano: Hospedagem de Sites I
- Inclui: Domínio grátis, SSL

### **ETAPA 2: Registrar Domínio**

Escolha seu domínio:
```
questionario.seuhospital.com.br
qv.seuhospital.com.br
qualidadevida.seuhospital.com.br
```

### **ETAPA 3: Fazer Upload via FTP**

1. **Baixe cliente FTP:** [FileZilla](https://filezilla-project.org/)

2. **Conecte ao servidor:**
   - Host: fornecido pela hospedagem
   - Usuário: fornecido pela hospedagem
   - Senha: sua senha

3. **Upload dos arquivos:**
   - No lado direito (servidor), vá para: `public_html/`
   - No lado esquerdo (seu PC), selecione os arquivos do projeto
   - Arraste tudo para o lado direito

4. **Aguarde upload terminar**

5. **Acesse:** `https://seu-dominio.com.br`

---

---

# ✅ TESTANDO O SITE PUBLICADO

Depois de publicar por qualquer método, faça estes testes:

## 📋 CHECKLIST DE TESTES

### **Teste 1: Carregamento**
- [ ] Site abre sem erros
- [ ] Cabeçalho rosa aparece
- [ ] Logo (se adicionou) aparece
- [ ] Barra de progresso está visível

### **Teste 2: Navegação**
- [ ] Botão "Próximo" funciona
- [ ] Botão "Anterior" funciona
- [ ] Barra de progresso atualiza
- [ ] Não permite avançar sem responder

### **Teste 3: Formulário**
- [ ] Consegue selecionar opções de rádio
- [ ] Campos de texto funcionam
- [ ] Data pode ser selecionada
- [ ] Perguntas condicionais aparecem (Q35, Q46)

### **Teste 4: Envio**
- [ ] Preenche formulário completo
- [ ] Clica em "Enviar Respostas"
- [ ] Modal de sucesso aparece
- [ ] Dados chegam no Google Sheets

### **Teste 5: Dispositivos**
- [ ] Desktop - Chrome
- [ ] Desktop - Firefox
- [ ] Desktop - Safari (Mac)
- [ ] Mobile - iPhone/iPad (Safari)
- [ ] Mobile - Android (Chrome)
- [ ] Tablet

### **Teste 6: Segurança**
- [ ] URL começa com `https://` (cadeado verde)
- [ ] Sem avisos de segurança
- [ ] Termo de consentimento aparece

**✅ Se todos os testes passam = Pronto para compartilhar!**

---

---

# 🔗 OBTENDO O LINK PARA COMPARTILHAR

## GitHub Pages

**Seu link é:**
```
https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/
```

**Como encontrar:**
1. GitHub.com > Seu repositório
2. Settings > Pages
3. Copie o link da caixa verde

## Netlify

**Seu link é:**
```
https://nome-do-site.netlify.app
```

**Como encontrar:**
1. Dashboard do Netlify
2. Clique no seu site
3. Copie o link no topo

## Hospedagem Própria

**Seu link é:**
```
https://seu-dominio.com.br
```

---

## 🔗 Criar Link Curto (Recomendado!)

Links longos são difíceis. Crie um link curto:

### **Bitly (Gratuito)**

1. Acesse: [bitly.com](https://bitly.com)
2. Cole seu link completo
3. Clique em "Create"
4. Copie o link curto: `bit.ly/qv-mama`

### **TinyURL (Gratuito)**

1. Acesse: [tinyurl.com](https://tinyurl.com)
2. Cole seu link
3. Personalize: `tinyurl.com/questionario-hsp`
4. Clique em "Make TinyURL!"

**💡 Use o link curto para compartilhar!**

---

---

# 🐛 SOLUÇÃO DE PROBLEMAS

## Problema 1: "404 - Página não encontrada"

**Causas:**
- GitHub Pages não foi ativado
- Aguardando publicação (demora 2-3 min)
- Nome do arquivo errado

**Soluções:**
1. Verifique Settings > Pages
2. Confirme que Branch = main e pasta = / (root)
3. Aguarde 3-5 minutos e tente novamente
4. Confirme que o arquivo se chama `index.html` (não `Index.html` ou `index.htm`)

---

## Problema 2: "Site sem estilo" (apenas texto)

**Causa:**
- CSS não está carregando

**Soluções:**
1. Verifique se a pasta `css/` existe
2. Confirme que contém `style.css`
3. No navegador, aperte F12
4. Vá na aba "Console"
5. Veja se há erro tipo "404" para style.css
6. Verifique se no `index.html` o caminho está: `css/style.css`

---

## Problema 3: "Botões não funcionam"

**Causa:**
- JavaScript não está carregando

**Soluções:**
1. Verifique se a pasta `js/` existe
2. Confirme que contém `script.js`
3. Aperte F12 > Console
4. Veja se há erros JavaScript
5. Confirme no `index.html`: `js/script.js`

---

## Problema 4: "Dados não chegam no Google Sheets"

**Causa:**
- URL do Apps Script não configurada

**Soluções:**
1. Abra `js/script.js`
2. Procure por: `const GOOGLE_SCRIPT_URL`
3. Confirme que a URL está correta
4. Se estiver vazio ou errado, siga `GOOGLE_APPS_SCRIPT.md`

---

## Problema 5: "Demora muito para carregar"

**Soluções:**
1. Limpe cache do navegador (Ctrl+Shift+Delete)
2. Tente em modo anônimo
3. Teste em outra rede (4G do celular)
4. Aguarde 5 minutos após publicar

---

---

# 📞 PRECISA DE MAIS AJUDA?

## Recursos Úteis

**Vídeos YouTube:**
- [GitHub Pages Tutorial](https://www.youtube.com/results?search_query=github+pages+tutorial+português)
- [Como Publicar Site Grátis](https://www.youtube.com/results?search_query=publicar+site+github+pages)

**Documentação:**
- [GitHub Pages Docs](https://docs.github.com/pt/pages)
- [Netlify Docs](https://docs.netlify.com/)

**Comunidades:**
- [GitHub Community](https://github.community/)
- [Stack Overflow em Português](https://pt.stackoverflow.com/)

---

---

# 🎯 RESUMO RÁPIDO

## Para Publicar:

1. **Criar conta** GitHub ou Netlify
2. **Fazer upload** dos arquivos
3. **Ativar** publicação (GitHub Pages ou Deploy)
4. **Aguardar** 2-3 minutos
5. **Copiar** o link
6. **Testar** em desktop e celular
7. **Criar** link curto (Bitly)
8. **Compartilhar** com pacientes!

**⏱️ Tempo total: 20-30 minutos**

---

# ✅ PRÓXIMOS PASSOS

Agora que seu site está publicado:

1. ✅ **Configure Google Sheets** (veja `GOOGLE_APPS_SCRIPT.md`)
2. ✅ **Atualize a URL** no `js/script.js`
3. ✅ **Faça novo upload** com a URL configurada
4. ✅ **Teste envio completo** do formulário
5. ✅ **Gere QR Code** (veja `LINK_COMPARTILHAR.md`)
6. ✅ **Prepare templates** de comunicação
7. ✅ **Compartilhe** com pacientes!

---

**🎉 PARABÉNS! SEU QUESTIONÁRIO ESTÁ PUBLICADO NA INTERNET!**

**💗 Agora é só compartilhar com as pacientes e começar a coletar dados!**