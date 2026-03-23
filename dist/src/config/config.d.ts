declare const _default: () => {
    jwt: {
        secret: string;
        issuer: string;
        audience: string;
    };
    database: {
        url: string | undefined;
    };
    server: {
        port: string | number;
        nodeEnv: string;
    };
    wallet: {
        passTypeIdentifier: string;
        teamIdentifier: string;
        webServiceUrl: string;
        certificatesPath: string;
    };
    apn: {
        production: boolean;
        certPath: string;
        keyPath: string;
    };
};
export default _default;
