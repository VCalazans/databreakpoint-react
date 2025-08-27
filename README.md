# Data Breakpoint para React Hook Form

## 📖 Sobre o Projeto

Este é um exemplo educativo que demonstra como implementar um "Data Breakpoint" simples para React Hook Form. O objetivo é monitorar mudanças nos dados do formulário e rastrear quem/quando/como os valores foram alterados.

### 🎯 O que este exemplo mostra:

1. **Wrapper de setValue** - Intercepta chamadas do `setValue` e mostra logs detalhados no console
2. **useWatch** - Monitora mudanças nos dados em tempo real
3. **DevTools** - Ferramenta visual para inspecionar o estado do formulário
4. **console.trace()** - Mostra a pilha de chamadas para identificar a origem das mudanças

## 🚀 Como executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

### Passos para rodar o projeto:

1. **Clone ou baixe este projeto**
2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Execute o projeto:**
   ```bash
   npm run dev
   ```

4. **Abra o navegador:**
   - Acesse `http://localhost:5173`
   - **IMPORTANTE**: Abra o Console do navegador (F12) para ver os logs

## 🧪 Como testar

1. **Abra o Console do navegador** (F12 → Console)
2. **Edite os campos de texto** - Veja os logs do `useWatch`
3. **Clique nos botões:**
   - "setValue em products.0.name" - Altera apenas um campo
   - "setValue no array inteiro (uppercase)" - Altera o array completo
   - "reset()" - Restaura os valores padrão
4. **Observe o painel DevTools** à direita da tela

### 🔍 O que observar no console:

- **"watch → products mudou"** - Disparado sempre que os dados mudam
- **"setValue → campo"** - Disparado apenas quando `setValue` é chamado programaticamente
- **Stack trace** - Mostra exatamente onde no código a mudança foi originada

## 📦 Dependências Mínimas

Este projeto usa apenas as dependências essenciais:

- **React** - Framework base
- **Vite** - Build tool rápido e leve
- **react-hook-form** - Gerenciamento de formulários
- **@hookform/devtools** - Ferramenta de debug visual

## 🎓 Conceitos Demonstrados

### Data Breakpoint
Um "breakpoint de dados" é uma técnica de debug que permite pausar ou logar quando uma variável específica é modificada. Neste exemplo, implementamos uma versão simples que:

- **Intercepta** todas as chamadas de `setValue`
- **Registra** quem chamou a função (via `console.trace()`)
- **Monitora** mudanças via `useWatch`
- **Visualiza** o estado via DevTools

### Casos de Uso Reais
- Debug de formulários complexos
- Rastreamento de mudanças não intencionais
- Auditoria de alterações em dados críticos
- Análise de performance em formulários grandes


## 📚 Recursos Adicionais

- [React Hook Form - Documentação](https://react-hook-form.com/)
- [DevTools - Como usar](https://react-hook-form.com/dev-tools)
- [useWatch - API Reference](https://react-hook-form.com/docs/usewatch)

## 🤝 Contribuição

Este é um projeto educativo. Sinta-se à vontade para:
- Fazer fork e experimentar
- Adicionar novos exemplos
- Melhorar a documentação
- Compartilhar com outros desenvolvedores

---

**💡 Dica**: Este padrão é especialmente útil em aplicações React complexas onde você precisa rastrear mudanças de estado que podem vir de múltiplas fontes (usuário, APIs, efeitos colaterais, etc.).
