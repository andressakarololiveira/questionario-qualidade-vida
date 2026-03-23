# ❓ PERGUNTAS FREQUENTES (FAQ)

## 🎯 GERAL

### **1. O formulário é gratuito?**
✅ **SIM!** O código do formulário é 100% gratuito. A solução recomendada (GitHub Pages + Google Sheets) também é totalmente gratuita e sem limitações.

### **2. Preciso saber programar?**
❌ **NÃO!** Basta seguir os guias passo a passo. Tudo está explicado de forma simples e visual.

### **3. Quanto tempo leva para implementar?**
⏱️ **30-60 minutos** seguindo os guias:
- Google Apps Script: 15 min
- GitHub Pages: 15 min
- Testes e ajustes: 15-30 min

### **4. Posso personalizar o formulário?**
✅ **SIM!** Você pode:
- Mudar cores (veja `css/style.css`)
- Adicionar logo do hospital
- Personalizar textos
- Adicionar/remover perguntas (com cuidado para manter validação)

---

## 📱 COMPARTILHAMENTO

### **5. Como compartilhar com pacientes?**
Você pode usar:
- 📧 **Email** - Templates prontos em `TEMPLATES_COMUNICACAO.md`
- 💬 **WhatsApp** - Envie link direto
- 📱 **SMS** - Texto curto
- 📄 **QR Code** - Imprima e distribua
- 🔗 **Link direto** - Qualquer canal digital

### **6. O link funciona em celular?**
✅ **SIM!** O formulário é 100% responsivo. Funciona perfeitamente em:
- 📱 iPhone/Android
- 💻 Computadores
- 🖥️ Tablets

### **7. Preciso criar uma conta para cada paciente?**
❌ **NÃO!** O formulário é aberto. Qualquer pessoa com o link pode responder (sem login/senha).

### **8. Como sei quem respondeu?**
As pacientes preenchem as iniciais e data de nascimento no início do formulário. Você pode cruzar com sua lista de pacientes.

---

## 💾 DADOS

### **9. Onde os dados ficam salvos?**
Os dados vão direto para sua planilha do **Google Sheets**. Apenas você e quem você autorizar podem ver.

### **10. Os dados são seguros?**
✅ **SIM!**
- Transmissão: HTTPS (criptografado) ✅
- Armazenamento: Google Sheets privado ✅
- Acesso: Somente pessoas autorizadas ✅
- Backup: Automático pelo Google ✅

### **11. Está conforme a LGPD?**
✅ **SIM!** O formulário:
- Coleta apenas dados necessários
- Tem termo de consentimento
- Dados são privados
- Você tem controle total

**⚠️ Importante:** Você é responsável por gerenciar os dados conforme a lei. Defina política de retenção e exclusão.

### **12. Posso exportar os dados?**
✅ **SIM!** Do Google Sheets você pode exportar para:
- Excel (.xlsx)
- CSV (.csv)
- PDF
- Google Docs

