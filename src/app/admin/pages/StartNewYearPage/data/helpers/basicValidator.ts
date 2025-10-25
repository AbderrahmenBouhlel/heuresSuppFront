


export type ComparisonOperator = 'lt' | 'lte' | 'gt' | 'gte' | 'eq';

export type Comparison = {
    campareTo: string | null | undefined;
    message: string;
    shouldBe: ComparisonOperator;
}

interface ValidateParams {
  value?: string | null;
  comparisons: Comparison[];
}


export function validateDate({value , comparisons} :ValidateParams ): string | null {
    if (!value) return null;

    const current = new Date(value);

    for (const comparison of comparisons || []) {
        if (!comparison.campareTo) continue; 
        const compareToDate = new Date(comparison.campareTo);
        switch (comparison.shouldBe) {
            case 'lt':
                if (!(current < compareToDate)) return comparison.message;
                break;
            case 'lte':
                if (!(current <= compareToDate)) return comparison.message;
                break;
            case 'gt':
                if (!(current > compareToDate)) return comparison.message;
                break;
            case 'gte':
                if (!(current >= compareToDate)) return comparison.message;
                break;
            case 'eq':
                if (!(current.getTime() === compareToDate.getTime())) return comparison.message;
                break;
        }
    }

    return null;
}