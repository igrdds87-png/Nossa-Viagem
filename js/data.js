// Dados iniciais da viagem. Tudo aqui pode ser editado dentro do app.
// Datas e horários ficam em branco de propósito: preencha pelo app (toque na etapa).
window.SEED = {
  trip: { titulo: 'Nossa viagem', origem: 'Macapá', destino: 'João Pessoa' },
  carry: { 'Igor': 0, 'Júlia': 0 },
  legs: [
    { tipo: 'voo', titulo: 'Voo até Recife', de: 'Macapá', para: 'Recife', data: '', hora: '', cia: '', codigo: '', obs: 'Chegada pelo aeroporto do Recife.' },
    { tipo: 'hotel', titulo: 'Noite em Recife', de: '', para: 'Recife', data: '', hora: '', cia: '', codigo: '', obs: 'Dormir em Recife e pegar o ônibus no dia seguinte.' },
    { tipo: 'onibus', titulo: 'Ônibus Recife → João Pessoa', de: 'Recife', para: 'João Pessoa', data: '', hora: '', cia: '', codigo: '', obs: 'Sair da Rodoviária do Recife (TIP) e chegar na Rodoviária de João Pessoa.' },
    { tipo: 'hotel', titulo: 'Hospedagem em João Pessoa', de: '', para: 'João Pessoa', data: '', hora: '', cia: '', codigo: '', obs: '' },
    { tipo: 'volta', titulo: 'Volta para casa', de: 'João Pessoa', para: 'Macapá', data: '', hora: '', cia: '', codigo: '', obs: '' }
  ],
  days: [
    { titulo: 'Macapá → Recife', data: '', itens: [
      { titulo: 'Voo para Recife', hora: '', local: 'Aeroporto Internacional do Recife', cat: 'transporte', custo: 0, obs: '' },
      { titulo: 'Ir para o hotel', hora: '', local: '', cat: 'uber', custo: 0, obs: '' },
      { titulo: 'Check-in em Recife', hora: '', local: '', cat: 'hospedagem', custo: 0, obs: '' },
      { titulo: 'Jantar', hora: '', local: '', cat: 'comida', custo: 0, obs: '' }
    ] },
    { titulo: 'Recife → João Pessoa', data: '', itens: [
      { titulo: 'Café da manhã', hora: '', local: '', cat: 'comida', custo: 0, obs: '' },
      { titulo: 'Ir para a rodoviária', hora: '', local: 'Rodoviária do Recife (TIP)', cat: 'uber', custo: 0, obs: '' },
      { titulo: 'Ônibus para João Pessoa', hora: '', local: '', cat: 'transporte', custo: 0, obs: '' },
      { titulo: 'Check-in em João Pessoa', hora: '', local: '', cat: 'hospedagem', custo: 0, obs: '' }
    ] }
  ],
  pack: [
    ['Documentos', 'RG ou CNH'], ['Documentos', 'Passagens e reservas (prints offline)'], ['Documentos', 'Cartões e dinheiro'],
    ['Eletrônicos', 'Celular e carregador'], ['Eletrônicos', 'Power bank'], ['Eletrônicos', 'Fones de ouvido'],
    ['Roupas', 'Roupas leves'], ['Roupas', 'Roupa de banho'], ['Roupas', 'Chinelo'], ['Roupas', 'Calçado confortável'],
    ['Roupas', 'Casaco leve (ar-condicionado do ônibus)'], ['Roupas', 'Boné e óculos de sol'],
    ['Higiene', 'Escova e pasta de dente'], ['Higiene', 'Desodorante'], ['Higiene', 'Protetor solar'],
    ['Saúde', 'Remédios de uso pessoal'], ['Saúde', 'Repelente']
  ]
};
