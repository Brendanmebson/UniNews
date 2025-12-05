export const summarizeText = (text: string, maxSentences: number = 2): string => {
  // Remove extra whitespace
  const cleanText = text.replace(/\s+/g, ' ').trim();
  
  // Split into sentences
  const sentences = cleanText.match(/[^.!?]+[.!?]+/g) || [cleanText];
  
  // Get first N sentences
  const summary = sentences.slice(0, maxSentences).join(' ');
  
  return summary.length > 150 ? summary.substring(0, 150) + '...' : summary;
};

export const extractKeyPoints = (text: string): string[] => {
  const lines = text.split('\n').filter(line => line.trim());
  const keyPoints: string[] = [];
  
  lines.forEach(line => {
    // Look for lines that start with bullets, numbers, or key phrases
    if (line.match(/^[•\-\*\d]/)) {
      keyPoints.push(line.trim());
    }
  });
  
  return keyPoints.length > 0 ? keyPoints : [summarizeText(text, 1)];
};