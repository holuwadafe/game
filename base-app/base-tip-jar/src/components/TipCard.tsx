import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseUnits } from 'viem';

// Minimal ERC20 ABI for transfer
const erc20Abi = [
	{
		"type": "function",
		"name": "transfer",
		"stateMutability": "nonpayable",
		"inputs": [
			{ "name": "to", "type": "address" },
			{ "name": "value", "type": "uint256" }
		],
		"outputs": [ { "name": "", "type": "bool" } ]
	}
] as const;

// Base USDC contract address (native USDC on Base by Circle)
// Replace with verified address if needed. As of 2024/2025, USDC on Base: 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
const USDC_BASE_ADDRESS = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' as const;

// Recipient tip jar address - replace later with your wallet
const TIP_JAR_RECIPIENT = '0xYourWalletHere' as const;

export function TipCard() {
	const { address } = useAccount();
	const { data: hash, isPending, writeContract, error } = useWriteContract();
	const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
		hash,
	});

	const handleTip = async (usdAmount: number) => {
		if (!address) {
			alert('Please connect your wallet first.');
			return;
		}
		try {
			// USDC has 6 decimals on Base
			const amount = parseUnits(String(usdAmount), 6);
			writeContract({
				abi: erc20Abi,
				address: USDC_BASE_ADDRESS,
				functionName: 'transfer',
				args: [TIP_JAR_RECIPIENT, amount],
			});
		} catch (e) {
			console.error(e);
			alert('Transaction failed to submit.');
		}
	};

	return (
		<div className="w-full max-w-xl rounded-2xl bg-white/60 backdrop-blur-md p-6 shadow-xl border border-white/40">
			<h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-5">Send a tip in USDC</h2>
			<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
				{[1, 5, 10].map((amt) => (
					<button
						key={amt}
						onClick={() => handleTip(amt)}
						className="glow-hover rounded-xl py-3 md:py-3.5 px-5 font-semibold text-white bg-gradient-to-r from-indigo-500 via-sky-500 to-teal-400 hover:from-indigo-400 hover:to-teal-300 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-0 disabled:opacity-60 disabled:cursor-not-allowed"
						disabled={isPending || isConfirming}
					>
						<span className="mr-2">💵</span>${amt}
					</button>
				))}
			</div>
			<div className="mt-4 text-sm text-gray-700 min-h-6">
				{isPending && 'Submitting transaction...'}
				{isConfirming && 'Waiting for confirmation...'}
				{isConfirmed && 'Thank you! Tip confirmed.'}
				{error && <span className="text-red-600">{error.message}</span>}
			</div>
			<p className="mt-3 text-xs text-gray-600">
				Note: Replace TIP_JAR_RECIPIENT in this file with your wallet address. To integrate a real leaderboard, persist successful tips to a backend or indexer and query totals.
			</p>
		</div>
	);
}
