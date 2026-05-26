import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ClipboardList,
  FilePenLine,
  FlaskConical,
  LayoutDashboard,
  Lightbulb,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react';

type Project = {
  title: string;
  direction: string;
  keywords: string;
  difficulty: string;
  publicationLevel: string;
  stage: string;
};

const initialProject: Project = {
  title: '',
  direction: '计算机视觉',
  keywords: '',
  difficulty: '中等',
  publicationLevel: '中文核心 / EI 会议',
  stage: '选题',
};

const stages = [
  {
    title: '选题',
    description: '从模糊方向收敛到可做的小论文题目',
    icon: Lightbulb,
  },
  {
    title: '查文献',
    description: '沉淀阅读卡片、方法差异和可借鉴点',
    icon: Search,
  },
  {
    title: '确定创新点',
    description: '从研究空白中筛选可实验的改进方案',
    icon: Sparkles,
  },
  {
    title: '设计方法方案',
    description: '梳理模型结构、核心模块和算法流程',
    icon: BrainCircuit,
  },
  {
    title: '设计实验方案',
    description: '规划数据集、指标、对比实验和消融实验',
    icon: FlaskConical,
  },
  {
    title: '撰写论文初稿',
    description: '生成可编辑的大纲、章节草稿和待补充项',
    icon: FilePenLine,
  },
];

const navItems = ['工作台', '论文项目', '文献卡片', '创新点', '实验方案'];
const focusAreas = ['计算机视觉', '自然语言处理', '大模型应用', '推荐系统', '图神经网络', '模型压缩'];
const difficultyOptions = ['入门', '中等', '偏难'];
const publicationLevels = ['课程论文 / 校内交流', '中文核心 / EI 会议', 'SCI / CCF 会议'];
const stageOptions = stages.map((stage) => stage.title);

