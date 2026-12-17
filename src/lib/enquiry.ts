export const atsPhone = '916261870100';
export const atsMail = 'anythingssolution@gmail.com';
export type Channel = 'email' | 'whatsapp';

export function draftUrl(channel: Channel, message: string, name = '', email = '') {
  const body = [message.trim(), name.trim(), email.trim()].filter(Boolean).join('\n');
  const encoded = encodeURIComponent(body);
  return channel === 'email'
    ? 'mailto:' + atsMail + '?subject=ATS%20project%20enquiry&body=' + encoded
    : 'https://wa.me/' + atsPhone + '?text=' + encoded;
}
