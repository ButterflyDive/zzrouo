// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
declare module 'columnify' {
  interface ColumnifyOptions {
    columns?: string[];
    truncate?: number;
    width?: number;
    align?: 'left' | 'right' | 'center';
    headingTransform?: (heading: string) => string;
    config?: Record<string, { align?: string; width?: number }>;
    showHeaders?: boolean;
    columnSplitter?: string;
  }

  function columnify(
    data: Record<string, unknown>[] | Record<string, unknown>,
    options?: ColumnifyOptions
  ): string;
  export default columnify;
}
