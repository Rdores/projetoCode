# Atenção independente e atuação coletiva
Diretriz permanente, complementar a direção-imersiva.md e continuidade-espacial.md. Não interromper render atual.
- Proibir orientação automática global de personagens para câmera/Lucas. Investigar lookAt, billboarding e atualizações de yaw no código antes de atribuir causa.
- Separar orientação do corpo, cabeça e olhos; corpo acompanha locomoção e postura, cabeça e olhos acompanham atenção motivada com limites anatômicos e transições naturais.
- Cada personagem possui alvo de atenção próprio, determinado por atividade, interlocutor, objeto ou ameaça; pode falar de costas, de perfil, caminhando ou manipulando objetos. Não forçar contato visual durante fala.
- Interações entre NPCs independem de Lucas. Figurantes não devem encarar câmera sem motivo narrativo. Infectados seguem seus respectivos alvos.
- Preservar comportamento fora do enquadramento; evitar giros instantâneos, sincronização coletiva e mudanças arbitrárias de alvo.
- Validar cenas com múltiplos personagens e câmera em movimento: verificar que girar câmera não gira NPCs; testar conversa entre Clara e Dante sem contato visual obrigatório com Lucas.
- Requisitos documentados; implementação e validação visual pendentes.
