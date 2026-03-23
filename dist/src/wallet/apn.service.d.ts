export declare class ApnService {
    private apnProvider;
    private isConfigured;
    private isInitializing;
    private initializationPromise;
    constructor();
    private ensureInitialized;
    private initializeApn;
    sendPassUpdateNotification(pushToken: string): Promise<void>;
    sendPassUpdateNotifications(pushTokens: string[]): Promise<void>;
    testConnection(): Promise<boolean>;
    isReady(): Promise<boolean>;
    isReadySync(): boolean;
    shutdown(): Promise<void>;
    private downloadCertificateFromSupabase;
}
