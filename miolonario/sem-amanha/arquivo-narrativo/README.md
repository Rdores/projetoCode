# Sem Amanhã — arquivo narrativo
Arquivo de roteirista: um diretório por episódio, com roteiro integral e registro dos acontecimentos. Não é um índice nem uma fonte obrigatória de contexto do agente audiovisual.

## Organização
```text
arquivo-narrativo/
  ep001/
    roteiro.md
    acontecimentos.md
  ep002/
    roteiro.md
    acontecimentos.md
```
- roteiro.md: texto integral aprovado, diálogos por personagem, ações, gancho, escolhas e final. Preservar revisões no Git.
- acontecimentos.md: o que efetivamente ocorreu, ordem temporal, personagens presentes, mudanças de estado, locais visitados, objetos relevantes, escolha e consequências. Marcar propostas como propostas até aprovação; nunca confundir roteiro com episódio produzido/publicado.
- O ChatGPT/roteirista consulta episódios anteriores quando necessário para evitar contradições. Não pressupor sincronização automática: atualizar o arquivo após aprovação, produção ou resolução de uma escolha.
- O OpenCode NÃO deve ler este arquivo narrativo inteiro, percorrê-lo recursivamente, indexá-lo para memória/contexto, nem carregar roteiros antigos por padrão. Receber apenas roteiro do episódio em produção em episodes/epNNN/roteiro.md e o recorte mínimo de continuidade pertinente preparado pelo roteirista. Consultar um arquivo histórico específico somente quando solicitado ou quando indispensável para resolver inconsistência concreta; não reler todo o acervo.
- Este repositório é público. Não armazenar revelações futuras confidenciais, segredos do universo ou credenciais. O arquivo narrativo não constitui controle de acesso. Roteiros ainda inéditos só devem ser incluídos aqui se o autor aceitar sua visibilidade pública; manter segredos e material sensível fora do Git público.

## Carregamento seletivo por episódio
Para cada produção, abrir exclusivamente `episodes/epNNN/prompt.md` e `episodes/epNNN/roteiro.md` do episódio explicitamente solicitado, além dos guias e recursos técnicos pertinentes. Não percorrer, indexar, resumir ou ler prompts e roteiros de episódios anteriores ou futuros por padrão. Não carregar o arquivo narrativo na memória do agente. O recorte de continuidade necessário deve vir no prompt atual. O roteiro operacional é a fonte de produção; o arquivo narrativo é a cópia histórica do roteirista, atualizada quando houver revisão aprovada.
