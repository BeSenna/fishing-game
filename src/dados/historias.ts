/* Reúne todas as histórias do jogo. */

import type { Historia } from "../tipos";
import { GOLPES } from "./golpes";
import { LEGITIMAS } from "./legitimas";
import { PEDIDOS_ARRISCADOS } from "./pedidos-arriscados";

export const HISTORIAS: Historia[] = [...GOLPES, ...PEDIDOS_ARRISCADOS, ...LEGITIMAS];
