// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
declare module 'tronweb' {
  const TronWeb: {
    utils: {
      accounts: {
        generateAccountWithMnemonic(mnemonic: string): {
          address: string;
          privateKey: string;
          publicKey: string;
        };
      };
    };
  };

  export default TronWeb;
}
