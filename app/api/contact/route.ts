import { NextRequest, NextResponse } from 'next/server';
import { PROFILE_DATA } from '@/lib/profile-data';
import { buildMailtoHref, validateContactInput } from '@/lib/projects-logic';
import { saveContactInquiry } from '@/lib/storage';
import { ContactFormInput, ContactInquiry } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<ContactFormInput>;
    const validation = validateContactInput(body);

    if (!validation.valid) {
      return NextResponse.json(
        { error: 'Please fix the highlighted fields.', errors: validation.errors },
        { status: 400 }
      );
    }

    const cleanInput: ContactFormInput = {
      name: body.name!.trim(),
      email: body.email!.trim(),
      subject: body.subject!.trim(),
      message: body.message!.trim(),
    };

    const recipient = process.env.CONTACT_TO_EMAIL || PROFILE_DATA.contact.email;
    const resendKey = process.env.RESEND_API_KEY?.trim();

    let emailSent = false;
    let deliveryError: string | undefined;

    if (resendKey) {
      try {
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Portfolio Contact <onboarding@resend.dev>',
            to: [recipient],
            reply_to: cleanInput.email,
            subject: `[Portfolio] ${cleanInput.subject}`,
            text: `Name: ${cleanInput.name}\nEmail: ${cleanInput.email}\n\n${cleanInput.message}`,
          }),
        });

        if (res.ok) {
          emailSent = true;
        } else {
          deliveryError = 'Configured email provider rejected the request.';
        }
      } catch {
        deliveryError = 'Unable to reach external email provider.';
      }
    }

    const inquiry: ContactInquiry = {
      ...cleanInput,
      id: `inq-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
      deliveryMode: emailSent ? 'resend' : 'stored_local',
    };

    await saveContactInquiry(inquiry);

    return NextResponse.json({
      ok: true,
      emailSent,
      savedLocally: true,
      deliveryError,
      mailtoUrl: buildMailtoHref(cleanInput, recipient),
      message: emailSent
        ? 'Your message has been sent via email and recorded.'
        : 'Your inquiry has been saved on this server. Because no external SMTP/Resend email key is configured in this environment, please also click "Open in Email Client" below to send directly to Marc.',
    });
  } catch (error) {
    console.error('Contact route error:', error);
    return NextResponse.json(
      { error: 'Could not process contact submission.' },
      { status: 500 }
    );
  }
}
