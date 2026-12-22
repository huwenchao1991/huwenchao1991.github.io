import type { MarkdownInstance } from "astro";
type Meta = {
  title: string; summary: string; order: number; category: string;
  organization?: string; period?: string; art?: string; github?: string;
  nameEn?: string; version?: string; platform?: string; icon?: string;
  screenLayout?: 'portrait' | 'landscape';
  screens?: {name: string; file: string; alt: string}[];
};
function entries(modules: Record<string, MarkdownInstance<Meta>>) {
  return Object.entries(modules).map(([path, file]) => ({
    ...file.frontmatter, slug: path.split('/').pop()!.replace(/\.md$/, ''),
    Content: file.Content
  })).sort((a,b) => a.order - b.order);
}
export const projects = entries(import.meta.glob<MarkdownInstance<Meta>>('../content/projects/*.md', { eager: true }));
export const notes = entries(import.meta.glob<MarkdownInstance<Meta>>('../content/notes/*.md', { eager: true }));
export const archives = [
  { id: 'projects', label: '项目', count: projects.length },
  { id: 'notes', label: '文章', count: notes.length }
].filter(section => section.count > 0);
export const site = {
  email: 'huwcbill@hotmail.com',
  github: 'https://github.com/huwenchao1991',
  summary: '胡文超的个人主页，介绍个人项目、研究方向、论文、工作与教育经历。'
};
export const preprints = {
  prb: 'https://arxiv.org/abs/1703.01293',
  prx: 'https://arxiv.org/abs/1408.1808'
};
export const papers = [
  {
    year: '2017', venue: 'Physical Review B',
    title: 'Exceptional points in a non-Hermitian topological pump',
    authors: 'Hailong Wang, Perry Ping Shum, Y. D. Chong',
    href: preprints.prb, source: 'arXiv', pdf: 'prb.pdf'
  },
  {
    year: '2016', venue: 'Scientific Reports',
    title: 'All-Optical Implementation of the Ant Colony Optimization Algorithm',
    authors: 'Kan Wu, Perry Ping Shum, Nikolay I. Zheludev, Cesare Soci',
    href: 'https://www.nature.com/articles/srep26283', source: '期刊', pdf: 'srep26283.pdf'
  },
  {
    year: '2015', venue: 'Physical Review X',
    title: 'Measurement of a Topological Edge Invariant in a Microwave Network',
    authors: 'Jason C. Pillay, Kan Wu, Michael Pasek, Perry Ping Shum, Y. D. Chong',
    href: preprints.prx, source: 'arXiv', pdf: 'PhysRevX.5.011012.pdf'
  },
  {
    year: '2014', venue: 'CLEO · QELS',
    title: 'Using Nonlinear Optical Networks for Optimization: Primer of the Ant Colony Algorithm',
    authors: 'Kan Wu, Perry Ping Shum, Nikolay Zheludev, Cesare Soci',
    href: 'https://doi.org/10.1364/CLEO_QELS.2014.FM1D.8', source: '会议'
  }
];
export const experience = [
  ['现在','武汉学院','教学与科研'],
  ['2022.06 — 2025.06','字节跳动 · Seed','语音大模型训练框架与推理加速'],
  ['2018.01 — 2022.06','华为 · 诺亚方舟实验室','端侧语音唤醒与流式语音识别'],
  ['2013.07 — 2017.12','南洋理工大学','电子与电气工程 · 博士'],
  ['2009.09 — 2013.06','华中科技大学','光电信息工程 · 本科']
];
export const url = (path: string) => import.meta.env.DEV ? (path==='index' ? './' : path) : path+'.html';
