type ReclamationDetails = {
  reclamationSem1: ('c' | 'td' | 'tp')[];
  reclamationSem2: ('c' | 'td' | 'tp')[];
  customReclamation: string | null;
};

export function buildReclamationSummary(details: ReclamationDetails): string {
  const parts: string[] = [];

  // map type codes → human friendly labels
  const typeLabels: Record<'c' | 'td' | 'tp', string> = {
    c: 'Course',
    td: 'TD',
    tp: 'TP',
  };

  if (details.reclamationSem1.length > 0) {
    const sem1 = details.reclamationSem1.map(t => typeLabels[t]).join(', ');
    parts.push(`Requested adjustment in Sem1 (${sem1})`);
  }

  if (details.reclamationSem2.length > 0) {
    const sem2 = details.reclamationSem2.map(t => typeLabels[t]).join(', ');
    parts.push(`Requested adjustment in Sem2 (${sem2})`);
  }

  if (details.customReclamation && details.customReclamation.trim() !== '') {
    parts.push(`Note: ${details.customReclamation}`);
  }

  if (parts.length === 0) {
    return 'Reclamation submitted with no specific details.';
  }

  return parts.join('. ');
}
