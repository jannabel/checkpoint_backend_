import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  Headers,
  HttpCode,
  HttpStatus,
  HttpException,
  Res,
  Query,
} from '@nestjs/common';
import { Response } from 'express';
import { ApiResponseDto } from '../common/dto/api-response.dto';
import { WalletService } from './wallet.service';

@Controller('passes/v1/v1')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  /**
   * Register a device to receive push notifications for a pass
   * POST /v1/devices/{deviceLibraryIdentifier}/registrations/{passTypeIdentifier}/{serialNumber}
   */
  @Post('devices/:deviceLibraryIdentifier/registrations/:passTypeIdentifier/:serialNumber')
  @HttpCode(HttpStatus.CREATED)
  async registerDevice(
    @Param('deviceLibraryIdentifier') deviceLibraryIdentifier: string,
    @Param('passTypeIdentifier') passTypeIdentifier: string,
    @Param('serialNumber') serialNumber: string,
    @Headers('Authorization') authHeader: string,
    @Body() body: { pushToken: string },
  ) {
    console.log(`Registering device ${deviceLibraryIdentifier} for pass ${serialNumber}`);
    console.log('authHeader', authHeader);
    
    if (!authHeader || !authHeader.startsWith('ApplePass ')) {
      throw new HttpException('Invalidooooo', HttpStatus.UNAUTHORIZED);
    }

    const authToken = authHeader.substring(10); // Remove 'ApplePass '
    
    try {
      await this.walletService.registerDevice(
        deviceLibraryIdentifier,
        passTypeIdentifier,
        serialNumber,
        authToken,
        body.pushToken,
      );
      
      return { status: 'registered' };
    } catch (error) {
      console.error('Error registering device:', error);
      if (error.message.includes('not found') || error.message.includes('unauthorized')) {
        throw new HttpException('Pass not found or unauthorized', HttpStatus.UNAUTHORIZED);
      }
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  /**
   * Unregister a device from receiving push notifications for a pass
   * DELETE /v1/devices/{deviceLibraryIdentifier}/registrations/{passTypeIdentifier}/{serialNumber}
   */
  @Delete('devices/:deviceLibraryIdentifier/registrations/:passTypeIdentifier/:serialNumber')
  @HttpCode(HttpStatus.OK)
  async unregisterDevice(
    @Param('deviceLibraryIdentifier') deviceLibraryIdentifier: string,
    @Param('passTypeIdentifier') passTypeIdentifier: string,
    @Param('serialNumber') serialNumber: string,
    @Headers('Authorization') authHeader: string,
  ) {
    console.log(`Unregistering device ${deviceLibraryIdentifier} for pass ${serialNumber}`);
    
    if (!authHeader || !authHeader.startsWith('ApplePass ')) {
      throw new HttpException('Invalid authorization header', HttpStatus.UNAUTHORIZED);
    }

    const authToken = authHeader.substring(10); // Remove 'ApplePass '
    
    try {
      await this.walletService.unregisterDevice(
        deviceLibraryIdentifier,
        passTypeIdentifier,
        serialNumber,
        authToken,
      );
      
      return { status: 'unregistered' };
    } catch (error) {
      console.error('Error unregistering device:', error);
      if (error.message.includes('not found') || error.message.includes('unauthorized')) {
        throw new HttpException('Pass not found or unauthorized', HttpStatus.UNAUTHORIZED);
      }
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  /**
   * Get serial numbers for all passes associated with a device
   * GET /v1/devices/{deviceLibraryIdentifier}/registrations/{passTypeIdentifier}?passesUpdatedSince={tag}
   */
  @Get('devices/:deviceLibraryIdentifier/registrations/:passTypeIdentifier')
  @HttpCode(HttpStatus.OK)
  async getRegistrations(
    @Param('deviceLibraryIdentifier') deviceLibraryIdentifier: string,
    @Param('passTypeIdentifier') passTypeIdentifier: string,
    @Query('passesUpdatedSince') passesUpdatedSince?: string,
  ) {
    console.log(`Getting registrations for device ${deviceLibraryIdentifier}, passesUpdatedSince: ${passesUpdatedSince}`);
    
    try {
      const result = await this.walletService.getRegistrations(
        deviceLibraryIdentifier,
        passTypeIdentifier,
        passesUpdatedSince,
      );
      
      if (!result || result.serialNumbers.length === 0) {
        throw new HttpException('No passes found', HttpStatus.NO_CONTENT);
      }
      
      return result;
    } catch (error) {
      console.error('Error getting registrations:', error);
      if (error.status === HttpStatus.NO_CONTENT) {
        throw error;
      }
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  /**
   * Get the latest version of a pass
   * GET /v1/passes/{passTypeIdentifier}/{serialNumber}
   */
  @Get('passes/:passTypeIdentifier/:serialNumber')
  @HttpCode(HttpStatus.OK)
  async getPass(
    @Param('passTypeIdentifier') passTypeIdentifier: string,
    @Param('serialNumber') serialNumber: string,
    @Headers('Authorization') authHeader: string,
    @Headers('If-Modified-Since') ifModifiedSince: string,
    @Res() res: Response,
  ) {
    console.log(`Getting pass ${serialNumber}, If-Modified-Since: ${ifModifiedSince}`);
    
    if (!authHeader || !authHeader.startsWith('ApplePass ')) {
      throw new HttpException('Invalid authorization header', HttpStatus.UNAUTHORIZED);
    }

    const authToken = authHeader.substring(10);
    
    try {
      const result = await this.walletService.getPass(
        passTypeIdentifier,
        serialNumber,
        authToken,
        ifModifiedSince,
      );
      
      if (!result) {
        throw new HttpException('Pass not modified', HttpStatus.NOT_MODIFIED);
      }
      
      // Set headers for .pkpass file
      res.set({
        'Content-Type': 'application/vnd.apple.pkpass',
        'Content-Length': result.passBuffer.length.toString(),
        'Last-Modified': result.lastModified.toUTCString(),
      });
      
      res.send(result.passBuffer);
    } catch (error) {
      console.error('Error getting pass:', error);
      if (error.status === HttpStatus.NOT_MODIFIED) {
        res.status(HttpStatus.NOT_MODIFIED).send();
        return;
      }
      if (error.message.includes('not found') || error.message.includes('unauthorized')) {
        throw new HttpException('Pass not found or unauthorized', HttpStatus.UNAUTHORIZED);
      }
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  /**
   * Log messages from the wallet app for debugging
   * POST /v1/log
   */
  @Post('log')
  @HttpCode(HttpStatus.OK)
  async logMessage(@Body() body: { logs: string[] }) {
    console.log('Wallet logs received:', body.logs);
    
    try {
      await this.walletService.logMessage(body.logs);
      return { status: 'logged' };
    } catch (error) {
      console.error('Error logging wallet messages:', error);
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  /**
   * Test APN connection and configuration
   * GET /v1/test-apn
   */
  @Get('test-apn')
  @HttpCode(HttpStatus.OK)
  async testApn() {
    try {
      const apnReady = await this.walletService.testApnConnection();
      return {
        status: apnReady ? 'ready' : 'not_configured',
        message: apnReady 
          ? 'APN service is ready and certificates are valid'
          : 'APN service is not configured or certificates are missing',
      };
    } catch (error) {
      console.error('Error testing APN connection:', error);
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  /**
   * Get wallet registration statistics
   * GET /v1/stats
   */
  @Get('stats')
  @HttpCode(HttpStatus.OK)
  async getWalletStats() {
    try {
      const stats = await this.walletService.getWalletStats();
      return {
        status: 'success',
        data: stats,
      };
    } catch (error) {
      console.error('Error getting wallet statistics:', error);
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  /**
   * Trigger pass updates for all employees
   * POST /v1/update-all
   */
  @Post('update-all')
  @HttpCode(HttpStatus.OK)
  async updateAllPasses() {
    try {
      await this.walletService.updateAllPasses();
      return {
        status: 'success',
        message: 'Triggered pass updates for all registered employees',
      };
    } catch (error) {
      console.error('Error updating all passes:', error);
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
} 