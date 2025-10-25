
import { LightTeachingLoadsSnapshot ,TeachingLoadChangeVO,TeachingLoadsSnapshot} from "../../../../../core/shared/models/teachingLoads.models";
import { SemCode, CoursesTypes } from "../../../../../core/shared/models/teachingLoads.models";
import { TeachingLoadChange } from "../../../../../core/shared/models/teachingLoads.models";





function formatChange(change: TeachingLoadChange): string {
  const semLabel = change.semester === 'sem1' ? 'S1' : 'S2';
  const typeLabel = change.courseType === 'C' ? 'Cours' : change.courseType;
  return `${semLabel} ${typeLabel}: ${change.oldValue}h → ${change.newValue}h`;
}
export function formatTeachingLoadChanges(changes: TeachingLoadChange[]): string {
  if (changes.length === 0) return '';
  return changes.map((formatChange)).join(', ');
}



export function fromTeachingLoads(teachingLoads: TeachingLoadsSnapshot): LightTeachingLoadsSnapshot {
    return {
        sem1: {
            C: teachingLoads.sem1.C.assigned,
            TD: teachingLoads.sem1.TD.assigned,
            TP: teachingLoads.sem1.TP.assigned,
        },
        sem2: {
            C: teachingLoads.sem2.C.assigned,
            TD: teachingLoads.sem2.TD.assigned,
            TP: teachingLoads.sem2.TP.assigned,
        }
    };
}


export function extractTeachingLoadChanges(
  oldLoads: TeachingLoadsSnapshot,
  newLoads: LightTeachingLoadsSnapshot,
): TeachingLoadChange[] {
    const changes: TeachingLoadChange[] = [];
    (['sem1', 'sem2'] as SemCode[]).forEach((sem) => {
        (['C', 'TD', 'TP'] as CoursesTypes[]).forEach((type) => {
            const oldVal = oldLoads[sem][type].assigned;
            const newVal = newLoads[sem][type];
            if (oldVal !== newVal) {
                changes.push({
                semester: sem,
                courseType: type,
                oldValue: oldVal,
                newValue: newVal,
                loadId: oldLoads[sem][type].id,
            });
            }
        });
    });
  return changes;
}




export function fromTeachingLoadChangeToDTO(changes: TeachingLoadChange[]): TeachingLoadChangeVO[] {
    return changes.map(change => ({
        newValue: change.newValue,
        loadId: change.loadId
    }));
}

