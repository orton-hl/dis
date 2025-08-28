import {Inject, inject, LOCALE_ID, Pipe, PipeTransform} from '@angular/core';
import {DatePipe, formatDate} from "@angular/common";

@Pipe({
  name: 'dateParser',
  standalone: true,
})
export class DateParserPipe implements PipeTransform {

  constructor(@Inject(LOCALE_ID) private locale: string) {}

  transform(value: any | Date, format: string = undefined) {

    if (value && value.seconds) {
      let date = new Date(value.seconds * 1000); // Firebase timestamp to JS Date
      return formatDate(date, format ? format : 'dd / MMM / yyy - hh:mm:ss', this.locale);
    }
    else if(value){
      return formatDate(value, format ? format : 'hh:mm:ss', this.locale); // if Date fix if cond
    }

    return ''
  }
}
