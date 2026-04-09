/**
 * Stacks Clicker Types - TypeScript type definitions
 * @module stacks-clicker-types
 */

export declare const VERSION: string;

export type NetworkType = 'mainnet' | 'testnet' | 'devnet';

export interface StacksAddress {
  address: string;
  network: NetworkType;
  isValid: boolean;
}

export interface ClickerConfig {
  contractAddress: string;
  contractName: string;
  network: NetworkType;
}
