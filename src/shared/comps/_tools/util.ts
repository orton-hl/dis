import { Client } from '../../pages/fin-man-client/services/client-state';

export const transformDate = (value: any): string => {
    if (value && value.seconds) {
        return new Date(value.seconds * 1000).toISOString(); // Firebase timestamp to JS Date
    }
    else {
        return new Date(value).toISOString(); // Fi; // if Date fix if cond
    }
}

export const transformDate_ = (value: any): Date => {

    if (value === undefined) {
        return undefined;
    }
    else if (value && value.seconds) {
        return new Date(value.seconds * 1000); // Firebase timestamp to JS Date
    }
    else {
        return new Date(value); // Fi; // if Date fix if cond
    }
}

export const parseProfileForFB = (value: Client): Client => {
    let _v = JSON.parse(JSON.stringify(value))

    try {
        _v.taxUifRegistrationDate =         new Date( _v.taxUifRegistrationDate);
        _v.taxVatRegistrationDate =         new Date( _v.taxVatRegistrationDate);
        _v.taxPayeRegistrationDate =        new Date( _v.taxPayeRegistrationDate);
        _v.taxCoidRegistrationDate =        new Date( _v.taxCoidRegistrationDate);
        _v.onboardingDate = new Date( _v.onboardingDate);
        _v.yearEnd =          new Date( _v.yearEnd);
        _v.registrationDate = new Date( _v.registrationDate);
    } catch (error) {

    }

    return _v;
}

export const levenshtein = (a: string, b: string): number => {
  if (a.length == 0) return b.length
  if (b.length == 0) return a.length

  if (a[0] == b[0]) return levenshtein(a.substring(1), b.substring(1))

  return 1 + Math.min(
    levenshtein(a, b.substring(1)),
    levenshtein(a.substring(1), b),
    levenshtein(a.substring(1), b.substring(1))
  )
}
