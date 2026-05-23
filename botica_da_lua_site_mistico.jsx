// BOTICA DA LUA — PROJETO REACT/VITE
// -----------------------------------
// COMO USAR:
// 1. Crie um projeto React com Vite:
//    npm create vite@latest
// 2. Escolha:
//    React + JavaScript
// 3. Entre na pasta:
//    cd nome-do-projeto
// 4. Instale dependências:
//    npm install
// 5. Instale Tailwind:
//    npm install -D tailwindcss postcss autoprefixer
// 6. Rode:
//    npx tailwindcss init -p
// 7. Copie este arquivo para:
//    src/App.jsx
// 8. Rode o projeto:
//    npm run dev
// 9. Depois envie tudo para o GitHub e publique na Vercel.
//
// INTEGRAÇÕES FUTURAS:
// - InfinitePay
// - Melhor Envio
// - WhatsApp
// - Área de membros
// - Painel administrativo
// - Banco de dados
//
// BOTICA DA LUA
// Plataforma espiritual ritualística premium.

export default function BoticaDaLua() {
  return (
    <div className="min-h-screen bg-black text-stone-200 font-serif">
      {/* HERO */}
      <section
        className="relative h-screen flex items-center justify-center text-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1974&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-4xl px-6">
          <p className="tracking-[0.4em] uppercase text-sm text-amber-300 mb-4">
            Alquimia Natural & Espiritual
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-amber-100">
            Botica da Lua
          </h1>

          <p className="text-lg md:text-2xl text-stone-300 leading-relaxed mb-8">
            Ervas, rituais, banhos energéticos e magia lunar para despertar
            transformação, proteção e prosperidade.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-amber-300 text-black px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition">
              Entrar na Botica
            </button>

            <button className="border border-amber-300 text-amber-200 px-8 py-4 rounded-2xl text-lg hover:bg-amber-300/10 transition">
              Conhecer os Rituais
            </button>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1974&auto=format&fit=crop"
              alt="altar mistico"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div>
            <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
              Sobre a Botica
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-amber-100">
              Um espaço de conexão com a magia natural
            </h2>

            <p className="text-lg text-stone-300 leading-relaxed mb-6">
              A Botica da Lua nasceu da união entre espiritualidade, natureza e
              sabedoria ancestral. Cada erva, banho e ritual carrega intenção,
              energia e propósito.
            </p>

            <p className="text-lg text-stone-400 leading-relaxed">
              Aqui você encontra instrumentos para limpeza energética,
              prosperidade, proteção espiritual e expansão da consciência.
            </p>
          </div>
        </div>
      </section>

      {/* CATEGORIAS */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
              Categorias Místicas
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-amber-100">
              Caminhos da Lua
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Banhos Ritualísticos',
                text: 'Limpeza energética, abertura de caminhos e magnetismo espiritual.',
              },
              {
                title: 'Ervas Mágicas',
                text: 'Plantas ritualísticas para prosperidade, proteção e equilíbrio.',
              },
              {
                title: 'Kits Lunares',
                text: 'Experiências completas para rituais alinhados às fases da lua.',
              },
              {
                title: 'Velas & Incensos',
                text: 'Elementos para altar, harmonização e fortalecimento vibracional.',
              },
              {
                title: 'Oráculos',
                text: 'Leituras intuitivas, tarot e direcionamento espiritual.',
              },
              {
                title: 'Prosperidade',
                text: 'Produtos energéticos para abundância e expansão material.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-zinc-950 border border-amber-300/20 rounded-3xl p-8 hover:border-amber-300/60 transition"
              >
                <h3 className="text-2xl font-bold mb-4 text-amber-200">
                  {item.title}
                </h3>

                <p className="text-stone-400 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RITUAIS */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Sabedoria Ritualística
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-amber-100">
            Rituais e Conhecimento Espiritual
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              'Ritual da Lua Cheia para Prosperidade',
              'Banho de Limpeza Energética',
              'Como Consagrar Ervas Mágicas',
              'Interpretação Hermética dos Sonhos',
              'Magia Natural com Borboletas',
              'Proteção Espiritual do Lar',
            ].map((ritual, index) => (
              <div
                key={index}
                className="bg-black rounded-3xl border border-amber-300/10 p-6"
              >
                <p className="text-xl text-stone-200 leading-relaxed">
                  {ritual}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6 bg-black text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            A Lua te chama
          </p>

          <h2 className="text-5xl font-bold text-amber-100 mb-8">
            Descubra o poder oculto da natureza
          </h2>

          <p className="text-xl text-stone-400 leading-relaxed mb-10">
            Transforme seus rituais em experiências profundas através da magia,
            das ervas e da conexão espiritual.
          </p>

          <button className="bg-amber-300 text-black px-10 py-5 rounded-2xl text-xl font-semibold hover:scale-105 transition">
            Visitar a Loja
          </button>
        </div>
      </section>

      {      {/* INTEGRAÇÕES */}
      <section className="py-24 px-6 bg-black border-t border-amber-300/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Integrações da Loja
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-10">
            Estrutura pronta para vendas online
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="bg-zinc-950 rounded-3xl border border-amber-300/10 p-8">
              <h3 className="text-2xl font-bold text-amber-200 mb-4">
                Melhor Envio
              </h3>

              <p className="text-stone-400 leading-relaxed">
                Integração com cálculo automático de frete, geração de etiquetas e envio pelos Correios, Jadlog e transportadoras.
              </p>
            </div>

            <div className="bg-zinc-950 rounded-3xl border border-amber-300/10 p-8">
              <h3 className="text-2xl font-bold text-amber-200 mb-4">
                InfinitePay
              </h3>

              <p className="text-stone-400 leading-relaxed">
                Pagamentos via Pix, cartão de crédito, link de pagamento e parcelamento diretamente na loja virtual através da InfinitePay.
              </p>
            </div>

            <div className="bg-zinc-950 rounded-3xl border border-amber-300/10 p-8">
              <h3 className="text-2xl font-bold text-amber-200 mb-4">
                WhatsApp Comercial
              </h3>

              <p className="text-stone-400 leading-relaxed">
                Atendimento rápido para consultas espirituais, suporte e acompanhamento dos pedidos.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* DEPOIMENTOS */}
      <section className="py-24 px-6 bg-black border-t border-amber-300/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Depoimentos
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-16">
            Vozes que passaram pela Botica
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              'A leitura espiritual trouxe respostas profundas para minha vida.',
              'Os rituais transformaram completamente a energia da minha casa.',
              'Senti acolhimento verdadeiro e conexão espiritual em cada detalhe.',
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-zinc-950 rounded-3xl border border-amber-300/10 p-8"
              >
                <p className="text-stone-300 text-lg leading-relaxed mb-6">
                  “{testimonial}”
                </p>

                <span className="text-amber-300">Cliente da Botica da Lua</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG ESPIRITUAL */}
      <section className="py-24 px-6 bg-zinc-950 border-t border-amber-300/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
              Grimório Digital
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-amber-100">
              Conhecimento Ritualístico
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'O Poder da Lua Cheia',
                desc: 'Como utilizar a energia lunar para expansão espiritual.',
              },
              {
                title: 'Ervas de Proteção',
                desc: 'Plantas ritualísticas usadas em limpeza energética.',
              },
              {
                title: 'Sonhos e Hermetismo',
                desc: 'Símbolos espirituais revelados através dos sonhos.',
              },
            ].map((post, index) => (
              <div
                key={index}
                className="bg-black rounded-3xl overflow-hidden border border-amber-300/10"
              >
                <div className="h-60 bg-gradient-to-b from-zinc-800 to-black"></div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-amber-200 mb-4">
                    {post.title}
                  </h3>

                  <p className="text-stone-400 leading-relaxed mb-6">
                    {post.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COVEN */}
      <section className="py-28 px-6 bg-black border-t border-amber-300/10 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Área Exclusiva
          </p>

          <h2 className="text-5xl font-bold text-amber-100 mb-8">
            Coven da Lua
          </h2>

          <p className="text-xl text-stone-400 leading-relaxed mb-10">
            Rituais mensais, grimórios digitais, estudos espirituais e práticas energéticas exclusivas.
          </p>

          <button className="bg-amber-300 text-black px-10 py-5 rounded-2xl text-xl font-semibold hover:scale-105 transition">
            Entrar no Coven
          </button>
        </div>
      </section>

      {/* FOOTER */}
            {/* CALENDÁRIO LUNAR */}
      <section className="py-24 px-6 bg-zinc-950 border-t border-amber-300/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Ciclos da Lua
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-16">
            Calendário Ritualístico Lunar
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                moon: 'Lua Nova',
                desc: 'Momento de intenção, renascimento e abertura de caminhos.',
              },
              {
                moon: 'Lua Crescente',
                desc: 'Energia de crescimento, prosperidade e expansão espiritual.',
              },
              {
                moon: 'Lua Cheia',
                desc: 'Poder máximo de magnetismo, força e manifestação.',
              },
              {
                moon: 'Lua Minguante',
                desc: 'Limpeza energética, encerramentos e proteção espiritual.',
              },
            ].map((phase, index) => (
              <div
                key={index}
                className="bg-black border border-amber-300/10 rounded-3xl p-8"
              >
                <h3 className="text-2xl font-bold text-amber-200 mb-4">
                  {phase.moon}
                </h3>

                <p className="text-stone-400 leading-relaxed">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-28 px-6 bg-black border-t border-amber-300/10 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Mensagens da Lua
          </p>

          <h2 className="text-5xl font-bold text-amber-100 mb-8">
            Receba rituais e novidades espirituais
          </h2>

          <p className="text-xl text-stone-400 leading-relaxed mb-10">
            Cadastre-se para receber conteúdos ritualísticos, fases da lua, novos produtos e práticas espirituais exclusivas.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="Seu e-mail ritualístico"
              className="flex-1 bg-zinc-950 border border-amber-300/20 rounded-2xl px-6 py-4 text-stone-200 outline-none"
            />

            <button className="bg-amber-300 text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">
              Entrar na Lista
            </button>
          </div>
        </div>
      </section>

      {/* ÁREA DE CURSOS */}
      <section className="py-24 px-6 bg-black border-t border-amber-300/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Escola Ritualística
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-16">
            Cursos e Estudos Espirituais
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              {
                title: 'Magia Natural Iniciática',
                desc: 'Introdução às práticas espirituais, ervas mágicas e rituais energéticos.',
              },
              {
                title: 'Interpretação Hermética dos Sonhos',
                desc: 'Compreenda símbolos espirituais e mensagens ocultas do inconsciente.',
              },
              {
                title: 'Desenvolvimento Intuitivo e Oráculos',
                desc: 'Fortaleça percepção energética e leitura espiritual através dos oráculos.',
              },
            ].map((course, index) => (
              <div
                key={index}
                className="bg-zinc-950 rounded-3xl border border-amber-300/10 p-8"
              >
                <h3 className="text-2xl font-bold text-amber-200 mb-4">
                  {course.title}
                </h3>

                <p className="text-stone-400 leading-relaxed mb-8">
                  {course.desc}
                </p>

                <button className="bg-amber-300 text-black px-5 py-3 rounded-xl font-semibold hover:scale-105 transition">
                  Acessar Curso
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="py-24 px-6 bg-zinc-950 border-t border-amber-300/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Universo Visual
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-16">
            Instagram da Botica
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[1,2,3,4].map((item) => (
              <div
                key={item}
                className="aspect-square rounded-3xl bg-gradient-to-b from-zinc-800 to-black border border-amber-300/10"
              ></div>
            ))}
          </div>

          <button className="mt-10 border border-amber-300 text-amber-200 px-8 py-4 rounded-2xl hover:bg-amber-300/10 transition">
            Seguir no Instagram
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-black border-t border-amber-300/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
              Perguntas Frequentes
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-amber-100">
              Dúvidas Espirituais e Comerciais
            </h2>
          </div>

          <div className="space-y-6">
            {[
              'Como funcionam os banhos ritualísticos?',
              'Os produtos são consagrados energeticamente?',
              'Como funciona o envio dos pedidos?',
              'Como agendar uma consulta espiritual?',
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-zinc-950 border border-amber-300/10 rounded-2xl p-6"
              >
                <h3 className="text-xl text-amber-200 font-semibold">
                  {faq}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ÁREA DE DOWNLOADS */}
      <section className="py-24 px-6 bg-zinc-950 border-t border-amber-300/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Grimórios & Materiais
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-16">
            Biblioteca Ritualística Digital
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              {
                title: 'Grimório da Lua Cheia',
                desc: 'Rituais, banhos, símbolos e práticas energéticas lunares.',
              },
              {
                title: 'Guia das Ervas Mágicas',
                desc: 'Correspondências espirituais e aplicações ritualísticas.',
              },
              {
                title: 'Manual Hermético dos Sonhos',
                desc: 'Interpretação simbólica e espiritual do universo onírico.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-black border border-amber-300/10 rounded-3xl p-8"
              >
                <div className="h-48 rounded-2xl bg-gradient-to-b from-zinc-800 to-black mb-8"></div>

                <h3 className="text-2xl font-bold text-amber-200 mb-4">
                  {item.title}
                </h3>

                <p className="text-stone-400 leading-relaxed mb-8">
                  {item.desc}
                </p>

                <button className="bg-amber-300 text-black px-5 py-3 rounded-xl font-semibold hover:scale-105 transition">
                  Baixar Material
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHATSAPP FIXO */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="bg-emerald-500 hover:scale-110 transition text-white px-6 py-4 rounded-full shadow-2xl font-semibold">
          WhatsApp Ritualístico
        </button>
      </div>

      {/* MAPA ENERGÉTICO */}
      <section className="py-28 px-6 bg-black border-t border-amber-300/10 text-center">
        <div className="max-w-5xl mx-auto">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Universo da Botica
          </p>

          <h2 className="text-5xl font-bold text-amber-100 mb-8">
            Um portal entre natureza e espiritualidade
          </h2>

          <p className="text-xl text-stone-400 leading-relaxed mb-14">
            A Botica da Lua conecta magia natural, alquimia espiritual, conhecimento ancestral e transformação energética em um único espaço ritualístico.
          </p>

          <div className="grid md:grid-cols-4 gap-6 text-left">
            {[
              'Magia Natural',
              'Hermetismo',
              'Rituais Lunares',
              'Elementais',
              'Oráculos',
              'Proteção Espiritual',
              'Banhos Energéticos',
              'Interpretação dos Sonhos',
            ].map((topic, index) => (
              <div
                key={index}
                className="bg-zinc-950 border border-amber-300/10 rounded-2xl p-6 text-center"
              >
                <span className="text-amber-200 text-lg">{topic}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ÁREA DE MEMBROS */}
      <section className="py-24 px-6 bg-zinc-950 border-t border-amber-300/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Portal Ritualístico
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-10">
            Área Exclusiva de Membros
          </h2>

          <p className="text-xl text-stone-400 leading-relaxed max-w-4xl mx-auto mb-16">
            Um espaço reservado para alunos, praticantes e membros do Coven com acesso a conteúdos secretos, aulas, rituais guiados e materiais espirituais.
          </p>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              {
                title: 'Rituais Mensais',
                desc: 'Práticas alinhadas aos ciclos lunares e movimentos energéticos.',
              },
              {
                title: 'Biblioteca Secreta',
                desc: 'Grimórios, estudos herméticos e materiais exclusivos.',
              },
              {
                title: 'Encontros Espirituais',
                desc: 'Lives, meditações e experiências ritualísticas online.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-black border border-amber-300/10 rounded-3xl p-8"
              >
                <h3 className="text-2xl font-bold text-amber-200 mb-4">
                  {item.title}
                </h3>

                <p className="text-stone-400 leading-relaxed mb-8">
                  {item.desc}
                </p>

                <button className="border border-amber-300 text-amber-200 px-5 py-3 rounded-xl hover:bg-amber-300/10 transition">
                  Acessar Portal
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIÊNCIA RITUALÍSTICA */}
      <section className="py-28 px-6 bg-black border-t border-amber-300/10 text-center">
        <div className="max-w-5xl mx-auto">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Experiência Sensorial
          </p>

          <h2 className="text-5xl font-bold text-amber-100 mb-10">
            Mais do que uma loja espiritual
          </h2>

          <p className="text-xl text-stone-400 leading-relaxed mb-14">
            A Botica da Lua foi criada como um espaço ritualístico onde natureza, energia, conhecimento ancestral e espiritualidade se encontram em uma experiência profunda e transformadora.
          </p>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              'Alquimia',
              'Lua',
              'Ervas',
              'Rituais',
              'Oráculos',
              'Elementais',
              'Hermetismo',
              'Transformação',
            ].map((word, index) => (
              <div
                key={index}
                className="bg-zinc-950 border border-amber-300/10 rounded-2xl py-8 px-4"
              >
                <span className="text-amber-200 text-xl font-semibold">
                  {word}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RODAPÉ EXPANDIDO */}
      <section className="py-20 px-6 bg-zinc-950 border-t border-amber-300/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-amber-100 mb-6">
              Botica da Lua
            </h3>

            <p className="text-stone-400 leading-relaxed">
              Um portal espiritual dedicado à magia natural, rituais lunares e transformação energética.
            </p>
          </div>

          <div>
            <h4 className="text-xl text-amber-200 mb-6">Navegação</h4>

            <ul className="space-y-3 text-stone-400">
              <li>Início</li>
              <li>Loja Ritualística</li>
              <li>Consultas</li>
              <li>Grimório</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl text-amber-200 mb-6">Espiritualidade</h4>

            <ul className="space-y-3 text-stone-400">
              <li>Lua Cheia</li>
              <li>Ervas Mágicas</li>
              <li>Elementais</li>
              <li>Hermetismo</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl text-amber-200 mb-6">Contato</h4>

            <ul className="space-y-3 text-stone-400">
              <li>WhatsApp</li>
              <li>Instagram</li>
              <li>E-mail Ritualístico</li>
            </ul>
          </div>
        </div>
      </section>

      {/* RITUAL DO DIA */}
      <section className="py-24 px-6 bg-black border-t border-amber-300/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
              Ritual do Dia
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-8">
              Conexão diária com a energia lunar
            </h2>

            <p className="text-xl text-stone-400 leading-relaxed mb-8">
              Todos os dias a Botica da Lua apresenta um ritual energético alinhado às vibrações do momento, utilizando ervas, velas, oráculos e práticas de harmonização espiritual.
            </p>

            <button className="bg-amber-300 text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">
              Ver Ritual de Hoje
            </button>
          </div>

          <div className="h-[500px] rounded-3xl bg-gradient-to-b from-zinc-800 to-black border border-amber-300/10"></div>
        </div>
      </section>

      {/* EXPERIÊNCIA PERSONALIZADA */}
      <section className="py-24 px-6 bg-zinc-950 border-t border-amber-300/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Caminhos Espirituais
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-16">
            Escolha sua jornada ritualística
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                title: 'Prosperidade',
                desc: 'Rituais para abundância e expansão energética.',
              },
              {
                title: 'Proteção',
                desc: 'Fortalecimento espiritual e limpeza vibracional.',
              },
              {
                title: 'Amor',
                desc: 'Magnetismo, autoestima e harmonização emocional.',
              },
              {
                title: 'Desenvolvimento',
                desc: 'Intuição, espiritualidade e despertar energético.',
              },
            ].map((path, index) => (
              <div
                key={index}
                className="bg-black border border-amber-300/10 rounded-3xl p-8 hover:border-amber-300/40 transition"
              >
                <h3 className="text-2xl font-bold text-amber-200 mb-4">
                  {path.title}
                </h3>

                <p className="text-stone-400 leading-relaxed">
                  {path.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIÊNCIA PREMIUM */}
      <section className="py-28 px-6 bg-black border-t border-amber-300/10 text-center">
        <div className="max-w-5xl mx-auto">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Atmosfera da Marca
          </p>

          <h2 className="text-5xl font-bold text-amber-100 mb-10">
            Uma experiência espiritual cinematográfica
          </h2>

          <p className="text-xl text-stone-400 leading-relaxed mb-14">
            Cada elemento da Botica da Lua foi pensado para transmitir mistério, profundidade, magia natural e conexão com os ciclos espirituais da natureza.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[1,2,3].map((item) => (
              <div
                key={item}
                className="h-[320px] rounded-3xl bg-gradient-to-b from-zinc-800 to-black border border-amber-300/10"
              ></div>
            ))}
          </div>
        </div>
      </section>

<footer className="border-t border-amber-300/10 py-10 text-center text-stone-500 bg-zinc-950">
        <p>© 2026 Botica da Lua — Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
