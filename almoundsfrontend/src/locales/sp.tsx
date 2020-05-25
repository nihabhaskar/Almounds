import Home from "../pages/Home";

export default {
    SideBar: {
        Home: 'Inicio',
        Manage_Grids: 'Manejar Cuadrículas',
        Manage_Users: 'Manejar Usuarios',
        Manage_Elevators: 'Manejar Elevadores',
        Manual_Override: 'Anulación Manual',
        Get_Drop_Off: 'Obtener Nueva Entrega',
        Enter_Truck: 'Entrar Camión Nuevo',
        Edit_Prior_Loads: 'Editar Cargas Anteriores',
        Enter_Final_Weight: 'Entrar En Peso Final',
        Settings: 'Configuración',
        Logout: 'Cerrar Sesión'
    },
    Home: {
        Header: 'Inicio',
    },
    ManageElevators: {
        Header: 'Manejar Elevadores',
        Add_Elevator: 'Agregar Elevador',
        Edit_Elevators: 'Editar Elevadores',
    },
    AddElevator: {
        Header: 'Agregar Elevador',
        Form_Title: 'Introducir Información sobre Elevador',
        Name: 'Nombre',
        Row: 'Ubicación de la Fila de Cuadrícula',
        Col: 'Ubicación de la Columna de Cuadrícula',
        Submit: 'Enviar',
        ConfirmationP1: '¿Estás seguro de que quieres crear el elevador \'',
        ConfirmationP2: '\' con ', 
        ConfirmationP3: ' filas y ',
        ConfirmationP4: ' columnas?',
        Add: 'Agregar',
        Cancel: 'Cancelar',
        IncompleteAlertTitle: 'Campos Incompletos',
        IncompleteAlertBody: 'Asegúrese de introducir valores para todos los campos necesarios para un elevator.',
        RowAlertTitle: 'La ubicación de la fila de cuadrícula no es un número',
        RowAlertBody: 'Su ubicación de fila debe ser un número.',
        ColAlertTitle: 'La ubicación de la columna de cuadrícula no es un número', 
        ColAlertBody: 'Su ubicación de columna debe ser un número.'
    },
    EditElevators: {
        Header: 'Editar Elevadores',
        Select: 'Seleccionar un Elevador',
        Dropdown: 'Selección de Elevador',
        Confirm: 'Confirmar',
        AlertTitle: 'No Hay Elevadores Seleccionados',
        AlertBody: 'Por favor seleccione un elevador para editar uno.'
    },
    EditElevator: {
        Header: 'Editar Elevador',
        Edit: 'Editar',
        Elevator: 'Elevador',
        Name: 'Nombre:',
        Row: 'Fila:',
        Col: 'Columna:',
        Update: 'Actualizar',
        ChangeAlertTitle: 'No Hay Cambios',
        ChangeAlertBody: 'No hay nada que actualizar.',
        RowAlertTitle: 'Filas no es un número',
        RowAlertBody: 'El número de filas debe ser un número.',
        ColAlertTitle: 'Columnas no es un número', 
        ColAlertBody: 'El número de columnas debe ser un número.',
    }
}