import Link from "next/link";

export default function Contacto(){

    return(
        <form action="" method="" className="formulario">
                <p>
                    <label for="nombre">Nombre</label>
                    <input type="text" name=""/>
                </p>

                <p>
                    <label for="email">Email</label>
                    <input type="text" name=""/>
                </p>
                <p>
                    <label for="telefono">Teléfono</label>
                    <input type="text" name=""/>
                </p>
                <p>
                <label for="mensaje">Mensaje</label>
                <textarea name=""></textarea>
                </p>
                <p class="acciones"><input type="submit" value="Enviar"/></p>
            </form>
    )
}