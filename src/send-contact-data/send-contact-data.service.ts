import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as SibApiV3Sdk from 'sib-api-v3-sdk';
import { ContactDataFormDto } from './dto/contactDataForm.dto';
import { buildClientEmail } from './templates/client-email.template';

@Injectable()
export class SendContactDataService {
  private readonly logger = new Logger(SendContactDataService.name);
  private readonly apiInstance: any;

  constructor(private configService: ConfigService) {
    const apiKeyValue = this.configService.get<string>('BREVO_API_KEY');
    if (!apiKeyValue) {
      throw new Error('BREVO_API_KEY no está configurada');
    }
    const client = SibApiV3Sdk.ApiClient.instance;
    const apiKey = client.authentications['api-key'];
    apiKey.apiKey = apiKeyValue;
    this.apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
  }

  private async executeSend(data: any): Promise<any> {
    return this.apiInstance.sendTransacEmail(data);
  }

  async sendToSendGrid(contactData: ContactDataFormDto) {
    const senderInfo = { name: 'Somos Builders', email: 'SusanSS@somosbuilderscorp.com' };
    
    const contactInfo = [
      contactData.email ? `Email: ${contactData.email}` : null,
      contactData.phone ? `Teléfono: ${contactData.phone}` : null,
    ].filter(Boolean).join(' | ');

    const msgToMe = {
      sender: senderInfo,
      to: [{ email: 'SusanSS@somosbuilderscorp.com' }],
      subject: `Nuevo contacto: ${contactData.name}`,
      htmlContent: `
        <p><strong>Nombre:</strong> ${contactData.name}</p>
        <p><strong>Contacto:</strong> ${contactInfo}</p>
        <p><strong>Servicio:</strong> ${contactData.service}</p>
        <p><strong>Habitaciones:</strong> ${contactData.bedrooms}</p>
        <p><strong>Baños:</strong> ${contactData.bathrooms}</p>
        <p><strong>Garaje:</strong> ${contactData.hasGarage ? 'Sí' : 'No'}</p>
        <p><strong>Área:</strong> ${contactData.squareFootage} m²</p>
        <p><strong>Idioma preferido:</strong> ${contactData.language}</p>
        <p><strong>Tipo de cliente:</strong> ${contactData.kindClient}</p>
      `,
    };

    try {
      await this.executeSend(msgToMe);
      this.logger.log('Email interno enviado');
    } catch (error: any) {
      const detail = error.response?.body || error;
      this.logger.error('Error interno:', JSON.stringify(detail));
    }

    if (contactData.email) {
      const msgToClient = {
        sender: senderInfo,
        to: [{ email: contactData.email }],
        subject: contactData.language === 'Spanish'  ? 'Gracias por contactar, Somos Builders' : `Thanks for reaching out, ${contactData.name}`,
        htmlContent: buildClientEmail(contactData),
      };

      try {
        await this.executeSend(msgToClient);
        this.logger.log('Email al cliente enviado');
      } catch (error: any) {
        const detail = error.response?.body || error;
        this.logger.error('Error al cliente:', JSON.stringify(detail));
      }
    }

    return { message: 'Solicitud procesada' };
  }
}