import { cmsApi } from '@cms-builder/core';
import { BlockPreview } from '@/components/BlockPreview';

const PROJECT = process.env.NEXT_PUBLIC_PROJECT_NAME || process.env.PROJECT_NAME || 'zevtabs-v4';

export default async function CatchAllPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const route = '/' + (slug || []).join('/');
  const [design, instances] = await Promise.all([
    cmsApi.getSiteContent(PROJECT).catch(() => null),
    cmsApi.getPageComponents(PROJECT, route).catch(() => []),
  ]);

  if (!design) return null;

  return (
    <main>
      {instances.sort((a: any, b: any) => a.order - b.order).map((block: any) => (
        <BlockPreview key={block.instanceId} block={block} />
      ))}
    </main>
  );
}