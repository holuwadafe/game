import { Wallet, ConnectWallet } from '@coinbase/onchainkit/wallet';
import { Avatar, Name } from '@coinbase/onchainkit/identity';

export function WalletHeader() {
	return (
		<header className="w-full flex justify-end p-4">
			<Wallet>
				<ConnectWallet className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-white hover:bg-white/20 transition">
					<Avatar className="h-6 w-6" />
					<Name />
				</ConnectWallet>
			</Wallet>
		</header>
	);
}
