// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/**
 * Wallet generation module exports
 */

export { BaseWalletGenerator } from './BaseWalletGenerator.js';
export { WalletGenerationService } from './WalletGenerationService.js';
export { WalletGeneratorFactory, DefaultGeneratorRegistry, defaultWalletGeneratorFactory, createDefaultWalletGeneratorFactory } from './WalletGeneratorFactory.js';

// Re-export types for convenience
export type {
  WalletResult,
  WalletGenerationOptions,
  ConstraintOptions,
  VanitySearchResult,
  WalletAddress,
  WalletValidationResult,
  GenerationStats,
  MnemonicOptions,
  MnemonicLength,
} from '../../types/wallet.js';

export type {
  BaseWalletGenerator as IBaseWalletGenerator,
  WalletGeneratorFactory as IWalletGeneratorFactory,
  GeneratorRegistry,
  GeneratorCapabilities,
} from '../../types/generators.js';