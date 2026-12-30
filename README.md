# Al banco degli arancini

![Al banco degli arancini](og-image.png)

**Gioca:** https://lucasalici.github.io/arancini/

Sei il commesso al banco. Entrano i clienti, ordinano, e tu riempi il vassoio.

## Come si gioca
- Tocca gli arancini che il cliente ha ordinato: finiscono sul suo vassoio. Per servire un altro cliente toccalo, oppure trascina l'arancino fino a lui.
- Quando di un gusto ne restano due compare «Friggi» in cima alla cella: toccalo e la cucina ne frigge altri. Sotto, gli arancini si servono come sempre; se il cliente non vuole quel gusto, toccando dovunque nella cella si frigge.
- Se dai il gusto sbagliato il cliente perde un po' di pazienza e non lascia la mancia (al massimo 1 € a cliente).
- Ogni tanto capita un guaio (lo scarafaggio, l'olio, la luce, gli arancini carbonizzati da rifriggere, chi ci ripensa, chi si arrabbia, la cenere dell'Etna da spazzare, il gabbiano, il gas che finisce, il POS che non prende, la doppia fila, i 50 € da cambiare). Si risolve con un tocco; se lo ignori, il tempo corre lo stesso. La prima volta che ne vedi uno il tempo resta fermo finché non lo risolvi.
- A volte c'è da dare il resto, o arriva la comitiva.
- Una giornata sono 12 clienti. Le stelle dipendono da quanto li hai fatti aspettare e dagli errori.
- Con l'incasso compri arredi e migliorie per il locale.
- Per ricominciare dal giorno 1 c'è «Ricomincia da zero», nella schermata iniziale e in pausa.
- La sfida del giorno si apre al giorno 4 e ha gli stessi clienti e gli stessi ordini per tutti.

Gusti: ragù, pistacchio, spinaci, norma, burro, prosciutto, nero di seppia, salmone.

![Il banco](docs/screenshot.png)

## Com'è fatto
Un solo `index.html`: HTML, CSS e JavaScript, senza librerie né build. Il ritmo si adatta a chi gioca: sale dopo le giornate da tre stelle, scende dopo quelle dure. I caratteri sono versioni ridotte di Lilita One e Nunito (licenza SIL Open Font). In `strumenti` ci sono il disegno dell'icona e il giocatore automatico per il bilanciamento. La scena è disegnata su canvas, la tarantella 8-bit e i suoni nascono nel browser con la Web Audio API. Si installa sul telefono e funziona anche senza rete. I progressi restano sul telefono.

## La filosofia
Un gioco da fila alla posta: semplice, rilassante, senza pubblicità e senza soldi veri. Se salti un giorno non perdi niente.

Idea e direzione di Luca Salici, sviluppo con l'AI.

© Luca Salici. Tutti i diritti riservati.
