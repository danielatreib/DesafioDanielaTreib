# 🧪 Fluxo Site Automation Exercise

## 📌 Descrição do Projeto
Este projeto tem como objetivo validar fluxos de automação web (UI) utilizando boas práticas de testes automatizados.

A solução foi desenvolvida com foco em garantir qualidade, confiabilidade e reprodutibilidade nos cenários de teste.

---

## 🎯 Funcionalidade
**Fluxo site automation exercise**

- Automação de cenários funcionais de interface web
- Cobertura de fluxos críticos do sistema
- Execução automatizada para validação contínua

---

## 🧩 Cenário
**Tipo:** Automação Web (UI)

Os testes simulam a interação do usuário com a aplicação, validando comportamentos esperados através da interface.

---

## 🛠️ Tecnologias Utilizadas

- **Framework de Teste:** Cypress  
- **BDD:** Cucumber (Gherkin)  
- **Linguagem:** JavaScript  

---

## 📂 Estrutura do Projeto

```bash
cypress/
 ├── e2e/
 │    ├── features/        # Arquivos .feature (cenários BDD)
 │    ├── step_definitions/ # Implementação dos passos
 │
 ├── support/              # Configurações e comandos customizados
 │
 ├── fixtures/             # Dados de teste
 │
cypress.config.js          # Configuração principal do Cypress
package.json               # Dependências do projeto

