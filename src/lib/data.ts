import {
  type IconNode,
  Server,
  MonitorSmartphone,
  Database,
  ToyBrick,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import {
  NextjsIcon,
  NodejsIcon,
  PythonIcon,
  ReactIcon,
  SqlServerIcon,
  TailwindCssIcon,
  TypeScriptIcon,
  JavaScriptIcon,
} from '@/components/icons';

type Skill = {
  name: string;
  icon: IconNode | React.FC<React.SVGProps<SVGSVGElement>>;
};

export const skills: Record<string, Skill[]> = {
  Backend: [
    { name: 'Node.js', icon: NodejsIcon },
    { name: 'Python', icon: PythonIcon },
  ],
  Frontend: [
    { name: 'Next.js', icon: NextjsIcon },
    { name: 'React', icon: ReactIcon },
    { name: 'JavaScript', icon: JavaScriptIcon },
    { name: 'TypeScript', icon: TypeScriptIcon },
    { name: 'Tailwind CSS', icon: TailwindCssIcon },
  ],
  'Bases de Datos': [{ name: 'SQL Server', icon: SqlServerIcon }],
};

export const projects = [
  {
    title: 'API Gráfico',
    description: 'Una API para generar gráficos a partir de datos, ideal para visualizaciones dinámicas en aplicaciones web.',
    githubUrl: 'https://github.com/jorgevejarano/api-grafico',
    image: '1',
    imageHint: 'chart api'
  },
  {
    title: 'Dolar Binance API Page',
    description: 'Página que consume la API de Binance para mostrar el valor del dólar en tiempo real, con una interfaz limpia y rápida.',
    githubUrl: 'https://github.com/jorgevejarano/dolar-binance-api-page',
    image: '2',
    imageHint: 'crypto dashboard'
  },
  {
    title: 'Evaluación Docente',
    description: 'Sistema para la evaluación del desempeño docente, facilitando el feedback y la mejora continua en instituciones educativas.',
    githubUrl: 'https://github.com/jorgevejarano/evaluacion-docente',
    image: '3',
    imageHint: 'teacher evaluation'
  },
  {
    title: 'Precipitación Bolivia',
    description: 'Análisis y visualización de datos de precipitación en Bolivia, una herramienta para estudios meteorológicos y agrícolas.',
    githubUrl: 'https://github.com/jorgevejarano/precipitacion-bolivia',
    image: '4',
    imageHint: 'weather data'
  },
];

export const contact = {
  email: 'jorge.vejarano.moreno.dev@gmail.com',
  socials: [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/jorge-vejarano-moreno/',
      icon: Linkedin,
    },
    {
      name: 'GitHub',
      url: 'https://github.com/jorgevejarano',
      icon: Github,
    },
  ],
};
