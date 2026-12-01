
// 模拟实现 - 移除了百度文心一言依赖
export const getGeminiAssistantResponse = async (userPrompt: string) => {
  try {
    const prompt = userPrompt.toLowerCase();
    if (prompt.includes('product') || prompt.includes('blanket')) {
      return "KARYON RETON manufactures Raschel blankets, including gold-pattern Arabesque and embossed Raschel/mink styles, for wholesale and OEM/ODM partners in the Middle East and Africa. Please tell us which style or specification you are looking for, or contact us on WhatsApp at +86 153 1251 8637.";
    } else if (prompt.includes('price') || prompt.includes('cost') || prompt.includes('quote') || prompt.includes('fob')) {
      return "Quotes are provided by weight and specification, FOB. Please send your required weight, size, and quantity to sales@karyon-reton.com or WhatsApp +86 153 1251 8637.";
    } else if (prompt.includes('shipping') || prompt.includes('logistics') || prompt.includes('port')) {
      return "We export from China. Shipping ports, schedules, and costs depend on the order and destination. Please contact sales@karyon-reton.com or WhatsApp +86 153 1251 8637 for details.";
    } else if (prompt.includes('moq') || prompt.includes('minimum order') || prompt.includes('lead time') || prompt.includes('certificate')) {
      return "Minimum order quantity, lead time, and certificates depend on the specification. Please inquire with your requirements at sales@karyon-reton.com or WhatsApp +86 153 1251 8637.";
    } else {
      return "Thank you for your interest in KARYON RETON. We are a Raschel blanket manufacturer offering factory-direct wholesale. You can ask about products and specifications, or contact us at sales@karyon-reton.com and WhatsApp +86 153 1251 8637.";
    }
  } catch (error) {
    console.error("Assistant Error:", error);
    return "I apologize, but I'm having trouble right now. Please contact us directly at sales@karyon-reton.com or WhatsApp +86 153 1251 8637.";
  }
};
