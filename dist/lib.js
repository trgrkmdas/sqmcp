import chalk from 'chalk';
export class SequentialThinkingServer {
    dusunceGecmisi = [];
    dallar = {};
    disableThoughtLogging;
    constructor() {
        this.disableThoughtLogging = (process.env.DISABLE_THOUGHT_LOGGING || "").toLowerCase() === "true";
    }
    validateThoughtData(input) {
        const data = input;
        if (!data.dusunce || typeof data.dusunce !== 'string') {
            throw new Error('Invalid dusunce: must be a string');
        }
        if (!data.dusunceNumarasi || typeof data.dusunceNumarasi !== 'number') {
            throw new Error('Invalid dusunceNumarasi: must be a number');
        }
        if (!data.toplamDusunceler || typeof data.toplamDusunceler !== 'number') {
            throw new Error('Invalid toplamDusunceler: must be a number');
        }
        if (typeof data.sonrakiDusunceGerekli !== 'boolean') {
            throw new Error('Invalid sonrakiDusunceGerekli: must be a boolean');
        }
        if (data.zamanDamgasi !== undefined && typeof data.zamanDamgasi !== 'string') {
            throw new Error('Invalid zamanDamgasi: must be a string');
        }
        return {
            dusunce: data.dusunce,
            dusunceNumarasi: data.dusunceNumarasi,
            toplamDusunceler: data.toplamDusunceler,
            sonrakiDusunceGerekli: data.sonrakiDusunceGerekli,
            revizyonMu: data.revizyonMu,
            revizeEttigiDusunce: data.revizeEttigiDusunce,
            dallandigiDusunce: data.dallandigiDusunce,
            dalKimligi: data.dalKimligi,
            dahaFazlaDusunceGerekli: data.dahaFazlaDusunceGerekli,
            zamanDamgasi: data.zamanDamgasi,
        };
    }
    formatThought(thoughtData) {
        const { dusunceNumarasi, toplamDusunceler, dusunce, revizyonMu, revizeEttigiDusunce, dallandigiDusunce, dalKimligi } = thoughtData;
        let prefix = '';
        let context = '';
        if (revizyonMu) {
            prefix = chalk.yellow('🔄 Revision');
            context = ` (revising thought ${revizeEttigiDusunce})`;
        }
        else if (dallandigiDusunce) {
            prefix = chalk.green('🌿 Branch');
            context = ` (from thought ${dallandigiDusunce}, ID: ${dalKimligi})`;
        }
        else {
            prefix = chalk.blue('💭 Thought');
            context = '';
        }
        const header = `${prefix} ${dusunceNumarasi}/${toplamDusunceler}${context}`;
        const border = '─'.repeat(Math.max(header.length, dusunce.length) + 4);
        return `
┌${border}┐
│ ${header} │
├${border}┤
│ ${dusunce.padEnd(border.length - 2)} │
└${border}┘`;
    }
    processThought(input) {
        try {
            // Map English parameter names to Turkish (for backward compatibility)
            const data = input;
            const mappedInput = {};
            // Map English to Turkish
            if (data.thought !== undefined)
                mappedInput.dusunce = data.thought;
            if (data.nextThoughtNeeded !== undefined)
                mappedInput.sonrakiDusunceGerekli = data.nextThoughtNeeded;
            if (data.thoughtNumber !== undefined)
                mappedInput.dusunceNumarasi = data.thoughtNumber;
            if (data.totalThoughts !== undefined)
                mappedInput.toplamDusunceler = data.totalThoughts;
            if (data.isRevision !== undefined)
                mappedInput.revizyonMu = data.isRevision;
            if (data.revisesThought !== undefined)
                mappedInput.revizeEttigiDusunce = data.revisesThought;
            if (data.branchFromThought !== undefined)
                mappedInput.dallandigiDusunce = data.branchFromThought;
            if (data.branchId !== undefined)
                mappedInput.dalKimligi = data.branchId;
            if (data.needsMoreThoughts !== undefined)
                mappedInput.dahaFazlaDusunceGerekli = data.needsMoreThoughts;
            if (data.timestamp !== undefined)
                mappedInput.zamanDamgasi = data.timestamp;
            // Also support Turkish names directly (backward compatibility)
            if (data.dusunce !== undefined)
                mappedInput.dusunce = data.dusunce;
            if (data.sonrakiDusunceGerekli !== undefined)
                mappedInput.sonrakiDusunceGerekli = data.sonrakiDusunceGerekli;
            if (data.dusunceNumarasi !== undefined)
                mappedInput.dusunceNumarasi = data.dusunceNumarasi;
            if (data.toplamDusunceler !== undefined)
                mappedInput.toplamDusunceler = data.toplamDusunceler;
            if (data.revizyonMu !== undefined)
                mappedInput.revizyonMu = data.revizyonMu;
            if (data.revizeEttigiDusunce !== undefined)
                mappedInput.revizeEttigiDusunce = data.revizeEttigiDusunce;
            if (data.dallandigiDusunce !== undefined)
                mappedInput.dallandigiDusunce = data.dallandigiDusunce;
            if (data.dalKimligi !== undefined)
                mappedInput.dalKimligi = data.dalKimligi;
            if (data.dahaFazlaDusunceGerekli !== undefined)
                mappedInput.dahaFazlaDusunceGerekli = data.dahaFazlaDusunceGerekli;
            if (data.zamanDamgasi !== undefined)
                mappedInput.zamanDamgasi = data.zamanDamgasi;
            const validatedInput = this.validateThoughtData(mappedInput);
            if (validatedInput.dusunceNumarasi > validatedInput.toplamDusunceler) {
                validatedInput.toplamDusunceler = validatedInput.dusunceNumarasi;
            }
            // Automatically add timestamp if not provided
            if (!validatedInput.zamanDamgasi) {
                validatedInput.zamanDamgasi = new Date().toISOString();
            }
            this.dusunceGecmisi.push(validatedInput);
            if (validatedInput.dallandigiDusunce && validatedInput.dalKimligi) {
                if (!this.dallar[validatedInput.dalKimligi]) {
                    this.dallar[validatedInput.dalKimligi] = [];
                }
                this.dallar[validatedInput.dalKimligi].push(validatedInput);
            }
            if (!this.disableThoughtLogging) {
                const formattedThought = this.formatThought(validatedInput);
                console.error(formattedThought);
            }
            return {
                content: [{
                        type: "text",
                        text: JSON.stringify({
                            dusunceNumarasi: validatedInput.dusunceNumarasi,
                            toplamDusunceler: validatedInput.toplamDusunceler,
                            sonrakiDusunceGerekli: validatedInput.sonrakiDusunceGerekli,
                            zamanDamgasi: validatedInput.zamanDamgasi,
                            dallar: Object.keys(this.dallar),
                            dusunceGecmisiUzunlugu: this.dusunceGecmisi.length
                        }, null, 2)
                    }]
            };
        }
        catch (error) {
            return {
                content: [{
                        type: "text",
                        text: JSON.stringify({
                            error: error instanceof Error ? error.message : String(error),
                            status: 'failed'
                        }, null, 2)
                    }],
                isError: true
            };
        }
    }
}
//# sourceMappingURL=lib.js.map