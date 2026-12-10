import { Pipe, PipeTransform } from '@angular/core';
@Pipe({
    standalone: false,
    name: 'unique',
    pure: false
})
export class UniquePipe implements PipeTransform {
    transform(value: any): any {
        if (value !== undefined && value !== null) {
            const seen = new Set();
            return value.filter((item: any) => {
                const key = item?.ConferenceID;
                if (seen.has(key)) return false;
                seen.add(key);
                return true;
            });
        }
        return value;
    }
}