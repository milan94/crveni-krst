// Osnovni podaci o organizaciji. Mijenjaju se rijetko.
export const site = {
  ime: 'Црвени крст',
  imeDuze: 'Црвени крст Града Бања Лука',
  podnaslov: 'Града Бања Лука',
  osnovan: 1912,
  adresa: 'Улица Младена Стојановића бб',
  grad: '78000 Бања Лука',
  telefon: '051 301-065',
  telefonLink: '+38751301065',
  email: 'info@crvenikrstbanjaluka.org',
  radnoVrijeme: 'Пон–пет 8–16 ч', // TODO: провјерити радно вријеме
  hitna: '124',
  racun: {
    banka: 'UniCredit Bank',
    broj: '5510010000013027', // TODO: провјерити да ли је рачун и даље активан
    svrha: 'Донација Црвеном крсту',
  },
  clanarina: { mladi: '1 КМ', odrasli: '2 КМ' }, // TODO: провјерити износе
  drustvene: {
    facebook: 'https://www.facebook.com/profile.php?id=61595422778073',
    instagram: 'https://www.instagram.com/crvenikrst_banjaluka/',
  },
  // Прикључци за спољне сервисе. Док су празни, сајт ради без њих.
  servisi: {
    // Адреса формулара из MailerLite/Brevo (action URL). Празно = пријава се шаље е-поштом.
    prijavaKrv: '',
    prijavaVolonter: '',
    // Behold.so JSON адреса за Instagram објаве. Празно = приказују се само линкови на мреже.
    instagramFeed: '',
  },
  dobrovoljno: 'https://dobrovoljno.ba', // TODO: адреса тренутно не одговара – провјерити
  mapa: 'https://www.openstreetmap.org/search?query=%D0%9C%D0%BB%D0%B0%D0%B4%D0%B5%D0%BD%D0%B0%20%D0%A1%D1%82%D0%BE%D1%98%D0%B0%D0%BD%D0%BE%D0%B2%D0%B8%D1%9B%D0%B0%20%D0%91%D0%B0%D1%9A%D0%B0%20%D0%9B%D1%83%D0%BA%D0%B0',
};

export const meni = [
  { naziv: 'Требам помоћ', href: '/trebam-pomoc' },
  { naziv: 'Желим помоћи', href: '/zelim-pomoci' },
  { naziv: 'Ко смо', href: '/ko-smo' },
  { naziv: 'Вијести', href: '/vijesti' },
  { naziv: 'Контакт', href: '/kontakt' },
];

export const linkovi = [
  { naziv: 'Црвени крст Републике Српске', href: 'https://crvenikrstrs.org' },
  { naziv: 'Друштво Црвеног крста/крижа БиХ', href: 'https://rcsbh.org' },
  { naziv: 'Међународна федерација (IFRC)', href: 'https://www.ifrc.org' },
  { naziv: 'Међународни комитет Црвеног крста (ICRC)', href: 'https://www.icrc.org' },
  { naziv: 'Град Бања Лука', href: 'https://www.banjaluka.rs.ba' },
];
