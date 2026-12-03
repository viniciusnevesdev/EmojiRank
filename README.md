# EmojiRank 0.1.0 — piloto
PWA estático, sem IA durante uso, sem dependências. Execute node test.mjs. GitHub Pages: pasta docs/.
Catálogo piloto autoral, não é snapshot Unicode/CLDR; características Apple ainda não homologadas. A atualização oficial, histórico, favoritos, correções, preferências, ícone de instalação e validação em iPhone ficam pendentes. Não contém SVGs do MMU devido à licença não verificada; controles exclusivamente textuais. O uso de HTML/CSS/JS nativo e os valores de tokens são decisões provisórias para o piloto. A matriz não integra o repositório público.

## Testes e visual
118 emojis autorais piloto. Pesos e prioridades de desempate provisórios. 21 verificações automatizadas de motor aprovadas; testes de navegador e Safari pendentes. Prévia local separada em ../EmojiRank-preview-local contém três SVGs originais verificados por SHA-256; não publicar os SVGs até esclarecer direitos de redistribuição. A edição pública de teste utiliza rótulos textuais completos, sem ícones substitutos.

## 0.1.2 — refinamento visual
Aurora contínua, assimétrica, sem recorte de cabeçalho; intensidade moderada, maior no escuro. Título 28px. Slider inicial 1–10, sem marcações, valor atual visível, entre campo de pesquisa e botão. Mantém padrão 10 e continuação do ranking. Parâmetros visuais provisórios; homologação PUAC e Safari pendentes.

## 0.1.3
Slider com trilho e indicador próprios neutros; input nativo transparente preserva gestos e acessibilidade. Aurora em camada independente com blur real, luz assimétrica e brilho reforçado no escuro. CSS e JS versionados. Revisão estética Safari pendente.

## 0.1.4 — catálogo oficial e atualização
Dados Emoji 18.0 / CLDR 49, 3963 sequências fully-qualified e 9 componentes separados. Nomes em português, palavras-chave CLDR, grupos, versão de introdução, sequências e tons de pele. Curadoria piloto preservada; cores e formas inferidas apenas de nomes explícitos, sem homologação visual Apple. Atualizador Python consulta fontes oficiais, compara versões e hashes, preserva catálogo em caso de falha, e a rotina GitHub Actions semanal/manual testa e publica dados atualizados. O app mostra versões, data e oferece verificação manual da publicação. Atualização automática depende da execução da rotina GitHub Actions. Ícone original de cópia importável localmente por hash SHA-256; SVG não distribuído no repositório público por licença pendente. Prévia local possui o SVG original. PUAC, Safari, enriquecimento completo e Matriz continuam pendentes.

## 0.1.5
Exceção expressa do usuário à biblioteca MMU: usar Lucide Copy 0.468.0 nos controles de cópia individual e coletiva, com licença original preservada. Sem importação manual. Demais regras de ícones permanecem vigentes.
