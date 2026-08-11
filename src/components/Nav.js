import Link from "next/link";

export default function Nav() {
    
    return(
         <nav className="botonera">
        <ul>
            <li><Link href="/">Inicio</Link></li>
             <li><Link href="galeria">Galeria</Link></li>
              <li><Link href="frekuency">freKuency</Link></li>
               <li><Link href="servicios">Servicios y Contacto</Link></li>
               <li><Link href="novedades">Novedades</Link></li>
            
        </ul>
    </nav>
    )
}