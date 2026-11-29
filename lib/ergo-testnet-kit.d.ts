/**
 * TypeScript definitions for `ergo-testnet-kit` v1.3.0 (Zero-Dependency Pure-JS Ergo Sigma v6 + Nautilus EIP-12 Kit).
 * Verified 14/14 byte-for-byte against official Scala `sigma-state 6.0.3` in CI.
 * MIT License — Copyright (c) 2026 A. Shannon
 */

export type ErgoNetwork = "testnet" | "mainnet";

export interface ErgoTokenAsset {
  tokenId: string;
  amount: string | number | bigint;
}

export type RegisterValueInput = string | { serializedValue: string };

export interface ErgoBoxLike {
  boxId: string;
  transactionId: string;
  index?: number;
  ergoTree: string;
  creationHeight: number;
  value: string | number | bigint;
  assets?: ErgoTokenAsset[];
  additionalRegisters?: Record<string, RegisterValueInput>;
  extension?: Record<string, string>;
}

export interface Eip12InputBox {
  boxId: string;
  transactionId: string;
  index: number;
  ergoTree: string;
  creationHeight: number;
  value: string;
  assets: Array<{ tokenId: string; amount: string }>;
  additionalRegisters: Record<string, string>;
  extension: Record<string, string>;
}

export interface Eip12OutputCandidate {
  value: string;
  ergoTree: string;
  assets: Array<{ tokenId: string; amount: string }>;
  additionalRegisters: Record<string, string>;
  creationHeight: number;
}

export interface Eip12UnsignedTransaction {
  inputs: Eip12InputBox[];
  dataInputs: Array<{ boxId: string }>;
  outputs: Eip12OutputCandidate[];
}

export interface DecodedErgoAddress {
  address: string;
  network: ErgoNetwork | "unknown";
  type: "P2PK" | "P2S" | string;
  prefixByte: number;
  pubKeyHex: string | null;
  ergoTreeHex: string;
  payHashHex: string;
}

export interface NetworkState {
  source: "explorer" | "node";
  apiBase: string;
  height: number;
  lastBlockId: string | null;
  blockVersion?: number | null;
  appVersion?: string | null;
  lastBlockTimestamp: number | null;
  lagMinutes: number | null;
  isStale: boolean;
  explorerWeb: string;
  probedEndpoints?: number;
}

export interface UnspentBoxesPage {
  source: "explorer" | "node";
  total: number;
  items: ErgoBoxLike[];
}

export interface NautilusWalletContext {
  changeAddress: string;
  usedAddresses: string[];
  pubKeyHex: string | null;
  ergoTreeHex: string;
  network: ErgoNetwork | "unknown";
  height: number;
  balanceNano: bigint;
  utxos: ErgoBoxLike[];
}

export interface BroadcastResult {
  txId: string;
  signedTx?: unknown;
  explorerUrl: string;
}

export interface SigmaCodecs {
  encodeByte(b: number): string;
  encodeInt(v: number): string;
  decodeInt(hex: string): number;
  encodeLong(v: bigint | number | string): string;
  decodeLong(hex: string): bigint;
  encodeGroupElement(pointHex33: string): string;
  decodeGroupElement(hex: string): string;
  encodeByteArray(bytesOrHex: Uint8Array | string): string;
  decodeByteArray(hex: string): string;
  encodeLongArray(arr: Array<bigint | number | string>): string;
  decodeLongArray(hex: string): bigint[];
  encodeGroupElementArray(pointHexArray: string[]): string;
  decodeGroupElementArray(hex: string): string[];
  encodeByteArrayColl(hexArray: Array<Uint8Array | string>): string;
}

export interface ErgoTestnetKitApi {
  readonly VERSION: string;
  readonly DEFAULT_TESTNET_API: string;
  readonly DEFAULT_LOCAL_NODE: string;
  readonly DEFAULT_PUBLIC_NODE: string;
  readonly TESTNET_EXPLORER_WEB: string;
  readonly MINER_FEE_ERGO_TREE: string;

  blake2b256(input: Uint8Array | string): Uint8Array;
  toHex(bytes: Uint8Array): string;
  fromHex(hex: string): Uint8Array;
  concatBytes(...arrays: Uint8Array[]): Uint8Array;
  base58Encode(bytes: Uint8Array): string;
  base58Decode(str: string): Uint8Array;

  encodeP2S(ergoTreeHex: string, network?: ErgoNetwork): string;
  encodeP2PK(pubKeyHex33: string, network?: ErgoNetwork): string;
  decodeAddress(address: string): DecodedErgoAddress;

  readonly Sigma: SigmaCodecs;
  regHex(box: ErgoBoxLike, key: string): string | null;
  normalizeBoxForEip12(box: ErgoBoxLike, extension?: Record<string, string>): Eip12InputBox;

  fetchNetworkState(apiBase?: string): Promise<NetworkState>;
  fetchBestNetworkState(endpoints?: string[]): Promise<NetworkState>;
  fetchUnspentBoxes(address: string, apiBase?: string, limit?: number): Promise<UnspentBoxesPage>;
  fetchUnspentByTokenId(tokenId: string, apiBase?: string, limit?: number): Promise<UnspentBoxesPage>;
  submitSignedTx(signedTx: unknown, apiBase?: string): Promise<BroadcastResult>;

