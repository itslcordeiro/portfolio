# OdontoVitta

Landing page institucional responsiva para uma clínica odontológica fictícia.

## Como visualizar

Abra o arquivo `index.html` em um navegador moderno. Não há etapa de instalação nem dependências de compilação.

## Ajustar o WhatsApp e os dados de contato

Edite o objeto `clinic` no topo de `app.js` (telefone, mensagem padrão, e-mail e endereço). Todos os botões de agendamento e os dados exibidos no rodapé/seção de contato usam essa mesma configuração. Se o número ou a mensagem padrão mudarem, atualize também o `href` dos links `data-whatsapp` no `index.html` (eles já vêm com um link de fallback funcional, usado caso o JavaScript não carregue).

## Estrutura

- `index.html`: conteúdo, SEO e estrutura semântica
- `styles.css`: design responsivo e animações
- `app.js`: menu móvel, animações, comportamento dos CTAs e dados de contato (script único, sem módulos ES, compatível com abrir o arquivo diretamente no navegador)
