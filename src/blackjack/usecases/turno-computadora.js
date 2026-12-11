import { pedirCarta, valorCarta, crearCartaHTML } from "./index.js"


/**
 * 
 * @param {Number} puntosMinimos puntos jugador
 * @param {HTMLElement} puntosHTML puntosPlayer array
 * @param {HTMLElement} divCartasComputadora Elementos HTML para mostrar las cartas
 * @param {*} deck // Baraja
 */

export const turnoComputadora = ( puntosMinimos, puntosHTML, divCartasComputadora, deck ) => {

    

    if (!puntosMinimos) throw new Error('Puntos minimos es necesario');
    if (!puntosHTML) throw new Error('PuntosHTML es necesario');

    let puntosComputadora = 0;
    
    do {
        const carta = pedirCarta(deck);

        puntosComputadora = puntosComputadora + valorCarta( carta );
        console.log(puntosComputadora)
        puntosHTML.innerText = puntosComputadora;

        // TODO:
        const imgCarta = crearCartaHTML(carta)
        // <img class="carta" src="assets/cartas/2C.png">

        divCartasComputadora.append( imgCarta );

        if( puntosMinimos > 21 ) {
            break;
        }

    } while(  (puntosComputadora < puntosMinimos)  && (puntosMinimos <= 21 ) );

    setTimeout(() => {
        if( puntosComputadora === puntosMinimos ) {
            alert('Nadie gana :(');
        } else if ( puntosMinimos > 21 ) {
            alert('Computadora gana')
        } else if( puntosComputadora > 21 ) {
            alert('Jugador Gana');
        } else {
            alert('Computadora Gana')
        }
    }, 100 );
}