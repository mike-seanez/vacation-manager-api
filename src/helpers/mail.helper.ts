import * as nodemailer from 'nodemailer';
import type Mail from 'nodemailer/lib/mailer';
import { config } from '../config/index';
import { users } from '../models/users';


const mailSendingConfig = config.email;
const forcedMailTo = mailSendingConfig.forcedMailTo;

// Create a single mail transport object and reuse it
const mailTransporter = nodemailer.createTransport({
    ...mailSendingConfig,
    pool: true, // Keep a pool of open connections to Gmail instead of opening one per mail
});

// Helper function to abstract the logic to send an email with a transporter
const sendMail = async (options: Mail.Options) => {
    // Use forcedMailTo when present in the configuration file for testing purposes
    const mailTo = forcedMailTo ? forcedMailTo : options.to;
    console.log(`[mail.helper][sendMail] forcedMailTo? "${forcedMailTo}"`);

    return mailTransporter.sendMail({ ...options, to: mailTo });
};

export const sendPersonInChargeNewVacationRequestMail = async (emailPersonInCharge: string, userRequested: users) => {
    try {
        console.log(`[mail.helper][sendPersonInChargeNewVacationRequestMail] Sending email to "${emailPersonInCharge}"`);

        const provisionalMailTemplate = `
        <h1>¡Tienes una solicitud de vacaciones pendiente!</h1>
        <h2>${userRequested.username} está solicitando vacaciones. </h2>
        <h3>Debes aceptarlas o rechazarlas en la app de vacaciones.</h3>
        `;
        const sentMailInfo = await sendMail({
            from: mailSendingConfig.auth?.user,
            to: emailPersonInCharge,
            subject: 'Nueva solicitud de Vacaciones Pendiente',
            html: provisionalMailTemplate,
        });

        console.log(`[mail.helper][sendPersonInChargeNewVacationRequestMail] Email sent sucessfully. Details: ${JSON.stringify(sentMailInfo)}`);
    } catch (e) {
        console.error('[mail.helper][sendPersonInChargeNewVacationRequestMail] Error ocurred while sending email:', e);
    }
};

export const aproveNewVacationRequestMail = async (personInCharge: users, userRequested: users, hrUsers: users[]) => {
    try {
        console.log(`[mail.helper][aproveNewVacationRequestMail] Sending email to RRHH`);

        for (const hrUser of hrUsers) {
            const provisionalMailTemplate = `
            <h1>¡La persona a cargo a aceptado una solicitud de vacaciones!</h1>
            <h2>El empleado ${userRequested.full_name} está solicitando vacaciones. </h2>
            <h3>Su gerente ${personInCharge.full_name} ha aceptado la solicitud.</h3>
            <h3>Debes aceptar o rechazar la solicitud en la app de vacaciones.</h3>
            `;
            const sentMailInfo = await sendMail({
                from: mailSendingConfig.auth?.user,
                to: hrUser.email,
                subject: 'Nueva solicitud de Vacaciones Pendiente',
                html: provisionalMailTemplate,
            });

            console.log(`[mail.helper][aproveNewVacationRequestMail] Email sent sucessfully. Details: ${JSON.stringify(sentMailInfo)}`);
        }
    } catch (e) {
        console.error('[mail.helper][aproveNewVacationRequestMail] Error ocurred while sending email:', e);
    }
};
