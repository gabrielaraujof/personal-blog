export type Lang = 'en' | 'pt';

export const htmlLang: Record<Lang, string> = { en: 'en', pt: 'pt-BR' };

export const site = {
  name: 'Gabriel Araujo',
  email: 'contato@gabrielaraujo.dev',
  linkedin: 'https://www.linkedin.com/in/gabrielaraujof',
  github: 'https://github.com/gabrielaraujof',
};

export const paths = {
  home: { en: '/', pt: '/pt/' },
  work: { en: '/work/', pt: '/pt/trabalho/' },
  about: { en: '/about/', pt: '/pt/sobre/' },
  writing: '/writing/',
} as const;

export const ui = {
  en: {
    skip: 'Skip to content',
    nav: 'Main',
    writing: 'Writing',
    work: 'Work',
    about: 'About',
    otherLang: 'Português',
    contact: 'Contact',
    contactLine: 'Email is the best way to reach me.',
  },
  pt: {
    skip: 'Pular para o conteúdo',
    nav: 'Principal',
    writing: 'Artigos (em inglês)',
    work: 'Trabalho',
    about: 'Sobre',
    otherLang: 'English',
    contact: 'Contato',
    contactLine: 'O melhor jeito de falar comigo é por email.',
  },
} as const;

export const work = {
  en: [
    {
      title: 'Spec-driven development across teams',
      text: 'At the company I work for, I have helped several teams adopt spec-driven development. The team writes down what the software must do before an AI agent writes the code, so people and agents work from the same text.',
    },
    {
      title: 'Generative AI for DevOps engineers',
      text: 'I taught a 12-hour generative AI course to three classes of an MBA for DevOps.',
    },
    {
      title: 'University teaching',
      text: 'I taught for almost two years at the Federal University of Sergipe, where I also did my master’s in computational intelligence.',
    },
  ],
  pt: [
    {
      title: 'Desenvolvimento orientado por especificações em vários times',
      text: 'Na empresa em que trabalho, ajudei vários times a adotar o desenvolvimento orientado por especificações (SDD). O time descreve o que o software precisa fazer antes que um agente de IA escreva o código, e assim pessoas e agentes partem do mesmo texto.',
    },
    {
      title: 'IA generativa para profissionais de DevOps',
      text: 'Dei uma disciplina de 12 horas sobre IA generativa para três turmas de um MBA para DevOps.',
    },
    {
      title: 'Ensino universitário',
      text: 'Lecionei por quase dois anos na Universidade Federal de Sergipe, onde também fiz mestrado em inteligência computacional.',
    },
  ],
} as const;
