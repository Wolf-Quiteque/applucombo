// Quick self-check quizzes ("Teste rápido") for Fundamentos de Microeconomia.
// Keyed by material id. `answer` is the index of the correct option.

export const quizzes = {
  'plano-aula-1': {
    title: 'Paradoxo do valor e concorrência perfeita',
    questions: [
      {
        q: 'No paradoxo do valor, a água caracteriza-se por ter…',
        options: [
          'Elevado valor de uso e baixo valor de troca',
          'Baixo valor de uso e elevado valor de troca',
          'Elevado valor de uso e elevado valor de troca',
          'Nenhum valor de uso',
        ],
        answer: 0,
        why: 'A água é indispensável à vida (valor de uso elevado), mas, por ser abundante, troca-se por pouco (valor de troca baixo).',
      },
      {
        q: 'Quem chamou a atenção para o paradoxo do valor em "A Riqueza das Nações" (1776)?',
        options: ['David Ricardo', 'Adam Smith', 'Alfred Marshall', 'Karl Marx'],
        answer: 1,
        why: 'Adam Smith descreveu a aparente contradição entre a água e os diamantes em 1776.',
      },
      {
        q: 'A utilidade marginal (UMg) mede…',
        options: [
          'A satisfação total obtida com o consumo de um bem',
          'O preço de mercado de um bem',
          'O acréscimo de satisfação resultante do consumo de uma unidade adicional',
          'O custo de produzir mais uma unidade',
        ],
        answer: 2,
        why: 'UMg = ΔUT / ΔQ: é a variação da utilidade total quando se consome mais uma unidade.',
      },
      {
        q: 'Em concorrência perfeita, cada empresa é…',
        options: [
          'Fixadora de preços (price-maker)',
          'Tomadora de preços (price-taker)',
          'A única vendedora do mercado',
          'Protegida por barreiras à entrada',
        ],
        answer: 1,
        why: 'Com muitas empresas e produtos homogéneos, nenhuma consegue influenciar o preço de mercado.',
      },
      {
        q: 'Qual destes NÃO é um pressuposto do modelo de concorrência perfeita?',
        options: [
          'Muitos compradores e vendedores',
          'Informação perfeita',
          'Produtos diferenciados',
          'Livre entrada e saída do mercado',
        ],
        answer: 2,
        why: 'A concorrência perfeita pressupõe produtos homogéneos. A diferenciação é típica da concorrência imperfeita.',
      },
    ],
  },
  cap4: {
    title: 'Preferências e utilidades',
    questions: [
      {
        q: 'Quais são os axiomas da escolha racional?',
        options: [
          'Plenitude, transitividade e continuidade',
          'Escassez, eficiência e equidade',
          'Oferta, procura e equilíbrio',
          'Produção, custos e lucro',
        ],
        answer: 0,
        why: 'As preferências racionais são completas (plenitude), transitivas e contínuas.',
      },
      {
        q: 'A taxa marginal de substituição (TMS) indica…',
        options: [
          'A taxa a que o mercado troca X por Y',
          'Quanto de Y o consumidor está disposto a abdicar por mais uma unidade de X, mantendo a utilidade constante',
          'A variação do rendimento quando o preço muda',
          'O declive da linha de orçamento',
        ],
        answer: 1,
        why: 'A TMS é o (valor absoluto do) declive da curva de indiferença: uma taxa de troca pessoal.',
      },
      {
        q: 'A função U(x, y) = min(αx, βy) representa…',
        options: ['Substitutos perfeitos', 'Preferências Cobb-Douglas', 'Complementos perfeitos', 'Utilidade CES geral'],
        answer: 2,
        why: 'Os bens são consumidos em proporções fixas (ex.: sapato esquerdo e direito): curvas de indiferença em "L".',
      },
      {
        q: 'Com U(x, y) = αx + βy, as curvas de indiferença são…',
        options: ['Em forma de "L"', 'Linhas rectas (substitutos perfeitos)', 'Hipérboles', 'Círculos'],
        answer: 1,
        why: 'Uma função linear significa que os bens são substitutos perfeitos: a TMS é constante (α/β).',
      },
      {
        q: 'Para U(x, y) = x·y, qual é a TMS?',
        options: ['x / y', 'y / x', 'x · y', '1'],
        answer: 1,
        why: 'UMgx = y e UMgy = x, logo TMS = UMgx / UMgy = y / x.',
      },
    ],
  },
  cap5: {
    title: 'Maximização das utilidades e escolhas',
    questions: [
      {
        q: 'Qual é a restrição orçamental de um consumidor com rendimento I e dois bens X e Y?',
        options: ['Px·X + Py·Y ≤ I', 'Px·X − Py·Y = I', 'X + Y ≤ I', 'Px / Py = I'],
        answer: 0,
        why: 'O consumidor não pode gastar mais do que tem: a despesa total em X e Y não excede o rendimento I.',
      },
      {
        q: 'Se o consumidor gastar todo o rendimento em X, quantas unidades compra?',
        options: ['I · Px', 'Px / I', 'I / Px', 'I / Py'],
        answer: 2,
        why: 'É o intercepto da linha de orçamento no eixo X: I / Px.',
      },
      {
        q: 'O declive da linha de orçamento (dy/dx) é…',
        options: ['−Py / Px', '−Px / Py', 'Px · Py', 'I / Px'],
        answer: 1,
        why: 'O declive −Px/Py mostra a taxa a que o mercado troca Y por X.',
      },
      {
        q: 'Se Px = 2 e Py = 1, quantas unidades de Y se trocam por uma unidade de X no mercado?',
        options: ['0,5', '1', '2', '3'],
        answer: 2,
        why: 'Px / Py = 2: uma unidade de X custa o mesmo que duas unidades de Y.',
      },
      {
        q: 'Numa solução interior, o consumidor maximiza a utilidade quando…',
        options: ['TMS = Px / Py', 'TMS = 0', 'Px = Py', 'Gasta metade do rendimento'],
        answer: 0,
        why: 'Condição de tangência: o declive da curva de indiferença iguala o declive da restrição orçamental.',
      },
      {
        q: 'O que é uma solução de canto?',
        options: [
          'O consumidor gasta o mesmo em cada bem',
          'O consumidor não consome nenhuma quantidade de um dos bens',
          'O consumidor não gasta todo o rendimento',
          'A TMS é sempre igual a 1',
        ],
        answer: 1,
        why: 'Na solução de canto, o óptimo fica num dos eixos: um dos bens não é consumido.',
      },
    ],
  },
  cap5b: {
    title: 'Utilidade indirecta e minimização da despesa',
    questions: [
      {
        q: 'A função de utilidade indirecta V(Px, Py, I) mostra…',
        options: [
          'A utilidade de cada unidade consumida',
          'A utilidade máxima que o consumidor consegue atingir, dados os preços e o rendimento',
          'A despesa mínima para atingir uma utilidade',
          'A taxa marginal de substituição',
        ],
        answer: 1,
        why: 'Substituindo as procuras óptimas x* e y* na função de utilidade obtém-se V, que depende só dos preços e do rendimento.',
      },
      {
        q: 'Com U = x^0,5·y^0,5 temos V = I / (2·Px^0,5·Py^0,5). Se Px = 1, Py = 4 e I = 8, quanto vale V?',
        options: ['1', '1,5', '2', '4'],
        answer: 2,
        why: 'V = 8 / (2 · 1 · 2) = 2.',
      },
      {
        q: 'No mesmo exemplo, um imposto de 1 sobre X (Px passa a 2) reduz V para cerca de 1,41. Se o mesmo valor fosse cobrado como imposto sobre o rendimento (I = 6), V seria…',
        options: ['1,0', '1,41', '1,5', '2,0'],
        answer: 2,
        why: 'V = 6 / (2 · 1 · 2) = 1,5 > 1,41: com o imposto sobre o rendimento o consumidor fica melhor.',
      },
      {
        q: 'O que diz o princípio do pagamento único (lump sum)?',
        options: [
          'Impostos sobre bens específicos são sempre preferíveis',
          'Um imposto ou subsídio sobre o rendimento afecta menos a utilidade do que um sobre um bem específico',
          'O consumidor deve pagar todos os impostos de uma só vez',
          'Os subsídios em bens aumentam mais a utilidade',
        ],
        answer: 1,
        why: 'Um imposto sobre o rendimento deixa o consumidor livre de escolher como gastar; um imposto sobre um bem distorce as escolhas.',
      },
      {
        q: 'No problema dual de minimização da despesa, o consumidor…',
        options: [
          'Maximiza a utilidade sujeito ao rendimento',
          'Minimiza a despesa Px·X + Py·Y sujeito a atingir um nível de utilidade',
          'Minimiza a utilidade sujeito à despesa',
          'Maximiza a despesa sujeito aos preços',
        ],
        answer: 1,
        why: 'Inverte-se o problema: a utilidade passa a ser a restrição e a despesa o objectivo. As quantidades óptimas de X e Y são as mesmas.',
      },
      {
        q: 'Qual a relação entre a função de despesa E(Px, Py, U) e a utilidade indirecta V(Px, Py, I)?',
        options: ['São iguais', 'São funções inversas', 'Não têm relação', 'E é a derivada de V'],
        answer: 1,
        why: 'Fazendo I = E e V = U, obtém-se a função de despesa a partir da utilidade indirecta (e vice-versa).',
      },
    ],
  },
  cap6: {
    title: 'Efeitos de substituição e de rendimento',
    questions: [
      {
        q: 'Quando o rendimento do consumidor aumenta e a procura por um bem diminui, esse bem é…',
        options: ['Normal', 'Inferior', 'De Giffen', 'De luxo'],
        answer: 1,
        why: 'Bens inferiores são aqueles cuja procura diminui quando o rendimento aumenta: são inferiores em relação aos outros bens, não por terem características próprias.',
      },
      {
        q: 'O efeito de substituição de uma queda no preço de um bem leva sempre o consumidor a…',
        options: [
          'Consumir menos desse bem',
          'Consumir mais desse bem',
          'Manter o consumo constante',
          'Abandonar o bem completamente',
        ],
        answer: 1,
        why: 'O bem ficou relativamente mais barato: mantendo o poder de compra, o consumidor substitui o outro bem pelo que barateou e consome mais dele.',
      },
      {
        q: 'Para bens normais, os efeitos de substituição e de rendimento de uma queda de preço actuam…',
        options: [
          'Em direcções opostas',
          'Na mesma direcção',
          'Um anula exactamente o outro',
          'De forma aleatória',
        ],
        answer: 1,
        why: 'Ambos aumentam a quantidade procurada: o bem ficou relativamente mais barato (substituição) e o poder de compra aumentou (rendimento).',
      },
      {
        q: 'No paradoxo de Giffen (batatas na Irlanda do século XIX), quando o preço da batata subiu, a quantidade consumida…',
        options: [
          'Diminuiu, como a lei da procura prevê',
          'Permaneceu constante',
          'Aumentou',
          'Ficou igual a zero',
        ],
        answer: 2,
        why: 'O efeito de rendimento foi mais forte do que o efeito de substituição: preço e quantidade moveram-se na mesma direcção porque as batatas consumiam grande parte do rendimento da população.',
      },
      {
        q: 'Na procura compensada (Hicksiana), o que se mantém constante?',
        options: [
          'O rendimento nominal',
          'O nível de utilidade',
          'A quantidade do bem X',
          'A taxa marginal de substituição',
        ],
        answer: 1,
        why: 'A procura Hicksiana mantém fixa a utilidade (e os preços); a Marshalliana (não compensada) mantém fixo o rendimento e os preços do mercado.',
      },
      {
        q: 'O efeito total de uma mudança do preço sobre a procura decompõe-se em…',
        options: [
          'Efeito de substituição + efeito de rendimento',
          'Efeito de escala + efeito de preço',
          'Efeito de riqueza + efeito de juro',
          'Nenhuma das anteriores',
        ],
        answer: 0,
        why: 'A mudança do preço afecta a procura através do efeito de substituição (tangência sobre a utilidade original) e do efeito de rendimento (mudança do poder de compra).',
      },
    ],
  },
}