  connectNautilus(opts?: { requireTestnet?: boolean }): Promise<NautilusWalletContext>;
  signAndSubmitNautilus(unsignedTx: Eip12UnsignedTransaction): Promise<BroadcastResult>;

  buildEip12LockTx(params: {
    utxos: ErgoBoxLike[];
    changeAddress: string;
    contractErgoTreeHex: string;
    lockNanoErg: bigint | number | string;
    registers?: Record<string, RegisterValueInput>;
    assets?: ErgoTokenAsset[];
    creationHeight: number;
    feeNanoErg?: bigint | number | string;
  }): Eip12UnsignedTransaction;

  buildEip12DailyHotSpendTx(params: {
    vaultBox: ErgoBoxLike;
    spendNanoErg: bigint | number | string;
    recipientAddress: string;
    creationHeight: number;
    feeNanoErg?: bigint | number | string;
  }): Eip12UnsignedTransaction;

  buildEip12DailyColdSweepTx(params: {
    vaultBox: ErgoBoxLike;
    recipientAddress: string;
    creationHeight: number;
    feeNanoErg?: bigint | number | string;
  }): Eip12UnsignedTransaction;

  buildEip12SocialOwnerTx(params: {
    walletBox: ErgoBoxLike;
    recipientAddress?: string;
    creationHeight: number;
    vetoMode?: boolean;
    feeNanoErg?: bigint | number | string;
  }): Eip12UnsignedTransaction;

  buildEip12SocialFinalizeTx(params: {
    walletBox: ErgoBoxLike;
    creationHeight: number;
    feeNanoErg?: bigint | number | string;
  }): Eip12UnsignedTransaction;

  buildEip12PtlcRefundTx(params: {
    swapBox: ErgoBoxLike;
    recipientAddress: string;
    creationHeight: number;
    feeNanoErg?: bigint | number | string;
  }): Eip12UnsignedTransaction;

  buildEip12HtlcSpendTx(params: {
    swapBox: ErgoBoxLike;
    action?: "claim" | "refund";
    preimage?: string;
    recipientAddress: string;
    creationHeight: number;
    feeNanoErg?: bigint | number | string;
  }): Eip12UnsignedTransaction;
}

declare const kit: ErgoTestnetKitApi;
export default kit;
export const VERSION: string;
export const DEFAULT_TESTNET_API: string;
export const DEFAULT_LOCAL_NODE: string;
export const DEFAULT_PUBLIC_NODE: string;
export const TESTNET_EXPLORER_WEB: string;
export const MINER_FEE_ERGO_TREE: string;
export const blake2b256: ErgoTestnetKitApi["blake2b256"];
export const toHex: ErgoTestnetKitApi["toHex"];
export const fromHex: ErgoTestnetKitApi["fromHex"];
export const concatBytes: ErgoTestnetKitApi["concatBytes"];
export const base58Encode: ErgoTestnetKitApi["base58Encode"];
export const base58Decode: ErgoTestnetKitApi["base58Decode"];
export const encodeP2S: ErgoTestnetKitApi["encodeP2S"];
export const encodeP2PK: ErgoTestnetKitApi["encodeP2PK"];
export const decodeAddress: ErgoTestnetKitApi["decodeAddress"];
export const Sigma: SigmaCodecs;
export const regHex: ErgoTestnetKitApi["regHex"];
export const normalizeBoxForEip12: ErgoTestnetKitApi["normalizeBoxForEip12"];
export const fetchNetworkState: ErgoTestnetKitApi["fetchNetworkState"];
export const fetchBestNetworkState: ErgoTestnetKitApi["fetchBestNetworkState"];
export const fetchUnspentBoxes: ErgoTestnetKitApi["fetchUnspentBoxes"];
export const fetchUnspentByTokenId: ErgoTestnetKitApi["fetchUnspentByTokenId"];
export const submitSignedTx: ErgoTestnetKitApi["submitSignedTx"];
export const connectNautilus: ErgoTestnetKitApi["connectNautilus"];
export const signAndSubmitNautilus: ErgoTestnetKitApi["signAndSubmitNautilus"];
export const buildEip12LockTx: ErgoTestnetKitApi["buildEip12LockTx"];
export const buildEip12DailyHotSpendTx: ErgoTestnetKitApi["buildEip12DailyHotSpendTx"];
export const buildEip12DailyColdSweepTx: ErgoTestnetKitApi["buildEip12DailyColdSweepTx"];
export const buildEip12SocialOwnerTx: ErgoTestnetKitApi["buildEip12SocialOwnerTx"];
export const buildEip12SocialFinalizeTx: ErgoTestnetKitApi["buildEip12SocialFinalizeTx"];
export const buildEip12PtlcRefundTx: ErgoTestnetKitApi["buildEip12PtlcRefundTx"];
export const buildEip12HtlcSpendTx: ErgoTestnetKitApi["buildEip12HtlcSpendTx"];

declare global {
  interface Window {
    ErgoTestnetKit?: ErgoTestnetKitApi;
  }
}
