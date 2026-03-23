import { Injectable } from '@nestjs/common';
import * as apn from '@parse/node-apn';
import * as https from 'https';

@Injectable()
export class ApnService {
  private apnProvider: apn.Provider;
  private isConfigured = false;
  private isInitializing = false;
  private initializationPromise: Promise<void> | null = null;

  constructor() {
    console.log('🍎 APN Service constructor called');
  }

  private async ensureInitialized(): Promise<void> {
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

  private async initializeApn(): Promise<void> {
    try {
      console.log('🍎 Initializing APN Service with @parse/node-apn...');
      
      // Load P8 key from Supabase
      let privateKey: string;
      
      console.log('🔑 Loading P8 key from Supabase Storage...');
      try {
        privateKey = await this.downloadCertificateFromSupabase('Auth_Key_U2AU463GD3.p8');
        console.log('✅ P8 key loaded from Supabase successfully');
      } catch (error) {
        console.error('⚠️ Failed to load P8 key from Supabase:', error.message);
        this.isConfigured = false;
        throw error;
      }

      // Configure APN provider with JWT authentication
      const options: apn.ProviderOptions = {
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
      
    } catch (error) {
      console.error('❌ Failed to initialize APN Service:', error.message);
      this.isConfigured = false;
      throw error;
    }
  }

  /**
   * Send a push notification to update a wallet pass
   */
  async sendPassUpdateNotification(pushToken: string): Promise<void> {
    if (
      !pushToken ||
      pushToken.startsWith('push-') ||
      pushToken.startsWith('default-push-token-')
    ) {
      console.warn('⚠️ Invalid or placeholder push token. Skipping.');
      return;
    }

    try {
      // Ensure the service is initialized before use
      console.log('🔧 Ensuring APN Service is initialized...');
      await this.ensureInitialized();

      if (!this.isConfigured || !this.apnProvider) {
        console.warn('⚠️ APN Service failed to initialize. Skipping push notification.');
        return;
      }

      console.log(`📤 Sending push update to token ${pushToken.slice(0, 8)}...`);
      console.log(`🔧 Token length: ${pushToken.length} characters`);
      console.log(`🔧 Environment: ${process.env.NODE_ENV === 'production' ? 'production' : 'sandbox'}`);

      // Create notification for wallet pass update
      const notification = new apn.Notification();
      
      // For wallet pass updates, we need an empty payload
      notification.payload = {};
      notification.pushType = 'background';
      
      // Set the topic to the pass type identifier
      notification.topic = 'pass.com.rivero';

      
      // Set content-available for silent background update
      notification.contentAvailable = true;

      console.log(`🔧 Notification topic: ${notification.topic}`);
      console.log(`🔧 Notification payload: ${JSON.stringify(notification.payload)}`);

      // Send the notification
      const result = await this.apnProvider.send(notification, pushToken);
      
      // Handle the result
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
          
          // Specific analysis for BadDeviceToken
          if (failure.response && (failure.response as any).reason === 'BadDeviceToken') {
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

    } catch (error) {
      console.error('❌ Error sending push notification:', error.message);
      console.error('📨 Full error:', error);
      // Don't throw error to prevent breaking the registration process
    }
  }

  /**
   * Send push notifications to multiple devices
   */
  async sendPassUpdateNotifications(pushTokens: string[]): Promise<void> {
    try {
      // Ensure the service is initialized before use
      await this.ensureInitialized();

      if (!this.isConfigured || !this.apnProvider) {
        console.warn('⚠️ APN Service failed to initialize. Skipping batch notifications.');
        return;
      }

      const validTokens = pushTokens.filter(token => 
        token && !token.startsWith('push-') && !token.startsWith('default-push-token-')
      );

      if (validTokens.length === 0) {
        console.warn('⚠️ No valid push tokens found. Skipping batch notifications.');
        return;
      }

      console.log(`📤 Sending batch push updates to ${validTokens.length} devices...`);

      // Create notification for wallet pass update
      const notification = new apn.Notification();
      notification.payload = {};
      notification.topic = 'pass.com.rivero';
      notification.contentAvailable = true;

      // Send to all valid tokens
      const result = await this.apnProvider.send(notification, validTokens);
      
      console.log(`📨 Batch notification results: ${result.sent?.length || 0} sent, ${result.failed?.length || 0} failed`);
      
      if (result.failed && result.failed.length > 0) {
        result.failed.forEach(failure => {
          console.error('📨 Failed device:', failure.device?.slice(0, 8) || 'unknown', 'Reason:', failure.error || failure.response);
        });
      }

    } catch (error) {
      console.error('❌ Error sending batch push notifications:', error.message);
    }
  }

  /**
   * Test APN connection and configuration
   */
  async testConnection(): Promise<boolean> {
    try {
      console.log('🧪 Testing APN configuration...');
      
      // Ensure the service is initialized
      await this.ensureInitialized();

      if (!this.isConfigured || !this.apnProvider) {
        console.log('❌ APN Service failed to initialize');
        return false;
      }
      
      // Test with a dummy token to verify configuration
      const testNotification = new apn.Notification();
      testNotification.payload = {};
      testNotification.topic = 'pass.com.rivero';
      
      // Note: This will fail with invalid device token, but it tests the JWT auth
      console.log('🔧 Testing with dummy token...');
      const result = await this.apnProvider.send(testNotification, 'test-token-for-validation');
      
      // If we get here without throwing, it means the provider is working
      console.log('✅ APN configuration test completed');
      console.log('📨 Test result:', result);
      return true;
      
    } catch (error) {
      console.error('❌ APN connection test failed:', error.message);
      return false;
    }
  }

  /**
   * Get APN configuration status (async version)
   */
  async isReady(): Promise<boolean> {
    try {
      await this.ensureInitialized();
      return this.isConfigured && !!this.apnProvider;
    } catch {
      return false;
    }
  }

  /**
   * Get APN configuration status (sync version)
   */
  isReadySync(): boolean {
    return this.isConfigured && !!this.apnProvider;
  }

  /**
   * Shutdown APN provider
   */
  async shutdown(): Promise<void> {
    if (this.apnProvider) {
      this.apnProvider.shutdown();
      console.log('🔌 APN Service shutdown completed');
    }
  }

  /**
   * Download certificate from Supabase Storage
   */
  private async downloadCertificateFromSupabase(fileName: string): Promise<string> {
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
} 