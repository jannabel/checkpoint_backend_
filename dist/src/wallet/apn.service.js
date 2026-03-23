"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApnService = void 0;
const common_1 = require("@nestjs/common");
const apn = require("@parse/node-apn");
const https = require("https");
let ApnService = class ApnService {
    apnProvider;
    isConfigured = false;
    isInitializing = false;
    initializationPromise = null;
    constructor() {
        console.log('🍎 APN Service constructor called');
    }
    async ensureInitialized() {
        if (this.isConfigured) {
            return;
        }
        if (this.isInitializing && this.initializationPromise) {
            await this.initializationPromise;
            return;
        }
        this.isInitializing = true;
        this.initializationPromise = this.initializeApn();
        await this.initializationPromise;
        this.isInitializing = false;
    }
    async initializeApn() {
        try {
            console.log('🍎 Initializing APN Service with @parse/node-apn...');
            let privateKey;
            console.log('🔑 Loading P8 key from Supabase Storage...');
            try {
                privateKey = await this.downloadCertificateFromSupabase('Auth_Key_U2AU463GD3.p8');
                console.log('✅ P8 key loaded from Supabase successfully');
            }
            catch (error) {
                console.error('⚠️ Failed to load P8 key from Supabase:', error.message);
                this.isConfigured = false;
                throw error;
            }
            const options = {
                token: {
                    key: privateKey,
                    keyId: 'U2AU463GD3',
                    teamId: 'KQKP59ZQDG',
                },
                production: true,
            };
            console.log('🔧 Creating APN Provider with @parse/node-apn...');
            this.apnProvider = new apn.Provider(options);
            this.isConfigured = true;
            console.log(`✅ APN Service initialized successfully (${process.env.NODE_ENV === 'production' ? 'production' : 'sandbox'})`);
        }
        catch (error) {
            console.error('❌ Failed to initialize APN Service:', error.message);
            this.isConfigured = false;
            throw error;
        }
    }
    async sendPassUpdateNotification(pushToken) {
        if (!pushToken ||
            pushToken.startsWith('push-') ||
            pushToken.startsWith('default-push-token-')) {
            console.warn('⚠️ Invalid or placeholder push token. Skipping.');
            return;
        }
        try {
            console.log('🔧 Ensuring APN Service is initialized...');
            await this.ensureInitialized();
            if (!this.isConfigured || !this.apnProvider) {
                console.warn('⚠️ APN Service failed to initialize. Skipping push notification.');
                return;
            }
            console.log(`📤 Sending push update to token ${pushToken.slice(0, 8)}...`);
            console.log(`🔧 Token length: ${pushToken.length} characters`);
            console.log(`🔧 Environment: ${process.env.NODE_ENV === 'production' ? 'production' : 'sandbox'}`);
            const notification = new apn.Notification();
            notification.payload = {};
            notification.pushType = 'background';
            notification.topic = 'pass.com.rivero';
            notification.contentAvailable = true;
            console.log(`🔧 Notification topic: ${notification.topic}`);
            console.log(`🔧 Notification payload: ${JSON.stringify(notification.payload)}`);
            const result = await this.apnProvider.send(notification, pushToken);
            if (result.sent && result.sent.length > 0) {
                console.log(`✅ Push notification sent successfully to ${pushToken.slice(0, 8)}`);
                console.log('📨 Sent notifications:', result.sent.length);
            }
            if (result.failed && result.failed.length > 0) {
                console.error(`❌ Failed to send push notification to ${pushToken.slice(0, 8)}`);
                result.failed.forEach(failure => {
                    console.error('📨 Failure reason:', failure.error || failure.response);
                    console.error('📨 Failed device:', failure.device?.slice(0, 8) || 'unknown');
                    console.error('📨 Full failure object:', JSON.stringify(failure, null, 2));
                    if (failure.response && failure.response.reason === 'BadDeviceToken') {
                        console.error('🔍 BadDeviceToken Analysis:');
                        console.error('   - Token format looks valid:', /^[a-f0-9]{64}$/i.test(pushToken));
                        console.error('   - Token length:', pushToken.length);
                        console.error('   - Environment: PRODUCTION');
                        console.error('   - Apple says: Token is invalid/expired');
                        console.error('   - This is NORMAL in production. Common causes:');
                        console.error('     1. User uninstalled/reinstalled app');
                        console.error('     2. User deleted the pass from Wallet');
                        console.error('     3. Device was restored/reset');
                        console.error('     4. Apple rotated the token naturally');
                        console.error('   ✅ RECOMMENDATION: Auto-remove invalid tokens from DB');
                    }
                });
            }
        }
        catch (error) {
            console.error('❌ Error sending push notification:', error.message);
            console.error('📨 Full error:', error);
        }
    }
    async sendPassUpdateNotifications(pushTokens) {
        try {
            await this.ensureInitialized();
            if (!this.isConfigured || !this.apnProvider) {
                console.warn('⚠️ APN Service failed to initialize. Skipping batch notifications.');
                return;
            }
            const validTokens = pushTokens.filter(token => token && !token.startsWith('push-') && !token.startsWith('default-push-token-'));
            if (validTokens.length === 0) {
                console.warn('⚠️ No valid push tokens found. Skipping batch notifications.');
                return;
            }
            console.log(`📤 Sending batch push updates to ${validTokens.length} devices...`);
            const notification = new apn.Notification();
            notification.payload = {};
            notification.topic = 'pass.com.rivero';
            notification.contentAvailable = true;
            const result = await this.apnProvider.send(notification, validTokens);
            console.log(`📨 Batch notification results: ${result.sent?.length || 0} sent, ${result.failed?.length || 0} failed`);
            if (result.failed && result.failed.length > 0) {
                result.failed.forEach(failure => {
                    console.error('📨 Failed device:', failure.device?.slice(0, 8) || 'unknown', 'Reason:', failure.error || failure.response);
                });
            }
        }
        catch (error) {
            console.error('❌ Error sending batch push notifications:', error.message);
        }
    }
    async testConnection() {
        try {
            console.log('🧪 Testing APN configuration...');
            await this.ensureInitialized();
            if (!this.isConfigured || !this.apnProvider) {
                console.log('❌ APN Service failed to initialize');
                return false;
            }
            const testNotification = new apn.Notification();
            testNotification.payload = {};
            testNotification.topic = 'pass.com.rivero';
            console.log('🔧 Testing with dummy token...');
            const result = await this.apnProvider.send(testNotification, 'test-token-for-validation');
            console.log('✅ APN configuration test completed');
            console.log('📨 Test result:', result);
            return true;
        }
        catch (error) {
            console.error('❌ APN connection test failed:', error.message);
            return false;
        }
    }
    async isReady() {
        try {
            await this.ensureInitialized();
            return this.isConfigured && !!this.apnProvider;
        }
        catch {
            return false;
        }
    }
    isReadySync() {
        return this.isConfigured && !!this.apnProvider;
    }
    async shutdown() {
        if (this.apnProvider) {
            this.apnProvider.shutdown();
            console.log('🔌 APN Service shutdown completed');
        }
    }
    async downloadCertificateFromSupabase(fileName) {
        const baseUrl = 'https://xsnvhpjzdpwgmfhjroii.supabase.co/storage/v1/object/public/images/certificates';
        const url = `${baseUrl}/${fileName}`;
        return new Promise((resolve, reject) => {
            https.get(url, (response) => {
                if (response.statusCode !== 200) {
                    reject(new Error(`Failed to download ${fileName}: ${response.statusCode}`));
                    return;
                }
                let data = '';
                response.on('data', (chunk) => data += chunk);
                response.on('end', () => resolve(data));
            }).on('error', (error) => {
                reject(new Error(`Error downloading ${fileName}: ${error.message}`));
            });
        });
    }
};
exports.ApnService = ApnService;
exports.ApnService = ApnService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], ApnService);
//# sourceMappingURL=apn.service.js.map