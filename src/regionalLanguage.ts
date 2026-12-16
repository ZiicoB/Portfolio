// Geographic time zones used in Brazil, including identifiers returned by older browsers.
const brazilianZones = new Set([
  'America/Araguaina',
  'America/Bahia',
  'America/Belem',
  'America/Boa_Vista',
  'America/Campo_Grande',
  'America/Cuiaba',
  'America/Eirunepe',
  'America/Fortaleza',
  'America/Maceio',
  'America/Manaus',
  'America/Noronha',
  'America/Porto_Acre',
  'America/Porto_Velho',
  'America/Recife',
  'America/Rio_Branco',
  'America/Santarem',
  'America/Sao_Paulo',
  'Brazil/Acre',
  'Brazil/DeNoronha',
  'Brazil/East',
  'Brazil/West',
]);

export function regionalLanguage(timeZone: string | undefined, locale: string): 'pt' | 'en' {
  if (timeZone && brazilianZones.has(timeZone)) return 'pt';
  // US, Canada, Europe, Asia, Oceania and other explicit IANA regions default to English.
  if (timeZone && !timeZone.startsWith('Etc/') && timeZone !== 'UTC' && timeZone !== 'GMT') {
    return 'en';
  }
  // UTC and fixed offsets reveal no country; fall back to the explicit browser locale region.
  try {
    return new Intl.Locale(locale).region === 'BR' ? 'pt' : 'en';
  } catch {
    return locale.toLowerCase().startsWith('pt-br') ? 'pt' : 'en';
  }
}
