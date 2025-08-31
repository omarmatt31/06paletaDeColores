import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

import CardColor from './CardColor';
import { useEffect } from 'react';
import { leerColores } from '../helpers/queries';

const GridColores = ({listaColores, borrarColor, setListaColores}) => {
    
    useEffect(()=>{
        obtenerColores()
    }, [])

    const obtenerColores = async ()=>{
        const respuesta = await leerColores()
        if(respuesta.status === 200){
            const datos = await respuesta.json()
            setListaColores(datos)
        }else{
            console.info('Ocurrio un error al buscar los colores')
        }
    }

    return (
        <div>
            <Container> 
                <Row>
                    {
                       listaColores.map((item)=> <CardColor key={item._id} color={item} borrarColor={borrarColor}></CardColor>)
                    }
                </Row>
            </Container>
        </div>
    );
};

export default GridColores;