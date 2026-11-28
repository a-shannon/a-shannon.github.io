import {
  VERSION,
  Sigma,
  decodeAddress,
  fetchBestNetworkState,
  connectNautilus,
  type NetworkState,
  type NautilusWalletContext
} from "@a-shannon/ergo-testnet-kit";

const out = document.getElementById("out") as HTMLPreElement;

function log(title: string, data: unknown): void {
  out.textContent = `${title}\n${"─".repeat(52)}\n${JSON.stringify(data, null, 2)}`;
}

document.getElementById("btn-net")?.addEventListener("click", async () => {
  try {
    log("Fetching live Ergo Testnet state (multi-endpoint failover)...", {});
    const state: NetworkState = await fetchBestNetworkState();
    log(`Live Testnet NetworkState (kit v${VERSION})`, state);
  } catch (err) {
    log("Network check error", { message: err instanceof Error ? err.message : String(err) });
  }
});

document.getElementById("btn-wallet")?.addEventListener("click", async () => {
  try {
    if (typeof (window as unknown as { ergoConnector?: { nautilus?: unknown } }).ergoConnector?.nautilus === "undefined") {
      log("Nautilus not detected", {
        hint: "Install Nautilus browser extension and switch it to Ergo Testnet (addresses start with '3')."
      });
      return;
    }
    const wallet: NautilusWalletContext = await connectNautilus({ requireTestnet: true });
    const decoded = decodeAddress(wallet.changeAddress);
    log("Connected to Nautilus (Testnet-only guard passed)", {
      changeAddress: wallet.changeAddress,
      network: decoded.network,
      type: decoded.type,
      utxoCount: wallet.utxos.length,
      balanceNano: wallet.balanceNano.toString()
    });
  } catch (err) {
    log("Wallet connection rejected", { message: err instanceof Error ? err.message : String(err) });
  }
});

document.getElementById("btn-sigma")?.addEventListener("click", () => {
  const sample = {
    kitVersion: VERSION,
    SInt_42: Sigma.encodeInt(42),
    SLong_1ERG: Sigma.encodeLong(1_000_000_000n),
    CollLong_pair: Sigma.encodeLongArray([1000n, 670503n]),
    CollByte_hex: Sigma.encodeByteArray("deadbeef")
  };
  log("Pure-JS Sigma v6 Wire Encodings (verified against sigma-state 6.0.3)", sample);
});
