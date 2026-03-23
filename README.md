# 🩷 Formulário Eletrônico de Qualidade de Vida
## Programa de Desfechos ANAHP/ICHOM - Câncer de Mama Não Metastático

---

## 📋 Descrição

Formulário eletrônico responsivo e interativo para avaliação da qualidade de vida de pacientes com câncer de mama não metastático, baseado nos questionários validados internacionalmente:

- **EORTC QLQ-C30** (30 itens) - Qualidade de vida geral em câncer
- **EORTC QLQ-BR23** (23 itens) - Módulo específico para câncer de mama
- **BREAST-Q** (5 itens) - Satisfação com as mamas
- **FACT-ES** (6 itens) - Subescala endócrina (hormonioterapia)
- **EORTC QLQ-LMC21** (1 item) - Neuropatia periférica

**Total:** 65 perguntas + dados de identificação + comentários opcionais

---

## ✨ Características Principais

### 🎨 Design
- Interface moderna e profissional
- Cores em tons de rosa/roxo (tema oncologia de mama)
- Responsivo - funciona perfeitamente em celulares, tablets e desktops
- Animações suaves e feedback visual

### 🚀 Funcionalidades
- **Navegação por seções** - 7 seções organizadas logicamente
- **Barra de progresso** - Indica o percentual de conclusão
- **Validação em tempo real** - Destaca perguntas não respondidas
- **Perguntas condicionais** - Aparecem apenas quando relevantes
- **Auto-save** - Salva automaticamente as respostas no navegador
- **Prevenção de perda de dados** - Alerta antes de sair da página
- **Acessibilidade** - Navegação por teclado e leitores de tela
- **Modal de confirmação** - Feedback visual ao enviar

### 📱 Responsividade
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)
- Layout adaptativo para todas as telas

---

## 🗂️ Estrutura de Arquivos

```
├── index.html          # Formulário principal
├── css/
│   └── style.css       # Estilos completos
├── js/
│   └── script.js       # Lógica e interatividade
└── README.md           # Este arquivo
```

---

## 🔧 Como Usar

### Para Pacientes

1. **Acesse o formulário** através do link enviado pela equipe médica
2. **Preencha seus dados** na primeira seção (iniciais, data de nascimento)
3. **Responda as perguntas** pensando em como você se sentiu **na última semana**
4. **Navegue entre seções** usando os botões "Anterior" e "Próximo"
5. **Acompanhe seu progresso** pela barra no topo
6. **Revise e envie** - Ao finalizar, clique em "Enviar Respostas"

**💡 Dicas:**
- Não há respostas certas ou erradas
- Seja sincera sobre como você se sente
- Você pode voltar e alterar respostas antes de enviar
- O formulário salva automaticamente - pode pausar e continuar depois
- Leva aproximadamente **15-20 minutos** para completar

### Para Instituições de Saúde

#### 📤 Como Enviar para Pacientes

**Opção 1: Link Direto**
- Hospede o formulário em um servidor web
- Envie o link por e-mail, SMS ou WhatsApp
- Exemplo: `https://seu-hospital.com.br/questionario-qv`

**Opção 2: QR Code**
- Gere um QR Code do link do formulário
- Imprima e distribua nas consultas
- Pacientes escaneiam com o celular

**Opção 3: Integração com Prontuário**
- Incorpore o formulário no sistema de prontuário eletrônico
- Use iframe ou integração direta

#### 💾 Coleta de Dados

Atualmente o formulário salva dados localmente. Para uso em produção, você precisa:

1. **Configurar um servidor backend** para receber as respostas
2. **Modificar a função `sendDataToServer()` no `script.js`:**

```javascript
function sendDataToServer(data) {
    fetch('https://seu-servidor.com.br/api/questionarios', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer SEU_TOKEN'
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        console.log('Sucesso:', result);
        showSuccessModal();
    })
    .catch(error => {
        console.error('Erro:', error);
        alert('Erro ao enviar. Tente novamente.');
    });
}
```

3. **Implementar endpoints de API:**
   - `POST /api/questionarios` - Receber respostas
   - `GET /api/questionarios/:id` - Consultar resposta específica
   - `GET /api/questionarios/paciente/:id` - Histórico da paciente

---

## 📊 Estrutura das Seções

### Seção 0: Identificação da Paciente
- Iniciais do nome
- Data de nascimento
- Data de preenchimento

