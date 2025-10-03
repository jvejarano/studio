import Link from 'next/link';
import Image from 'next/image';
import {
  Server,
  MonitorSmartphone,
  Database,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Navigation,
  Menu,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { skills, projects, contact } from '@/lib/data';
import GithubSummarizer from '@/components/github-summarizer';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const skillIcons = {
  Backend: Server,
  Frontend: MonitorSmartphone,
  'Bases de Datos': Database,
};

const Header = () => (
  <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
      <Link href="/" className="flex items-center gap-2 font-bold">
        <Navigation className="h-6 w-6 text-primary" />
        <span className="text-lg">JV Software Solutions</span>
      </Link>
      <nav className="hidden items-center gap-4 text-sm font-medium md:flex">
        <Link href="#about" className="transition-colors hover:text-primary">
          Sobre Mí
        </Link>
        <Link href="#skills" className="transition-colors hover:text-primary">
          Habilidades
        </Link>
        <Link href="#projects" className="transition-colors hover:text-primary">
          Proyectos
        </Link>
        <Link href="#contact" className="transition-colors hover:text-primary">
          Contacto
        </Link>
      </nav>
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Abrir menú</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <nav className="grid gap-6 text-lg font-medium mt-8">
              <Link href="#about" className="text-muted-foreground hover:text-foreground">
                Sobre Mí
              </Link>
              <Link href="#skills" className="text-muted-foreground hover:text-foreground">
                Habilidades
              </Link>
              <Link href="#projects" className="text-muted-foreground hover:text-foreground">
                Proyectos
              </Link>
              <Link href="#contact" className="text-muted-foreground hover:text-foreground">
                Contacto
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  </header>
);

const Hero = () => {
  const avatarImage = PlaceHolderImages.find((img) => img.id === 'avatar');
  return (
  <section className="container grid max-w-screen-lg items-center gap-10 py-16 text-center md:py-24">
    <div className="mx-auto flex flex-col items-center gap-6">
      {avatarImage && (
        <Avatar className="h-32 w-32 border-4 border-primary/10">
          <AvatarImage src={avatarImage.imageUrl} alt="Jorge Vejarano Moreno" data-ai-hint={avatarImage.imageHint} />
          <AvatarFallback>JV</AvatarFallback>
        </Avatar>
      )}
      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tighter text-primary md:text-6xl font-headline">
          Jorge Vejarano Moreno
        </h1>
        <p className="text-xl font-medium text-foreground/80 md:text-2xl">
          Ingeniero de Sistemas & Desarrollador de Software Freelance
        </p>
      </div>
      <p className="max-w-2xl text-lg text-muted-foreground">
        Creando soluciones de software robustas y a medida para potenciar el crecimiento de tu negocio.
      </p>
      <div className="flex gap-4">
        <Button asChild size="lg">
          <Link href="#contact">
            Contáctame <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="#projects">Mis Proyectos</Link>
        </Button>
      </div>
    </div>
  </section>
)};

const About = () => (
  <section id="about" className="w-full scroll-mt-20 bg-card py-16 md:py-24">
    <div className="container grid max-w-screen-lg gap-8">
      <div className="space-y-4 text-center">
        <Badge variant="outline">Sobre Mí</Badge>
        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl font-headline">
          Pasión por la Tecnología y los Resultados
        </h2>
      </div>
      <p className="mx-auto max-w-3xl text-center text-lg text-muted-foreground">
        Con una sólida experiencia en el desarrollo de software, mi enfoque es construir soluciones personalizadas que aborden las necesidades específicas de las empresas. Me especializo en crear aplicaciones eficientes y escalables, con un interés particular en apoyar a los negocios de la región 'trinitario' para que prosperen en el mundo digital.
      </p>
    </div>
  </section>
);

const Skills = () => (
  <section id="skills" className="w-full scroll-mt-20 py-16 md:py-24">
    <div className="container grid max-w-screen-lg gap-12">
      <div className="space-y-4 text-center">
        <Badge variant="outline">Habilidades</Badge>
        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl font-headline">
          Mi Arsenal Tecnológico
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Un conjunto de herramientas y tecnologías modernas para construir aplicaciones de alto rendimiento.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {Object.entries(skills).map(([category, skillList]) => {
          const Icon = skillIcons[category as keyof typeof skillIcons];
          return (
            <Card key={category} className="flex flex-col">
              <CardHeader className="flex flex-row items-center gap-4">
                {Icon && <Icon className="h-8 w-8 text-accent" />}
                <CardTitle>{category}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill) => (
                    <Badge key={skill.name} variant="secondary" className="gap-2 py-1 px-3">
                      <skill.icon className="h-4 w-4" />
                      <span>{skill.name}</span>
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  </section>
);

const Projects = () => (
  <section id="projects" className="w-full scroll-mt-20 bg-card py-16 md:py-24">
    <div className="container grid max-w-screen-lg gap-12">
      <div className="space-y-4 text-center">
        <Badge variant="outline">Portafolio</Badge>
        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl font-headline">
          Proyectos Destacados
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Una selección de proyectos que demuestran mi capacidad para resolver problemas complejos con código.
        </p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        {projects.map((project) => {
           const projectImage = PlaceHolderImages.find((img) => img.id === project.image);
          return (
          <Card key={project.title} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105">
            {projectImage && (
              <Image
                src={projectImage.imageUrl}
                alt={`Imagen del proyecto ${project.title}`}
                width={600}
                height={400}
                className="aspect-video w-full object-cover"
                data-ai-hint={project.imageHint}
              />
            )}
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{project.description}</p>
            </CardContent>
            <CardFooter>
              <Button asChild variant="outline" className="w-full">
                <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" /> Ver en GitHub
                </Link>
              </Button>
            </CardFooter>
          </Card>
        )})}
      </div>
    </div>
  </section>
);

const SummarizerSection = () => (
  <section id="summarizer" className="w-full scroll-mt-20 py-16 md:py-24">
    <div className="container grid max-w-screen-lg gap-12">
       <div className="space-y-4 text-center">
        <Badge variant="outline">Herramienta con IA</Badge>
        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl font-headline">
          Analizador de Repositorios de GitHub
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Utiliza IA para generar un resumen conciso del propósito de cualquier repositorio público de GitHub.
        </p>
      </div>
      <Card className="max-w-3xl mx-auto w-full">
        <CardHeader>
          <CardTitle>Generar Resumen de Repositorio</CardTitle>
          <CardDescription>
            Pega la URL de un repositorio de GitHub para obtener un resumen generado por IA.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <GithubSummarizer />
        </CardContent>
      </Card>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="w-full scroll-mt-20 bg-primary text-primary-foreground py-16 md:py-24">
    <div className="container max-w-screen-lg text-center">
      <div className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl font-headline">
          ¿Tienes una idea o proyecto?
        </h2>
        <p className="mx-auto max-w-xl text-lg text-primary-foreground/80">
          Estoy disponible para colaboraciones y proyectos freelance. ¡Hablemos de cómo puedo ayudarte a alcanzar tus metas!
        </p>
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
            <Button asChild size="lg" variant="secondary">
                <a href={`mailto:${contact.email}`}>
                    <Mail className="mr-2 h-5 w-5" /> {contact.email}
                </a>
            </Button>
            <div className="flex gap-4">
                {contact.socials.map((social) => (
                    <Button key={social.name} asChild variant="secondary" size="icon">
                        <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                            <social.icon className="h-5 w-5" />
                        </a>
                    </Button>
                ))}
            </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
    <footer className="border-t py-6">
        <div className="container text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Jorge Vejarano Moreno. Todos los derechos reservados.</p>
        </div>
    </footer>
)

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <SummarizerSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
