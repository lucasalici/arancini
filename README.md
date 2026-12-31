# Al banco degli arancini

![Al banco degli arancini](og-image.png)

**Gioca:** https://lucasalici.github.io/arancini/

Sei il commesso al banco. Entrano i clienti, ordinano, e tu riempi il vassoio.

Versione 0.90

## Come si gioca
- Al banco ci sono fino a tre clienti, e dietro si forma la coda. Tocca un gusto: l'arancino va a chi lo ha ordinato. Se lo vogliono in più di uno, va al cliente scelto, poi a chi ha meno pazienza. Tocca un cliente per dargli la precedenza, oppure trascina l'arancino fino a lui.
- Quando di un gusto ne restano due la cucina ne frigge altri da sola: la barra dice quanto manca. Se la teglia si svuota, bisogna aspettare.
- Se dai un gusto che non ha ordinato, il cliente perde un po' di pazienza e non lascia la mancia (al massimo 1 € a cliente).
- Ogni tanto capita un guaio (lo scarafaggio, il topo, le api, l'olio, la luce, gli arancini carbonizzati da rifriggere, chi ci ripensa, chi si arrabbia, la cenere dell'Etna da spazzare, il gabbiano, il gas che finisce, il POS che non prende, la doppia fila, i 50 € da cambiare, lo scirocco, chi chiede «un'arancina»). Si risolve con un tocco; se lo ignori, il tempo corre lo stesso. La prima volta che ne vedi uno il tempo resta fermo finché non lo risolvi.
- A volte c'è da dare il resto, o arriva la comitiva, il devoto di Sant'Agata che ordina per tutta la candelora, il pescivendolo che grida.
- Una giornata sono 12 clienti. Le stelle dipendono da quanto li hai fatti aspettare e dagli errori.
- Se un cliente se ne va senza pagare perdi 3 € per ogni arancino già sul suo vassoio, e comunque almeno 3 €.
- Con l'incasso compri, nell'ordine che vuoi, migliorie per la cucina, arredi, tende e maioliche. Di tende, maioliche e banconi puoi averne più d'una e cambiarle quando ti va.
- Per ricominciare dal giorno 1 c'è «Ricomincia da zero», nella schermata iniziale e in pausa.
- La sfida del giorno si apre al giorno 4 e ha gli stessi clienti e gli stessi ordini per tutti.

Gusti: ragù, pistacchio, spinaci, norma, burro, prosciutto, nero di seppia, salmone.

![Il banco](docs/screenshot.png)

Si gioca in verticale o in orizzontale: basta girare il telefono.

![Il banco in orizzontale](docs/screenshot-orizzontale.png)

## Com'è fatto
Un solo `index.html`: HTML, CSS e JavaScript, senza librerie né build. Il ritmo si adatta a chi gioca: sale dopo le giornate da tre stelle, scende dopo quelle dure. I caratteri sono versioni ridotte di Lilita One e Nunito (licenza SIL Open Font). In `strumenti` ci sono il disegno dell'icona e il giocatore automatico per il bilanciamento. La scena è disegnata su canvas, la tarantella 8-bit e i suoni nascono nel browser con la Web Audio API. Si installa sul telefono e funziona anche senza rete. I progressi restano sul telefono.

## La filosofia
Un gioco da fila alla posta: semplice, rilassante, senza pubblicità e senza soldi veri. Se salti un giorno non perdi niente.

Idea e direzione di Luca Salici, sviluppo con l'AI.

Tutti i diritti riservati.

Un progetto di [Luca Salici](https://www.lucasalici.it/).