export function App() {
  const [project, setProject] = useState<Project | null>(null);
  const [draft, setDraft] = useState<Project>(initialProject);
  const [isCreating, setIsCreating] = useState(false);

  const keywordList = useMemo(
    () =>
      project?.keywords
        .split(/[,，、\s]+/)
        .map((keyword) => keyword.trim())
        .filter(Boolean) ?? [],
    [project],
  );

  function openProjectForm() {
    setIsCreating(true);
  }

  function updateDraft(field: keyof Project, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedProject = {
      ...draft,
      title: draft.title.trim() || '未命名 AI 小论文项目',
      keywords: draft.keywords.trim(),
    };

    setProject(normalizedProject);
    setDraft(normalizedProject);
    setIsCreating(false);
  }

  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="border-b border-ink/10 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-md bg-moss text-white shadow-sm">
              <span className="text-sm font-black tracking-normal">AI</span>
              <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-gold" />
              <span className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-coral" />
            </div>
            <div>
              <p className="text-lg font-semibold leading-tight">AI Paper Assistant</p>
              <p className="text-sm text-ink/60">硕士小论文工作流辅助平台</p>
            </div>
          </div>
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <button
                className="rounded-md px-3 py-2 text-sm font-medium text-ink/68 transition hover:bg-ink/5 hover:text-ink"
                key={item}
                type="button"
              >
                {item}
              </button>
            ))}
          </nav>
          <button
            className="inline-flex items-center gap-2 rounded-md bg-coral px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-coral/90"
            onClick={openProjectForm}
            type="button"
          >
            <Plus size={18} />
            创建论文项目
          </button>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <section className="rounded-lg border border-ink/10 bg-white p-6 shadow-panel">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <div className="mb-3 inline-flex items-center gap-2 rounded-md bg-moss/10 px-3 py-1 text-sm font-medium text-moss">
                  <LayoutDashboard size={16} />
                  {project ? '项目工作台' : '首页工作台'}
                </div>
                <h1 className="text-3xl font-bold tracking-normal text-ink md:text-4xl">
                  {project ? project.title : '把模糊的 AI / 深度学习想法推进成可投稿的小论文方案'}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-ink/68">
                  {project
                    ? `当前项目处于“${project.stage}”阶段，方向为“${project.direction}”。接下来可以围绕关键词补充文献、研究空白和实验设计。`
                    : '当前版本聚焦论文前期规划：选题、文献、创新点、方法、实验与初稿结构。先建立清晰的研究链路，再逐步接入生成和保存能力。'}
                </p>
              </div>
              <button
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink/90 lg:w-auto"
                onClick={openProjectForm}
                type="button"
              >
                {project ? '编辑项目信息' : '创建第一个论文项目'}
                <ArrowRight size={18} />
              </button>
            </div>
          </section>

          {isCreating ? (
            <ProjectForm draft={draft} onSubmit={createProject} updateDraft={updateDraft} />
          ) : project ? (
            <ProjectWorkspace keywordList={keywordList} project={project} />
          ) : (
            <EmptyWorkspace onCreate={openProjectForm} />
          )}

          <section>
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">论文流程 6 个阶段</h2>
                <p className="mt-1 text-sm text-ink/62">每一步都围绕硕士小论文真实产出推进。</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {stages.map((stage, index) => {
                const Icon = stage.icon;
                const isActive = project?.stage === stage.title;

                return (
                  <article
                    className={`rounded-lg border bg-white p-5 shadow-sm ${
                      isActive ? 'border-moss ring-2 ring-moss/15' : 'border-ink/10'
                    }`}
                    key={stage.title}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-moss/10 text-moss">
                        <Icon size={22} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase text-coral">阶段 {index + 1}</p>
                        <h3 className="mt-1 text-base font-semibold">{stage.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-ink/62">{stage.description}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-panel">
            <h2 className="text-base font-semibold">第一版方向范围</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {focusAreas.map((area) => (
                <span className="rounded-md bg-ink/5 px-3 py-1.5 text-sm font-medium text-ink/72" key={area}>
                  {area}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-panel">
            <h2 className="text-base font-semibold">当前开发状态</h2>
            <ol className="mt-4 space-y-3">
              {['项目骨架', '首页工作台', '创建项目表单', '项目工作台'].map((item) => (
                <li className="flex items-center gap-3 text-sm text-ink/72" key={item}>
                  <span className="h-2.5 w-2.5 rounded-full bg-moss" />
                  {item}
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-lg border border-ink/10 bg-ink p-5 text-white shadow-panel">
            <h2 className="text-base font-semibold">下一步</h2>
            <p className="mt-3 text-sm leading-6 text-white/74">
              确认创建流程和字段后，可以进入第 3 步：选题辅助模块。
            </p>
          </section>
        </aside>
      </section>
    </main>
  );
}

function EmptyWorkspace({ onCreate }: { onCreate: () => void }) {
  return (
    <section className="rounded-lg border border-dashed border-ink/20 bg-white/72 p-8 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-md bg-gold/20 text-ink">
        <ClipboardList size={28} />
      </div>
      <h2 className="mt-5 text-xl font-semibold">还没有论文项目</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-ink/62">
        创建项目后，这里会显示当前研究方向、论文阶段、待补充材料和下一步建议。
      </p>
      <button
        className="mt-5 inline-flex items-center gap-2 rounded-md border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-ink/30 hover:bg-ink/5"
        onClick={onCreate}
        type="button"
      >
        <Plus size={17} />
        创建论文项目
      </button>
    </section>
  );
}

function ProjectForm({
  draft,
  onSubmit,
  updateDraft,
}: {
  draft: Project;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  updateDraft: (field: keyof Project, value: string) => void;
}) {
  return (
    <form className="rounded-lg border border-ink/10 bg-white p-6 shadow-panel" onSubmit={onSubmit}>
      <div className="flex flex-col gap-2 border-b border-ink/10 pb-5">
        <h2 className="text-xl font-semibold">创建论文项目</h2>
        <p className="text-sm leading-6 text-ink/62">
          先记录论文的基本约束，后续选题、文献和实验设计都会围绕这些信息展开。
        </p>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="md:col-span-2">
          <span className="text-sm font-semibold text-ink/78">论文题目</span>
          <input
            className="mt-2 w-full rounded-md border border-ink/15 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/15"
            onChange={(event) => updateDraft('title', event.target.value)}
            placeholder="例如：面向小目标检测的轻量化多尺度特征融合方法研究"
            value={draft.title}
          />
        </label>

        <SelectField
          label="研究子方向"
          onChange={(value) => updateDraft('direction', value)}
          options={focusAreas}
          value={draft.direction}
        />

        <SelectField
          label="当前阶段"
          onChange={(value) => updateDraft('stage', value)}
          options={stageOptions}
          value={draft.stage}
        />

        <label className="md:col-span-2">
          <span className="text-sm font-semibold text-ink/78">关键词</span>
          <input
            className="mt-2 w-full rounded-md border border-ink/15 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/15"
            onChange={(event) => updateDraft('keywords', event.target.value)}
            placeholder="例如：YOLO，小目标检测，注意力机制，多尺度特征"
            value={draft.keywords}
          />
        </label>

        <SelectField
          label="目标难度"
          onChange={(value) => updateDraft('difficulty', value)}
          options={difficultyOptions}
          value={draft.difficulty}
        />

        <SelectField
          label="目标投稿级别"
          onChange={(value) => updateDraft('publicationLevel', value)}
          options={publicationLevels}
          value={draft.publicationLevel}
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/90"
          type="submit"
        >
          <CheckCircle2 size={18} />
          创建并进入工作台
        </button>
      </div>
    </form>
  );
}

function SelectField({
  label,
  onChange,
  options,
  value,
}: {
  label: string;
  onChange: (value: string) => void;
  options: string[];
  value: string;
}) {
  return (
    <label>
      <span className="text-sm font-semibold text-ink/78">{label}</span>
      <select
        className="mt-2 w-full rounded-md border border-ink/15 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/15"
        onChange={(event) => onChange(event.target.value)}
        value={value}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function ProjectWorkspace({ keywordList, project }: { keywordList: string[]; project: Project }) {
  return (
    <section className="rounded-lg border border-ink/10 bg-white p-6 shadow-panel">
      <div className="grid gap-4 md:grid-cols-3">
        <InfoBlock label="研究子方向" value={project.direction} />
        <InfoBlock label="目标难度" value={project.difficulty} />
        <InfoBlock label="投稿目标" value={project.publicationLevel} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="rounded-lg border border-ink/10 bg-paper/60 p-5">
          <h2 className="text-lg font-semibold">项目材料概览</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {['选题候选', '文献卡片', '创新点候选', '实验方案'].map((item) => (
              <div className="rounded-md border border-ink/10 bg-white p-4" key={item}>
                <p className="text-sm font-semibold">{item}</p>
                <p className="mt-1 text-sm text-ink/58">等待补充</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-ink/10 bg-white p-5">
          <h2 className="text-base font-semibold">关键词</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {keywordList.length > 0 ? (
              keywordList.map((keyword) => (
                <span className="rounded-md bg-moss/10 px-3 py-1.5 text-sm font-medium text-moss" key={keyword}>
                  {keyword}
                </span>
              ))
            ) : (
              <p className="text-sm leading-6 text-ink/58">暂未填写关键词</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-coral/20 bg-coral/5 p-5">
        <h2 className="text-base font-semibold">下一步建议</h2>
        <p className="mt-2 text-sm leading-6 text-ink/68">
          先围绕当前方向补充 5 到 10 篇核心文献，再比较已有方法的不足，为第 3 步选题辅助和创新点分析准备材料。
        </p>
      </div>
    </section>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-paper/60 p-4">
      <p className="text-xs font-semibold uppercase text-ink/50">{label}</p>
      <p className="mt-2 text-sm font-semibold leading-6">{value}</p>
    </div>
  );
}
