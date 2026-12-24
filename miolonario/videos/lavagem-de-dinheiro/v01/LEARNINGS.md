# Observações desta montagem

A correspondência dos cortes depende de posições absolutas em quadros. Aqui, extrair os planos sem seek aleatório e ordenar a sobreposição pelo relógio da mesma timeline reduziu o custo de captura em CPU. Só foi verificado para esta composição de vídeos mudos, dois Canvas e master separado. Nas transições, medir dispersão de luminância de todos os quadros revelou cinco quadros de contraste muito baixo que a amostragem esparsa não detectava. Não é regra de rejeição de fades intencionais.
