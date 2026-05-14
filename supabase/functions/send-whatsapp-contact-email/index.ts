import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface WhatsAppContact {
  nome: string;
  whatsapp: string;
  email: string;
  sessao_id: string;
  created_at: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const contact: WhatsAppContact = await req.json();

    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #D4A574 0%, #C9915E 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .info-row { margin: 15px 0; padding: 15px; background: white; border-left: 4px solid #D4A574; border-radius: 5px; }
          .label { font-weight: bold; color: #D4A574; display: block; margin-bottom: 5px; font-size: 14px; }
          .value { color: #333; font-size: 16px; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
          .cta-button { display: inline-block; background: #25D366; color: white !important; padding: 12px 25px; text-decoration: none; border-radius: 8px; font-weight: bold; margin-top: 15px; }
          .notice { background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin-top: 20px; border-radius: 5px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 24px;">🦷 Novo Contato WhatsApp</h1>
            <p style="margin: 10px 0 0 0; font-size: 14px; opacity: 0.9;">Botoquinho Club - GR Clínica</p>
          </div>
          <div class="content">
            <p style="font-size: 18px; color: #D4A574; margin-top: 0; font-weight: bold;">Você recebeu um novo lead!</p>
            
            <div class="notice">
              <p style="margin: 0; color: #856404; font-weight: bold;">⚡ AÇÃO URGENTE!</p>
              <p style="margin: 10px 0 0 0; color: #856404; font-size: 14px;">Leads respondem melhor quando contatados nos primeiros 5 minutos. Entre em contato agora para maximizar suas chances de conversão!</p>
            </div>
            
            <div class="info-row">
              <span class="label">👤 NOME COMPLETO</span>
              <span class="value" style="font-size: 18px; font-weight: bold; color: #D4A574;">${contact.nome}</span>
            </div>
            
            <div class="info-row">
              <span class="label">📱 TELEFONE WHATSAPP</span>
              <span class="value" style="font-size: 18px; font-weight: bold;">
                <a href="https://wa.me/${contact.whatsapp.replace(/\D/g, '')}" style="color: #25D366; text-decoration: none;">${contact.whatsapp}</a>
              </span>
              <div style="margin-top: 15px; text-align: center;">
                <a href="https://wa.me/${contact.whatsapp.replace(/\D/g, '')}?text=Olá%20${encodeURIComponent(contact.nome)}%21%20Vi%20que%20você%20se%20interessou%20pelo%20Botoquinho%20Club.%20Como%20posso%20ajudar%3F" class="cta-button" style="background: #25D366; color: white !important; padding: 12px 25px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">
                  💬 Responder no WhatsApp
                </a>
              </div>
            </div>
            
            <div class="info-row">
              <span class="label">✉️ E-MAIL DO CLIENTE</span>
              <span class="value"><a href="mailto:${contact.email}" style="color: #D4A574; text-decoration: none; font-weight: 600;">${contact.email}</a></span>
            </div>
            
            <div class="info-row">
              <span class="label">🕐 DATA E HORA DO CONTATO</span>
              <span class="value">${new Date(contact.created_at).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'full', timeStyle: 'short' })}</span>
            </div>
            
            <div style="margin-top: 20px; padding: 15px; background: #e3f2fd; border-radius: 5px;">
              <p style="margin: 0; color: #1565c0; font-size: 12px;"><strong>ID da Sessão:</strong> <code style="background: white; padding: 2px 8px; border-radius: 3px; font-family: monospace;">${contact.sessao_id}</code></p>
            </div>
            
            <div style="margin-top: 25px; padding: 20px; background: #e8f5e9; border-radius: 5px; text-align: center;">
              <p style="margin: 0; color: #2e7d32; font-size: 14px;">💡 <strong>Dica:</strong> Clique no botão verde acima para abrir o WhatsApp Web e iniciar a conversa imediatamente!</p>
            </div>
          </div>
          <div class="footer">
            <p style="margin: 5px 0; font-weight: 600;">Sistema de Notificações - Botoquinho Club</p>
            <p style="margin: 5px 0; color: #999;">GR Clínica Odontológica</p>
            <p style="margin: 15px 0 0 0; font-size: 11px; color: #aaa;">Este é um e-mail automático. Não responda a este e-mail.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    
    if (!resendApiKey) {
      console.error('RESEND_API_KEY not configured');
      return new Response(
        JSON.stringify({ error: 'Email service not configured' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    console.log('Sending email notification for contact:', contact.nome);

    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Botoquinho Club <contato@grclinica.com.br>',
        reply_to: contact.email,
        to: ['contato@grclinica.com.br'],
        subject: `🦷 NOVO LEAD - ${contact.nome} - ${contact.whatsapp}`,
        html: emailHtml,
      }),
    });

    const responseText = await emailResponse.text();
    console.log('Resend API response status:', emailResponse.status);

    if (!emailResponse.ok) {
      console.error('Resend API error:', responseText);
      throw new Error(`Failed to send email: ${responseText}`);
    }

    const emailData = JSON.parse(responseText);
    console.log('Email sent successfully! ID:', emailData.id);

    return new Response(
      JSON.stringify({ success: true, emailId: emailData.id }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in email function:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Unknown error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});