import { Routes, Route, Link, NavLink } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE || "https://api.calculolight.com.br";

function LogoMark({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 shadow-sm ring-1 ring-slate-800/10">
        <div className="absolute inset-2 rounded-xl border-2 border-yellow-400" />
        <div className="absolute h-1 w-5 rotate-45 rounded-full bg-yellow-400 translate-x-[2px] translate-y-[5px]" />
        <div className="absolute h-1 w-3 -rotate-45 rounded-full bg-yellow-400 -translate-x-[6px] translate-y-[7px]" />
        <div className="absolute left-[11px] top-[13px] h-1 w-4 rounded-full bg-slate-200/90" />
        <div className="absolute left-[11px] top-[21px] h-1 w-6 rounded-full bg-slate-200/70" />
      </div>
      {!compact && (
        <div>
          <div className="text-2xl font-bold tracking-tight text-slate-950">
            Cálculo <span className="text-yellow-500">Light</span>
          </div>
          <div className="text-xs text-slate-500">Plataforma SaaS para esquadrias de alumínio</div>
        </div>
      )}
    </div>
  );
}

function SectionTitle({ badge, title, description, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {badge ? <div className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-600">{badge}</div> : null}
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 lg:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p> : null}
    </div>
  );
}

function SiteLayout({ children }) {
  const menu = [
    ["/", "Home"],
    ["/recursos", "Recursos"],
    ["/como-funciona", "Como funciona"],
    ["/planos", "Planos"],
    ["/vendas", "Página SaaS"],
    ["/demo", "Demonstração"],
    ["/faq", "FAQ"],
    ["/suporte", "Suporte"],
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link to="/"><LogoMark /></Link>
          <nav className="hidden items-center gap-6 xl:flex">
            {menu.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `text-sm transition ${isActive ? "font-semibold text-slate-950" : "text-slate-600 hover:text-slate-950"}`}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="rounded-2xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
              Entrar
            </Link>
            <Link to="/contato" className="rounded-2xl bg-slate-950 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800">
              Solicitar demonstração
            </Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1.3fr_0.7fr] lg:px-8">
          <div>
            <LogoMark />
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
              O Cálculo Light foi desenhado para fábricas, serralherias, vidraçarias e empresas que precisam orçar,
              produzir e vender esquadrias com mais velocidade, organização e aparência profissional.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm text-slate-600">
            {[
              ["/", "Home"],
              ["/recursos", "Recursos"],
              ["/como-funciona", "Como funciona"],
              ["/planos", "Planos"],
              ["/vendas", "Página SaaS"],
              ["/login", "Login"],
              ["/faq", "FAQ"],
              ["/contato", "Contato"],
            ].map(([to, label]) => (
              <NavLink key={to} to={to} className="hover:text-slate-950">{label}</NavLink>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

function LoginCard() {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.currentTarget.email.value;
    const password = e.currentTarget.password.value;
    try {
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        alert(data.error || "Falha no login");
        return;
      }
      localStorage.setItem("cl_auth", JSON.stringify(data));
      alert("Login realizado com sucesso.");
    } catch {
      alert("Não foi possível conectar ao backend agora. Ajuste a URL da API quando publicar o sistema.");
    }
  };

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
      <div className="mb-6 flex items-center gap-3">
        <LogoMark compact />
        <div>
          <div className="text-lg font-semibold text-slate-950">Acesso ao sistema</div>
          <div className="text-sm text-slate-500">Login SaaS do Cálculo Light</div>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">E-mail</label>
          <input name="email" type="email" defaultValue="master@calculolight.com" className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-950" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Senha</label>
          <input name="password" type="password" defaultValue="123456" className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-slate-950" />
        </div>
        <button className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
          Entrar no sistema
        </button>
      </form>
      <div className="mt-4 text-xs leading-6 text-slate-500">
        Estrutura pronta para integrar com <span className="font-semibold">app.calculolight.com</span> e API pública.
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(250,204,21,0.18),_transparent_25%),radial-gradient(circle_at_left,_rgba(15,23,32,0.06),_transparent_35%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
          <div>
            <div className="inline-flex rounded-full border border-yellow-200 bg-yellow-50 px-3 py-1 text-sm font-medium text-yellow-800">
              Site oficial do Cálculo Light • www.calculolight.com
            </div>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 lg:text-6xl">
              O software profissional para cálculo, orçamento, produção e venda de esquadrias.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Apresente seu sistema com aparência premium, capte leads, venda planos SaaS e conecte clientes ao painel do
              Cálculo Light em uma experiência moderna e escalável.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/vendas" className="rounded-2xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800">
                Ver página de vendas
              </Link>
              <Link to="/demo" className="rounded-2xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                Solicitar demonstração
              </Link>
            </div>
            <div className="mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                ["+1000", "Tipologias"],
                ["PDF", "Orçamentos"],
                ["Word", "Editável"],
                ["SaaS", "Multiempresa"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="text-2xl font-bold text-slate-950">{value}</div>
                  <div className="mt-1 text-sm text-slate-500">{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-full max-w-xl rounded-[2rem] border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
              <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Painel executivo</span><span>Visual do sistema</span>
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <div className="text-xs text-slate-300">Orçamento</div>
                    <div className="mt-2 text-2xl font-bold">R$ 3.350,00</div>
                    <div className="mt-2 text-sm text-slate-300">Porta Pivotante ACM</div>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <div className="text-xs text-slate-300">Produção</div>
                    <div className="mt-2 text-2xl font-bold">52</div>
                    <div className="mt-2 text-sm text-slate-300">Ordens em andamento</div>
                  </div>
                </div>
                <div className="mt-4 rounded-2xl bg-white/5 p-4">
                  <div className="text-sm font-medium">Módulos principais</div>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-sm text-slate-300">
                    {["Catálogo técnico","Lista de corte","Plano de barras","Produção","Word + PDF","White-label"].map((item) => (
                      <div key={item} className="rounded-xl bg-white/5 px-3 py-2">{item}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionTitle badge="Diferenciais" title="Um site profissional com base real para crescer" description="Esta versão foi organizada para servir como site oficial, página de vendas, área de login e base para integrações futuras com backend, pagamentos e suporte." center />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Design premium", "Visual moderno, forte e corporativo para transmitir confiança."],
            ["Estrutura editável", "Textos, preços, páginas e seções fáceis de alterar no futuro."],
            ["Base SaaS", "Pronto para vender planos, captar leads e conectar usuários ao sistema."],
            ["Publicação rápida", "Preparado para deploy no Vercel e domínio próprio."],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function ResourcesPage() {
  const resources = [
    ["Orçamento automático", "Calcule perfis, vidro, acessórios, mão de obra, instalação e valor final."],
    ["Lista de corte", "Transforme o orçamento em produção com cortes por perfil, sobra e desperdício."],
    ["Plano de barras", "Visualize barras, reaproveitamento e perdas por perfil."],
    ["Produção por etapas", "Controle separação, corte, montagem, vidro, pintura, entrega e instalação."],
    ["Word e PDF reais", "Gere documentos profissionais para fechar negócios com rapidez."],
    ["White-label", "Revenda o sistema para outras empresas com marca personalizada."],
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionTitle badge="Recursos" title="Tudo que o Cálculo Light entrega" description="Página institucional para mostrar força técnica, comercial e operacional do sistema." />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {resources.map(([title, desc]) => (
          <div key={title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-100 text-lg font-bold text-yellow-800">CL</div>
            <h3 className="mt-5 text-lg font-semibold text-slate-950">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorksPage() {
  const steps = [
    ["1", "Cadastrar cliente e obra", "Organize o histórico comercial e os dados da obra."],
    ["2", "Escolher linha e tipologia", "Configure medidas, cor, vidro e acessórios."],
    ["3", "Gerar orçamento", "O sistema monta preço, Word, PDF e composição automática."],
    ["4", "Produzir e instalar", "Transforme orçamento em produção e acompanhe todas as etapas."],
  ];
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div><SectionTitle badge="Como funciona" title="Fluxo simples para vender e operar" description="Explique claramente o caminho do cliente e mostre o valor do software em poucos passos." /></div>
          <div className="grid gap-4">
            {steps.map(([n, title, desc]) => (
              <div key={title} className="flex gap-4 rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-sm font-bold text-white">{n}</div>
                <div><h3 className="text-lg font-semibold text-slate-950">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlansPage() {
  const plans = [
    { name: "Básico", price: "R$ 59/mês", items: ["Catálogo", "Orçamentos", "PDF", "Word"] },
    { name: "Profissional", price: "R$ 119/mês", items: ["Tudo do Básico", "Cálculo automático", "Lista de corte", "Simulador visual"], featured: true },
    { name: "Fábrica", price: "R$ 249/mês", items: ["Tudo do Profissional", "Produção", "Plano de barras", "Controle por etapas"] },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionTitle badge="Planos" title="Estrutura pronta para vender SaaS" description="Use esta página para apresentar planos, comparar versões e orientar a compra do cliente." center />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <div key={plan.name} className={`rounded-[2rem] border p-6 shadow-sm ${plan.featured ? "border-slate-950 bg-slate-950 text-white" : "border-slate-200 bg-white text-slate-900"}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              {plan.featured ? <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-slate-950">Mais vendido</span> : null}
            </div>
            <div className="mt-4 text-3xl font-bold">{plan.price}</div>
            <div className={`mt-2 text-sm ${plan.featured ? "text-slate-300" : "text-slate-500"}`}>Cobrança mensal por empresa</div>
            <div className="mt-6 space-y-3">
              {plan.items.map((item) => <div key={item} className={`rounded-2xl px-4 py-3 text-sm ${plan.featured ? "bg-white/10 text-slate-100" : "bg-slate-50 text-slate-700"}`}>{item}</div>)}
            </div>
            <button className={`mt-6 w-full rounded-2xl px-4 py-3 text-sm font-semibold transition ${plan.featured ? "bg-yellow-400 text-slate-950 hover:bg-yellow-300" : "bg-slate-950 text-white hover:bg-slate-800"}`}>Escolher plano</button>
          </div>
        ))}
      </div>
    </section>
  );
}

function SalesPage() {
  return (
    <section className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionTitle badge="Página de vendas SaaS" title="Uma página criada para transformar visita em demonstração" description="Use em anúncios, WhatsApp, Instagram, apresentações comerciais e campanhas para captar novos clientes." />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
            <h3 className="text-2xl font-bold">Por que o Cálculo Light vende?</h3>
            <div className="mt-5 space-y-3 text-sm text-slate-200">
              {["Reduz tempo de orçamento","Organiza a produção","Gera PDF e Word","Ajuda a vender com aparência profissional","Pode ser revendido em modelo white-label"].map((item) => <div key={item} className="rounded-2xl bg-white/5 px-4 py-3">{item}</div>)}
            </div>
          </div>
          <div className="rounded-[2rem] border border-yellow-400/30 bg-yellow-400/10 p-6 text-slate-50">
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-300">Oferta</div>
            <h3 className="mt-3 text-3xl font-bold">Comece a vender esquadrias com mais velocidade, controle e organização</h3>
            <p className="mt-4 text-slate-200">Ideal para fábricas, serralherias, vidraçarias e empresas que querem profissionalizar orçamento, produção e gestão em um único sistema.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contato" className="rounded-2xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-slate-950">Quero uma demonstração</Link>
              <Link to="/planos" className="rounded-2xl border border-white/15 px-5 py-3 text-sm font-semibold text-white">Ver planos</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LoginPage() {
  const routes = [
    ["/", "Home"],
    ["/recursos", "Recursos"],
    ["/como-funciona", "Como funciona"],
    ["/planos", "Planos"],
    ["/vendas", "Página SaaS"],
    ["/login", "Login"],
    ["/contato", "Contato"],
    ["/demo", "Demonstração"],
    ["/faq", "Perguntas frequentes"],
    ["/suporte", "Suporte"],
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionTitle badge="Login" title="Área de acesso pronta para integração real" description="Estrutura preparada para conectar o site comercial ao backend do sistema e ao app do Cálculo Light." />
          <div className="mt-8 rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Rotas sugeridas do site</div>
            <div className="mt-4 grid gap-3">
              {routes.map(([route, label]) => (
                <div key={route} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm shadow-sm">
                  <span className="font-medium text-slate-800">{label}</span>
                  <span className="text-slate-500">www.calculolight.com{route}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <LoginCard />
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div><SectionTitle badge="Contato" title="Capte demonstrações e novos clientes" description="Página ideal para WhatsApp, formulário comercial, onboarding e geração de oportunidades para o Cálculo Light." /></div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="grid gap-4">
              <input className="rounded-2xl border border-slate-300 px-4 py-3 text-sm" placeholder="Seu nome" />
              <input className="rounded-2xl border border-slate-300 px-4 py-3 text-sm" placeholder="Seu WhatsApp" />
              <input className="rounded-2xl border border-slate-300 px-4 py-3 text-sm" placeholder="Seu e-mail" />
              <textarea className="min-h-[120px] rounded-2xl border border-slate-300 px-4 py-3 text-sm" placeholder="Conte o que você precisa" />
              <button className="rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Enviar contato</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DemoPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionTitle badge="Demonstração" title="Página pronta para apresentação do sistema" description="Use esta área para vídeo, prints do sistema, proposta comercial e agendamento de demonstração." />
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 text-sm leading-7 text-slate-600">Espaço ideal para vídeo, tour guiado e comparativo entre antes e depois do uso do sistema.</div>
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm text-sm leading-7 text-slate-600">Você pode usar essa página para captação de leads qualificados e agendamento de reuniões comerciais.</div>
      </div>
    </section>
  );
}

function FaqPage() {
  const faqs = [
    ["Posso alterar textos e preços depois?", "Sim. O site foi estruturado para futuras alterações sem precisar reconstruir tudo."],
    ["Posso integrar com o backend do sistema?", "Sim. A área de login já foi preparada para consumir a API."],
    ["Posso publicar no Vercel?", "Sim. O projeto foi desenhado exatamente para isso."],
    ["Posso vender para outras empresas?", "Sim. A base comercial já considera planos SaaS e white-label."],
  ];
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionTitle badge="FAQ" title="Perguntas frequentes" description="Use esta página para diminuir objeções e melhorar a conversão comercial do site." />
        <div className="mt-10 grid gap-4">
          {faqs.map(([q, a]) => (
            <div key={q} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-950">{q}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SupportPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionTitle badge="Suporte" title="Página de suporte e onboarding" description="Base ideal para artigos, chamados, atendimento técnico e instruções para seus clientes." />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {["Central de ajuda","Abrir chamado","Onboarding do cliente"].map((item) => (
          <div key={item} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm text-sm text-slate-600">{item}</div>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/recursos" element={<ResourcesPage />} />
        <Route path="/como-funciona" element={<HowItWorksPage />} />
        <Route path="/planos" element={<PlansPage />} />
        <Route path="/vendas" element={<SalesPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/contato" element={<ContactPage />} />
        <Route path="/demo" element={<DemoPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/suporte" element={<SupportPage />} />
      </Routes>
    </SiteLayout>
  );
}
