export default async function NovedadItem(props) {

    const { title, subtitle, subtitle2 } = props

    return (
        <div className="novedades">
        <h1>{title}</h1>
        <h2>{subtitle}</h2>
       <h2>{subtitle2}</h2>
        </div>
    );
}