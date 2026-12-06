import { ServerBrowser } from '../server-browser';

export default async function ServerPage({ params }: { params: Promise<{ serverId: string }> }) {
	const { serverId } = await params;
	return <ServerBrowser key={serverId} serverId={serverId} />;
}
