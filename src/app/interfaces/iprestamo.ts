import { iBook } from "./ibooks";
import { iUser } from "./iusers";

export interface IPrestamos{
    id: number;
    // idUsuario: BigInt;
    // idLibro: string;
    idUsuario: iUser;
    idLibro: iBook;
    fechaDevolucion: Date;
    fechaRegistro: Date;
}