import { TechList } from '@components/Tech';
import { fileUrl } from '@lib/files';
import { Notch } from '@ui/notch';
import Image from 'next/image';
import { getLocale } from 'next-intl/server';

import { ProjectId, getProject } from './queries';

export const Beakspoke = async () => {
  const project = await getProject(await getLocale(), ProjectId.Beakspoke);
  if (!project) {
    return null;
  }

  return (
    <article className="relative grid items-center gap-6 overflow-clip rounded-[1.75rem] bg-stage p-6 pb-31 text-stage-foreground sm:grid-cols-[auto_minmax(0,1fr)] sm:p-8 sm:pb-19">
      {project.logoPath && (
        <Image
          src={fileUrl(project.logoPath)}
          alt=""
          width={64}
          height={64}
          unoptimized
        />
      )}
      <div>
        <h3 className="font-bold text-xl tracking-tight">{project.title}</h3>
        <p>{project.summary}</p>
      </div>
      <Notch
        corner="bottomRight"
        className="max-w-59 pt-3.5 pl-3.5 font-mono sm:max-w-none"
      >
        <TechList technologies={project.techTags} tone="card" />
      </Notch>
    </article>
  );
};
