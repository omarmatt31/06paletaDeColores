import { Form, Button } from "react-bootstrap";
import GridColores from "./GridColores";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { crearColor, leerColores } from "../helpers/queries";

const FormularioColores = () => {

    const [listaColores, setListaColores] = useState([]);
    const [color, setColor] = useState('')

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        watch,
        formState: { errors },
    } = useForm({
        defaultValues: {
        codigoColor: "#000000"
        }
    })

    const colorSeleccionado = watch('codigoColor', '#000000');

    const agregarColor= async (data)=>{
        const respuesta = await crearColor(data)
        if(respuesta.status === 201){
            const respuestaColores = await leerColores();
            const coloresActualizados = await respuestaColores.json()
            setListaColores(coloresActualizados)
        }
        reset()
    }


    const borrarColor= (color) =>{
        const coloresFiltrados = colores.filter((item)=> item !== color)
        //Actualizar tareas
        setColores(coloresFiltrados)
    }

  return (
    <seccion>
        <div className="bg-light opacity-75 p-4 rounded shadow-sm mb-4 text-center">
            <h2 className="fw-bolder text-primary">Paleta de colores</h2>
            <Form onSubmit={handleSubmit(agregarColor)} className="d-flex justify-content-center">
                <Form.Group className="m-3  d-flex">
                    <Form.Label>Seleccione un color: </Form.Label>
                    <Form.Control
                    type="color"
                    class="form-control form-control-color"
                    id="exampleColorInput"
                    value={colorSeleccionado}
                    title="Choose your color"
                    {...register('codigoColor', {required:'El codigo de color es obligatorio',
                        minLength: { value: 7, message: 'El codigo de color debe tener 7 caracteres como minimo'},
                        maxLength: { value: 7, message: 'El codigo de color debe tener 7 caracteres como maximo'},
                        pattern: { value:/^#([A-Fa-f0-9]{6})$/, message: 'El codigo de color no es valido'}
                    })}
                    />
                <Button variant="primary" type="submit" className="text-center mx-2">
                    + Agregar
                </Button>
                </Form.Group>
            </Form>
        </div>

      <GridColores listaColores={listaColores} borrarColor={borrarColor} setListaColores={setListaColores}></GridColores>
    </seccion>
  );
};

export default FormularioColores;
