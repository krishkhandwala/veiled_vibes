const phonePattern = /(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/;
const urlPattern = /(https?:\/\/[^\s]+)/i;
const profanityList = ["fuck", "shit", "bitch"];

export function moderatePlaintext(text: string) {
  const lowered = text.toLowerCase();
  if (profanityList.some((word) => lowered.includes(word))) {
    return "[message hidden by moderation]";
  }

  const withoutPhone = text.replace(phonePattern, "[phone hidden until reveal]");
  return withoutPhone.replace(urlPattern, "[link hidden until reveal]");
}

