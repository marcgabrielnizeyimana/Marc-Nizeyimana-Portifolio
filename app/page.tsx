import PortfolioApp from '@/components/PortfolioApp';
import { getDataProjectAssetAvailability } from '@/lib/asset-availability';
import { readProjectsFromDisk } from '@/lib/storage';

export const dynamic = 'force-dynamic';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string; autostart?: string }>;
}) {
  const params = await searchParams;
  const initialView =
    params.division === 'web' || params.division === 'data'
      ? params.division
      : params.autostart === '1'
        ? 'web'
        : 'landing';
  const initialProjects = await readProjectsFromDisk();
  const assetAvailability = getDataProjectAssetAvailability();

  return (
    <PortfolioApp
      initialProjects={initialProjects}
      initialView={initialView}
      assetAvailability={assetAvailability}
    />
  );
}
