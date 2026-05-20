# Fluxo Site Automation Exercise

## 📌 Descrição do Projeto

Este projeto tem como objetivo automatizar um fluxo de navegação Web (UI), simulando o comportamento de um usuário durante o processo de cadastro em uma aplicação web.

A automação valida o funcionamento dos principais componentes da interface, garantindo que o fluxo de cadastro esteja funcionando corretamente.

---

## 🚀 Funcionalidade

### Fluxo automatizado

- Acessar o site
- Navegar até o menu **Signup / Login**
- Preencher os campos do formulário de cadastro do usuário

---

## 🧪 Cenário de Teste

### Cenário: Automação Web (UI)

```gherkin id="cenario-ui"
Cenário: Cadastro de usuário

Dado que o usuário acessa o site
Quando navegar até o menu "Signup / Login"
E preencher os campos do formulário de cadastro
Então o sistema deve permitir o cadastro do usuário