// Calendar from the Programa Geral (4/12/2026)
export const calendar = [
  { date: '2026-12-09', kind: 'projecto', title: 'Projecto: apresentação do tema', weight: '10% do projecto' },
  { date: '2026-12-16', kind: 'prova', title: 'Prova parcelar I', weight: '15% da nota' },
  { date: '2027-01-06', kind: 'projecto', title: 'Projecto: revisão de literatura e motivação', weight: '20% do projecto' },
  { date: '2027-01-13', kind: 'projecto', title: 'Projecto: modelo matemático/econométrico e hipóteses', weight: '20% do projecto' },
  { date: '2027-01-27', kind: 'prova', title: 'Prova parcelar II', weight: '15% da nota' },
  { date: '2027-01-27', kind: 'projecto', title: 'Projecto: origem dos dados', weight: '20% do projecto' },
  { date: '2027-02-17', kind: 'projecto', title: 'Projecto: apresentação dos resultados', weight: '10% do projecto' },
  { date: '2027-02-24', kind: 'prova', title: 'Prova final', weight: '30% da nota' },
  { date: '2027-03-03', kind: 'projecto', title: 'Defesa do projecto (1.ª sessão)', weight: '20% do projecto' },
  { date: '2027-03-10', kind: 'prova', title: 'Prova de recuperação', weight: '' },
  { date: '2027-03-17', kind: 'projecto', title: 'Defesa do projecto (2.ª sessão)', weight: '20% do projecto' },
  { date: '2027-03-24', kind: 'projecto', title: 'Defesa do projecto (3.ª sessão)', weight: '20% do projecto' },
]

export const grading = [
  { label: 'Prova final', value: 30, color: '#0d6efd' },
  { label: 'Projecto individual', value: 20, color: '#6f42c1' },
  { label: 'Prova parcial I', value: 15, color: '#20c997' },
  { label: 'Prova parcial II', value: 15, color: '#198754' },
  { label: 'Assistência às aulas', value: 10, color: '#fd7e14' },
  { label: 'Avaliação contínua', value: 10, color: '#ffc107' },
]
