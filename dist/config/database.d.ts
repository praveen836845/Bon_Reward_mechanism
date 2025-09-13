export declare class DatabaseConfig {
    private static instance;
    private logger;
    private constructor();
    static getInstance(): DatabaseConfig;
    connect(): Promise<void>;
    disconnect(): Promise<void>;
}
//# sourceMappingURL=database.d.ts.map