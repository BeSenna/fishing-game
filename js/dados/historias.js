/* Reúne todas as histórias do jogo. */

import { GOLPES } from "./golpes.js";
import { LEGITIMAS } from "./legitimas.js";
import { PEDIDOS_ARRISCADOS } from "./pedidos-arriscados.js";

export const HISTORIAS = [...GOLPES, ...PEDIDOS_ARRISCADOS, ...LEGITIMAS];
