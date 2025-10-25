import { Pipe, PipeTransform , LOCALE_ID , Inject} from '@angular/core';


export type DisplayMap = Record<string, Record<string, string>>;

@Pipe({
  name: 'displayFormat',
  standalone: true
})
export class DisplayFormatPipe implements PipeTransform {
  private readonly replacements: DisplayMap = {
    fr: {
      'MAITRE_DE_CONFERENCES': 'Maître de conférences',
      'DOCTORANT': 'Doctorant'
    },
    en: {
      'MAITRE_DE_CONFERENCES': 'Assistant Professor',
      'DOCTORANT': 'PhD Student'
    },
    ar: {
      'MAITRE_DE_CONFERENCES': 'أستاذ مساعد',
      'DOCTORANT': 'طالب دكتوراه'
    }
  };


  constructor(@Inject(LOCALE_ID) private locale: string) {}



  transform(value: string | undefined, lang?: string): string {
    if (!value) return '';

    const language = lang ||"fr" ||this.locale.split('-')[0]; // fallback to app locale
    const trimmedValue = value.trim();

    // Check replacements mapping
    if (this.replacements[language]?.[trimmedValue]) {
      return this.replacements[language][trimmedValue];
    }

    return this.formatDefault(trimmedValue, language);
  }



  private formatDefault(value: string, lang: string): string {
    // These words should remain lowercase
    const lowercaseWordsMap: Record<string, string[]> = {
      fr: ['de', 'le', 'la', 'un', 'une', 'des'],
      en: ['of', 'the', 'a', 'an', 'and'],
      ar: [] // Arabic typically doesn't lowercase words in same way
    };

    const lowercaseWords = lowercaseWordsMap[lang] || [];
    return value
          .toLocaleLowerCase()
          .replace(/_/g, ' ')
          .split(' ')
          .map((word , index) => {
            if (index !== 0 && lowercaseWords.includes(word)){
              return word.toLowerCase();
            }
            return this.capitalize(word);
          })
          .join(' ');
  }

   private capitalize(word: string): string {
    if (!word) return '';
    return word.charAt(0).toUpperCase() + word.slice(1);
  }

}
