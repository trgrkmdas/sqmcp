export interface ThoughtData {
    dusunce: string;
    dusunceNumarasi: number;
    toplamDusunceler: number;
    revizyonMu?: boolean;
    revizeEttigiDusunce?: number;
    dallandigiDusunce?: number;
    dalKimligi?: string;
    dahaFazlaDusunceGerekli?: boolean;
    sonrakiDusunceGerekli: boolean;
    zamanDamgasi?: string;
}
export declare class SequentialThinkingServer {
    private dusunceGecmisi;
    private dallar;
    private disableThoughtLogging;
    constructor();
    private validateThoughtData;
    private formatThought;
    processThought(input: unknown): {
        content: Array<{
            type: string;
            text: string;
        }>;
        isError?: boolean;
    };
}
//# sourceMappingURL=lib.d.ts.map