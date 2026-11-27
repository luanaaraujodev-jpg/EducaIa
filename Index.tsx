import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpenCheck,
  Clock,
  Layers,
  Printer,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
} from "lucide-react";

import heroIllustration from "@/assets/hero-educaia.png";
import { EducaLogo } from "@/components/EducaLogo";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EducaIA – Assistente Inteligente para Professores" },
      {
        name: "description",
        content:
          "Use a inteligência artificial para criar atividades educativas personalizadas conforme a idade, o conteúdo e o nível de aprendizagem dos seus alunos.",
      },
      { property: "og:title", content: "EducaIA – Assistente Inteligente para Professores" },
      {
        property: "og:description",
        content:
          "Prepare atividades incríveis em poucos minutos com inteligência artificial e materiais prontos para imprimir.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STEPS = [
  { number: "1", title: "Informe a disciplina e o conteúdo", desc: "Escolha a matéria e descreva o tema da aula que deseja trabalhar." },
  { number: "2", title: "Escolha a idade ou série dos alunos", desc: "Ajuste a linguagem e a abordagem para a faixa etária da sua turma." },
  { number: "3", title: "Defina o nível de dificuldade", desc: "Selecione Fácil, Médio ou Difícil — ou gere 3 versões ao mesmo tempo." },
  { number: "4", title: "Gere sua atividade com inteligência artificial", desc: "Receba questões, instruções, gabarito separado e dicas de sala de aula." },
  { number: "5", title: "Edite, salve ou imprima o material", desc: "Personalize cada detalhe, baixe em PDF ou imprima diretamente." },
];

const BENEFITS = [
  {
    icon: Clock,
    title: "Economia de tempo",
    desc: "Reduza horas de preparação semanal e registre nos relatórios quanto tempo real você economizou.",
  },
  {
    icon: SlidersHorizontal,
    title: "Atividades personalizadas",
    desc: "Crie exercícios alinhados ao conteúdo exato, ao objetivo pedagógico e às observações da sua turma.",
  },
  {
    icon: Layers,
    title: "Diferentes níveis de dificuldade",
    desc: "Gere versões Básica, Intermediária e Avançada da mesma atividade para apoiar todos os alunos.",
  },
  {
    icon: Printer,
    title: "Materiais prontos para imprimir",
    desc: "Folha do aluno organizada com gabarito do professor em página separada, pronta para PDF ou impressão.",
  },
];

function Index() {
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setIsSignedIn(Boolean(data.session));
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsSignedIn(Boolean(session));
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/80 bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link to="/" aria-label="EducaIA início">
            <EducaLogo />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            <a href="#como-funciona" className="transition-colors hover:text-primary-strong">
              Como funciona
            </a>
            <a href="#beneficios" className="transition-colors hover:text-primary-strong">
              Benefícios
            </a>
            <Link to="/sobre" className="transition-colors hover:text-primary-strong">
              Sobre
            </Link>
          </nav>
          <div className="flex items-center gap-2.5">
            {isSignedIn ? (
              <Button asChild variant="hero" size="sm">
                <Link to="/painel">
                  <UserCheck className="size-4" />
                  Acessar painel
                </Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/auth">Entrar</Link>
                </Button>
                <Button asChild variant="hero" size="sm">
                  <Link to="/auth">Criar conta</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="hero-surface border-b border-border/70">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-surface-soft px-3.5 py-1.5 text-xs font-semibold text-primary-strong">
                <Sparkles className="size-3.5" />
                Assistente Inteligente para Professores
              </div>
              <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem]">
                Prepare atividades incríveis em poucos minutos!
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Use a inteligência artificial para criar atividades educativas personalizadas conforme
                a idade, o conteúdo e o nível de aprendizagem dos seus alunos.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button asChild variant="hero" size="lg" className="h-12 rounded-xl px-6 text-base">
                  <Link to={isSignedIn ? "/painel/criar" : "/auth"}>
                    Criar atividade gratuitamente
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 rounded-xl px-6 text-base">
                  <a href="#como-funciona">Conhecer a plataforma</a>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-border bg-card p-2.5 shadow-[var(--shadow-elevated)]">
                <img
                  src={heroIllustration}
                  alt="Professora criando atividades educativas personalizadas com apoio de inteligência artificial"
                  className="h-auto w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Como funciona
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Cinco passos simples para sair da ideia até a folha pronta para aplicar em sala de aula.
              </p>
            </div>
            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {STEPS.map((step) => (
                <li
                  key={step.number}
                  className="card-soft flex flex-col p-5 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span className="flex size-9 items-center justify-center rounded-xl bg-surface-soft font-display text-base font-bold text-primary-strong">
                    {step.number}
                  </span>
                  <h3 className="mt-4 text-base font-semibold leading-snug text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="beneficios" className="border-y border-border/70 bg-card py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Benefícios para professores
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Pensada para a rotina real de quem ensina — intuitiva, organizada e sem complicação.
              </p>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl border border-border bg-background p-6">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-surface-soft text-primary-strong">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="rounded-3xl bg-surface-soft px-6 py-12 text-center sm:px-12">
              <BookOpenCheck className="mx-auto size-10 text-primary-strong" />
              <h2 className="mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl">
                Pronto para ganhar tempo no preparo das suas aulas?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
                Crie sua conta de professor gratuitamente, gere atividades sob medida e acompanhe
                sua economia real de tempo.
              </p>
              <div className="mt-7">
                <Button asChild variant="strong" size="lg" className="h-12 rounded-xl px-8 text-base">
                  <Link to={isSignedIn ? "/painel/criar" : "/auth"}>
                    Criar atividade gratuitamente
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
