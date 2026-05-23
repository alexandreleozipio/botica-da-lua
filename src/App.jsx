export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-black via-zinc-900 to-black">
        <p className="uppercase tracking-[0.4em] text-amber-300 mb-6 text-sm">
          Botica da Lua
        </p>

        <h1 className="text-5xl md:text-7xl font-bold text-amber-100 mb-8 max-w-5xl leading-tight">
          Um templo digital de magia, espiritualidade e transformação.
        </h1>

        <p className="text-zinc-400 text-lg md:text-xl max-w-3xl leading-relaxed mb-10">
          Produtos ritualísticos, consultas espirituais, grimórios mágicos,
          conhecimentos ancestrais e experiências místicas reunidas em um só lugar.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <button className="bg-amber-300 text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">
            Entrar na Botica
          </button>

          <button className="border border-amber-300 text-amber-200 px-8 py-4 rounded-2xl hover:bg-amber-300 hover:text-black transition">
            Conhecer os Rituais
          </button>
        </div>
      </section>

      {/* PRODUTOS */}
      <section className="py-24 px-6 bg-zinc-950 border-t border-amber-300/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
              Produtos Ritualísticos
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-amber-100">
              Ferramentas espirituais para sua jornada
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Velas Ritualísticas',
                desc: 'Velas preparadas energeticamente para proteção, amor e prosperidade.',
              },
              {
                title: 'Ervas e Banhos',
                desc: 'Misturas mágicas para limpeza espiritual e harmonização vibracional.',
              },
              {
                title: 'Oráculos e Grimórios',
                desc: 'Conhecimentos ocultos e instrumentos para expansão espiritual.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-black border border-amber-300/10 rounded-3xl p-8 hover:border-amber-300/40 transition"
              >
                <div className="h-52 rounded-2xl bg-gradient-to-b from-zinc-800 to-black mb-6"></div>

                <h3 className="text-2xl font-bold text-amber-200 mb-4">
                  {item.title}
                </h3>

                <p className="text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONSULTAS */}
      <section className="py-24 px-6 bg-black border-t border-amber-300/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
              Consultas Espirituais
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-8">
              Orientação espiritual profunda e personalizada
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              Leituras de tarot, diagnósticos energéticos, direcionamentos espirituais e atendimentos ritualísticos realizados com profundidade e seriedade.
            </p>

            <button className="bg-amber-300 text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">
              Agendar Consulta
            </button>
          </div>

          <div className="h-[500px] rounded-3xl bg-gradient-to-b from-zinc-800 to-black border border-amber-300/10"></div>
        </div>
      </section>

      {/* RITUAL DO DIA */}
      <section className="py-24 px-6 bg-zinc-950 border-t border-amber-300/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-amber-300 text-sm mb-4">
            Ritual do Dia
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-8">
            Conecte-se com a energia lunar
          </h2>

          <p className="text-zinc-400 text-lg leading-relaxed max-w-3xl mx-auto mb-10">
            Todos os dias um novo ritual energético alinhado às vibrações espirituais e aos ciclos da Lua.
          </p>

          <button className="bg-amber-300 text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">
            Ver Ritual de Hoje
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-amber-300/10 text-center bg-black">
        <h3 className="text-2xl font-bold text-amber-200 mb-4">
          Botica da Lua
        </h3>

        <p className="text-zinc-500">
          Magia • Espiritualidade • Transformação
        </p>
      </footer>
    </div>
  )
}