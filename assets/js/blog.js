/* ============================================================
   BLOG.JS — Lógica exclusiva da página de blog
============================================================ */

    /* ============================================================
       BLOG.JS — Lógica exclusiva da página de blog
    ============================================================ */

    /* ── Filtros de categoria ── */
    const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
    const postCards = document.querySelectorAll('[data-category]');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        // Atualiza botão ativo
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Filtra cards
        postCards.forEach(card => {
          const match = filter === 'todos' || card.dataset.category === filter;
          card.style.display = match ? '' : 'none';
        });
      });
    });

    /* ── Busca simples ── */
    const searchInput = document.getElementById('blogSearch');
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && searchInput.value.trim()) {
        const term = searchInput.value.trim().toLowerCase();
        postCards.forEach(card => {
          const text = card.textContent.toLowerCase();
          card.style.display = text.includes(term) ? '' : 'none';
        });
        // Reseta filtros visuais
        filterBtns.forEach(b => b.classList.remove('active'));
        document.querySelector('[data-filter="todos"]').classList.add('active');
      }
    });

    /* ── Modais de artigos ── */
    // Conteúdo para posts genéricos
    const genericContent = {
      regime: {
        cat: '<i class="fa-solid fa-tag"></i> Tributário',
        title: 'Simples Nacional, Lucro Presumido ou Lucro Real: qual regime vale mais a pena?',
        content: `
          <p>A escolha do regime tributário é uma das decisões mais importantes da vida fiscal de uma empresa. E também uma das mais mal feitas — muitos empresários nunca revisaram o regime desde que abriram o negócio.</p>
          <h2>Simples Nacional</h2>
          <p>Ideal para empresas com faturamento até R$ 4,8 milhões/ano. Tributos unificados em uma guia (DAS). Alíquota começa baixa e cresce com o faturamento.</p>
          <h2>Lucro Presumido</h2>
          <p>A Receita presume uma margem de lucro (32% para serviços, 8% para comércio) e tributa sobre essa margem. Pode ser vantajoso para prestadores de serviço com alta margem real.</p>
          <h2>Lucro Real</h2>
          <p>Tributa sobre o lucro efetivo apurado na contabilidade. Obrigatório para empresas com faturamento acima de R$ 78 milhões/ano, mas pode ser vantajoso para quem tem margem baixa ou muitas despesas dedutíveis.</p>
          <div class="article-tip"><i class="fa-solid fa-lightbulb"></i><p>A simulação anual entre os regimes é uma das primeiras coisas que fazemos com novos clientes na Contábil Prime. Os resultados frequentemente surpreendem.</p></div>
        `
      },
      holding: {
        cat: '<i class="fa-solid fa-tag"></i> Planejamento Patrimonial',
        title: 'O que é uma holding e por que os empresários inteligentes estão criando uma',
        content: `
          <p>Uma holding é uma empresa criada especificamente para controlar e administrar participações em outras empresas ou bens. Ela não produz nem vende nada diretamente — seu papel é estratégico.</p>
          <h2>Principais benefícios</h2>
          <ul>
            <li><strong>Proteção patrimonial:</strong> bens na holding ficam separados das empresas operacionais, protegidos de credores.</li>
            <li><strong>Redução de impostos na distribuição de lucros:</strong> lucros distribuídos entre empresas de um mesmo grupo têm tratamento fiscal mais favorável.</li>
            <li><strong>Planejamento sucessório:</strong> facilita a transferência de patrimônio para herdeiros com menor incidência de ITCMD.</li>
            <li><strong>Governança:</strong> centraliza o controle e facilita a gestão de múltiplos negócios.</li>
          </ul>
          <div class="article-highlight"><p>Holding não é coisa de grande empresa. Qualquer empresário com patrimônio imobiliário ou mais de uma empresa pode se beneficiar.</p></div>
          <h2>Quando criar uma holding?</h2>
          <p>O momento ideal é antes de acumular muito patrimônio — quanto antes, mais barato e mais eficiente do ponto de vista fiscal.</p>
        `
      },
      fluxo: {
        cat: '<i class="fa-solid fa-tag"></i> Gestão Financeira',
        title: 'Como montar um fluxo de caixa eficiente e nunca mais ser pego de surpresa',
        content: `
          <p>O fluxo de caixa é o mapa da sua empresa. Sem ele, você está navegando às cegas — não sabe quando o dinheiro vai faltar, nem quando vai sobrar.</p>
          <h2>O que é fluxo de caixa?</h2>
          <p>É o controle de todas as entradas e saídas de dinheiro da empresa ao longo do tempo. Diferente do lucro contábil, o fluxo de caixa reflete a realidade do dinheiro que entra e sai da conta.</p>
          <h2>Componentes essenciais</h2>
          <ul>
            <li><strong>Entradas:</strong> vendas à vista, recebimentos de parcelas, receitas financeiras</li>
            <li><strong>Saídas:</strong> fornecedores, salários, impostos, aluguel, financiamentos</li>
            <li><strong>Saldo diário:</strong> diferença entre entradas e saídas</li>
          </ul>
          <div class="article-tip"><i class="fa-solid fa-lightbulb"></i><p>Projete o fluxo de caixa para os próximos 90 dias. Isso dá tempo suficiente para tomar decisões antes que os problemas aconteçam.</p></div>
          <h2>Ferramentas</h2>
          <p>Planilhas funcionam para negócios pequenos. Para negócios em crescimento, vale investir em softwares de gestão financeira integrados à contabilidade.</p>
        `
      },
      'mei-limite': {
        cat: '<i class="fa-solid fa-tag"></i> MEI',
        title: 'MEI: o que fazer quando você está chegando no limite de faturamento',
        content: `
          <p>Seu faturamento como MEI está se aproximando de R$ 81.000 no ano? Calma — é uma ótima notícia (significa que seu negócio está crescendo), mas exige ação rápida e planejada.</p>
          <h2>O que acontece se eu ultrapassar o limite?</h2>
          <p>Se você ultrapassar o limite de R$ 81.000 no ano-calendário, o MEI é automaticamente desenquadrado. As consequências variam:</p>
          <ul>
            <li>Se ultrapassar em até 20% (até R$ 97.200), será enquadrado no Simples Nacional retroativamente a janeiro do ano em curso.</li>
            <li>Se ultrapassar mais de 20%, deixa de ser MEI a partir do mês em que ocorreu o excesso.</li>
          </ul>
          <h2>O que fazer agora?</h2>
          <ol>
            <li>Calcule o faturamento acumulado do ano até o mês atual</li>
            <li>Projete o faturamento até dezembro</li>
            <li>Se a projeção ultrapassar R$ 81.000, inicie a migração antes de chegar no limite</li>
            <li>Escolha o novo formato (ME, EIRELI, LTDA) e o regime tributário adequado</li>
          </ol>
          <div class="article-highlight"><p>A migração planejada garante continuidade nos contratos, nota fiscal e relacionamento com clientes — sem rupturas.</p></div>
        `
      }
    };

    function openArticle(id) {
      // Artigos com modal próprio
      const direct = ['imposto', 'mei', 'abertura'];
      if (direct.includes(id)) {
        const overlay = document.getElementById(`modal-${id}`);
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        overlay.focus();
        return;
      }

      // Artigos genéricos
      const data = genericContent[id];
      if (!data) return;
      document.getElementById('generic-cat').innerHTML = data.cat;
      document.getElementById('generic-title').textContent = data.title;
      document.getElementById('generic-content').innerHTML = data.content;
      const overlay = document.getElementById('modal-generic');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeArticle(id) {
      const overlay = document.getElementById(`modal-${id}`);
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    // Fecha ao clicar fora do modal
    document.querySelectorAll('.article-modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          overlay.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    });

    // Fecha com ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.article-modal-overlay.open').forEach(o => {
          o.classList.remove('open');
          document.body.style.overflow = '';
        });
      }
    });
  
