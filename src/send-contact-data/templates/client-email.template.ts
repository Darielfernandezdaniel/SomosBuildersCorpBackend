import { ContactDataFormDto } from "../dto/contactDataForm.dto";

export function buildClientEmail(contactData: ContactDataFormDto): string {
  const logoUrl = 'https://res.cloudinary.com/dqhcqev6a/image/upload/v1780078593/Banner_tevgvy.webp';

  const isSpanish = contactData.language === 'Spanish';

  const serviceLabels: Record<string, string> = {
    'new-construction': isSpanish ? 'Nueva Construcción' : 'New Home Construction',
    'remodeling': isSpanish ? 'Remodelación' : 'Home Remodeling',
    'interior-design': isSpanish ? 'Diseño de Interiores' : 'Interior Design',
    'consultation': isSpanish ? 'Consultoría' : 'Architectural Consultation',
    'renovation': isSpanish ? 'Renovación y Restauración' : 'Renovation & Restoration',
  };

  const kindClientLabels: Record<string, string> = {
    'homeowner': isSpanish ? 'Propietario' : 'Homeowner',
    'contractor': isSpanish ? 'Contratista' : 'Contractor',
  };

  const serviceLabel = serviceLabels[contactData.service] ?? contactData.service;
  const kindClientLabel = kindClientLabels[contactData.kindClient] ?? contactData.kindClient;

  const titles = {
    greeting: isSpanish ? `¡Hola, ${contactData.name}!` : `Hello, ${contactData.name}!`,
    thanks: isSpanish 
      ? `Gracias por contactar a <strong>Somos Builders</strong>. Hemos recibido tu solicitud y te responderemos en menos de <strong>24 horas</strong>.`
      : `Thank you for reaching out to <strong>Somos Builders</strong>. We have received your request and will get back to you within <strong>24 hours</strong>.`,
    requestDetails: isSpanish ? 'Detalles de tu solicitud' : 'Your Request Details',
    fullName: isSpanish ? 'Nombre Completo' : 'Full Name',
    email: isSpanish ? 'Correo Electrónico' : 'Email Address',
    phone: isSpanish ? 'Teléfono' : 'Phone Number',
    kindClient: isSpanish ? 'Tipo de Cliente' : 'Type of Client',
    service: isSpanish ? 'Servicio de Interés' : 'Service of Interest',
    requirements: isSpanish ? 'Requisitos del Proyecto' : 'Project Requirements',
    bedrooms: isSpanish ? 'Habitaciones' : 'Bedrooms',
    bathrooms: isSpanish ? 'Baños' : 'Bathrooms',
    garage: isSpanish ? 'Garaje' : 'Garage',
    area: isSpanish ? 'Metros Cuadrados' : 'Square Footage',
    button: isSpanish ? 'Visita Nuestro Sitio' : 'Visit Our Website'
  };

  return `
<!DOCTYPE html>
<html lang="${isSpanish ? 'es' : 'en'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#8a9e8a;font-family:Arial,'Helvetica Neue',Helvetica,sans-serif;">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#8a9e8a;">
  <tr>
    <td align="center" style="padding:32px 10px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0"
        style="max-width:600px;width:100%;background-color:#f0ede8;border-radius:12px;overflow:hidden;">

        <tr>
          <td align="center" style="padding:32px 40px 24px;">
            <img src="${logoUrl}" alt="Somos Builders" style="display:block;margin:0 auto;max-width:280px;width:100%;">
          </td>
        </tr>

        <tr>
          <td style="padding:0 40px;"><hr style="border:none;border-top:2px solid rgba(0,0,0,0.08);margin:0;"></td>
        </tr>

        <tr>
          <td style="padding:32px 40px 24px;">
            <h2 style="margin:0 0 12px;font-size:26px;font-weight:700;color:#2c2c2c;font-family:Georgia,serif;">${titles.greeting}</h2>
            <p style="margin:0;font-size:15px;line-height:1.7;color:#4a4a4a;">${titles.thanks}</p>
          </td>
        </tr>

        <tr>
          <td style="padding:0 40px;"><hr style="border:none;border-top:2px solid rgba(0,0,0,0.08);margin:0;"></td>
        </tr>

        <tr>
          <td style="padding:28px 40px;">
            <h3 style="margin:0 0 20px;font-size:13px;font-weight:700;color:#2c2c2c;text-transform:uppercase;letter-spacing:0.12em;">${titles.requestDetails}</h3>

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px;">
              <tr>
                <td style="padding:14px 18px;background:#ffffff;border-radius:8px;border:1px solid rgba(0,0,0,0.08);">
                  <span style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#8a9e8a;font-weight:700;">${titles.fullName}</span>
                  <div style="margin-top:4px;font-size:15px;color:#2c2c2c;font-weight:600;">${contactData.name}</div>
                </td>
              </tr>
            </table>

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px;">
              <tr>
                <td style="padding:14px 18px;background:#ffffff;border-radius:8px;border:1px solid rgba(0,0,0,0.08);">
                  <span style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#8a9e8a;font-weight:700;">${titles.email}</span>
                  <div style="margin-top:4px;font-size:15px;color:#2c2c2c;font-weight:600;">${contactData.email}</div>
                </td>
              </tr>
            </table>

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px;">
              <tr>
                <td style="padding:14px 18px;background:#ffffff;border-radius:8px;border:1px solid rgba(0,0,0,0.08);">
                  <span style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#8a9e8a;font-weight:700;">${titles.phone}</span>
                  <div style="margin-top:4px;font-size:15px;color:#2c2c2c;font-weight:600;">${contactData.phone}</div>
                </td>
              </tr>
            </table>

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px;">
              <tr>
                <td style="padding:14px 18px;background:#ffffff;border-radius:8px;border:1px solid rgba(0,0,0,0.08);">
                  <span style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#8a9e8a;font-weight:700;">${titles.kindClient}</span>
                  <div style="margin-top:4px;font-size:15px;color:#2c2c2c;font-weight:600;">${kindClientLabel}</div>
                </td>
              </tr>
            </table>

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px;">
              <tr>
                <td style="padding:14px 18px;background:#8fad7f;border-radius:8px;">
                  <span style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:rgba(255,255,255,0.8);font-weight:700;">${titles.service}</span>
                  <div style="margin-top:4px;font-size:15px;color:#ffffff;font-weight:700;">${serviceLabel}</div>
                </td>
              </tr>
            </table>

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px;">
              <tr>
                <td style="padding:14px 18px;background:#f9f7f4;border-radius:8px;border:1px solid rgba(0,0,0,0.05);">
                  <div style="font-size:12px;color:#8a9e8a;font-weight:700;text-transform:uppercase;margin-bottom:12px;">${titles.requirements}</div>

                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="padding:6px 0;border-bottom:1px solid rgba(0,0,0,0.06);">
                        <span style="font-size:12px;color:#8a9e8a;font-weight:700;text-transform:uppercase;">${titles.bedrooms}</span>
                        <span style="float:right;font-size:14px;color:#2c2c2c;font-weight:600;">${contactData.bedrooms}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:6px 0;border-bottom:1px solid rgba(0,0,0,0.06);">
                        <span style="font-size:12px;color:#8a9e8a;font-weight:700;text-transform:uppercase;">${titles.bathrooms}</span>
                        <span style="float:right;font-size:14px;color:#2c2c2c;font-weight:600;">${contactData.bathrooms}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:6px 0;border-bottom:1px solid rgba(0,0,0,0.06);">
                        <span style="font-size:12px;color:#8a9e8a;font-weight:700;text-transform:uppercase;">${titles.garage}</span>
                        <span style="float:right;font-size:14px;color:#2c2c2c;font-weight:600;">${contactData.hasGarage ? (isSpanish ? 'Sí' : 'Yes') : 'No'}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:6px 0;">
                        <span style="font-size:12px;color:#8a9e8a;font-weight:700;text-transform:uppercase;">${titles.area}</span>
                        <span style="float:right;font-size:14px;color:#2c2c2c;font-weight:600;">${contactData.squareFootage} m²</span>
                      </td>
                    </tr>
                  </table>

                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td align="center" style="padding:0 40px 32px;">
            <a href="https://somosbuilderscorp.com" style="display:inline-block;background:#8fad7f;color:#ffffff;text-decoration:none;padding:14px 36px;border-radius:6px;font-size:13px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">${titles.button}</a>
          </td>
        </tr>

        <tr>
          <td style="background:#2c2c2c;padding:24px 40px;text-align:center;border-radius:0 0 12px 12px;">
            <p style="margin:0 0 4px;font-size:13px;color:rgba(255,255,255,0.6);">hello@somosbuilderscorp.com</p>
            <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.3);">© Somos Builders · Design & Construction · All rights reserved</p>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>

</body>
</html>
`;
}