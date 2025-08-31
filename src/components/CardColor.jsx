import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import { borrarColorPorId, leerColores } from '../helpers/queries';

const CardColor = ({color, setListaColores}) => {

    const borrarColor = async () =>{
        const respuesta = await borrarColorPorId(color._id)
        if(respuesta.status === 200){
            console.log('se elimino')
            const respuestaColores = await leerColores();
            const coloresActualizados = await respuestaColores.json()
            setListaColores(coloresActualizados)
        }else{
            console.log('no se elimino')
        }
    }

    return (
        <Col xs={12} sm={6} md={4} lg={3} className='my-3'>
            <Card style={{height:'14rem' }}>
                <Card.Body className='m-0 p-0 pb-3'>
                    <div className="h-75" style={{backgroundColor: color.codigoColor}}></div>
                    <div className='my-3 px-3 d-flex justify-content-between'>
                        <Card.Text>
                        {color.codigoColor}
                            </Card.Text>
                            <Button variant="outline-danger" onClick={()=> borrarColor()}>Borrar</Button>
                    </div>
                </Card.Body>
            </Card> 
        </Col>
    );
};

export default CardColor;