// Dados iniciais da viagem. Tudo aqui pode ser editado dentro do app.
// Roteiro previsto carregado da aba Viagem da Meridian (20/12/2026). Ids fixos para os dois celulares não duplicarem.
window.SEED = {
  sv: 11,
  pessoas: {},
  trip: { titulo: 'Nossa viagem', origem: 'Macapá', destino: 'João Pessoa' },
  carry: { 'Igor': 0, 'Júlia': 0 },
  legs: [
  {
    "tipo": "voo",
    "titulo": "Voo Macapá → Recife (LATAM)",
    "de": "Macapá",
    "para": "Recife",
    "data": "2027-01-05",
    "hora": "12:35",
    "cia": "LATAM",
    "codigo": "",
    "obs": "LA3967 Macapá 12:35 → Guarulhos 16:40. Troca de avião (55 min). LA3376 Guarulhos 17:35 → Recife 20:40. Duração total 8h05.",
    "id": "L1",
    "eticket": "",
    "trechos": [
      {
        "voo": "LA3967",
        "de": "Macapá (MCP)",
        "h1": "12:35",
        "para": "São Paulo (GRU)",
        "h2": "16:40",
        "dur": "4h05"
      },
      {
        "troca": "Troca de avião em Guarulhos · 55 min"
      },
      {
        "voo": "LA3376",
        "de": "São Paulo (GRU)",
        "h1": "17:35",
        "para": "Recife (REC)",
        "h2": "20:40",
        "dur": "3h05"
      }
    ]
  },
  {
    "tipo": "hotel",
    "titulo": "Airbnb em Recife (1 noite)",
    "de": "",
    "para": "Recife",
    "data": "2027-01-05",
    "hora": "20:40",
    "cia": "Airbnb",
    "codigo": "",
    "obs": "Chegada do voo às 20:40, Airbnb e descanso. No dia seguinte sai o ônibus para João Pessoa.",
    "id": "L2",
    "local": "Airbnb, Recife"
  },
  {
    "tipo": "onibus",
    "titulo": "Ônibus Recife → João Pessoa",
    "de": "Recife",
    "para": "João Pessoa",
    "data": "2027-01-06",
    "hora": "",
    "cia": "",
    "codigo": "",
    "obs": "Sair da Rodoviária do Recife (TIP) e chegar na Rodoviária de João Pessoa.",
    "id": "L3"
  },
  {
    "tipo": "hotel",
    "titulo": "Apartamento em Tambauzinho",
    "de": "",
    "para": "João Pessoa",
    "data": "2027-01-06",
    "hora": "14:00",
    "cia": "",
    "codigo": "",
    "obs": "Check-in às 14h00.",
    "id": "L4",
    "local": "Tambauzinho, João Pessoa"
  },
  {
    "tipo": "volta",
    "titulo": "Voo Recife → Macapá (GOL)",
    "de": "Recife",
    "para": "Macapá",
    "data": "2027-01-15",
    "hora": "16:55",
    "cia": "GOL",
    "codigo": "",
    "obs": "G3 1701 Recife 16:55 → Brasília 19:35. G3 1732 Brasília 21:20 → Belém 23:40. G3 1732 Belém 00:30 (sáb 16/01) → Macapá 01:30. Bagagem despachada não incluída (tarifa Light).",
    "id": "L5",
    "trechos": [
      {
        "voo": "G3 1701",
        "de": "Recife (REC)",
        "h1": "16:55",
        "para": "Brasília (BSB)",
        "h2": "19:35",
        "dur": "2h40"
      },
      {
        "troca": "Troca de aeronave em Brasília"
      },
      {
        "voo": "G3 1732",
        "de": "Brasília (BSB)",
        "h1": "21:20",
        "para": "Belém (BEL)",
        "h2": "23:40",
        "dur": "2h20"
      },
      {
        "troca": "Troca de aeronave em Belém"
      },
      {
        "voo": "G3 1732",
        "de": "Belém (BEL)",
        "h1": "00:30 (sáb 16/01)",
        "para": "Macapá (MCP)",
        "h2": "01:30",
        "dur": "1h"
      }
    ]
  },
  {
    "id": "L6",
    "tipo": "onibus",
    "titulo": "João Pessoa → Recife (aeroporto)",
    "de": "João Pessoa",
    "para": "Recife",
    "data": "2027-01-15",
    "hora": "",
    "cia": "",
    "codigo": "",
    "obs": "Definir como e a que horas sair. O voo da volta decola do Recife às 16:55."
  }
],
  days: [
  {
    "id": "D1",
    "n": 1,
    "titulo": "Macapá → Recife",
    "data": "2027-01-05",
    "itens": [
      {
        "id": "D1K1",
        "titulo": "Voo LATAM LA3967 Macapá → São Paulo",
        "hora": "12:35",
        "local": "Aeroporto Internacional de Macapá",
        "cat": "transporte",
        "custo": 0,
        "obs": "Chegada em Guarulhos (GRU) às 16:40."
      },
      {
        "id": "D1K2",
        "titulo": "Troca de avião em Guarulhos",
        "hora": "16:40",
        "local": "Aeroporto Internacional de Guarulhos",
        "cat": "transporte",
        "custo": 0,
        "obs": "Conexão de 55 min. Considere o traslado entre terminais, se for o caso."
      },
      {
        "id": "D1K3",
        "titulo": "Voo LATAM LA3376 São Paulo → Recife",
        "hora": "17:35",
        "local": "Aeroporto Internacional de Guarulhos",
        "cat": "transporte",
        "custo": 0,
        "obs": "Chegada no Recife (Guararapes) às 20:40."
      },
      {
        "id": "D1K4",
        "titulo": "Chegada em Recife",
        "hora": "20:40",
        "local": "Aeroporto Internacional do Recife/Guararapes, Recife",
        "cat": "transporte",
        "custo": 0,
        "obs": "Pegar as malas e seguir para o hotel."
      },
      {
        "id": "D1K5",
        "titulo": "Ir para o Airbnb",
        "hora": "Noite",
        "local": "Airbnb, Recife",
        "cat": "uber",
        "custo": 0,
        "obs": "Airbnb em Recife."
      },
      {
        "id": "D1K6",
        "titulo": "Check-in e descanso no Airbnb",
        "hora": "Noite",
        "local": "Airbnb, Recife",
        "cat": "hospedagem",
        "custo": 0,
        "obs": "No dia seguinte sai o ônibus para João Pessoa."
      }
    ]
  },
  {
    "id": "D2",
    "n": 2,
    "titulo": "Recife → João Pessoa",
    "data": "2027-01-06",
    "itens": [
      {
        "id": "D2C1",
        "ord": -1,
        "titulo": "Café da manhã na Pan Vibel",
        "hora": "06:30",
        "local": "Pan Vibel, Rua Guanabara, 136, Coqueiral, Recife",
        "cat": "comida",
        "custo": 0,
        "obs": "Café antes de sair de Recife para João Pessoa.",
        "lat": -8.0896861,
        "lng": -34.9649873,
        "mapsLink": "https://www.google.com/maps/search/?api=1&query=Pan+Vibel&query_place_id=ChIJv8gsZTwcqwcRbfoK80ImQFQ"
      },
      {
        "titulo": "Ônibus Recife (TIP) → João Pessoa",
        "hora": "Manhã",
        "local": "Rodoviária do Recife (TIP), Recife",
        "cat": "transporte",
        "custo": 0,
        "obs": "Segue até a Rodoviária de João Pessoa. Custo: passagem.",
        "id": "D2I1"
      },
      {
        "titulo": "Almoço no Manaíra Shopping",
        "hora": "até 14:00",
        "local": "Manaíra Shopping, Av. Gov. Flávio Ribeiro Coutinho, 805, João Pessoa",
        "cat": "comida",
        "custo": 0,
        "obs": "Depois da rodoviária, esperando o check-in.",
        "id": "D2I2"
      },
      {
        "titulo": "Check-in no apartamento e compras no supermercado",
        "hora": "14:00",
        "local": "Tambauzinho, João Pessoa",
        "cat": "hospedagem",
        "custo": 0,
        "obs": "Apartamento em Tambauzinho. Compras iniciais no supermercado.",
        "id": "D2I3"
      },
      {
        "titulo": "Feirinha de Artesanato de Tambaú",
        "hora": "Fim de tarde",
        "local": "Feirinha de Artesanato de Tambaú, João Pessoa",
        "cat": "passeio",
        "custo": 0,
        "obs": "",
        "id": "D2I4"
      },
      {
        "titulo": "Letreiro João Pessoa (fotos)",
        "hora": "Noite",
        "local": "Letreiro João Pessoa, Tambaú, João Pessoa",
        "cat": "passeio",
        "custo": 0,
        "obs": "",
        "id": "D2I5"
      },
      {
        "titulo": "Jantar no Fascino Medieval",
        "hora": "Noite",
        "local": "Fascino Medieval, Av. Guarabira, 1242, Manaíra, João Pessoa, PB, 58038-140",
        "cat": "comida",
        "custo": 0,
        "obs": "⭐ 4,9 no Google (mais de 15 mil avaliações). Restaurante temático. Nesse dia (quarta) abre das 17h às 23h.",
        "lat": -7.0995374,
        "lng": -34.8351086,
        "mapsLink": "https://www.google.com/maps/dir/?api=1&destination=Fascino%20Medieval%2C%20Av.%20Guarabira%2C%201242%2C%20Jo%C3%A3o%20Pessoa&travelmode=driving",
        "id": "D2I6",
        "t": 1798668019699
      }
    ]
  },
  {
    "id": "D3",
    "n": 3,
    "titulo": "Praia do Seixas",
    "data": "2027-01-07",
    "itens": [
      {
        "titulo": "Passeio de barco nas Piscinas Naturais do Seixas",
        "hora": "08:30",
        "local": "Praia do Seixas, João Pessoa",
        "cat": "passeio",
        "custo": 0,
        "obs": "JÁ PAGO. Levar toalha, sacola para roupa molhada e muda seca.",
        "id": "D3I1"
      },
      {
        "titulo": "Almoço no Bar da Orla (BDO)",
        "hora": "Almoço",
        "local": "Bar da Orla - BDO, Av. Cabo Branco, 3722, Cabo Branco, João Pessoa, PB, 58045-010",
        "cat": "comida",
        "custo": 0,
        "obs": "⭐ 4,8 no Google (614 avaliações). R$ 40–60 por pessoa. Tel. (83) 98617-9287. Fecha à 00h. Do apartamento: 6,3 km, uns 18 min de carro (varia com o trânsito).",
        "lat": -7.141222,
        "lng": -34.8156793,
        "mapsLink": "https://www.google.com/maps/dir/?api=1&destination=Bar%20da%20Orla%20-%20BDO%2C%20Av.%20Cabo%20Branco%2C%203722%2C%20Jo%C3%A3o%20Pessoa&travelmode=driving",
        "id": "D3I2",
        "t": 1798664473395
      },
      {
        "id": "D3C1",
        "ord": 1.5,
        "titulo": "Açaí no Lounge Açaí 83",
        "hora": "Tarde",
        "local": "Lounge Açaí 83, Av. Cabo Branco, 3082, Cabo Branco, João Pessoa",
        "cat": "comida",
        "custo": 0,
        "obs": "Depois do almoço, pertinho do BDO. Abre às 16h.",
        "lat": -7.1369998,
        "lng": -34.8191218,
        "mapsLink": "https://www.google.com/maps/search/?api=1&query=Lounge+Acai+83&query_place_id=ChIJBewuFNjCrAcRwLLuMbGmWho"
      },
      {
        "titulo": "Descanso no apartamento",
        "hora": "Tarde",
        "local": "",
        "cat": "outros",
        "custo": 0,
        "obs": "R$ 0.",
        "id": "D3I3"
      },
      {
        "titulo": "Jantar e passeio na Vila Gastronômica",
        "hora": "Noite",
        "local": "Vila Gastronômica, Rua Joaquim Avundano, 76, Miramar, João Pessoa",
        "cat": "comida",
        "custo": 0,
        "obs": "",
        "id": "D3I4"
      }
    ]
  },
  {
    "id": "D4",
    "n": 4,
    "titulo": "Centro Histórico",
    "data": "2027-01-08",
    "itens": [
      {
        "titulo": "Parque Zoobotânico Arruda Câmara (Bica)",
        "hora": "09:00–10:30",
        "local": "Parque Zoobotânico Arruda Câmara, Bica, João Pessoa",
        "cat": "passeio",
        "custo": 0,
        "obs": "",
        "id": "D4I1"
      },
      {
        "titulo": "Museu de História da Paraíba (Palácio da Redenção)",
        "hora": "10:45–12:15",
        "local": "Palácio da Redenção, João Pessoa",
        "cat": "passeio",
        "custo": 0,
        "obs": "Visita mediada gratuita às 11h00. Levar documento.",
        "id": "D4I2"
      },
      {
        "titulo": "Almoço no Vila do Porto",
        "hora": "12:30–14:00",
        "local": "Vila do Porto, Varadouro, João Pessoa",
        "cat": "comida",
        "custo": 0,
        "obs": "Vista para o Rio Sanhauá.",
        "id": "D4I3"
      },
      {
        "titulo": "Lojas do Centro e Praça Antenor Navarro",
        "hora": "14:00–15:30",
        "local": "Praça Antenor Navarro, João Pessoa",
        "cat": "compras",
        "custo": 0,
        "obs": "Gratuito.",
        "id": "D4I4"
      },
      {
        "titulo": "Café e lanche no Arcos Café",
        "hora": "15:30–16:25",
        "local": "Arcos Café, João Pessoa",
        "cat": "comida",
        "custo": 0,
        "obs": "",
        "id": "D4I5"
      },
      {
        "titulo": "Pôr do sol no Hotel Globo",
        "hora": "16:30–17:30",
        "local": "Hotel Globo, Varadouro, João Pessoa",
        "cat": "passeio",
        "custo": 0,
        "obs": "Gratuito. Chegar antes das 17h00.",
        "id": "D4I6"
      },
      {
        "titulo": "Volta para casa e fast food/delivery",
        "hora": "Noite",
        "local": "",
        "cat": "comida",
        "custo": 0,
        "obs": "No apartamento.",
        "id": "D4I7"
      }
    ]
  },
  {
    "id": "D5",
    "n": 5,
    "titulo": "Farol e Praia do Jacaré",
    "data": "2027-01-09",
    "itens": [
      {
        "titulo": "Farol do Cabo Branco, mirantes e falésias",
        "hora": "08:00–08:30",
        "local": "Farol do Cabo Branco, João Pessoa",
        "cat": "passeio",
        "custo": 0,
        "obs": "Gratuito.",
        "id": "D5I1"
      },
      {
        "titulo": "Almoço em Cabo Branco/Seixas",
        "hora": "11:30–13:00",
        "local": "",
        "cat": "comida",
        "custo": 0,
        "obs": "Valor a definir.",
        "id": "D5I2"
      },
      {
        "titulo": "Descanso e banho no apartamento",
        "hora": "13:30–15:00",
        "local": "",
        "cat": "outros",
        "custo": 0,
        "obs": "",
        "id": "D5I3"
      },
      {
        "titulo": "Praia do Jacaré (Cabedelo)",
        "hora": "15:00–20:30",
        "local": "Praia do Jacaré, Cabedelo, PB",
        "cat": "passeio",
        "custo": 0,
        "obs": "Pôr do sol com Bolero de Ravel e jantar na beira do Rio Paraíba. Chegar ~15h30 para garantir mesa (TreeHouse Bar Lounge, Cibelly Mar, Jacaré Parque). Jantar mais Uber.",
        "id": "D5I4"
      }
    ]
  },
  {
    "id": "D6",
    "n": 6,
    "titulo": "Aquário e jantar especial",
    "data": "2027-01-10",
    "itens": [
      {
        "titulo": "Aquário Paraíba e Espaço das Aves",
        "hora": "09:30–11:15",
        "local": "Aquário Paraíba, Praia do Seixas, João Pessoa",
        "cat": "passeio",
        "custo": 0,
        "obs": "Sem ir à praia. Custo: ingresso.",
        "id": "D6I1"
      },
      {
        "titulo": "Passeio e almoço no Manaíra Shopping",
        "hora": "11:45–14:30",
        "local": "Manaíra Shopping, Av. Gov. Flávio Ribeiro Coutinho, 805, João Pessoa",
        "cat": "comida",
        "custo": 0,
        "obs": "",
        "id": "D6I2"
      },
      {
        "titulo": "Descanso no apartamento",
        "hora": "14:30–19:00",
        "local": "",
        "cat": "outros",
        "custo": 0,
        "obs": "R$ 0.",
        "id": "D6I3"
      },
      {
        "titulo": "Jantar especial no Ville des Plantes",
        "hora": "19:30",
        "local": "Ville des Plantes, Jardim Oceania, João Pessoa",
        "cat": "comida",
        "custo": 0,
        "obs": "",
        "id": "D6I4"
      }
    ]
  },
  {
    "id": "D7",
    "n": 7,
    "titulo": "Litoral Sul",
    "data": "2027-01-11",
    "itens": [
      {
        "titulo": "Passeio Litoral Sul",
        "hora": "08:00–09:00",
        "local": "Tambauzinho, João Pessoa",
        "cat": "passeio",
        "custo": 0,
        "obs": "A van busca no apartamento entre 08h00 e 09h00. Acordar às 07h00.",
        "id": "D7I1"
      }
    ]
  },
  {
    "id": "D8",
    "n": 8,
    "titulo": "A definir",
    "data": "2027-01-12",
    "itens": []
  },
  {
    "id": "D9",
    "n": 9,
    "titulo": "A definir",
    "data": "2027-01-13",
    "itens": []
  },
  {
    "id": "D10",
    "n": 10,
    "titulo": "Check-out e encerramento",
    "data": "2027-01-14",
    "itens": [
      {
        "titulo": "Check-out do apartamento e encerramento da viagem",
        "hora": "A definir",
        "local": "Tambauzinho, João Pessoa",
        "cat": "hospedagem",
        "custo": 0,
        "obs": "",
        "id": "D10I1"
      }
    ]
  },
  {
    "id": "D11",
    "n": 11,
    "titulo": "Volta para casa",
    "data": "2027-01-15",
    "itens": [
      {
        "id": "D11K1",
        "titulo": "Sair de João Pessoa rumo ao aeroporto do Recife",
        "hora": "A definir",
        "local": "Aeroporto Internacional do Recife/Guararapes, Recife",
        "cat": "transporte",
        "custo": 0,
        "obs": "Definir como e a que horas sair. O voo G3 1701 decola às 16:55."
      },
      {
        "id": "D11K2",
        "titulo": "Voo GOL G3 1701 Recife → Brasília",
        "hora": "16:55",
        "local": "Aeroporto Internacional do Recife/Guararapes, Recife",
        "cat": "transporte",
        "custo": 0,
        "obs": "Chegada em Brasília às 19:35. Bagagem despachada não incluída (tarifa Light)."
      },
      {
        "id": "D11K3",
        "titulo": "Conexão em Brasília: voo GOL G3 1732 → Belém",
        "hora": "21:20",
        "local": "Aeroporto Internacional de Brasília",
        "cat": "transporte",
        "custo": 0,
        "obs": "Chegada em Belém às 23:40."
      },
      {
        "id": "D11K4",
        "titulo": "Voo GOL G3 1732 Belém → Macapá",
        "hora": "00:30",
        "local": "Aeroporto Internacional de Belém",
        "cat": "transporte",
        "custo": 0,
        "obs": "Já é sábado, 16/01. Chegada em Macapá à 01:30."
      }
    ]
  }
],
  steps: [
  {
    "id": "S1",
    "titulo": "Chegamos ao aeroporto de Macapá",
    "sub": "Voo LA3967 às 12:35",
    "btn": "Chegamos"
  },
  {
    "id": "S2",
    "titulo": "Embarcamos em Macapá",
    "sub": "Decolagem às 12:35 rumo a São Paulo",
    "btn": "Embarcamos"
  },
  {
    "id": "S3",
    "titulo": "Chegamos em São Paulo (Guarulhos)",
    "sub": "Pouso às 16:40 · troca de avião de 55 min",
    "btn": "Chegamos"
  },
  {
    "id": "S4",
    "titulo": "Embarcamos para o Recife",
    "sub": "LA3376 às 17:35 saindo de Guarulhos",
    "btn": "Embarcamos"
  },
  {
    "id": "S5",
    "titulo": "Chegamos em Recife!",
    "sub": "Pouso às 20:40 · Aeroporto dos Guararapes (REC)",
    "btn": "Chegamos"
  }
],
  notas: [
  "Passeio de barco na Praia do Seixas (07/01): chegar às 08h30. JÁ PAGO. Levar toalha, sacola para roupa molhada e muda seca.",
  "Museu de História da Paraíba (08/01): visita mediada gratuita às 11h00. Levar documento.",
  "Passeio Litoral Sul (11/01): a van busca no apartamento entre 08h00 e 09h00. Acordar às 07h00."
],
  res: [
  {
    "id": "R1",
    "titulo": "Voo de ida · LATAM",
    "codigo": "",
    "data": "2027-01-05",
    "hora": "12:35",
    "end": "Aeroporto Internacional de Macapá",
    "obs": "LA3967 MCP 12:35 → GRU 16:40 · LA3376 GRU 17:35 → REC 20:40."
  },
  {
    "id": "R2",
    "titulo": "Voo de volta · GOL",
    "codigo": "",
    "data": "2027-01-15",
    "hora": "16:55",
    "end": "Aeroporto Internacional do Recife/Guararapes",
    "obs": "G3 1701 REC 16:55 → BSB 19:35 · G3 1732 BSB 21:20 → BEL 23:40 · G3 1732 BEL 00:30 (16/01) → MCP 01:30. Bagagem despachada não incluída (tarifa Light)."
  }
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
