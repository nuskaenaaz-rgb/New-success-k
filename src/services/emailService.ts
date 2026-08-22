export interface InquiryData {
  name: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  service?: string;
  budget?: string;
  projectType?: string;
  message?: string;
  formType?: 'inquiry' | 'quote' | 'consultation' | 'modal_quote' | 'newsletter';
  source?: string;
}

export interface InquiryResult {
  success: boolean;
  message: string;
  id?: string;
  error?: string;
}

export async function submitInquiry(data: InquiryData): Promise<InquiryResult> {
  try {
    const payload = {
      ...data,
      source: data.source || (typeof window !== 'undefined' ? window.location.href : 'Website'),
    };

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json().catch(() => ({
      success: false,
      error: 'Invalid response from email server.'
    }));

    if (!response.ok || !result.success) {
      const errorMessage = result.error || 'We couldn\'t submit your inquiry right now. Please try again or contact us on WhatsApp.';
      return {
        success: false,
        message: errorMessage,
        error: errorMessage
      };
    }

    return {
      success: true,
      message: result.message || 'Thank you! Your inquiry has been submitted successfully. Our team will contact you shortly.',
      id: result.id
    };
  } catch (err: any) {
    console.error('[Client Email Error]', err);
    return {
      success: false,
      message: 'We couldn\'t submit your inquiry right now. Please try again or contact us on WhatsApp.',
      error: err.message || 'Network connection failed'
    };
  }
}
