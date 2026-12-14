import { WorkersPage } from './WorkersPage';

// /empresa/trabajadores/nuevo — la lista con el diálogo de alta abierto (al guardar muestra el enlace de activación).
export const NewWorkerPage = () => <WorkersPage dialog={{ mode: 'new' }} />;