### Seção 1: Capacidade Funcional (EORTC QLQ-C30)
- 5 perguntas sobre capacidade física

### Seção 2: Sintomas e Atividades - Parte 1 (EORTC QLQ-C30)
- 14 perguntas sobre sintomas da última semana

### Seção 3: Sintomas e Bem-Estar - Parte 2 (EORTC QLQ-C30)
- 14 perguntas complementares + 2 de qualidade de vida global

### Seção 4: Saúde e Qualidade de Vida Global (EORTC QLQ-C30)
- 2 perguntas com escala de 1-7

### Seção 5: Sintomas Específicos de Mama - Parte 1 (EORTC QLQ-BR23)
- 13 perguntas sobre imagem corporal e efeitos do tratamento

### Seção 6: Sintomas Específicos de Mama - Parte 2
- **EORTC QLQ-BR23:** 10 perguntas (função sexual + sintomas braço/mama)
- **BREAST-Q:** 5 perguntas sobre satisfação com as mamas
- **FACT-ES:** 6 perguntas sobre sintomas da hormonioterapia
- **EORTC QLQ-LMC21:** 1 pergunta sobre neuropatia

### Seção 7: Finalização
- Comentários adicionais (opcional)
- Consentimento para uso dos dados

---

## 🔐 Privacidade e Segurança

### Dados Armazenados Localmente (por padrão)
- Respostas são salvas no `localStorage` do navegador
- Dados permanecem apenas no dispositivo da paciente
- Útil para continuar depois ou em caso de interrupção

### Recomendações para Produção

1. **Use HTTPS** - Sempre! Criptografa a transmissão de dados
2. **Autenticação** - Implemente login/token único por paciente
3. **Criptografia** - Criptografe dados sensíveis no banco
4. **LGPD/GDPR** - Adicione termo de consentimento explícito
5. **Auditoria** - Registre acessos e modificações
6. **Backup** - Faça backups regulares do banco de dados
7. **Anonimização** - Para análises, use dados anonimizados

---

## 🎨 Personalização

### Cores
Edite as variáveis CSS em `css/style.css`:

```css
:root {
    --primary-color: #E91E63;     /* Rosa principal */
    --primary-dark: #C2185B;      /* Rosa escuro */
    --primary-light: #F8BBD0;     /* Rosa claro */
    --secondary-color: #9C27B0;   /* Roxo */
    --success-color: #4CAF50;     /* Verde (sucesso) */
}
```

### Logotipo
Adicione o logo da instituição no header:

```html
<header class="header">
    <img src="logo-hospital.png" alt="Logo" style="max-width: 150px; margin-bottom: 20px;">
    <h1>Questionário de Qualidade de Vida</h1>
</header>
```

### Textos
Todos os textos estão em português (Brasil) e podem ser editados diretamente no HTML.

---

## 📈 Análise de Dados

### Formato dos Dados Coletados

Os dados são salvos em formato JSON:

```json
{
  "patientInitials": "M.S.",
  "dateOfBirth": "1975-05-15",
  "formDate": "2025-03-13",
  "c30_q1": "2",
  "c30_q2": "3",
  "br23_q1": "1",
  "breastq_q1": "3",
  "factes_q1": "2",
  "lmc21_q1": "1",
  "additionalComments": "...",
  "consent": "on",
  "submittedAt": "2025-03-13T14:30:00.000Z"
}
```

### Cálculo de Escores (EORTC QLQ-C30)

