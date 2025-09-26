type Supporter = { name: string; amount: number };

const mockSupporters: Supporter[] = [
	{ name: 'Alice', amount: 10 },
	{ name: 'Bob', amount: 5 },
	{ name: 'Charlie', amount: 1 },
	{ name: 'Diana', amount: 1 },
	{ name: 'Evan', amount: 1 },
];

function stringToHslColor(name: string) {
	let hash = 0;
	for (let i = 0; i < name.length; i++) {
		hash = name.charCodeAt(i) + ((hash << 5) - hash);
	}
	const hue = Math.abs(hash) % 360;
	return `hsl(${hue} 80% 70%)`;
}

export function Leaderboard() {
	return (
		<div className="w-full max-w-xl mt-6 rounded-2xl bg-white/60 backdrop-blur-md p-6 shadow-xl border border-white/40">
			<h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">Top supporters</h3>
			<ul className="overflow-hidden rounded-xl border border-gray-200/60">
				{mockSupporters.map((s, i) => (
					<li
						key={`${s.name}-${i}`}
						className={`flex items-center justify-between px-4 py-3 text-sm md:text-base ${i % 2 === 0 ? 'bg-white/70' : 'bg-white/50'}`}
					>
						<div className="flex items-center gap-3">
							<div
								className="h-8 w-8 rounded-full border border-black/5"
								style={{ backgroundColor: stringToHslColor(s.name) }}
							/>
							<span className="text-gray-800 font-medium">{s.name}</span>
						</div>
						<span className="font-semibold text-gray-900">${s.amount} USDC</span>
					</li>
				))}
			</ul>
			<p className="mt-3 text-xs text-gray-600">
				To use real data later, replace mockSupporters with fetched results from your API or an onchain indexer.
			</p>
		</div>
	);
}
