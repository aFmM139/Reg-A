/* ============================================================
   CONTENT.JS
   Aquí va TODO el texto que aparece en la página.
   Este es el único archivo que necesitas editar para personalizar
   la carta, las razones, el nombre, la fecha y la música.
   No necesitas tocar styles.css ni script.js para nada de esto.
   ============================================================ */

const CONFIG = {
  // nombre de la persona (aparece en el hero y en la carta)
  nombreDestinatario: "Ale",
  // como firmas tú al final de la carta
  remitente: "Andy",

  // texto de la carta.
  // Tip: si envuelves una palabra o frase entre *asteriscos*, aparece en cursiva.
  carta: `Hoy no es un día especial, y por eso quería escribirte esto.
No hay ningún aniversario, ni excusa, ni una fecha marcada en el calendario. Solo quería que supieras que pienso en ti, así, sin motivo.
Cada cosa pequeña del día me recuerda a ti, y contigo hasta lo más simple se siente distinto.
Aún recuerdo esa primera vez que nos conocimos, ese instante en el que, sin querer, terminamos recorriendo media ciudad; o esa tarde soleada, aunque un poco nublada, en la que me escuchaste y me consolaste. Lamento no haber estado siempre para ti.
Yo sé que no lo piensas, pero eres lo más bello que me ha podido pasar. Todo lo que hemos vivido en estos dos años me ha hecho quererte cada vez más. Sé que a veces no lo crees, pero eres la mejor persona que puede haber en el mundo. Eres amable, un poco tímida y, sobre todo, siempre ayudas a quien más lo necesita.
Eres hermosa, y no lo digo solo por tu apariencia, sino por tu corazón, tu alma y, sobre todo, por tu forma de sentir. No soy nadie para decirte todo esto, pero para mí eres una escultura que fue cincelada con el más mínimo detalle para brindar amor a los demás.
Ahora que se acerca tu partida, tenía que decírtelo. He pensado en miles de planes para vernos y entretenernos, pero creo que no son solo planes. Una vez alguien me dijo: "Los humanos no hacen historias, sino memorias", y ahora lo comprendo. Quiero hacer todo lo posible por guardar esos momentos antes de que te vayas.
En fin, gracias por todo. Cree en ti misma y, como me sueles decir: *Honey, I love you so much*.`,

  // lista de razones — ejemplos/referentes, cámbialas por las tuyas
  razones: [
    "Por la forma en que te ríes de tus propios chistes",
    "Porque haces que los días normales se sientan especiales",
    "Por cómo me escuchas de verdad, no solo me oyes",
    "Por tu paciencia conmigo, incluso cuando no la merezco",
    "Porque contigo puedo ser yo, sin filtros",
    "Por cada pequeño gramito de ayuda que me has dado"
  ],

  // FECHA hasta la que se queda en el país — formato: "YYYY-MM-DDTHH:MM:SS"
  // Aún no hay fecha exacta: puse mediados de diciembre 2026 como referencia.
  // Cuando la sepas, solo cambia esta línea.
  fechaLimite: "2026-12-15T00:00:00",
  notaContador: "Cada uno de estos días cuenta. Quiero aprovechar cada uno contigo.",

  // Música de fondo. Referente sugerido: "Clair de Lune" de Debussy,
  // interpretada por Caela Harrison (Internet Archive, licencia CC BY-ND 3.0).
  // Puedes cambiar musicUrl por el link directo a tu propio mp3 si lo subes
  // a algún hosting (o pídeme ayuda y lo cambiamos juntos por otra canción).
  musicUrl: "https://archive.org/download/ClairDeLunedebussy/2009-03-30-clairdelune.mp3",
  musicCredit: "🎵 Clair de Lune — Debussy, interpretada por Caela Harrison (archive.org, CC BY-ND 3.0)"
};