Consulte o [Manual de Pontuação da EORTC](https://www.eortc.org/app/uploads/sites/2/2018/02/SCmanual.pdf) para calcular os escores padronizados por domínio.

**Exemplo simplificado:**

- **Funcionamento Físico:** (C1 + C2 + C3 + C4 + C5) / 5
- **Escala 0-100:** Score = [(Raw Score - 1) / Range] × 100

---

## 🌐 Compatibilidade de Navegadores

✅ **Totalmente compatível:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Opera 76+

✅ **Mobile:**
- iOS Safari 14+
- Chrome Mobile
- Samsung Internet

---

## 🐛 Solução de Problemas

### O formulário não carrega
- Verifique se todos os arquivos (HTML, CSS, JS) estão no lugar correto
- Abra o console do navegador (F12) e veja se há erros

### Respostas não são salvas
- Verifique se o JavaScript está habilitado
- Limpe o cache e cookies do navegador
- Teste em modo anônimo

### Não consigo avançar de seção
- Certifique-se de responder TODAS as perguntas obrigatórias
- As perguntas não respondidas ficam destacadas em vermelho

### Modal de sucesso não aparece
- Verifique o console para erros JavaScript
- Confirme que o formulário foi enviado (veja o console)

---

## 📞 Suporte Técnico

Para suporte ou dúvidas sobre implementação:

- 📧 E-mail: [seu-email@hospital.com.br]
- 📱 Telefone: [XX XXXX-XXXX]
- 🌐 Portal: [https://seu-hospital.com.br/suporte]

---

## 📚 Referências

1. **EORTC QLQ-C30:** [https://qol.eortc.org/questionnaire/eortc-qlq-c30/](https://qol.eortc.org/questionnaire/eortc-qlq-c30/)
2. **EORTC QLQ-BR23:** [https://qol.eortc.org/questionnaire/qlq-br23/](https://qol.eortc.org/questionnaire/qlq-br23/)
3. **ICHOM Standard Set (Breast Cancer):** [https://connect.ichom.org/wp-content/uploads/2023/04/Breast-Cancer-Standard-Set.pdf](https://connect.ichom.org/wp-content/uploads/2023/04/Breast-Cancer-Standard-Set.pdf)
4. **BREAST-Q:** [https://qportfolio.org/breast-q/](https://qportfolio.org/breast-q/)
5. **FACT-ES:** [https://www.facit.org/measures/fact-es](https://www.facit.org/measures/fact-es)
6. **ANAHP Programa de Desfechos:** [https://www.anahp.com.br/](https://www.anahp.com.br/)

---

## 📜 Licença e Direitos Autorais

### Questionários Validados
Os questionários EORTC QLQ-C30, EORTC QLQ-BR23, BREAST-Q, FACT-ES e EORTC QLQ-LMC21 são instrumentos validados com direitos autorais pertencentes às respectivas organizações:

- **EORTC Quality of Life Group** - © Copyright 1995
- **BREAST-Q** - Q-Portfolio / Memorial Sloan Kettering Cancer Center
- **FACIT** - FACIT.org

### Uso Clínico
O uso destes questionários para fins clínicos e de pesquisa geralmente requer **registro e/ou licenciamento** junto às organizações detentoras dos direitos. Consulte os sites oficiais para informações sobre licenciamento.

### Este Formulário Eletrônico
O código HTML/CSS/JavaScript deste formulário foi desenvolvido para facilitar a aplicação digital dos questionários validados, mas **não substitui** a necessidade de autorização formal para uso dos instrumentos.

---

## ✅ Checklist de Implementação

- [ ] Hospedar formulário em servidor web seguro (HTTPS)
- [ ] Configurar backend para receber respostas
- [ ] Implementar autenticação de pacientes
- [ ] Adicionar logo e identidade visual da instituição
- [ ] Testar em diferentes dispositivos e navegadores
- [ ] Configurar e-mail de confirmação após envio
- [ ] Implementar dashboard para visualização de resultados
- [ ] Treinar equipe de saúde no uso do sistema
- [ ] Obter aprovação do Comitê de Ética (se pesquisa)
- [ ] Obter licenças necessárias dos questionários
- [ ] Documentar procedimentos de backup e segurança
- [ ] Estabelecer protocolo de suporte técnico para pacientes

---

## 🎯 Próximos Passos Recomendados

1. **Integração com Banco de Dados** - PostgreSQL, MySQL ou MongoDB
2. **Dashboard Administrativo** - Visualizar e analisar respostas
3. **Geração de Relatórios** - PDF com escores calculados
4. **Notificações** - E-mail/SMS ao enviar questionário
5. **Histórico Longitudinal** - Acompanhar evolução temporal da paciente
6. **Exportação de Dados** - CSV/Excel para análise estatística
7. **Modo Offline** - Funcionar sem internet (PWA)
8. **Multi-idiomas** - Adicionar inglês, espanhol, etc.

---

**Desenvolvido com 💗 para melhorar a qualidade de vida e o cuidado de pacientes com câncer de mama**

© 2025 - Baseado nos indicadores ANAHP/ICHOM e questionários validados internacionalmente