### **13. Como calcular os escores?**
Consulte o [Manual de Pontuação EORTC](https://www.eortc.org/app/uploads/sites/2/2018/02/SCmanual.pdf). Há fórmulas específicas para cada domínio.

Você pode criar colunas adicionais no Google Sheets com fórmulas de cálculo.

---

## 🔧 TÉCNICO

### **14. Preciso de servidor/hospedagem?**
❌ **NÃO!** GitHub Pages hospeda gratuitamente. Não precisa contratar servidor.

### **15. E se eu quiser domínio próprio (ex: questionario.meu-hospital.com)?**
✅ É possível! Veja seção "Domínio Personalizado" em `DEPLOY_GITHUB.md`.

Custo: ~R$ 40/ano para domínio .com.br

### **16. Quantas pessoas podem responder ao mesmo tempo?**
♾️ **Ilimitado!** Tanto o GitHub Pages quanto o Google Sheets suportam acesso simultâneo de milhares de pessoas.

### **17. O que acontece se a internet cair no meio do preenchimento?**
💾 O formulário tem **auto-save**! As respostas ficam salvas no navegador. Quando a internet voltar, a paciente continua de onde parou.

### **18. Posso usar em tablet na sala de espera?**
✅ **SIM!** Ótima ideia! Deixe um tablet/iPad com o link aberto para pacientes responderem enquanto aguardam.

**Dica:** Use o modo kiosk/navegador dedicado para evitar que fechem o formulário.

---

## 🎨 PERSONALIZAÇÃO

### **19. Como mudar as cores?**
Edite o arquivo `css/style.css` nas variáveis CSS:

```css
:root {
    --primary-color: #E91E63;  /* Mude aqui */
    --secondary-color: #9C27B0; /* E aqui */
}
```

### **20. Como adicionar o logo do hospital?**
No arquivo `index.html`, dentro do `<header>`, adicione:

```html
<img src="logo.png" alt="Logo Hospital" style="max-width: 150px;">
```

E faça upload do arquivo `logo.png` no GitHub.

### **21. Posso mudar os textos?**
✅ **SIM!** Todos os textos estão no `index.html`. Basta editar e salvar.

**⚠️ Cuidado:** Não altere as perguntas dos questionários validados (C30, BR23, etc). Isso pode invalidar os resultados.

---

## 🚨 PROBLEMAS COMUNS

### **22. O formulário não abre (erro 404)**
**Soluções:**
1. Aguarde 2-3 minutos após ativar GitHub Pages
2. Verifique se o arquivo se chama `index.html` (exatamente)
3. Limpe cache: Ctrl+Shift+R
4. Tente em aba anônima

### **23. Os dados não chegam no Google Sheets**
**Soluções:**
1. Verifique se a URL do Apps Script está correta no `js/script.js`
2. Confirme que você autorizou o script
3. Teste a URL do script direto no navegador (deve mostrar "API funcionando!")
4. Veja o Console do navegador (F12) para erros

### **24. O CSS não carrega (formulário sem estilo)**
**Soluções:**
1. Verifique se a pasta `css/` existe e contém `style.css`
2. Confirme que o caminho no HTML está correto: `css/style.css`
3. Limpe cache do navegador
4. Veja Console (F12) para erro 404

### **25. As perguntas condicionais não aparecem**
**Soluções:**
1. Verifique se o JavaScript está carregando: `js/script.js`
2. Veja Console (F12) para erros JavaScript
3. Teste em navegador diferente
4. Confirme que não há conflito de IDs

---

## 📊 ANÁLISE

### **26. Como ver quantas pessoas responderam?**
No Google Sheets, conte as linhas (menos a linha de cabeçalho):
```
=COUNTA(A:A)-1
```

### **27. Como criar gráficos?**
1. Selecione os dados
2. Clique em **Inserir > Gráfico**
3. Escolha o tipo (barras, linha, pizza)
4. Personalize

### **28. Posso compartilhar os dados com a equipe?**
✅ **SIM!** No Google Sheets:
1. Clique em **Compartilhar**
2. Adicione emails da equipe
3. Defina permissão: Visualizador/Editor

### **29. Como comparar respostas ao longo do tempo?**
Use a coluna `timestamp` para filtrar por período. Crie gráfico de linha para ver evolução.

---

## 🔄 ATUALIZAÇÕES

### **30. Como atualizar o formulário?**
1. Edite os arquivos localmente
2. No GitHub, vá ao arquivo
3. Clique no lápis (editar)
4. Cole o novo código
5. Commit changes
6. Aguarde 1-2 minutos

As mudanças aparecem automaticamente no link!

### **31. Se eu atualizar, os dados antigos são perdidos?**
❌ **NÃO!** Os dados estão no Google Sheets separado. Atualizar o formulário não afeta dados já coletados.

### **32. Posso adicionar novas perguntas?**
✅ **SIM**, mas:
- Adicione no HTML
- Atualize a validação no JS
- Adicione coluna no Apps Script
- Teste bastante!

**⚠️ Recomendação:** Não altere questionários validados. Adicione como seção extra se necessário.

---

## 💰 CUSTOS

### **33. Tem algum custo escondido?**
❌ **NÃO!** A solução básica (GitHub Pages + Google Sheets) é **100% gratuita para sempre**.

### **34. Quando vale a pena pagar por hospedagem?**
Considere hospedar profissionalmente se:
- >500 respostas/mês
- Precisa de domínio próprio essencial
- Quer integração com prontuário
- Precisa de dashboard customizado
- Hospital exige servidor próprio

### **35. Quanto custa contratar desenvolvedor?**
**Estimativa:**
- Setup e personalização: R$ 1.000 - R$ 3.000
- Backend próprio: R$ 3.000 - R$ 8.000
- Dashboard customizado: R$ 2.000 - R$ 5.000
- Manutenção mensal: R$ 300 - R$ 800

---

## 👥 EQUIPE

### **36. Preciso de equipe de TI?**
❌ **NÃO!** Qualquer pessoa pode seguir os guias. Conhecimento básico de computador é suficiente.

### **37. Quem deve ser responsável pelo sistema?**
**Sugestão de equipe:**
- **Coordenador:** Enfermeira/Psicóloga coordenadora
- **Suporte técnico:** Alguém com conhecimento básico de Excel
- **Análise:** Médico/Estatístico

### **38. Como treinar a equipe?**
1. Mostre o formulário funcionando
2. Explique como ver dados no Sheets
3. Pratique enviar para paciente teste
4. Documente processo interno
5. Tenha pessoa de referência para dúvidas

---

## 📞 SUPORTE

### **39. Onde buscar ajuda?**
**Documentação:**
- Todos os arquivos .md neste projeto
- [Documentação GitHub Pages](https://docs.github.com/pt/pages)
- [Google Apps Script](https://developers.google.com/apps-script)

**Comunidades:**
- [Stack Overflow](https://stackoverflow.com/)
- [GitHub Community](https://github.community/)

### **40. Posso contratar suporte profissional?**
✅ **SIM!** Procure por:
- Desenvolvedores web freelancers
- Empresas de TI locais
- Consultores em saúde digital

**Estimativa:** R$ 100-300/hora

---

## 🎯 RESULTADOS

### **41. Em quanto tempo verei resultados?**
**Timeline típica:**
- Semana 1-2: Setup e testes
- Semana 3-4: Primeiras respostas
- Mês 2: Dados significativos
- Mês 3+: Insights acionáveis

### **42. Qual taxa de resposta esperar?**
**Benchmarks:**
- 📧 Email sozinho: 30-50%
- 📧 Email + lembrete: 50-70%
- 📞 Email + lembrete + ligação: 70-85%
- 🏥 Preenchimento presencial: 90-95%

### **43. Como aumentar a taxa de resposta?**
**Estratégias eficazes:**
1. ✅ Explicar importância
2. ✅ Facilitar acesso (QR code)
3. ✅ Enviar lembretes amigáveis
4. ✅ Oferecer ajuda para preencher
5. ✅ Disponibilizar tablet na sala de espera
6. ✅ Ligar para não respondentes
7. ✅ Agradecer quem respondeu

---

## 🔮 FUTURO

### **44. Vocês farão atualizações?**
O código-fonte está disponível e você pode usar/modificar. Para atualizações significativas, considere contratar desenvolvedor.

### **45. Posso sugerir melhorias?**
✅ **SIM!** Feedbacks são bem-vindos. Use issues no GitHub ou contato direto.

### **46. Posso usar para outras patologias?**
✅ **SIM!** O código é adaptável. Você precisará:
- Trocar os questionários específicos
- Ajustar perguntas
- Manter estrutura geral

---

## ❤️ OUTRAS DÚVIDAS?

Se sua dúvida não está aqui:

1. 📖 Consulte os arquivos .md específicos
2. 🔍 Busque no Google: "github pages [sua dúvida]"
3. 💬 Pergunte no Stack Overflow
4. 📧 Entre em contato com suporte técnico

---

**💗 Boa sorte com seu projeto de qualidade de vida!**

*Última atualização: Março 2025*